package com.sakina.car.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sakina.car.SakinaViewModel
import com.sakina.car.data.*

@Composable
fun ScreenHeader(title: String, onBack: () -> Unit, trailing: @Composable RowScope.() -> Unit = {}) {
    val p = LocalPalette.current
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        Box(Modifier.size(50.dp).clip(RoundedCornerShape(16.dp)).background(p.panel).border(1.dp, p.border, RoundedCornerShape(16.dp)).clickable(onClick = onBack),
            contentAlignment = Alignment.Center) { Icon(Icons.AutoMirrored.Rounded.ArrowBack, null, tint = p.text) }
        Text(title, color = p.text, fontSize = 28.sp, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
        trailing()
    }
}

// ------------------------------------------------------------ العداد (gauge mode)

/** "العداد": two big smooth gauges — speed and engine air pressure. Tap the right one to switch it to RPM. */
@Composable
fun GaugesScreen(vm: SakinaViewModel, back: () -> Unit) {
    val p = LocalPalette.current
    val s by vm.state.collectAsState()
    val cfg by vm.settings.flow.collectAsState()
    var showRpm by remember { mutableStateOf(false) }

    Column(Modifier.fillMaxSize().padding(24.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        ScreenHeader("العداد", back) {
            s.gearText()?.let { Chip(it, Icons.Rounded.Settings, p.accent) }
            s.cruise?.takeIf { it.active }?.let { Chip("مثبّت ${it.setSpeed ?: "--"}", Icons.Rounded.Speed, p.good) }
        }
        Row(Modifier.weight(1f).fillMaxWidth(), horizontalArrangement = Arrangement.SpaceEvenly, verticalAlignment = Alignment.CenterVertically) {
            // right gauge (RTL first): speed
            ArcGauge(
                value = s.speedKmh.toFloat(), min = 0f, max = 240f, major = 20f, label = "السرعة", unit = "كم/س",
                accent = if (cfg.speedLimit > 0 && s.speedKmh > cfg.speedLimit) p.bad else p.accent,
                limit = cfg.speedLimit.takeIf { it > 0 }?.toFloat(), size = 400.dp
            )
            // left gauge: engine air pressure (manifold) — or RPM
            Box(Modifier.clickable { showRpm = !showRpm }) {
                if (!showRpm) ArcGauge(
                    value = (s.mapKpa ?: 0).toFloat(), min = 0f, max = 255f, major = 25f, label = "ضغط هواء المحرك", unit = "kPa",
                    accent = p.accent2, size = 400.dp
                ) else ArcGauge(
                    value = s.rpm.toFloat(), min = 0f, max = 8000f, major = 1000f, label = "دورات المحرك", unit = "rpm",
                    accent = p.accent2, size = 400.dp
                )
            }
        }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            StatTile("حرارة المحرك", s.coolantC?.toString() ?: "--", "°م", Icons.Rounded.Thermostat, s.coolantC?.let { (it - 60) / 60f }, p.good, Modifier.weight(1f))
            StatTile("دورات المحرك", "${s.rpm}", "rpm", Icons.Rounded.Timeline, s.rpm / 8000f, p.accent, Modifier.weight(1f))
            StatTile("البطارية", s.batteryV?.let { "%.1f".format(it) } ?: "--", "v", Icons.Rounded.Bolt, s.batteryV?.let { ((it - 11f) / 4f).toFloat() }, p.good, Modifier.weight(1f))
            StatTile("الوقود", s.fuelPct?.toString() ?: "--", "٪", Icons.Rounded.LocalGasStation, s.fuelPct?.let { it / 100f }, p.warn, Modifier.weight(1f))
        }
    }
}

// ------------------------------------------------------------ حالة السيارة

