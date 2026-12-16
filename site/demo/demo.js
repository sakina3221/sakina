/* نسخة التجربة: لا تفتح مواقع خارجية، وتعرض تنبيهًا بدلها */
(function () {
  var box;
  window.open = function () {
    if (!box) {
      box = document.createElement("div");
      box.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:99999;padding:18px 40px;border-radius:40px;background:rgba(10,20,18,.97);border:2px solid #fff;color:#fff;font:700 28px/1.5 sans-serif;direction:rtl";
      document.body.appendChild(box);
    }
    box.textContent = "هذي تجربة فقط. على التلفاز يفتح التطبيق فعليًا.";
    box.style.display = "block";
    clearTimeout(window.__dt); window.__dt = setTimeout(function () { box.style.display = "none"; }, 3000);
    return null;
  };
})();
