package com.sakina.car

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.sakina.car.data.*
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*
import java.time.LocalDate
import java.time.LocalDateTime

class SakinaViewModel(app: Application) : AndroidViewModel(app) {

    val settings = AppSettings(app)
    private val speaker = Speaker(app)

    private val _state = MutableStateFlow(VehicleState())
    val state: StateFlow<VehicleState> = _state.asStateFlow()

    private val _alert = MutableStateFlow<Alert?>(null)
    val alert: StateFlow<Alert?> = _alert.asStateFlow()

    /** 0 = fine, 1 = belt icon blinks slowly, 2 = blinks fast (and voice warning is spoken). */
    private val _beltPhase = MutableStateFlow(0)
    val beltPhase: StateFlow<Int> = _beltPhase.asStateFlow()

    private val _now = MutableStateFlow(LocalDateTime.now())
    val now: StateFlow<LocalDateTime> = _now.asStateFlow()

    private val _track = MutableStateFlow<MediaControl.Track?>(null)
    val track: StateFlow<MediaControl.Track?> = _track.asStateFlow()

    private val _tripKm = MutableStateFlow(0.0)
    val tripKm: StateFlow<Double> = _tripKm.asStateFlow()

    /** Settings stay locked while driving; "متوقفة؟" unlocks for 5 minutes once the car is stopped. */
    private val _unlockedUntil = MutableStateFlow(0L)
    val unlockedUntil: StateFlow<Long> = _unlockedUntil.asStateFlow()

    private var source: VehicleSource? = null
    private var sourceJob: Job? = null
    private val cooldowns = HashMap<String, Long>()
    private var unbeltedSince = 0L
    private var lastBeltSpeech = 0L
    private var lastDtcKey = ""

    var extendedPids: ExtendedPids? = null   // set by your car-specific implementation (see ExtendedPids.kt)

    init {
        val s0 = settings.flow.value
        speaker.speak("مرحبًا، سيارتك ${s0.carName}")      // car name, once per app start
        checkReminders(speakFirst = true)
        restartSource()
        viewModelScope.launch {
            var lastKey = settingsKey(settings.flow.value)
            settings.flow.collect {
                val k = settingsKey(it)
                if (k != lastKey) { lastKey = k; restartSource() }
            }
        }
        viewModelScope.launch { while (true) { _now.value = LocalDateTime.now(); delay(1000) } }
        viewModelScope.launch { while (true) { _track.value = MediaControl.current(getApplication()); delay(2000) } }
        viewModelScope.launch {
            var last = System.currentTimeMillis()
            while (true) {                                // trip distance by integrating speed
                delay(1000)
                val t = System.currentTimeMillis(); val dt = (t - last) / 3_600_000.0; last = t
                _tripKm.value += _state.value.speedKmh * dt
            }
        }
    }

    private fun settingsKey(s: SettingsData) = "${s.demoMode}|${s.obdAddress}|${s.isHybrid}"

    private fun restartSource() {
        source?.stop(); sourceJob?.cancel()
        val s = settings.flow.value
        val src: VehicleSource? = when {
            s.demoMode -> DemoSource(s.isHybrid)
            s.obdAddress.isNotBlank() -> Elm327Source(getApplication(), s.obdAddress, extendedPids)
            else -> null
        }
        source = src
        if (src == null) { _state.value = VehicleState(); return }
        src.start(viewModelScope)
        sourceJob = viewModelScope.launch { src.state.collect { _state.value = it; evaluate(it) } }
    }

    // ---------------- alert logic ----------------

    private fun cooled(key: String, ms: Long): Boolean {
        val t = System.currentTimeMillis()
        if (t - (cooldowns[key] ?: 0L) < ms) return false
        cooldowns[key] = t; return true
    }

    private fun raise(key: String, title: String, msg: String, sev: Severity = Severity.URGENT, speak: String = "$title. $msg", every: Long = 60_000) {
        if (!cooled(key, every)) return
        _alert.value = Alert(title, msg, sev)
        if (settings.flow.value.voiceAlerts) speaker.speak(speak)
    }

