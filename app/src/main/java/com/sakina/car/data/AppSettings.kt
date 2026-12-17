package com.sakina.car.data

import android.content.Context
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

data class SettingsData(
    val themeIndex: Int = 0,
    val carName: String = "تويوتا كامري 2025",
    val speedLimit: Int = 0,                 // 0 = off
    val autoStart: Boolean = false,
    val voiceAlerts: Boolean = true,
    val demoMode: Boolean = true,            // simulated data until an OBD adapter is chosen
    val obdAddress: String = "",
    val cityId: String = "riyadh",
    val navApp: String = "google",           // google | waze
    val cameraPackage: String = "",          // package of the 360 camera app / viewer
    val photoUri: String = "",
    val homeLabel: String = "البيت", val homeAddr: String = "",
    val workLabel: String = "العمل", val workAddr: String = "",
    val reminders: List<Reminder> = emptyList(),
    val odoBase: Int = 0,
    val isHybrid: Boolean = false,
    val maxCoolantC: Int = 105,
    val maxOilC: Int = 130,
    val lowBatteryV: Double = 11.8,
    val lowFuelPct: Int = 12
)

class AppSettings(ctx: Context) {
    private val sp = ctx.getSharedPreferences("sakina", Context.MODE_PRIVATE)
    private val _flow = MutableStateFlow(load())
    val flow: StateFlow<SettingsData> = _flow.asStateFlow()

    fun update(block: (SettingsData) -> SettingsData) {
        val n = block(_flow.value)
        _flow.value = n
        save(n)
    }

    private fun load(): SettingsData {
        val d = SettingsData()
        return SettingsData(
            themeIndex = sp.getInt("theme", d.themeIndex),
            carName = sp.getString("carName", d.carName) ?: d.carName,
            speedLimit = sp.getInt("speedLimit", d.speedLimit),
            autoStart = sp.getBoolean("autoStart", d.autoStart),
            voiceAlerts = sp.getBoolean("voice", d.voiceAlerts),
            demoMode = sp.getBoolean("demo", d.demoMode),
            obdAddress = sp.getString("obd", "") ?: "",
            cityId = sp.getString("city", d.cityId) ?: d.cityId,
            navApp = sp.getString("navApp", d.navApp) ?: d.navApp,
            cameraPackage = sp.getString("camPkg", "") ?: "",
            photoUri = sp.getString("photo", "") ?: "",
            homeLabel = sp.getString("homeL", d.homeLabel) ?: d.homeLabel,
            homeAddr = sp.getString("homeA", "") ?: "",
            workLabel = sp.getString("workL", d.workLabel) ?: d.workLabel,
            workAddr = sp.getString("workA", "") ?: "",
            reminders = decodeReminders(sp.getString("reminders", "") ?: ""),
            odoBase = sp.getInt("odoBase", 0),
            isHybrid = sp.getBoolean("hybrid", false),
            maxCoolantC = sp.getInt("maxCool", d.maxCoolantC),
            maxOilC = sp.getInt("maxOil", d.maxOilC),
            lowBatteryV = sp.getFloat("lowBat", d.lowBatteryV.toFloat()).toDouble(),
            lowFuelPct = sp.getInt("lowFuel", d.lowFuelPct)
        )
    }

    private fun save(s: SettingsData) {
        sp.edit()
            .putInt("theme", s.themeIndex).putString("carName", s.carName).putInt("speedLimit", s.speedLimit)
            .putBoolean("autoStart", s.autoStart).putBoolean("voice", s.voiceAlerts).putBoolean("demo", s.demoMode)
            .putString("obd", s.obdAddress).putString("city", s.cityId).putString("navApp", s.navApp)
            .putString("camPkg", s.cameraPackage).putString("photo", s.photoUri)
            .putString("homeL", s.homeLabel).putString("homeA", s.homeAddr)
            .putString("workL", s.workLabel).putString("workA", s.workAddr)
            .putString("reminders", encodeReminders(s.reminders))
            .putInt("odoBase", s.odoBase).putBoolean("hybrid", s.isHybrid)
            .putInt("maxCool", s.maxCoolantC).putInt("maxOil", s.maxOilC)
            .putFloat("lowBat", s.lowBatteryV.toFloat()).putInt("lowFuel", s.lowFuelPct)
            .apply()
    }

    private fun encodeReminders(l: List<Reminder>) =
        l.joinToString("\u0002") { it.title.replace("\u0001", " ").replace("\u0002", " ") + "\u0001" + it.epochDay }

    private fun decodeReminders(s: String): List<Reminder> =
        if (s.isBlank()) emptyList() else s.split("\u0002").mapNotNull {
            val p = it.split("\u0001")
            val day = p.getOrNull(1)?.toLongOrNull()
            if (p.size == 2 && day != null) Reminder(p[0], day) else null
        }
}