@Composable
fun StatusScreen(vm: SakinaViewModel, back: () -> Unit) {
    val p = LocalPalette.current
    val s by vm.state.collectAsState()
    val cfg by vm.settings.flow.collectAsState()
    val trip by vm.tripKm.collectAsState()

    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
        ScreenHeader("حالة السيارة", back)

        if (cfg.demoMode) {
            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(p.warn.copy(alpha = 0.12f)).border(1.dp, p.warn.copy(alpha = 0.5f), RoundedCornerShape(18.dp)).padding(14.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Rounded.Info, null, tint = p.warn)
                Text("وضع تجريبي: البيانات محاكاة. اختر قطعة OBD من الإعدادات وأطفئ الوضع التجريبي للقراءة الحقيقية.", color = p.text, fontSize = 14.sp)
            }
        }

        Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
            // faults
            Panel(Modifier.weight(1.4f)) {
                Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text("الأعطال", color = p.text, fontSize = 22.sp, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                        if (s.milOn) Chip("لمبة فحص المحرك: مضاءة", null, p.bad)
                    }
                    if (s.dtcs.isEmpty()) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Icon(Icons.Rounded.CheckCircle, null, tint = p.good)
                            Text("لا توجد أعطال مسجّلة", color = p.good, fontSize = 16.sp)
                        }
                    }
                    s.dtcs.forEach { d ->
                        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                            Box(Modifier.clip(RoundedCornerShape(10.dp)).background(p.accent.copy(alpha = 0.15f)).padding(horizontal = 12.dp, vertical = 8.dp)) {
                                Text(d.code, color = p.accent2, fontWeight = FontWeight.Bold, fontSize = 15.sp)
                            }
                            Column(Modifier.weight(1f)) {
                                Text(d.titleAr, color = p.text, fontSize = 15.sp)
                                Text("مخزّن · ${d.severity.ar}", color = if (d.severity == Severity.URGENT) p.bad else p.textDim, fontSize = 12.sp)
                            }
                        }
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Chip("افحص الآن", Icons.Rounded.Search, p.text, onClick = { vm.rescan() })
                        Chip("مسح الرموز", Icons.Rounded.DeleteSweep, p.bad, onClick = { if (vm.isUnlocked()) vm.clearFaults() })
                    }
                }
            }
            // connection
            Panel(Modifier.weight(1f)) {
                Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Icon(Icons.Rounded.Bluetooth, null, tint = p.accent)
                        Text("OBDII", color = p.text, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                    }
                    Text(if (s.connected) "متصل" else "غير متصل", color = if (s.connected) p.good else p.bad, fontSize = 14.sp)
                    s.vin?.let { Text("رقم الهيكل: $it", color = p.textDim, fontSize = 13.sp) }
                }
            }
        }

        // live readings
        Panel(Modifier.fillMaxWidth()) {
            Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text("القراءات المباشرة", color = p.text, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                val tiles = buildList<Triple<String, String, Pair<String, ImageVector>>> {
                    add(Triple("السرعة", "${s.speedKmh}", "كم/س" to Icons.Rounded.Speed))
                    add(Triple("دورات المحرك", "${s.rpm}", "rpm" to Icons.Rounded.Timeline))
                    s.coolantC?.let { add(Triple("حرارة المحرك", "$it", "°م" to Icons.Rounded.Thermostat)) }
                    s.oilC?.let { add(Triple("حرارة الزيت", "$it", "°م" to Icons.Rounded.Opacity)) }
                    s.batteryV?.let { add(Triple("بطارية 12 فولت", "%.1f".format(it), "v" to Icons.Rounded.Bolt)) }
                    s.ecuV?.let { add(Triple("جهد كمبيوتر السيارة", "%.1f".format(it), "v" to Icons.Rounded.Memory)) }
                    s.fuelPct?.let { add(Triple("الوقود", "$it", "٪" to Icons.Rounded.LocalGasStation)) }
                    s.loadPct?.let { add(Triple("حمل المحرك", "$it", "٪" to Icons.Rounded.Settings)) }
                    s.intakeC?.let { add(Triple("حرارة الهواء الداخل", "$it", "°م" to Icons.Rounded.Air)) }
                    s.ambientC?.let { add(Triple("حرارة الجو", "$it", "°م" to Icons.Rounded.WbSunny)) }
                    s.mapKpa?.let { add(Triple("ضغط هواء المحرك", "$it", "kPa" to Icons.Rounded.Compress)) }
                    s.throttlePct?.let { add(Triple("دواسة الوقود", "$it", "٪" to Icons.Rounded.Speed)) }
                    s.runtimeMin?.let { add(Triple("منذ تشغيل المحرك", "$it", "دقيقة" to Icons.Rounded.Timer)) }
                    add(Triple("عداد المسافة", "%,d".format(cfg.odoBase + trip.toInt()), "كم" to Icons.Rounded.Straighten))
                }
                tiles.chunked(5).forEach { row ->
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        row.forEach { (l, v, u) -> StatTile(l, v, u.first, u.second, null, p.accent, Modifier.weight(1f)) }
                        repeat(5 - row.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
            }
        }

        // hybrid
        s.hybrid?.let { h ->
            Panel(Modifier.fillMaxWidth()) {
                Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("الهايبرد", color = p.text, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        StatTile("بطارية الهايبرد", "${h.socPct}", "٪", Icons.Rounded.BatteryChargingFull, h.socPct / 100f, p.good, Modifier.weight(1f))
                        StatTile(if (h.powerKw < 0) "شحن عكسي" else "القدرة", "%.0f".format(kotlin.math.abs(h.powerKw)), "kW", Icons.Rounded.Bolt, null, p.accent, Modifier.weight(1f))
                        StatTile("الجهد العالي", h.hvVoltage?.let { "%.0f".format(it) } ?: "--", "v", Icons.Rounded.Bolt, null, p.accent, Modifier.weight(1f))
                        StatTile("حرارة البطارية", h.hvTempC?.toString() ?: "--", "°م", Icons.Rounded.Thermostat, null, p.accent, Modifier.weight(1f))
                        StatTile("وضع التشغيل", if (h.evMode) "EV" else "HV", if (h.engineRunning) "بنزين يعمل" else "بنزين متوقف", Icons.Rounded.Eco, null, p.good, Modifier.weight(1f))
                    }
                }
            }
        }
    }
}