    private fun evaluate(s: VehicleState) {
        val cfg = settings.flow.value
        if (!s.connected) return

        s.coolantC?.let { if (it >= cfg.maxCoolantC) raise("cool", "حرارة المحرك مرتفعة جدًا", "$it درجة. توقّف في مكان آمن وأطفئ المحرك") }
        s.oilC?.let { if (it >= cfg.maxOilC) raise("oil", "حرارة الزيت مرتفعة", "$it درجة. خفّف السرعة وتوقف عند أول فرصة") }
        s.batteryV?.let {
            if (it < cfg.lowBatteryV && s.rpm > 400) raise("bat", "البطارية ضعيفة", "الجهد ${"%.1f".format(it)} فولت. افحص الدينمو والبطارية", Severity.URGENT, every = 120_000)
            if (it > 15.2) raise("batHi", "جهد الشحن مرتفع", "الجهد ${"%.1f".format(it)} فولت. افحص نظام الشحن", Severity.URGENT, every = 120_000)
        }
        s.fuelPct?.let { if (it <= cfg.lowFuelPct) raise("fuel", "الوقود قارب على الانتهاء", "المتبقي $it بالمئة", Severity.NORMAL, every = 300_000) }

        if (cfg.speedLimit > 0 && s.speedKmh > cfg.speedLimit)
            raise("speed", "تجاوزت السرعة المحددة", "الحد ${cfg.speedLimit} كم/س", Severity.NORMAL, "تنبيه، تجاوزت السرعة المحددة", 20_000)

        // check-engine light / new fault codes
        val key = s.dtcs.joinToString(",") { it.code } + s.milOn
        if (key != lastDtcKey) {
            lastDtcKey = key
            if (s.milOn && s.dtcs.isNotEmpty())
                raise("mil", "لمبة فحص المحرك اشتغلت", s.dtcs.first().titleAr, Severity.URGENT, "تنبيه، لمبة فحص المحرك اشتغلت. ${s.dtcs.first().titleAr}", 0)
        }

        evaluateSeatbelts(s)
    }

    private fun evaluateSeatbelts(s: VehicleState) {
        val seats = s.seats
        val unbelted = seats != null && s.speedKmh > 5 && seats.values.any { it.occupied && !it.belted }
        val t = System.currentTimeMillis()
        if (!unbelted) { unbeltedSince = 0L; _beltPhase.value = 0; return }
        if (unbeltedSince == 0L) unbeltedSince = t
        val elapsed = t - unbeltedSince
        _beltPhase.value = if (elapsed < 6_000) 1 else 2           // slow blink, then fast blink
        if (elapsed >= 6_000 && t - lastBeltSpeech > 60_000) {
            lastBeltSpeech = t
            if (settings.flow.value.voiceAlerts)
                speaker.speak("أنت الآن تقود مركبة ${settings.flow.value.carName} دون ربط حزام الأمان لسلامتك الرجاء ربط حزام الأمان واتباع قوانين المرور")
            _alert.value = Alert("ربط حزام الأمان", "هناك راكب لم يربط الحزام", Severity.URGENT)
        }
    }

    private fun checkReminders(speakFirst: Boolean) {
        val today = LocalDate.now().toEpochDay()
        val soon = settings.flow.value.reminders.filter { it.epochDay - today in 0..7 }
        if (soon.isNotEmpty() && speakFirst) {
            val r = soon.minBy { it.epochDay }
            val d = r.epochDay - today
            _alert.value = Alert("تذكير: ${r.title}", if (d == 0L) "ينتهي اليوم" else "باقي $d أيام", Severity.NORMAL)
        }
    }

    // ---------------- actions ----------------

    fun dismissAlert() { _alert.value = null }

    fun tryUnlockSettings(): Boolean {
        val parked = _state.value.speedKmh == 0
        if (parked) _unlockedUntil.value = System.currentTimeMillis() + 5 * 60_000
        return parked
    }

    fun isUnlocked(): Boolean = _state.value.speedKmh == 0

    fun rescan() { viewModelScope.launch { source?.rescanFaults() } }
    fun clearFaults() { viewModelScope.launch { source?.clearFaults() } }

    fun update(block: (SettingsData) -> SettingsData) = settings.update(block)

    fun nextPrayer(cityId: String) = PrayerCalc.next(Cities.byId(cityId), _now.value)

    override fun onCleared() { source?.stop(); speaker.shutdown() }
}
