/* جسر أندرويد: يحاكي واجهة webOS (PalmServiceBridge) فوق كائن Android الذي يوفره التطبيق */
(function () {
  var A = window.Android; if (!A) { return; }
  window.TV = null;
  window.PalmServiceBridge = function () {
    var self = this; this.onservicecallback = null;
    this.call = function (uri, params) {
      var p = {}; try { p = JSON.parse(params || "{}"); } catch (e) {}
      var m = /\/([A-Za-z]+)$/.exec(uri), name = m ? m[1] : "";
      function done(o) { setTimeout(function () { if (self.onservicecallback) { self.onservicecallback(JSON.stringify(o)); } }, 0); }
      function fail(t) { done({ returnValue: false, errorText: t }); }
      try {
        if (name === "listLaunchPoints" || name === "listApps") {
          var apps = JSON.parse(A.getApps());
          var o = { returnValue: true }; o[name === "listApps" ? "apps" : "launchPoints"] = apps; done(o);
        } else if (name === "getAllInputStatus") {
          done({ returnValue: true, devices: JSON.parse(A.getInputs()) });
        } else if (name === "getAppLoadStatus") {
          fail("unsupported");
        } else if (name === "launch") {
          var id = p.id || "", ok = false, par = p.params || {};
          if (id === "com.webos.app.browser" || id === "com.webos.app.webbrowser") { ok = A.openUrl(par.target || ""); }
          else if (id.indexOf("input:") === 0) { ok = A.openInput(id.slice(id.indexOf(":", 6) + 1)); }
          else if (/^com\.webos\.app\.hdmi(\d)/.test(id)) { ok = A.openHdmiIndex(parseInt(RegExp.$1, 10)); }
          else if (id === "com.webos.app.livetv") { ok = A.openLiveTv(); }
          else if (id === "com.palm.app.settings") { ok = A.openSettings(); }
          else { ok = A.launch(id); }
          if (ok) { done({ returnValue: true }); } else { fail("تعذر فتح: " + id); }
        } else { fail("unsupported: " + uri); }
      } catch (e) { fail(String(e)); }
    };
  };
})();
