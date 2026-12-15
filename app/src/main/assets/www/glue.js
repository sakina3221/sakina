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

/* أسماء الأندية بالعربي + شعاراتها (من TheSportsDB) */
(function () {
  var N = {"saudi arabia":"السعودية","japan":"اليابان","australia":"أستراليا","bahrain":"البحرين","china":"الصين","china pr":"الصين","indonesia":"إندونيسيا","iraq":"العراق","oman":"عمان","qatar":"قطر","united arab emirates":"الإمارات","uae":"الإمارات","kuwait":"الكويت","jordan":"الأردن","egypt":"مصر","morocco":"المغرب","tunisia":"تونس","algeria":"الجزائر","iran":"إيران","ir iran":"إيران","south korea":"كوريا الجنوبية","korea republic":"كوريا الجنوبية","uzbekistan":"أوزبكستان","yemen":"اليمن","palestine":"فلسطين","syria":"سوريا","lebanon":"لبنان","sudan":"السودان","libya":"ليبيا","india":"الهند","thailand":"تايلاند","vietnam":"فيتنام","argentina":"الأرجنتين","brazil":"البرازيل","france":"فرنسا","spain":"إسبانيا","england":"إنجلترا","germany":"ألمانيا","portugal":"البرتغال","italy":"إيطاليا","netherlands":"هولندا","mexico":"المكسيك","usa":"أمريكا","united states":"أمريكا","turkey":"تركيا","senegal":"السنغال","nigeria":"نيجيريا","cameroon":"الكاميرون","ghana":"غانا","croatia":"كرواتيا","belgium":"بلجيكا","uruguay":"الأوروغواي","colombia":"كولومبيا","ecuador":"الإكوادور","chile":"تشيلي"};
  var A = {hilal:"الهلال",ittihad:"الاتحاد",ittihad:"الاتحاد",nassr:"النصر",ahli:"الأهلي",shabab:"الشباب",ettifaq:"الاتفاق",ittifaq:"الاتفاق",fateh:"الفتح",fath:"الفتح",taawoun:"التعاون",taawon:"التعاون",taaoun:"التعاون",fayha:"الفيحاء",fayhaa:"الفيحاء",khaleej:"الخليج",khaliji:"الخليج",raed:"الرائد",riyadh:"الرياض",damac:"ضمك",okhdood:"الأخدود",ukhdood:"الأخدود",akhdoud:"الأخدود",orobah:"العروبة",urubah:"العروبة",oruba:"العروبة",kholood:"الخلود",khulood:"الخلود",neom:"نيوم",qadsiah:"القادسية",qadisiyah:"القادسية",qadsiya:"القادسية",hazem:"الحزم",hazm:"الحزم",wehda:"الوحدة",wahda:"الوحدة",abha:"أبها",najran:"نجران",jabalain:"الجبلين",jubail:"الجبيل",batin:"الباطن",bateen:"الباطن",adalah:"العدالة",arabi:"العربي","real madrid":"ريال مدريد",barcelona:"برشلونة","manchester city":"مانشستر سيتي","manchester united":"مانشستر يونايتد",liverpool:"ليفربول",arsenal:"أرسنال",chelsea:"تشيلسي","bayern munich":"بايرن ميونخ","paris saint germain":"باريس سان جيرمان",psg:"باريس سان جيرمان",juventus:"يوفنتوس",inter:"إنتر ميلان",milan:"ميلان","ac milan":"ميلان","atletico madrid":"أتلتيكو مدريد"};
  var L = {"saudi pro league":"دوري روشن السعودي","saudi arabian pro league":"دوري روشن السعودي","saudi professional league":"دوري روشن السعودي","roshn saudi league":"دوري روشن السعودي","king's cup":"كأس الملك","saudi king cup":"كأس الملك","king cup":"كأس الملك","saudi super cup":"كأس السوبر السعودي","afc champions league":"دوري أبطال آسيا","afc champions league elite":"دوري أبطال آسيا للنخبة","afc champions league two":"دوري أبطال آسيا 2","afc asian cup":"كأس آسيا","fifa world cup":"كأس العالم","fifa world cup qualifying":"تصفيات كأس العالم","international friendlies":"مباريات ودية","friendlies":"مباريات ودية","arab cup":"كأس العرب","gulf cup":"كأس الخليج","fifa arab cup":"كأس العرب"};
  var STOP = {al:1,el:1,fc:1,sfc:1,sc:1,cf:1,club:1,saudi:1,fk:1,"al-":1};
  function low(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/['’.]/g, "").replace(/-/g, " ").replace(/\s+/g, " ").trim(); }
  function key(s) { return low(s).split(" ").filter(function (w) { return w && !STOP[w]; }).join(" "); }
  var inv = {}; [N, A].forEach(function (m) { for (var k in m) inv[m[k]] = true; });
  window.__ar = function (n) {
    if (!n || /[؀-ۿ]/.test(n)) { return n; }
    var l = low(n); if (N[l]) { return N[l]; }
    if (L[l]) { return L[l]; }
    var k = key(n); if (A[k]) { return A[k]; }
    var f = k.split(" ")[0]; if (A[f] && k.split(" ").length <= 2) { return A[f]; }
    return n;
  };
  var B = {}; try { B = JSON.parse(localStorage.getItem("sk_badges") || "{}"); } catch (e) {}
  function save() { try { localStorage.setItem("sk_badges", JSON.stringify(B)); } catch (e) {} }
  function canon(n) { return window.__ar(n); }
  function badge(n, u) {
    if (u) { return u; }
    var c = canon(n); if (B[c]) { return B[c]; }
    return "";
  }
  window.__rb = function (M) {
    var ch = false;
    M.forEach(function (m) {
      [["home", "homeBadge"], ["away", "awayBadge"]].forEach(function (p) {
        if (m[p[1]] && m[p[0]]) { var c = canon(m[p[0]]); if (B[c] !== m[p[1]]) { B[c] = m[p[1]]; ch = true; } }
      });
    });
    if (ch) { save(); }
  };
  window.__fill = function (M) {
    var need = {};
    M.forEach(function (m) { [m.home, m.away].forEach(function (n) { if (n && !/[؀-ۿ]/.test(n) && !badge(n, m[n === m.home ? "homeBadge" : "awayBadge"])) { need[n] = 1; } }); });
    var names = Object.keys(need).slice(0, 6);
    if (!names.length) { return Promise.resolve(); }
    var all = Promise.all(names.map(function (n) {
      return fetch("https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=" + encodeURIComponent(n)).then(function (r) { return r.json(); }).then(function (j) {
        var t = (j.teams || []).filter(function (x) { return x.strSport === "Soccer" && key(x.strTeam) === key(n); })[0] || (j.teams || [])[0];
        if (t && t.strBadge) { B[canon(n)] = t.strBadge; }
      }).catch(function () {});
    })).then(save);
    return Promise.race([all, new Promise(function (r) { setTimeout(r, 4000); })]);
  };
  window.__crest = function (u, Fb, name, url, extra) {
    var src = badge(name, url), kids = [u.jsx(Fb, {}, "f")];
    if (src) { kids.push(u.jsx("img", { className: "club-logo", src: src, alt: "", onError: function (e) { e.target.style.display = "none"; e.target.parentNode.className = e.target.parentNode.className.replace(" has-logo", ""); } }, "i")); }
    return u.jsxs("span", { className: "team-crest" + (src ? " has-logo" : "") + (extra || ""), children: kids });
  };
})();

/* ترتيب التطبيقات: اضغط OK مطولًا على أي تطبيق لتحريكه ثم OK للتثبيت */
(function () {
  var st = { key: null, subs: [], ctx: null, pt: null, fired: false, at: 0 }, bar = null;
  window.__mv = st;
  window.__mvSub = function (f) { st.subs.push(f); return function () { st.subs = st.subs.filter(function (x) { return x !== f; }); }; };
  function notify() { st.subs.slice().forEach(function (f) { f(); }); }
  function banner(on) {
    if (!bar) { bar = document.createElement("div"); bar.className = "mv-banner"; bar.textContent = "حرّك التطبيق بالأسهم، ثم اضغط OK للتثبيت"; bar.onclick = drop; document.body.appendChild(bar); }
    bar.style.display = on ? "block" : "none";
  }
  function drop() { st.key = null; banner(false); notify(); }
  function grab(k) { st.key = k; st.at = Date.now(); banner(true); notify(); }
  window.__mvCtx = function (keys, apply) { st.ctx = { keys: keys, apply: apply }; };
  function isOk(e) { return e.key === "Enter" || e.keyCode === 13 || e.keyCode === 23; }
  function move(dir) {
    var c = st.ctx; if (!c || !st.key) { return; }
    var keys = c.keys.slice(), i = keys.indexOf(st.key); if (i < 0) { return; }
    var el = document.querySelector(".app-card.is-grabbed"), cards = [].slice.call(document.querySelectorAll(".app-card")), cols = cards.length;
    if (el) { var t = el.getBoundingClientRect().top; cols = cards.filter(function (x) { return Math.abs(x.getBoundingClientRect().top - t) < 6; }).length || 1; }
    var rtl = getComputedStyle(document.documentElement).direction === "rtl", d = 0;
    if (dir === "left") { d = rtl ? 1 : -1; } else if (dir === "right") { d = rtl ? -1 : 1; }
    else if (cols < cards.length) { d = dir === "down" ? cols : -cols; }
    var j = Math.max(0, Math.min(keys.length - 1, i + d)); if (j === i) { return; }
    keys.splice(i, 1); keys.splice(j, 0, st.key);
    c.keys = keys; c.apply(keys);
  }
  window.addEventListener("keydown", function (e) {
    if (!st.key) { return; }
    var m = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[e.key] || ({ 37: "left", 39: "right", 38: "up", 40: "down" })[e.keyCode];
    e.preventDefault(); e.stopPropagation();
    if (m) { move(m); return; }
    if (e.repeat || Date.now() - st.at < 500) { return; }
    if (isOk(e) || e.key === "Escape" || e.keyCode === 27 || e.keyCode === 461 || e.key === "Backspace" || e.keyCode === 8) { drop(); }
  }, true);
  function start(app) {
    clearTimeout(st.pt); st.fired = false;
    st.pt = setTimeout(function () { st.pt = null; st.fired = true; grab(app.key); }, 650);
  }
  window.__lp = function (app, open) {
    return {
      onKeyDown: function (e) { if (isOk(e)) { e.preventDefault(); if (!e.repeat && !st.key && st.pt === null && !st.fired) { start(app); } } },
      onKeyUp: function (e) {
        if (!isOk(e)) { return; }
        e.preventDefault();
        if (st.pt !== null) { clearTimeout(st.pt); st.pt = null; if (!st.key) { open(app); } }
        st.fired = false;
      },
      onMouseDown: function (e) { if (e.button === 0 && !st.key) { start(app); } },
      onMouseUp: function () { if (st.pt !== null) { clearTimeout(st.pt); st.pt = null; } },
      onMouseLeave: function () { if (st.pt !== null) { clearTimeout(st.pt); st.pt = null; } },
      onClick: function () { if (st.fired) { st.fired = false; return; } if (st.key) { return; } open(app); }
    };
  };
})();
