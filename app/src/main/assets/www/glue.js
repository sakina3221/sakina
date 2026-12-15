/* إضافات سكينة: قراءة كل تطبيقات التلفاز بأيقوناتها + ربط التلفاز بالزر الأزرق */
window.TV_SELF = "com.sakina.home";
window.__ico = function (r) {
  var p = r.largeIcon || r.icon || r.iconUrl || "";
  if (!p) { return ""; }
  if (/^(https?|data|file):/.test(p)) { return p; }
  return p.charAt(0) === "/" ? "file://" + p : p;
};
window.__tvApps = function () {
  return new Promise(function (res) {
    if (!window.TV) { res(null); return; }
    var done = false, c = window.TV.cachedApps();
    function fin(v) { if (!done) { done = true; res(v); } }
    window.TV.getApps(function (list, src) {
      if (src === "ssap" || src === "luna") {
        if (!done) { fin(list); }
        else { try { if (!sessionStorage.getItem("sk_rl")) { sessionStorage.setItem("sk_rl", "1"); location.reload(); } } catch (e) {} }
      } else { fin(c && c.length > 3 ? c : null); }
    });
    setTimeout(function () { fin(c && c.length > 3 ? c : null); }, 9000);
  });
};
/* الزر الأزرق = ربط التلفاز لقراءة كل التطبيقات */
(function () {
  var box;
  function say(t, ms) {
    if (!box) {
      box = document.createElement("div");
      box.style.cssText = "position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:99999;padding:20px 44px;border-radius:40px;background:rgba(10,20,18,.97);border:2px solid #fff;color:#fff;font:700 30px/1.5 'Noto Kufi Arabic Variable',sans-serif;direction:rtl;max-width:1500px;text-align:center";
      document.body.appendChild(box);
    }
    box.textContent = t; box.style.display = "block";
    clearTimeout(say.t); if (ms) { say.t = setTimeout(function () { box.style.display = "none"; }, ms); }
  }
  window.addEventListener("keydown", function (e) {
    if (e.keyCode !== 406 || !window.TV) { return; }
    say("جاري الاتصال بالتلفاز… وافق على الطلب الظاهر على الشاشة بالريموت", 0);
    window.TV.onState(function (s) {
      if (s.state === "prompt") { say("وافق على الطلب الظاهر على شاشة التلفاز (اختر: نعم)", 0); }
    });
    window.TV.pair(function (err) {
      if (err) { say("ما تم الربط (" + err + "). تأكد أن خيار الاتصال بالجوال / LG Connect Apps مفعّل بإعدادات التلفاز", 9000); return; }
      say("تم الربط ✓ جاري تحميل كل التطبيقات…", 3000);
      try { sessionStorage.removeItem("sk_rl"); } catch (x) {}
      window.TV.getApps(function () { setTimeout(function () { location.reload(); }, 800); }, { force: true });
    });
  }, true);
})();

/* صفحة «حول» */
(function () {
  window.__AboutPage = function (props) {
    var u = window.__J, st = { padding: "10px 96px 40px 4px" };
    var ua = navigator.userAgent, m = /Web0S[^;)]*|webOS[^;)]*/i.exec(ua), cr = /Chrome\/(\d+)/.exec(ua);
    var early = ""; try { early = localStorage.getItem("sk_early") === "1" ? "مفعّل" : "متوقف"; } catch (e) {}
    function row(k, v) { return u.jsxs("div", { style: { display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,.08)", fontSize: 22 }, children: [u.jsx("span", { style: { opacity: .65 }, children: k }), u.jsx("b", { style: { direction: "ltr", unicodeBidi: "isolate" }, children: v })] }); }
    function tip(t, d) { return u.jsxs("div", { style: { padding: "14px 0" }, children: [u.jsx("div", { style: { fontSize: 24, fontWeight: 700 }, children: t }), u.jsx("div", { style: { fontSize: 20, opacity: .7, lineHeight: 1.7, marginTop: 4 }, children: d })] }); }
    return u.jsxs("div", { className: "panel-page", style: st, children: [
      u.jsxs("div", { className: "glass-panel", style: { display: "flex", alignItems: "center", padding: "34px 40px", borderRadius: 32, marginBottom: 20 }, children: [
        u.jsx("img", { src: "images/logo.jpg", alt: "", style: { width: 170, height: 170, borderRadius: 38, marginLeft: 36, boxShadow: "0 10px 40px rgba(0,60,255,.35)" } }),
        u.jsxs("div", { children: [
          u.jsx("div", { style: { fontSize: 22, opacity: .7 }, children: "حول التطبيق" }),
          u.jsx("h2", { style: { fontSize: 64, fontWeight: 800, margin: "4px 0" }, children: "سكينة" }),
          u.jsx("div", { style: { fontSize: 24, opacity: .8 }, children: "لوحة البيت لشاشات LG webOS" }),
          u.jsx("div", { style: { fontSize: 32, fontWeight: 700, marginTop: 18 }, children: "صنع / محمد عبدالعزيز فقيهي" })
        ] })
      ] }),
      u.jsxs("div", { className: "glass-panel", style: { padding: "18px 40px", borderRadius: 32, marginBottom: 20 }, children: [
        row("الإصدار", "1.1.0"), row("معرّف التطبيق", "com.sakina.home"),
        row("عدد التطبيقات المقروءة", String(props.count)), row("التشغيل المبكر", early || "متوقف"),
        row("النظام", (m ? m[0] : "webOS") + (cr ? " · Chromium " + cr[1] : ""))
      ] }),
      u.jsxs("div", { className: "glass-panel", style: { padding: "12px 40px", borderRadius: 32 }, children: [
        window.Android ? tip("عرض كل التطبيقات والمداخل", "يقرأ سكينة كل التطبيقات المثبتة وأيقوناتها ومداخل الشاشة (HDMI وغيرها) مباشرة من أندرويد، بدون أي ربط.") : tip("عرض كل التطبيقات بأيقوناتها", "إذا ظهرت قائمة أساسية فقط: اضغط الزر الأزرق في الريموت ثم وافق على الطلب الذي يظهر على شاشة التلفاز (مرة واحدة)."),
        window.Android ? tip("التشغيل المبكر", "من إعدادات الأندرويد اختر سكينة كتطبيق الشاشة الرئيسية الافتراضي (إعدادات ← التطبيقات ← التطبيقات الافتراضية ← الشاشة الرئيسية)، وبعدها يفتح مع تشغيل الشاشة. بعض أجهزة Google TV تمنع تغيير الشاشة الرئيسية.") : tip("التشغيل المبكر", "LG لا تسمح لتطبيق خارجي بفتح نفسه عند التشغيل. على التلفاز العادي: إعدادات ← كل الإعدادات ← عام ← النظام ← إعدادات إضافية ← إعدادات الرئيسية ← تشغيل تلقائي للرئيسية (خياراته: الشاشة الرئيسية أو آخر مدخل). وإذا كان تلفازك مفتوح الصلاحيات (Homebrew) استخدم ملف التشغيل التلقائي المرفق مع التطبيق.")
      ] })
    ] });
  };
})();
