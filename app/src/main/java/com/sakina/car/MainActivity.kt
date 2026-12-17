package com.sakina.car

import android.Manifest
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.viewModels
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.Crossfade
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.ErrorOutline
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import com.sakina.car.data.Severity
import com.sakina.car.ui.*
import kotlinx.coroutines.delay

class MainActivity : ComponentActivity() {
    private val vm: SakinaViewModel by viewModels()

    private val permissions = registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) {}

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // full screen, stay awake while driving, show over the lock screen when auto-started
        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (Build.VERSION.SDK_INT >= 27) { setShowWhenLocked(true); setTurnScreenOn(true) }
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
        if (Build.VERSION.SDK_INT >= 31) permissions.launch(arrayOf(Manifest.permission.BLUETOOTH_CONNECT))

        setContent { SakinaApp(vm) }
    }
}

@Composable
fun SakinaApp(vm: SakinaViewModel) {
    val cfg by vm.settings.flow.collectAsState()
    val palette = Themes[cfg.themeIndex.coerceIn(0, Themes.lastIndex)]
    val alert by vm.alert.collectAsState()
    val s by vm.state.collectAsState()
    var screen by remember { mutableStateOf(Screen.HOME) }

    // settings are locked while the car is moving
    LaunchedEffect(s.speedKmh) { if (screen == Screen.SETTINGS && s.speedKmh > 5) screen = Screen.HOME }
    BackHandler(enabled = screen != Screen.HOME) { screen = Screen.HOME }

    CompositionLocalProvider(LocalPalette provides palette, LocalLayoutDirection provides LayoutDirection.Rtl) {
        Box(
            Modifier.fillMaxSize()
                .background(Brush.verticalGradient(listOf(palette.bg, palette.bg)))
                .statusBarsPadding()
        ) {
            Crossfade(screen, label = "screen") { sc ->
                val back = { screen = Screen.HOME }
                when (sc) {
                    Screen.HOME -> HomeScreen(vm) { screen = it }
                    Screen.GAUGES -> GaugesScreen(vm, back)
                    Screen.STATUS -> StatusScreen(vm, back)
                    Screen.SETTINGS -> SettingsScreen(vm, back)
                    Screen.CAMERA -> CameraScreen(vm, back)
                    Screen.MORE, Screen.REMINDERS -> MoreScreen(vm, back)
                }
            }

            // alert banner at the top (like the red overheat banner in the design)
            LaunchedEffect(alert) { if (alert != null) { delay(12_000); vm.dismissAlert() } }
            AnimatedVisibility(
                visible = alert != null,
                enter = slideInVertically { -it }, exit = slideOutVertically { -it },
                modifier = Modifier.align(Alignment.TopCenter)
            ) {
                val a = alert
                if (a != null) AlertBanner(a.title, a.message, a.severity) { vm.dismissAlert() }
            }
        }
    }
}

@Composable
fun AlertBanner(title: String, msg: String, sev: Severity, onClose: () -> Unit) {
    val c = when (sev) { Severity.URGENT -> Color(0xFFD42535); Severity.NORMAL -> Color(0xFFC98512); Severity.INFO -> Color(0xFF2B63D9) }
    Row(
        Modifier.padding(top = 12.dp).widthIn(max = 700.dp).fillMaxWidth(0.62f).clip(RoundedCornerShape(26.dp)).background(c).padding(14.dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Box(Modifier.size(52.dp).clip(RoundedCornerShape(16.dp)).background(Color.White.copy(alpha = 0.2f)), contentAlignment = Alignment.Center) {
            Icon(Icons.Rounded.ErrorOutline, null, tint = Color.White, modifier = Modifier.size(30.dp))
        }
        Column(Modifier.weight(1f)) {
            Text(title, color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Text(msg, color = Color.White.copy(alpha = 0.9f), fontSize = 14.sp)
        }
        Box(Modifier.size(40.dp).clip(RoundedCornerShape(50)).background(Color.Black.copy(alpha = 0.25f)).clickable(onClick = onClose), contentAlignment = Alignment.Center) {
            Icon(Icons.Rounded.Close, null, tint = Color.White)
        }
    }
}
