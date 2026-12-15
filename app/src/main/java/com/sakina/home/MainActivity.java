package com.sakina.home;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.media.tv.TvContract;
import android.media.tv.TvInputInfo;
import android.media.tv.TvInputManager;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.view.KeyEvent;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** سكينة — لوحة البيت لأندرويد TV: واجهة ويب داخل WebView + جسر لقراءة التطبيقات والمداخل. */
public class MainActivity extends Activity {
    private static final String HOST = "sakina.local";
    private WebView web;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(0xFF07110F);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) { return serve(u.getPath()); }
                return null;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) { return false; }
                try { startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception ignored) { }
                return true;
            }
        });
        setContentView(web);
        web.requestFocus();
        web.loadUrl("https://" + HOST + "/index.html");
    }

    /* ---------- تقديم الملفات المحلية والأيقونات ---------- */
    private final Map<String, byte[]> iconCache = new HashMap<>();

    private WebResourceResponse serve(String path) {
        if (path == null || path.equals("/")) { path = "/index.html"; }
        Map<String, String> h = new HashMap<>();
        h.put("Access-Control-Allow-Origin", "*");
        try {
            if (path.startsWith("/icon/")) {
                byte[] png = iconPng(path.substring(6));
                if (png != null) {
                    h.put("Cache-Control", "max-age=86400");
                    return new WebResourceResponse("image/png", null, 200, "OK", h, new ByteArrayInputStream(png));
                }
            } else if (!path.contains("..")) {
                InputStream in = getAssets().open("www" + path);
                return new WebResourceResponse(mime(path), "UTF-8", 200, "OK", h, in);
            }
        } catch (Exception ignored) { }
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    private synchronized byte[] iconPng(String pkg) {
        byte[] c = iconCache.get(pkg);
        if (c != null) return c;
        try {
            Drawable d = getPackageManager().getApplicationIcon(pkg);
            int sz = 192;
            Bitmap bmp = Bitmap.createBitmap(sz, sz, Bitmap.Config.ARGB_8888);
            Canvas cv = new Canvas(bmp);
            d.setBounds(0, 0, sz, sz);
            d.draw(cv);
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            bmp.compress(Bitmap.CompressFormat.PNG, 100, out);
            bmp.recycle();
            c = out.toByteArray();
            iconCache.put(pkg, c);
            return c;
        } catch (Exception e) {
            return null;
        }
    }

    /* ---------- أزرار الريموت ---------- */
    private void sendKey(String keyName, int code) {
        String js = "(function(){var e=new KeyboardEvent('keydown',{key:'" + keyName + "',bubbles:true,cancelable:true});"
                + "Object.defineProperty(e,'keyCode',{get:function(){return " + code + "}});"
                + "Object.defineProperty(e,'which',{get:function(){return " + code + "}});"
                + "(document.activeElement||document.body).dispatchEvent(e);})();";
        web.evaluateJavascript(js, null);
    }

    @Override
    public void onBackPressed() { sendKey("Escape", 27); }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent ev) {
        switch (keyCode) {
            case KeyEvent.KEYCODE_PROG_RED: sendKey("ColorF0Red", 403); return true;
            case KeyEvent.KEYCODE_PROG_GREEN: sendKey("ColorF1Green", 404); return true;
            case KeyEvent.KEYCODE_PROG_YELLOW: sendKey("ColorF2Yellow", 405); return true;
            case KeyEvent.KEYCODE_PROG_BLUE: sendKey("ColorF3Blue", 406); return true;
            default: return super.onKeyDown(keyCode, ev);
        }
    }

    /* ---------- الجسر إلى الواجهة ---------- */
    private class Bridge {
        @JavascriptInterface
        public String getApps() {
            PackageManager pm = getPackageManager();
            Map<String, JSONObject> byPkg = new HashMap<>();
            List<String> order = new ArrayList<>();
            String[] cats = { Intent.CATEGORY_LEANBACK_LAUNCHER, Intent.CATEGORY_LAUNCHER };
            for (String cat : cats) {
                Intent q = new Intent(Intent.ACTION_MAIN).addCategory(cat);
                List<ResolveInfo> l = pm.queryIntentActivities(q, 0);
                for (ResolveInfo ri : l) {
                    String pkg = ri.activityInfo.packageName;
                    if (pkg.equals(getPackageName()) || byPkg.containsKey(pkg)) continue;
                    try {
                        JSONObject o = new JSONObject();
                        o.put("id", pkg);
                        o.put("title", String.valueOf(ri.loadLabel(pm)));
                        o.put("largeIcon", "https://" + HOST + "/icon/" + pkg);
                        byPkg.put(pkg, o);
                        order.add(pkg);
                    } catch (Exception ignored) { }
                }
            }
            JSONArray arr = new JSONArray();
            for (String p : order) arr.put(byPkg.get(p));
            return arr.toString();
        }

        @JavascriptInterface
        public boolean launch(String pkg) {
            try {
                PackageManager pm = getPackageManager();
                Intent i = pm.getLeanbackLaunchIntentForPackage(pkg);
                if (i == null) i = pm.getLaunchIntentForPackage(pkg);
                if (i == null) return false;
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
                return true;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public boolean openUrl(String url) {
            try {
                if (url == null || !(url.startsWith("http://") || url.startsWith("https://"))) return false;
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                return true;
            } catch (Exception e) { return false; }
        }

        private List<TvInputInfo> passthroughInputs() {
            List<TvInputInfo> out = new ArrayList<>();
            try {
                TvInputManager tm = (TvInputManager) getSystemService(TV_INPUT_SERVICE);
                if (tm == null) return out;
                for (TvInputInfo info : tm.getTvInputList()) {
                    if (info.isPassthroughInput() && !info.isHidden(MainActivity.this)) out.add(info);
                }
            } catch (Exception ignored) { }
            Collections.sort(out, new Comparator<TvInputInfo>() {
                @Override public int compare(TvInputInfo a, TvInputInfo b) { return a.getId().compareTo(b.getId()); }
            });
            return out;
        }

        @JavascriptInterface
        public String getInputs() {
            JSONArray arr = new JSONArray();
            try {
                TvInputManager tm = (TvInputManager) getSystemService(TV_INPUT_SERVICE);
                Set<String> seen = new HashSet<>();
                for (TvInputInfo info : passthroughInputs()) {
                    if (!seen.add(info.getId())) continue;
                    CharSequence cl = info.loadCustomLabel(MainActivity.this);
                    CharSequence l = (cl != null && cl.length() > 0) ? cl : info.loadLabel(MainActivity.this);
                    boolean hdmi = info.getType() == TvInputInfo.TYPE_HDMI;
                    JSONObject o = new JSONObject();
                    o.put("id", "input:" + (hdmi ? "hdmi" : "other") + ":" + info.getId());
                    o.put("label", String.valueOf(l));
                    o.put("connected", tm != null && tm.getInputState(info.getId()) == TvInputManager.INPUT_STATE_CONNECTED);
                    arr.put(o);
                }
            } catch (Exception ignored) { }
            return arr.toString();
        }

        @JavascriptInterface
        public boolean openInput(String inputId) {
            try {
                Uri u = TvContract.buildChannelUriForPassthroughInput(inputId);
                startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                return true;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public boolean openHdmiIndex(int n) {
            List<TvInputInfo> hd = new ArrayList<>();
            for (TvInputInfo i : passthroughInputs()) if (i.getType() == TvInputInfo.TYPE_HDMI) hd.add(i);
            if (n < 1 || n > hd.size()) return false;
            return openInput(hd.get(n - 1).getId());
        }

        @JavascriptInterface
        public boolean openLiveTv() {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, TvContract.Channels.CONTENT_URI).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                return true;
            } catch (ActivityNotFoundException e) { return false; } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public boolean openSettings() {
            try {
                startActivity(new Intent(Settings.ACTION_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                return true;
            } catch (Exception e) { return false; }
        }
    }
}
