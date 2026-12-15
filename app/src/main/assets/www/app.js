(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };
  (function() {
    const r = document.createElement("link").relList;
    if (r && r.supports && r.supports("modulepreload")) return;
    for (const g of document.querySelectorAll('link[rel="modulepreload"]')) f(g);
    new MutationObserver((g) => {
      for (const M of g) if (M.type === "childList") for (const A of M.addedNodes) A.tagName === "LINK" && A.rel === "modulepreload" && f(A);
    }).observe(document, { childList: true, subtree: true });
    function y(g) {
      const M = {};
      return g.integrity && (M.integrity = g.integrity), g.referrerPolicy && (M.referrerPolicy = g.referrerPolicy), g.crossOrigin === "use-credentials" ? M.credentials = "include" : g.crossOrigin === "anonymous" ? M.credentials = "omit" : M.credentials = "same-origin", M;
    }
    function f(g) {
      if (g.ep) return;
      g.ep = true;
      const M = y(g);
      fetch(g.href, M);
    }
  })();
  var to = { exports: {} };
  var ai = {};
  var A1;
  function A2() {
    if (A1) return ai;
    A1 = 1;
    var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.fragment");
    function y(f, g, M) {
      var A = null;
      if (M !== void 0 && (A = "" + M), g.key !== void 0 && (A = "" + g.key), "key" in g) {
        M = {};
        for (var B in g) B !== "key" && (M[B] = g[B]);
      } else M = g;
      return g = M.ref, { $$typeof: s, type: f, key: A, ref: g !== void 0 ? g : null, props: M };
    }
    return ai.Fragment = r, ai.jsx = y, ai.jsxs = y, ai;
  }
  var N1;
  function N2() {
    return N1 || (N1 = 1, to.exports = A2()), to.exports;
  }
  var u = N2();
  var ao = { exports: {} };
  var ue = {};
  var T1;
  function T2() {
    if (T1) return ue;
    T1 = 1;
    var s = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), y = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), g = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), A = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), b = /* @__PURE__ */ Symbol.for("react.suspense"), v = /* @__PURE__ */ Symbol.for("react.memo"), k = /* @__PURE__ */ Symbol.for("react.lazy"), U = /* @__PURE__ */ Symbol.for("react.activity"), x = Symbol.iterator;
    function Q(m) {
      return m === null || typeof m != "object" ? null : (m = x && m[x] || m["@@iterator"], typeof m == "function" ? m : null);
    }
    var w = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } }, X = Object.assign, Y = {};
    function $(m, D, G) {
      this.props = m, this.context = D, this.refs = Y, this.updater = G || w;
    }
    $.prototype.isReactComponent = {}, $.prototype.setState = function(m, D) {
      if (typeof m != "object" && typeof m != "function" && m != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, m, D, "setState");
    }, $.prototype.forceUpdate = function(m) {
      this.updater.enqueueForceUpdate(this, m, "forceUpdate");
    };
    function R() {
    }
    R.prototype = $.prototype;
    function Z(m, D, G) {
      this.props = m, this.context = D, this.refs = Y, this.updater = G || w;
    }
    var H = Z.prototype = new R();
    H.constructor = Z, X(H, $.prototype), H.isPureReactComponent = true;
    var le = Array.isArray;
    function me() {
    }
    var ee = { H: null, A: null, T: null, S: null }, oe = Object.prototype.hasOwnProperty;
    function Ke(m, D, G) {
      var K = G.ref;
      return { $$typeof: s, type: m, key: D, ref: K !== void 0 ? K : null, props: G };
    }
    function mt(m, D) {
      return Ke(m.type, D, m.props);
    }
    function tt(m) {
      return typeof m == "object" && m !== null && m.$$typeof === s;
    }
    function V(m) {
      var D = { "=": "=0", ":": "=2" };
      return "$" + m.replace(/[=:]/g, function(G) {
        return D[G];
      });
    }
    var Te = /\/+/g;
    function yt(m, D) {
      return typeof m == "object" && m !== null && m.key != null ? V("" + m.key) : D.toString(36);
    }
    function vt(m) {
      switch (m.status) {
        case "fulfilled":
          return m.value;
        case "rejected":
          throw m.reason;
        default:
          switch (typeof m.status == "string" ? m.then(me, me) : (m.status = "pending", m.then(function(D) {
            m.status === "pending" && (m.status = "fulfilled", m.value = D);
          }, function(D) {
            m.status === "pending" && (m.status = "rejected", m.reason = D);
          })), m.status) {
            case "fulfilled":
              return m.value;
            case "rejected":
              throw m.reason;
          }
      }
      throw m;
    }
    function T(m, D, G, K, ne) {
      var W = typeof m;
      (W === "undefined" || W === "boolean") && (m = null);
      var ie = false;
      if (m === null) ie = true;
      else switch (W) {
        case "bigint":
        case "string":
        case "number":
          ie = true;
          break;
        case "object":
          switch (m.$$typeof) {
            case s:
            case r:
              ie = true;
              break;
            case k:
              return ie = m._init, T(ie(m._payload), D, G, K, ne);
          }
      }
      if (ie) return ne = ne(m), ie = K === "" ? "." + yt(m, 0) : K, le(ne) ? (G = "", ie != null && (G = ie.replace(Te, "$&/") + "/"), T(ne, D, G, "", function(nt) {
        return nt;
      })) : ne != null && (tt(ne) && (ne = mt(ne, G + (ne.key == null || m && m.key === ne.key ? "" : ("" + ne.key).replace(Te, "$&/") + "/") + ie)), D.push(ne)), 1;
      ie = 0;
      var Le = K === "" ? "." : K + ":";
      if (le(m)) for (var _e = 0; _e < m.length; _e++) K = m[_e], W = Le + yt(K, _e), ie += T(K, D, G, W, ne);
      else if (_e = Q(m), typeof _e == "function") for (m = _e.call(m), _e = 0; !(K = m.next()).done; ) K = K.value, W = Le + yt(K, _e++), ie += T(K, D, G, W, ne);
      else if (W === "object") {
        if (typeof m.then == "function") return T(vt(m), D, G, K, ne);
        throw D = String(m), Error("Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead.");
      }
      return ie;
    }
    function L(m, D, G) {
      if (m == null) return m;
      var K = [], ne = 0;
      return T(m, K, "", "", function(W) {
        return D.call(G, W, ne++);
      }), K;
    }
    function ae(m) {
      if (m._status === -1) {
        var D = m._result;
        D = D(), D.then(function(G) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = G);
        }, function(G) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = G);
        }), m._status === -1 && (m._status = 0, m._result = D);
      }
      if (m._status === 1) return m._result.default;
      throw m._result;
    }
    var xe = typeof reportError == "function" ? reportError : function(m) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var D = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m), error: m });
        if (!window.dispatchEvent(D)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", m);
        return;
      }
      console.error(m);
    }, je = { map: L, forEach: function(m, D, G) {
      L(m, function() {
        D.apply(this, arguments);
      }, G);
    }, count: function(m) {
      var D = 0;
      return L(m, function() {
        D++;
      }), D;
    }, toArray: function(m) {
      return L(m, function(D) {
        return D;
      }) || [];
    }, only: function(m) {
      if (!tt(m)) throw Error("React.Children.only expected to receive a single React element child.");
      return m;
    } };
    return ue.Activity = U, ue.Children = je, ue.Component = $, ue.Fragment = y, ue.Profiler = g, ue.PureComponent = Z, ue.StrictMode = f, ue.Suspense = b, ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ee, ue.__COMPILER_RUNTIME = { __proto__: null, c: function(m) {
      return ee.H.useMemoCache(m);
    } }, ue.cache = function(m) {
      return function() {
        return m.apply(null, arguments);
      };
    }, ue.cacheSignal = function() {
      return null;
    }, ue.cloneElement = function(m, D, G) {
      if (m == null) throw Error("The argument must be a React element, but you passed " + m + ".");
      var K = X({}, m.props), ne = m.key;
      if (D != null) for (W in D.key !== void 0 && (ne = "" + D.key), D) !oe.call(D, W) || W === "key" || W === "__self" || W === "__source" || W === "ref" && D.ref === void 0 || (K[W] = D[W]);
      var W = arguments.length - 2;
      if (W === 1) K.children = G;
      else if (1 < W) {
        for (var ie = Array(W), Le = 0; Le < W; Le++) ie[Le] = arguments[Le + 2];
        K.children = ie;
      }
      return Ke(m.type, ne, K);
    }, ue.createContext = function(m) {
      return m = { $$typeof: A, _currentValue: m, _currentValue2: m, _threadCount: 0, Provider: null, Consumer: null }, m.Provider = m, m.Consumer = { $$typeof: M, _context: m }, m;
    }, ue.createElement = function(m, D, G) {
      var K, ne = {}, W = null;
      if (D != null) for (K in D.key !== void 0 && (W = "" + D.key), D) oe.call(D, K) && K !== "key" && K !== "__self" && K !== "__source" && (ne[K] = D[K]);
      var ie = arguments.length - 2;
      if (ie === 1) ne.children = G;
      else if (1 < ie) {
        for (var Le = Array(ie), _e = 0; _e < ie; _e++) Le[_e] = arguments[_e + 2];
        ne.children = Le;
      }
      if (m && m.defaultProps) for (K in ie = m.defaultProps, ie) ne[K] === void 0 && (ne[K] = ie[K]);
      return Ke(m, W, ne);
    }, ue.createRef = function() {
      return { current: null };
    }, ue.forwardRef = function(m) {
      return { $$typeof: B, render: m };
    }, ue.isValidElement = tt, ue.lazy = function(m) {
      return { $$typeof: k, _payload: { _status: -1, _result: m }, _init: ae };
    }, ue.memo = function(m, D) {
      return { $$typeof: v, type: m, compare: D === void 0 ? null : D };
    }, ue.startTransition = function(m) {
      var D = ee.T, G = {};
      ee.T = G;
      try {
        var K = m(), ne = ee.S;
        ne !== null && ne(G, K), typeof K == "object" && K !== null && typeof K.then == "function" && K.then(me, xe);
      } catch (W) {
        xe(W);
      } finally {
        D !== null && G.types !== null && (D.types = G.types), ee.T = D;
      }
    }, ue.unstable_useCacheRefresh = function() {
      return ee.H.useCacheRefresh();
    }, ue.use = function(m) {
      return ee.H.use(m);
    }, ue.useActionState = function(m, D, G) {
      return ee.H.useActionState(m, D, G);
    }, ue.useCallback = function(m, D) {
      return ee.H.useCallback(m, D);
    }, ue.useContext = function(m) {
      return ee.H.useContext(m);
    }, ue.useDebugValue = function() {
    }, ue.useDeferredValue = function(m, D) {
      return ee.H.useDeferredValue(m, D);
    }, ue.useEffect = function(m, D) {
      return ee.H.useEffect(m, D);
    }, ue.useEffectEvent = function(m) {
      return ee.H.useEffectEvent(m);
    }, ue.useId = function() {
      return ee.H.useId();
    }, ue.useImperativeHandle = function(m, D, G) {
      return ee.H.useImperativeHandle(m, D, G);
    }, ue.useInsertionEffect = function(m, D) {
      return ee.H.useInsertionEffect(m, D);
    }, ue.useLayoutEffect = function(m, D) {
      return ee.H.useLayoutEffect(m, D);
    }, ue.useMemo = function(m, D) {
      return ee.H.useMemo(m, D);
    }, ue.useOptimistic = function(m, D) {
      return ee.H.useOptimistic(m, D);
    }, ue.useReducer = function(m, D, G) {
      return ee.H.useReducer(m, D, G);
    }, ue.useRef = function(m) {
      return ee.H.useRef(m);
    }, ue.useState = function(m) {
      return ee.H.useState(m);
    }, ue.useSyncExternalStore = function(m, D, G) {
      return ee.H.useSyncExternalStore(m, D, G);
    }, ue.useTransition = function() {
      return ee.H.useTransition();
    }, ue.version = "19.2.6", ue;
  }
  var E1;
  function So() {
    return E1 || (E1 = 1, ao.exports = T2()), ao.exports;
  }
  var q = So();
  var lo = { exports: {} };
  var li = {};
  var no = { exports: {} };
  var io = {};
  var _1;
  function E2() {
    return _1 || (_1 = 1, (function(s) {
      function r(T, L) {
        var ae = T.length;
        T.push(L);
        e: for (; 0 < ae; ) {
          var xe = ae - 1 >>> 1, je = T[xe];
          if (0 < g(je, L)) T[xe] = L, T[ae] = je, ae = xe;
          else break e;
        }
      }
      function y(T) {
        return T.length === 0 ? null : T[0];
      }
      function f(T) {
        if (T.length === 0) return null;
        var L = T[0], ae = T.pop();
        if (ae !== L) {
          T[0] = ae;
          e: for (var xe = 0, je = T.length, m = je >>> 1; xe < m; ) {
            var D = 2 * (xe + 1) - 1, G = T[D], K = D + 1, ne = T[K];
            if (0 > g(G, ae)) K < je && 0 > g(ne, G) ? (T[xe] = ne, T[K] = ae, xe = K) : (T[xe] = G, T[D] = ae, xe = D);
            else if (K < je && 0 > g(ne, ae)) T[xe] = ne, T[K] = ae, xe = K;
            else break e;
          }
        }
        return L;
      }
      function g(T, L) {
        var ae = T.sortIndex - L.sortIndex;
        return ae !== 0 ? ae : T.id - L.id;
      }
      if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
        var M = performance;
        s.unstable_now = function() {
          return M.now();
        };
      } else {
        var A = Date, B = A.now();
        s.unstable_now = function() {
          return A.now() - B;
        };
      }
      var b = [], v = [], k = 1, U = null, x = 3, Q = false, w = false, X = false, Y = false, $ = typeof setTimeout == "function" ? setTimeout : null, R = typeof clearTimeout == "function" ? clearTimeout : null, Z = typeof setImmediate < "u" ? setImmediate : null;
      function H(T) {
        for (var L = y(v); L !== null; ) {
          if (L.callback === null) f(v);
          else if (L.startTime <= T) f(v), L.sortIndex = L.expirationTime, r(b, L);
          else break;
          L = y(v);
        }
      }
      function le(T) {
        if (X = false, H(T), !w) if (y(b) !== null) w = true, me || (me = true, V());
        else {
          var L = y(v);
          L !== null && vt(le, L.startTime - T);
        }
      }
      var me = false, ee = -1, oe = 5, Ke = -1;
      function mt() {
        return Y ? true : !(s.unstable_now() - Ke < oe);
      }
      function tt() {
        if (Y = false, me) {
          var T = s.unstable_now();
          Ke = T;
          var L = true;
          try {
            e: {
              w = false, X && (X = false, R(ee), ee = -1), Q = true;
              var ae = x;
              try {
                t: {
                  for (H(T), U = y(b); U !== null && !(U.expirationTime > T && mt()); ) {
                    var xe = U.callback;
                    if (typeof xe == "function") {
                      U.callback = null, x = U.priorityLevel;
                      var je = xe(U.expirationTime <= T);
                      if (T = s.unstable_now(), typeof je == "function") {
                        U.callback = je, H(T), L = true;
                        break t;
                      }
                      U === y(b) && f(b), H(T);
                    } else f(b);
                    U = y(b);
                  }
                  if (U !== null) L = true;
                  else {
                    var m = y(v);
                    m !== null && vt(le, m.startTime - T), L = false;
                  }
                }
                break e;
              } finally {
                U = null, x = ae, Q = false;
              }
              L = void 0;
            }
          } finally {
            L ? V() : me = false;
          }
        }
      }
      var V;
      if (typeof Z == "function") V = function() {
        Z(tt);
      };
      else if (typeof MessageChannel < "u") {
        var Te = new MessageChannel(), yt = Te.port2;
        Te.port1.onmessage = tt, V = function() {
          yt.postMessage(null);
        };
      } else V = function() {
        $(tt, 0);
      };
      function vt(T, L) {
        ee = $(function() {
          T(s.unstable_now());
        }, L);
      }
      s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(T) {
        T.callback = null;
      }, s.unstable_forceFrameRate = function(T) {
        0 > T || 125 < T ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : oe = 0 < T ? Math.floor(1e3 / T) : 5;
      }, s.unstable_getCurrentPriorityLevel = function() {
        return x;
      }, s.unstable_next = function(T) {
        switch (x) {
          case 1:
          case 2:
          case 3:
            var L = 3;
            break;
          default:
            L = x;
        }
        var ae = x;
        x = L;
        try {
          return T();
        } finally {
          x = ae;
        }
      }, s.unstable_requestPaint = function() {
        Y = true;
      }, s.unstable_runWithPriority = function(T, L) {
        switch (T) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            T = 3;
        }
        var ae = x;
        x = T;
        try {
          return L();
        } finally {
          x = ae;
        }
      }, s.unstable_scheduleCallback = function(T, L, ae) {
        var xe = s.unstable_now();
        switch (typeof ae == "object" && ae !== null ? (ae = ae.delay, ae = typeof ae == "number" && 0 < ae ? xe + ae : xe) : ae = xe, T) {
          case 1:
            var je = -1;
            break;
          case 2:
            je = 250;
            break;
          case 5:
            je = 1073741823;
            break;
          case 4:
            je = 1e4;
            break;
          default:
            je = 5e3;
        }
        return je = ae + je, T = { id: k++, callback: L, priorityLevel: T, startTime: ae, expirationTime: je, sortIndex: -1 }, ae > xe ? (T.sortIndex = ae, r(v, T), y(b) === null && T === y(v) && (X ? (R(ee), ee = -1) : X = true, vt(le, ae - xe))) : (T.sortIndex = je, r(b, T), w || Q || (w = true, me || (me = true, V()))), T;
      }, s.unstable_shouldYield = mt, s.unstable_wrapCallback = function(T) {
        var L = x;
        return function() {
          var ae = x;
          x = L;
          try {
            return T.apply(this, arguments);
          } finally {
            x = ae;
          }
        };
      };
    })(io)), io;
  }
  var D1;
  function _2() {
    return D1 || (D1 = 1, no.exports = E2()), no.exports;
  }
  var uo = { exports: {} };
  var lt = {};
  var C1;
  function D2() {
    if (C1) return lt;
    C1 = 1;
    var s = So();
    function r(b) {
      var v = "https://react.dev/errors/" + b;
      if (1 < arguments.length) {
        v += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var k = 2; k < arguments.length; k++) v += "&args[]=" + encodeURIComponent(arguments[k]);
      }
      return "Minified React error #" + b + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function y() {
    }
    var f = { d: { f: y, r: function() {
      throw Error(r(522));
    }, D: y, C: y, L: y, m: y, X: y, S: y, M: y }, p: 0, findDOMNode: null }, g = /* @__PURE__ */ Symbol.for("react.portal");
    function M(b, v, k) {
      var U = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return { $$typeof: g, key: U == null ? null : "" + U, children: b, containerInfo: v, implementation: k };
    }
    var A = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function B(b, v) {
      if (b === "font") return "";
      if (typeof v == "string") return v === "use-credentials" ? v : "";
    }
    return lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, lt.createPortal = function(b, v) {
      var k = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11) throw Error(r(299));
      return M(b, v, null, k);
    }, lt.flushSync = function(b) {
      var v = A.T, k = f.p;
      try {
        if (A.T = null, f.p = 2, b) return b();
      } finally {
        A.T = v, f.p = k, f.d.f();
      }
    }, lt.preconnect = function(b, v) {
      typeof b == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, f.d.C(b, v));
    }, lt.prefetchDNS = function(b) {
      typeof b == "string" && f.d.D(b);
    }, lt.preinit = function(b, v) {
      if (typeof b == "string" && v && typeof v.as == "string") {
        var k = v.as, U = B(k, v.crossOrigin), x = typeof v.integrity == "string" ? v.integrity : void 0, Q = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
        k === "style" ? f.d.S(b, typeof v.precedence == "string" ? v.precedence : void 0, { crossOrigin: U, integrity: x, fetchPriority: Q }) : k === "script" && f.d.X(b, { crossOrigin: U, integrity: x, fetchPriority: Q, nonce: typeof v.nonce == "string" ? v.nonce : void 0 });
      }
    }, lt.preinitModule = function(b, v) {
      if (typeof b == "string") if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var k = B(v.as, v.crossOrigin);
          f.d.M(b, { crossOrigin: k, integrity: typeof v.integrity == "string" ? v.integrity : void 0, nonce: typeof v.nonce == "string" ? v.nonce : void 0 });
        }
      } else v == null && f.d.M(b);
    }, lt.preload = function(b, v) {
      if (typeof b == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
        var k = v.as, U = B(k, v.crossOrigin);
        f.d.L(b, k, { crossOrigin: U, integrity: typeof v.integrity == "string" ? v.integrity : void 0, nonce: typeof v.nonce == "string" ? v.nonce : void 0, type: typeof v.type == "string" ? v.type : void 0, fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0, referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0, imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0, imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0, media: typeof v.media == "string" ? v.media : void 0 });
      }
    }, lt.preloadModule = function(b, v) {
      if (typeof b == "string") if (v) {
        var k = B(v.as, v.crossOrigin);
        f.d.m(b, { as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0, crossOrigin: k, integrity: typeof v.integrity == "string" ? v.integrity : void 0 });
      } else f.d.m(b);
    }, lt.requestFormReset = function(b) {
      f.d.r(b);
    }, lt.unstable_batchedUpdates = function(b, v) {
      return b(v);
    }, lt.useFormState = function(b, v, k) {
      return A.H.useFormState(b, v, k);
    }, lt.useFormStatus = function() {
      return A.H.useHostTransitionStatus();
    }, lt.version = "19.2.6", lt;
  }
  var w1;
  function C2() {
    if (w1) return uo.exports;
    w1 = 1;
    function s() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (r) {
        console.error(r);
      }
    }
    return s(), uo.exports = D2(), uo.exports;
  }
  var O1;
  function w2() {
    if (O1) return li;
    O1 = 1;
    var s = _2(), r = So(), y = C2();
    function f(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var a = 2; a < arguments.length; a++) t += "&args[]=" + encodeURIComponent(arguments[a]);
      }
      return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function g(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function M(e) {
      var t = e, a = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do
          t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
        while (e);
      }
      return t.tag === 3 ? a : null;
    }
    function A(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function B(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function b(e) {
      if (M(e) !== e) throw Error(f(188));
    }
    function v(e) {
      var t = e.alternate;
      if (!t) {
        if (t = M(e), t === null) throw Error(f(188));
        return t !== e ? null : e;
      }
      for (var a = e, l = t; ; ) {
        var n = a.return;
        if (n === null) break;
        var i = n.alternate;
        if (i === null) {
          if (l = n.return, l !== null) {
            a = l;
            continue;
          }
          break;
        }
        if (n.child === i.child) {
          for (i = n.child; i; ) {
            if (i === a) return b(n), e;
            if (i === l) return b(n), t;
            i = i.sibling;
          }
          throw Error(f(188));
        }
        if (a.return !== l.return) a = n, l = i;
        else {
          for (var c = false, o = n.child; o; ) {
            if (o === a) {
              c = true, a = n, l = i;
              break;
            }
            if (o === l) {
              c = true, l = n, a = i;
              break;
            }
            o = o.sibling;
          }
          if (!c) {
            for (o = i.child; o; ) {
              if (o === a) {
                c = true, a = i, l = n;
                break;
              }
              if (o === l) {
                c = true, l = i, a = n;
                break;
              }
              o = o.sibling;
            }
            if (!c) throw Error(f(189));
          }
        }
        if (a.alternate !== l) throw Error(f(190));
      }
      if (a.tag !== 3) throw Error(f(188));
      return a.stateNode.current === a ? e : t;
    }
    function k(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (t = k(e), t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    var U = Object.assign, x = /* @__PURE__ */ Symbol.for("react.element"), Q = /* @__PURE__ */ Symbol.for("react.transitional.element"), w = /* @__PURE__ */ Symbol.for("react.portal"), X = /* @__PURE__ */ Symbol.for("react.fragment"), Y = /* @__PURE__ */ Symbol.for("react.strict_mode"), $ = /* @__PURE__ */ Symbol.for("react.profiler"), R = /* @__PURE__ */ Symbol.for("react.consumer"), Z = /* @__PURE__ */ Symbol.for("react.context"), H = /* @__PURE__ */ Symbol.for("react.forward_ref"), le = /* @__PURE__ */ Symbol.for("react.suspense"), me = /* @__PURE__ */ Symbol.for("react.suspense_list"), ee = /* @__PURE__ */ Symbol.for("react.memo"), oe = /* @__PURE__ */ Symbol.for("react.lazy"), Ke = /* @__PURE__ */ Symbol.for("react.activity"), mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), tt = Symbol.iterator;
    function V(e) {
      return e === null || typeof e != "object" ? null : (e = tt && e[tt] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    var Te = /* @__PURE__ */ Symbol.for("react.client.reference");
    function yt(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.$$typeof === Te ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case X:
          return "Fragment";
        case $:
          return "Profiler";
        case Y:
          return "StrictMode";
        case le:
          return "Suspense";
        case me:
          return "SuspenseList";
        case Ke:
          return "Activity";
      }
      if (typeof e == "object") switch (e.$$typeof) {
        case w:
          return "Portal";
        case Z:
          return e.displayName || "Context";
        case R:
          return (e._context.displayName || "Context") + ".Consumer";
        case H:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ee:
          return t = e.displayName || null, t !== null ? t : yt(e.type) || "Memo";
        case oe:
          t = e._payload, e = e._init;
          try {
            return yt(e(t));
          } catch (e3) {
          }
      }
      return null;
    }
    var vt = Array.isArray, T = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = { pending: false, data: null, method: null, action: null }, xe = [], je = -1;
    function m(e) {
      return { current: e };
    }
    function D(e) {
      0 > je || (e.current = xe[je], xe[je] = null, je--);
    }
    function G(e, t) {
      je++, xe[je] = e.current, e.current = t;
    }
    var K = m(null), ne = m(null), W = m(null), ie = m(null);
    function Le(e, t) {
      switch (G(W, t), G(ne, e), G(K, null), t.nodeType) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Jd(e) : 0;
          break;
        default:
          if (e = t.tagName, t = t.namespaceURI) t = Jd(t), e = $d(t, e);
          else switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
      }
      D(K), G(K, e);
    }
    function _e() {
      D(K), D(ne), D(W);
    }
    function nt(e) {
      e.memoizedState !== null && G(ie, e);
      var t = K.current, a = $d(t, e.type);
      t !== a && (G(ne, e), G(K, a));
    }
    function hl(e) {
      ne.current === e && (D(K), D(ne)), ie.current === e && (D(ie), In._currentValue = ae);
    }
    var Mt, ln;
    function Zt(e) {
      if (Mt === void 0) try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Mt = t && t[1] || "", ln = -1 < a.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
      return "\n" + Mt + e + ln;
    }
    var nn = false;
    function un(e, t) {
      if (!e || nn) return "";
      nn = true;
      var a = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = { DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var C = function() {
                throw Error();
              };
              if (Object.defineProperty(C.prototype, "props", { set: function() {
                throw Error();
              } }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(C, []);
                } catch (N) {
                  var z = N;
                }
                Reflect.construct(e, [], C);
              } else {
                try {
                  C.call();
                } catch (N) {
                  z = N;
                }
                e.call(C.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (N) {
                z = N;
              }
              (C = e()) && typeof C.catch == "function" && C.catch(function() {
              });
            }
          } catch (N) {
            if (N && z && typeof N.stack == "string") return [N.stack, z.stack];
          }
          return [null, null];
        } };
        l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var n = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
        n && n.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
        var i = l.DetermineComponentFrameRoot(), c = i[0], o = i[1];
        if (c && o) {
          var d = c.split("\n"), S = o.split("\n");
          for (n = l = 0; l < d.length && !d[l].includes("DetermineComponentFrameRoot"); ) l++;
          for (; n < S.length && !S[n].includes("DetermineComponentFrameRoot"); ) n++;
          if (l === d.length || n === S.length) for (l = d.length - 1, n = S.length - 1; 1 <= l && 0 <= n && d[l] !== S[n]; ) n--;
          for (; 1 <= l && 0 <= n; l--, n--) if (d[l] !== S[n]) {
            if (l !== 1 || n !== 1) do
              if (l--, n--, 0 > n || d[l] !== S[n]) {
                var E = "\n" + d[l].replace(" at new ", " at ");
                return e.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", e.displayName)), E;
              }
            while (1 <= l && 0 <= n);
            break;
          }
        }
      } finally {
        nn = false, Error.prepareStackTrace = a;
      }
      return (a = e ? e.displayName || e.name : "") ? Zt(a) : "";
    }
    function hi(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Zt(e.type);
        case 16:
          return Zt("Lazy");
        case 13:
          return e.child !== t && t !== null ? Zt("Suspense Fallback") : Zt("Suspense");
        case 19:
          return Zt("SuspenseList");
        case 0:
        case 15:
          return un(e.type, false);
        case 11:
          return un(e.type.render, false);
        case 1:
          return un(e.type, true);
        case 31:
          return Zt("Activity");
        default:
          return "";
      }
    }
    function cn(e) {
      try {
        var t = "", a = null;
        do
          t += hi(e, a), a = e, e = e.return;
        while (e);
        return t;
      } catch (l) {
        return "\nError generating stack: " + l.message + "\n" + l.stack;
      }
    }
    var ml = Object.prototype.hasOwnProperty, sn = s.unstable_scheduleCallback, on = s.unstable_cancelCallback, mi = s.unstable_shouldYield, Qe = s.unstable_requestPaint, Xe = s.unstable_now, fn = s.unstable_getCurrentPriorityLevel, Ga = s.unstable_ImmediatePriority, Yt = s.unstable_UserBlockingPriority, yl = s.unstable_NormalPriority, vl = s.unstable_LowPriority, yi = s.unstable_IdlePriority, Jt = s.log, Yu = s.unstable_setDisableYieldValue, La = null, at = null;
    function Gt(e) {
      if (typeof Jt == "function" && Yu(e), at && typeof at.setStrictMode == "function") try {
        at.setStrictMode(La, e);
      } catch (e3) {
      }
    }
    var it = Math.clz32 ? Math.clz32 : ve, Gu = Math.log, O = Math.LN2;
    function ve(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (Gu(e) / O | 0) | 0;
    }
    var qe = 256, $t = 262144, Lt = 4194304;
    function Qa(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function vi(e, t, a) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var n = 0, i = e.suspendedLanes, c = e.pingedLanes;
      e = e.warmLanes;
      var o = l & 134217727;
      return o !== 0 ? (l = o & ~i, l !== 0 ? n = Qa(l) : (c &= o, c !== 0 ? n = Qa(c) : a || (a = o & ~e, a !== 0 && (n = Qa(a))))) : (o = l & ~i, o !== 0 ? n = Qa(o) : c !== 0 ? n = Qa(c) : a || (a = l & ~e, a !== 0 && (n = Qa(a)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, a = t & -t, i >= a || i === 32 && (a & 4194048) !== 0) ? t : n;
    }
    function rn(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function dm(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function Eo() {
      var e = Lt;
      return Lt <<= 1, (Lt & 62914560) === 0 && (Lt = 4194304), e;
    }
    function Lu(e) {
      for (var t = [], a = 0; 31 > a; a++) t.push(e);
      return t;
    }
    function dn(e, t) {
      e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function hm(e, t, a, l, n, i) {
      var c = e.pendingLanes;
      e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
      var o = e.entanglements, d = e.expirationTimes, S = e.hiddenUpdates;
      for (a = c & ~a; 0 < a; ) {
        var E = 31 - it(a), C = 1 << E;
        o[E] = 0, d[E] = -1;
        var z = S[E];
        if (z !== null) for (S[E] = null, E = 0; E < z.length; E++) {
          var N = z[E];
          N !== null && (N.lane &= -536870913);
        }
        a &= ~C;
      }
      l !== 0 && _o(e, l, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(c & ~t));
    }
    function _o(e, t, a) {
      e.pendingLanes |= t, e.suspendedLanes &= ~t;
      var l = 31 - it(t);
      e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | a & 261930;
    }
    function Do(e, t) {
      var a = e.entangledLanes |= t;
      for (e = e.entanglements; a; ) {
        var l = 31 - it(a), n = 1 << l;
        n & t | e[l] & t && (e[l] |= t), a &= ~n;
      }
    }
    function Co(e, t) {
      var a = t & -t;
      return a = (a & 42) !== 0 ? 1 : Qu(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
    }
    function Qu(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Xu(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function wo() {
      var e = L.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : p1(e.type));
    }
    function Oo(e, t) {
      var a = L.p;
      try {
        return L.p = e, t();
      } finally {
        L.p = a;
      }
    }
    var ya = Math.random().toString(36).slice(2), We = "__reactFiber$" + ya, ct = "__reactProps$" + ya, gl = "__reactContainer$" + ya, Vu = "__reactEvents$" + ya, mm = "__reactListeners$" + ya, ym = "__reactHandles$" + ya, ko = "__reactResources$" + ya, hn = "__reactMarker$" + ya;
    function Ku(e) {
      delete e[We], delete e[ct], delete e[Vu], delete e[mm], delete e[ym];
    }
    function pl(e) {
      var t = e[We];
      if (t) return t;
      for (var a = e.parentNode; a; ) {
        if (t = a[gl] || a[We]) {
          if (a = t.alternate, t.child !== null || a !== null && a.child !== null) for (e = a1(e); e !== null; ) {
            if (a = e[We]) return a;
            e = a1(e);
          }
          return t;
        }
        e = a, a = e.parentNode;
      }
      return null;
    }
    function bl(e) {
      if (e = e[We] || e[gl]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
      }
      return null;
    }
    function mn(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(f(33));
    }
    function xl(e) {
      var t = e[ko];
      return t || (t = e[ko] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
    }
    function Je(e) {
      e[hn] = true;
    }
    var Uo = /* @__PURE__ */ new Set(), Ho = {};
    function Xa(e, t) {
      jl(e, t), jl(e + "Capture", t);
    }
    function jl(e, t) {
      for (Ho[e] = t, e = 0; e < t.length; e++) Uo.add(t[e]);
    }
    var vm = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Ro = {}, qo = {};
    function gm(e) {
      return ml.call(qo, e) ? true : ml.call(Ro, e) ? false : vm.test(e) ? qo[e] = true : (Ro[e] = true, false);
    }
    function gi(e, t, a) {
      if (gm(t)) if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var l = t.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
    }
    function pi(e, t, a) {
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, "" + a);
      }
    }
    function Wt(e, t, a, l) {
      if (l === null) e.removeAttribute(a);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        e.setAttributeNS(t, a, "" + l);
      }
    }
    function At(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function Bo(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function pm(e, t, a) {
      var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
        var n = l.get, i = l.set;
        return Object.defineProperty(e, t, { configurable: true, get: function() {
          return n.call(this);
        }, set: function(c) {
          a = "" + c, i.call(this, c);
        } }), Object.defineProperty(e, t, { enumerable: l.enumerable }), { getValue: function() {
          return a;
        }, setValue: function(c) {
          a = "" + c;
        }, stopTracking: function() {
          e._valueTracker = null, delete e[t];
        } };
      }
    }
    function Ju(e) {
      if (!e._valueTracker) {
        var t = Bo(e) ? "checked" : "value";
        e._valueTracker = pm(e, t, "" + e[t]);
      }
    }
    function Zo(e) {
      if (!e) return false;
      var t = e._valueTracker;
      if (!t) return true;
      var a = t.getValue(), l = "";
      return e && (l = Bo(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== a ? (t.setValue(e), true) : false;
    }
    function bi(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch (e3) {
        return e.body;
      }
    }
    var bm = /[\n"\\]/g;
    function Nt(e) {
      return e.replace(bm, function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function $u(e, t, a, l, n, i, c, o) {
      e.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.type = c : e.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + At(t)) : e.value !== "" + At(t) && (e.value = "" + At(t)) : c !== "submit" && c !== "reset" || e.removeAttribute("value"), t != null ? Wu(e, c, At(t)) : a != null ? Wu(e, c, At(a)) : l != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.name = "" + At(o) : e.removeAttribute("name");
    }
    function Yo(e, t, a, l, n, i, c, o) {
      if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || a != null) {
        if (!(i !== "submit" && i !== "reset" || t != null)) {
          Ju(e);
          return;
        }
        a = a != null ? "" + At(a) : "", t = t != null ? "" + At(t) : a, o || t === e.value || (e.value = t), e.defaultValue = t;
      }
      l = l != null ? l : n, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = o ? e.checked : !!l, e.defaultChecked = !!l, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.name = c), Ju(e);
    }
    function Wu(e, t, a) {
      t === "number" && bi(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
    }
    function Sl(e, t, a, l) {
      if (e = e.options, t) {
        t = {};
        for (var n = 0; n < a.length; n++) t["$" + a[n]] = true;
        for (a = 0; a < e.length; a++) n = t.hasOwnProperty("$" + e[a].value), e[a].selected !== n && (e[a].selected = n), n && l && (e[a].defaultSelected = true);
      } else {
        for (a = "" + At(a), t = null, n = 0; n < e.length; n++) {
          if (e[n].value === a) {
            e[n].selected = true, l && (e[n].defaultSelected = true);
            return;
          }
          t !== null || e[n].disabled || (t = e[n]);
        }
        t !== null && (t.selected = true);
      }
    }
    function Go(e, t, a) {
      if (t != null && (t = "" + At(t), t !== e.value && (e.value = t), a == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = a != null ? "" + At(a) : "";
    }
    function Lo(e, t, a, l) {
      if (t == null) {
        if (l != null) {
          if (a != null) throw Error(f(92));
          if (vt(l)) {
            if (1 < l.length) throw Error(f(93));
            l = l[0];
          }
          a = l;
        }
        a == null && (a = ""), t = a;
      }
      a = At(t), e.defaultValue = a, l = e.textContent, l === a && l !== "" && l !== null && (e.value = l), Ju(e);
    }
    function zl(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var xm = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function Qo(e, t, a) {
      var l = t.indexOf("--") === 0;
      a == null || typeof a == "boolean" || a === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, a) : typeof a != "number" || a === 0 || xm.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
    }
    function Xo(e, t, a) {
      if (t != null && typeof t != "object") throw Error(f(62));
      if (e = e.style, a != null) {
        for (var l in a) !a.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var n in t) l = t[n], t.hasOwnProperty(n) && a[n] !== l && Qo(e, n, l);
      } else for (var i in t) t.hasOwnProperty(i) && Qo(e, i, t[i]);
    }
    function Fu(e) {
      if (e.indexOf("-") === -1) return false;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return false;
        default:
          return true;
      }
    }
    var jm = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), Sm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function xi(e) {
      return Sm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Ft() {
    }
    var Iu = null;
    function Pu(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    var Ml = null, Al = null;
    function Vo(e) {
      var t = bl(e);
      if (t && (e = t.stateNode)) {
        var a = e[ct] || null;
        e: switch (e = t.stateNode, t.type) {
          case "input":
            if ($u(e, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), t = a.name, a.type === "radio" && t != null) {
              for (a = e; a.parentNode; ) a = a.parentNode;
              for (a = a.querySelectorAll('input[name="' + Nt("" + t) + '"][type="radio"]'), t = 0; t < a.length; t++) {
                var l = a[t];
                if (l !== e && l.form === e.form) {
                  var n = l[ct] || null;
                  if (!n) throw Error(f(90));
                  $u(l, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name);
                }
              }
              for (t = 0; t < a.length; t++) l = a[t], l.form === e.form && Zo(l);
            }
            break e;
          case "textarea":
            Go(e, a.value, a.defaultValue);
            break e;
          case "select":
            t = a.value, t != null && Sl(e, !!a.multiple, t, false);
        }
      }
    }
    var ec = false;
    function Ko(e, t, a) {
      if (ec) return e(t, a);
      ec = true;
      try {
        var l = e(t);
        return l;
      } finally {
        if (ec = false, (Ml !== null || Al !== null) && (cu(), Ml && (t = Ml, e = Al, Al = Ml = null, Vo(t), e))) for (t = 0; t < e.length; t++) Vo(e[t]);
      }
    }
    function yn(e, t) {
      var a = e.stateNode;
      if (a === null) return null;
      var l = a[ct] || null;
      if (l === null) return null;
      a = l[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
          break e;
        default:
          e = false;
      }
      if (e) return null;
      if (a && typeof a != "function") throw Error(f(231, t, typeof a));
      return a;
    }
    var It = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tc = false;
    if (It) try {
      var vn = {};
      Object.defineProperty(vn, "passive", { get: function() {
        tc = true;
      } }), window.addEventListener("test", vn, vn), window.removeEventListener("test", vn, vn);
    } catch (e) {
      tc = false;
    }
    var va = null, ac = null, ji = null;
    function Jo() {
      if (ji) return ji;
      var e, t = ac, a = t.length, l, n = "value" in va ? va.value : va.textContent, i = n.length;
      for (e = 0; e < a && t[e] === n[e]; e++) ;
      var c = a - e;
      for (l = 1; l <= c && t[a - l] === n[i - l]; l++) ;
      return ji = n.slice(e, 1 < l ? 1 - l : void 0);
    }
    function Si(e) {
      var t = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function zi() {
      return true;
    }
    function $o() {
      return false;
    }
    function st(e) {
      function t(a, l, n, i, c) {
        this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = i, this.target = c, this.currentTarget = null;
        for (var o in e) e.hasOwnProperty(o) && (a = e[o], this[o] = a ? a(i) : i[o]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === false) ? zi : $o, this.isPropagationStopped = $o, this;
      }
      return U(t.prototype, { preventDefault: function() {
        this.defaultPrevented = true;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = false), this.isDefaultPrevented = zi);
      }, stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = true), this.isPropagationStopped = zi);
      }, persist: function() {
      }, isPersistent: zi }), t;
    }
    var Va = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
      return e.timeStamp || Date.now();
    }, defaultPrevented: 0, isTrusted: 0 }, Mi = st(Va), gn = U({}, Va, { view: 0, detail: 0 }), zm = st(gn), lc, nc, pn, Ai = U({}, gn, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: uc, button: 0, buttons: 0, relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    }, movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== pn && (pn && e.type === "mousemove" ? (lc = e.screenX - pn.screenX, nc = e.screenY - pn.screenY) : nc = lc = 0, pn = e), lc);
    }, movementY: function(e) {
      return "movementY" in e ? e.movementY : nc;
    } }), Wo = st(Ai), Mm = U({}, Ai, { dataTransfer: 0 }), Am = st(Mm), Nm = U({}, gn, { relatedTarget: 0 }), ic = st(Nm), Tm = U({}, Va, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Em = st(Tm), _m = U({}, Va, { clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    } }), Dm = st(_m), Cm = U({}, Va, { data: 0 }), Fo = st(Cm), wm = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, Om = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, km = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
    function Um(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = km[e]) ? !!t[e] : false;
    }
    function uc() {
      return Um;
    }
    var Hm = U({}, gn, { key: function(e) {
      if (e.key) {
        var t = wm[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Si(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Om[e.keyCode] || "Unidentified" : "";
    }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: uc, charCode: function(e) {
      return e.type === "keypress" ? Si(e) : 0;
    }, keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }, which: function(e) {
      return e.type === "keypress" ? Si(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    } }), Rm = st(Hm), qm = U({}, Ai, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Io = st(qm), Bm = U({}, gn, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: uc }), Zm = st(Bm), Ym = U({}, Va, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Gm = st(Ym), Lm = U({}, Ai, { deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    }, deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    }, deltaZ: 0, deltaMode: 0 }), Qm = st(Lm), Xm = U({}, Va, { newState: 0, oldState: 0 }), Vm = st(Xm), Km = [9, 13, 27, 32], cc = It && "CompositionEvent" in window, bn = null;
    It && "documentMode" in document && (bn = document.documentMode);
    var Jm = It && "TextEvent" in window && !bn, Po = It && (!cc || bn && 8 < bn && 11 >= bn), ef = " ", tf = false;
    function af(e, t) {
      switch (e) {
        case "keyup":
          return Km.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return true;
        default:
          return false;
      }
    }
    function lf(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    var Nl = false;
    function $m(e, t) {
      switch (e) {
        case "compositionend":
          return lf(t);
        case "keypress":
          return t.which !== 32 ? null : (tf = true, ef);
        case "textInput":
          return e = t.data, e === ef && tf ? null : e;
        default:
          return null;
      }
    }
    function Wm(e, t) {
      if (Nl) return e === "compositionend" || !cc && af(e, t) ? (e = Jo(), ji = ac = va = null, Nl = false, e) : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return Po && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var Fm = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
    function nf(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!Fm[e.type] : t === "textarea";
    }
    function uf(e, t, a, l) {
      Ml ? Al ? Al.push(l) : Al = [l] : Ml = l, t = mu(t, "onChange"), 0 < t.length && (a = new Mi("onChange", "change", null, a, l), e.push({ event: a, listeners: t }));
    }
    var xn = null, jn = null;
    function Im(e) {
      Gd(e, 0);
    }
    function Ni(e) {
      var t = mn(e);
      if (Zo(t)) return e;
    }
    function cf(e, t) {
      if (e === "change") return t;
    }
    var sf = false;
    if (It) {
      var sc;
      if (It) {
        var oc = "oninput" in document;
        if (!oc) {
          var of = document.createElement("div");
          of.setAttribute("oninput", "return;"), oc = typeof of.oninput == "function";
        }
        sc = oc;
      } else sc = false;
      sf = sc && (!document.documentMode || 9 < document.documentMode);
    }
    function ff() {
      xn && (xn.detachEvent("onpropertychange", rf), jn = xn = null);
    }
    function rf(e) {
      if (e.propertyName === "value" && Ni(jn)) {
        var t = [];
        uf(t, jn, e, Pu(e)), Ko(Im, t);
      }
    }
    function Pm(e, t, a) {
      e === "focusin" ? (ff(), xn = t, jn = a, xn.attachEvent("onpropertychange", rf)) : e === "focusout" && ff();
    }
    function e0(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ni(jn);
    }
    function t0(e, t) {
      if (e === "click") return Ni(t);
    }
    function a0(e, t) {
      if (e === "input" || e === "change") return Ni(t);
    }
    function l0(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    var gt = typeof Object.is == "function" ? Object.is : l0;
    function Sn(e, t) {
      if (gt(e, t)) return true;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null) return false;
      var a = Object.keys(e), l = Object.keys(t);
      if (a.length !== l.length) return false;
      for (l = 0; l < a.length; l++) {
        var n = a[l];
        if (!ml.call(t, n) || !gt(e[n], t[n])) return false;
      }
      return true;
    }
    function df(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function hf(e, t) {
      var a = df(e);
      e = 0;
      for (var l; a; ) {
        if (a.nodeType === 3) {
          if (l = e + a.textContent.length, e <= t && l >= t) return { node: a, offset: t - e };
          e = l;
        }
        e: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break e;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = df(a);
      }
    }
    function mf(e, t) {
      return e && t ? e === t ? true : e && e.nodeType === 3 ? false : t && t.nodeType === 3 ? mf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : false : false;
    }
    function yf(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var t = bi(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch (e3) {
          a = false;
        }
        if (a) e = t.contentWindow;
        else break;
        t = bi(e.document);
      }
      return t;
    }
    function fc(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    var n0 = It && "documentMode" in document && 11 >= document.documentMode, Tl = null, rc = null, zn = null, dc = false;
    function vf(e, t, a) {
      var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      dc || Tl == null || Tl !== bi(l) || (l = Tl, "selectionStart" in l && fc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = { anchorNode: l.anchorNode, anchorOffset: l.anchorOffset, focusNode: l.focusNode, focusOffset: l.focusOffset }), zn && Sn(zn, l) || (zn = l, l = mu(rc, "onSelect"), 0 < l.length && (t = new Mi("onSelect", "select", null, t, a), e.push({ event: t, listeners: l }), t.target = Tl)));
    }
    function Ka(e, t) {
      var a = {};
      return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
    }
    var El = { animationend: Ka("Animation", "AnimationEnd"), animationiteration: Ka("Animation", "AnimationIteration"), animationstart: Ka("Animation", "AnimationStart"), transitionrun: Ka("Transition", "TransitionRun"), transitionstart: Ka("Transition", "TransitionStart"), transitioncancel: Ka("Transition", "TransitionCancel"), transitionend: Ka("Transition", "TransitionEnd") }, hc = {}, gf = {};
    It && (gf = document.createElement("div").style, "AnimationEvent" in window || (delete El.animationend.animation, delete El.animationiteration.animation, delete El.animationstart.animation), "TransitionEvent" in window || delete El.transitionend.transition);
    function Ja(e) {
      if (hc[e]) return hc[e];
      if (!El[e]) return e;
      var t = El[e], a;
      for (a in t) if (t.hasOwnProperty(a) && a in gf) return hc[e] = t[a];
      return e;
    }
    var pf = Ja("animationend"), bf = Ja("animationiteration"), xf = Ja("animationstart"), i0 = Ja("transitionrun"), u0 = Ja("transitionstart"), c0 = Ja("transitioncancel"), jf = Ja("transitionend"), Sf = /* @__PURE__ */ new Map(), mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    mc.push("scrollEnd");
    function Ut(e, t) {
      Sf.set(e, t), Xa(t, [e]);
    }
    var Ti = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var t = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e), error: e });
        if (!window.dispatchEvent(t)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    }, Tt = [], _l = 0, yc = 0;
    function Ei() {
      for (var e = _l, t = yc = _l = 0; t < e; ) {
        var a = Tt[t];
        Tt[t++] = null;
        var l = Tt[t];
        Tt[t++] = null;
        var n = Tt[t];
        Tt[t++] = null;
        var i = Tt[t];
        if (Tt[t++] = null, l !== null && n !== null) {
          var c = l.pending;
          c === null ? n.next = n : (n.next = c.next, c.next = n), l.pending = n;
        }
        i !== 0 && zf(a, n, i);
      }
    }
    function _i(e, t, a, l) {
      Tt[_l++] = e, Tt[_l++] = t, Tt[_l++] = a, Tt[_l++] = l, yc |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l);
    }
    function vc(e, t, a, l) {
      return _i(e, t, a, l), Di(e);
    }
    function $a(e, t) {
      return _i(e, null, null, t), Di(e);
    }
    function zf(e, t, a) {
      e.lanes |= a;
      var l = e.alternate;
      l !== null && (l.lanes |= a);
      for (var n = false, i = e.return; i !== null; ) i.childLanes |= a, l = i.alternate, l !== null && (l.childLanes |= a), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = true)), e = i, i = i.return;
      return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - it(a), e = i.hiddenUpdates, l = e[n], l === null ? e[n] = [t] : l.push(t), t.lane = a | 536870912), i) : null;
    }
    function Di(e) {
      if (50 < Xn) throw Xn = 0, As = null, Error(f(185));
      for (var t = e.return; t !== null; ) e = t, t = e.return;
      return e.tag === 3 ? e.stateNode : null;
    }
    var Dl = {};
    function s0(e, t, a, l) {
      this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function pt(e, t, a, l) {
      return new s0(e, t, a, l);
    }
    function gc(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function Pt(e, t) {
      var a = e.alternate;
      return a === null ? (a = pt(e.tag, t, e.key, e.mode), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
    }
    function Mf(e, t) {
      e.flags &= 65011714;
      var a = e.alternate;
      return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }), e;
    }
    function Ci(e, t, a, l, n, i) {
      var c = 0;
      if (l = e, typeof e == "function") gc(e) && (c = 1);
      else if (typeof e == "string") c = h2(e, a, K.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else e: switch (e) {
        case Ke:
          return e = pt(31, a, t, n), e.elementType = Ke, e.lanes = i, e;
        case X:
          return Wa(a.children, n, i, t);
        case Y:
          c = 8, n |= 24;
          break;
        case $:
          return e = pt(12, a, t, n | 2), e.elementType = $, e.lanes = i, e;
        case le:
          return e = pt(13, a, t, n), e.elementType = le, e.lanes = i, e;
        case me:
          return e = pt(19, a, t, n), e.elementType = me, e.lanes = i, e;
        default:
          if (typeof e == "object" && e !== null) switch (e.$$typeof) {
            case Z:
              c = 10;
              break e;
            case R:
              c = 9;
              break e;
            case H:
              c = 11;
              break e;
            case ee:
              c = 14;
              break e;
            case oe:
              c = 16, l = null;
              break e;
          }
          c = 29, a = Error(f(130, e === null ? "null" : typeof e, "")), l = null;
      }
      return t = pt(c, a, t, n), t.elementType = e, t.type = l, t.lanes = i, t;
    }
    function Wa(e, t, a, l) {
      return e = pt(7, e, l, t), e.lanes = a, e;
    }
    function pc(e, t, a) {
      return e = pt(6, e, null, t), e.lanes = a, e;
    }
    function Af(e) {
      var t = pt(18, null, null, 0);
      return t.stateNode = e, t;
    }
    function bc(e, t, a) {
      return t = pt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = a, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
    }
    var Nf = /* @__PURE__ */ new WeakMap();
    function Et(e, t) {
      if (typeof e == "object" && e !== null) {
        var a = Nf.get(e);
        return a !== void 0 ? a : (t = { value: e, source: t, stack: cn(t) }, Nf.set(e, t), t);
      }
      return { value: e, source: t, stack: cn(t) };
    }
    var Cl = [], wl = 0, wi = null, Mn = 0, _t = [], Dt = 0, ga = null, Qt = 1, Xt = "";
    function ea(e, t) {
      Cl[wl++] = Mn, Cl[wl++] = wi, wi = e, Mn = t;
    }
    function Tf(e, t, a) {
      _t[Dt++] = Qt, _t[Dt++] = Xt, _t[Dt++] = ga, ga = e;
      var l = Qt;
      e = Xt;
      var n = 32 - it(l) - 1;
      l &= ~(1 << n), a += 1;
      var i = 32 - it(t) + n;
      if (30 < i) {
        var c = n - n % 5;
        i = (l & (1 << c) - 1).toString(32), l >>= c, n -= c, Qt = 1 << 32 - it(t) + n | a << n | l, Xt = i + e;
      } else Qt = 1 << i | a << n | l, Xt = e;
    }
    function xc(e) {
      e.return !== null && (ea(e, 1), Tf(e, 1, 0));
    }
    function jc(e) {
      for (; e === wi; ) wi = Cl[--wl], Cl[wl] = null, Mn = Cl[--wl], Cl[wl] = null;
      for (; e === ga; ) ga = _t[--Dt], _t[Dt] = null, Xt = _t[--Dt], _t[Dt] = null, Qt = _t[--Dt], _t[Dt] = null;
    }
    function Ef(e, t) {
      _t[Dt++] = Qt, _t[Dt++] = Xt, _t[Dt++] = ga, Qt = t.id, Xt = t.overflow, ga = e;
    }
    var Fe = null, De = null, ye = false, pa = null, Ct = false, Sc = Error(f(519));
    function ba(e) {
      var t = Error(f(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw An(Et(t, e)), Sc;
    }
    function _f(e) {
      var t = e.stateNode, a = e.type, l = e.memoizedProps;
      switch (t[We] = e, t[ct] = l, a) {
        case "dialog":
          re("cancel", t), re("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          re("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Kn.length; a++) re(Kn[a], t);
          break;
        case "source":
          re("error", t);
          break;
        case "img":
        case "image":
        case "link":
          re("error", t), re("load", t);
          break;
        case "details":
          re("toggle", t);
          break;
        case "input":
          re("invalid", t), Yo(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, true);
          break;
        case "select":
          re("invalid", t);
          break;
        case "textarea":
          re("invalid", t), Lo(t, l.value, l.defaultValue, l.children);
      }
      a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || l.suppressHydrationWarning === true || Vd(t.textContent, a) ? (l.popover != null && (re("beforetoggle", t), re("toggle", t)), l.onScroll != null && re("scroll", t), l.onScrollEnd != null && re("scrollend", t), l.onClick != null && (t.onclick = Ft), t = true) : t = false, t || ba(e, true);
    }
    function Df(e) {
      for (Fe = e.return; Fe; ) switch (Fe.tag) {
        case 5:
        case 31:
        case 13:
          Ct = false;
          return;
        case 27:
        case 3:
          Ct = true;
          return;
        default:
          Fe = Fe.return;
      }
    }
    function Ol(e) {
      if (e !== Fe) return false;
      if (!ye) return Df(e), ye = true, false;
      var t = e.tag, a;
      if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Zs(e.type, e.memoizedProps)), a = !a), a && De && ba(e), Df(e), t === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(317));
        De = t1(e);
      } else if (t === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(317));
        De = t1(e);
      } else t === 27 ? (t = De, Oa(e.type) ? (e = Xs, Xs = null, De = e) : De = t) : De = Fe ? Ot(e.stateNode.nextSibling) : null;
      return true;
    }
    function Fa() {
      De = Fe = null, ye = false;
    }
    function zc() {
      var e = pa;
      return e !== null && (dt === null ? dt = e : dt.push.apply(dt, e), pa = null), e;
    }
    function An(e) {
      pa === null ? pa = [e] : pa.push(e);
    }
    var Mc = m(null), Ia = null, ta = null;
    function xa(e, t, a) {
      G(Mc, t._currentValue), t._currentValue = a;
    }
    function aa(e) {
      e._currentValue = Mc.current, D(Mc);
    }
    function Ac(e, t, a) {
      for (; e !== null; ) {
        var l = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === a) break;
        e = e.return;
      }
    }
    function Nc(e, t, a, l) {
      var n = e.child;
      for (n !== null && (n.return = e); n !== null; ) {
        var i = n.dependencies;
        if (i !== null) {
          var c = n.child;
          i = i.firstContext;
          e: for (; i !== null; ) {
            var o = i;
            i = n;
            for (var d = 0; d < t.length; d++) if (o.context === t[d]) {
              i.lanes |= a, o = i.alternate, o !== null && (o.lanes |= a), Ac(i.return, a, e), l || (c = null);
              break e;
            }
            i = o.next;
          }
        } else if (n.tag === 18) {
          if (c = n.return, c === null) throw Error(f(341));
          c.lanes |= a, i = c.alternate, i !== null && (i.lanes |= a), Ac(c, a, e), c = null;
        } else c = n.child;
        if (c !== null) c.return = n;
        else for (c = n; c !== null; ) {
          if (c === e) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
        n = c;
      }
    }
    function kl(e, t, a, l) {
      e = null;
      for (var n = t, i = false; n !== null; ) {
        if (!i) {
          if ((n.flags & 524288) !== 0) i = true;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var c = n.alternate;
          if (c === null) throw Error(f(387));
          if (c = c.memoizedProps, c !== null) {
            var o = n.type;
            gt(n.pendingProps.value, c.value) || (e !== null ? e.push(o) : e = [o]);
          }
        } else if (n === ie.current) {
          if (c = n.alternate, c === null) throw Error(f(387));
          c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(In) : e = [In]);
        }
        n = n.return;
      }
      e !== null && Nc(t, e, a, l), t.flags |= 262144;
    }
    function Oi(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!gt(e.context._currentValue, e.memoizedValue)) return true;
        e = e.next;
      }
      return false;
    }
    function Pa(e) {
      Ia = e, ta = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Ie(e) {
      return Cf(Ia, e);
    }
    function ki(e, t) {
      return Ia === null && Pa(e), Cf(e, t);
    }
    function Cf(e, t) {
      var a = t._currentValue;
      if (t = { context: t, memoizedValue: a, next: null }, ta === null) {
        if (e === null) throw Error(f(308));
        ta = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
      } else ta = ta.next = t;
      return a;
    }
    var o0 = typeof AbortController < "u" ? AbortController : function() {
      var e = [], t = this.signal = { aborted: false, addEventListener: function(a, l) {
        e.push(l);
      } };
      this.abort = function() {
        t.aborted = true, e.forEach(function(a) {
          return a();
        });
      };
    }, f0 = s.unstable_scheduleCallback, r0 = s.unstable_NormalPriority, Be = { $$typeof: Z, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
    function Tc() {
      return { controller: new o0(), data: /* @__PURE__ */ new Map(), refCount: 0 };
    }
    function Nn(e) {
      e.refCount--, e.refCount === 0 && f0(r0, function() {
        e.controller.abort();
      });
    }
    var Tn = null, Ec = 0, Ul = 0, Hl = null;
    function d0(e, t) {
      if (Tn === null) {
        var a = Tn = [];
        Ec = 0, Ul = Cs(), Hl = { status: "pending", value: void 0, then: function(l) {
          a.push(l);
        } };
      }
      return Ec++, t.then(wf, wf), t;
    }
    function wf() {
      if (--Ec === 0 && Tn !== null) {
        Hl !== null && (Hl.status = "fulfilled");
        var e = Tn;
        Tn = null, Ul = 0, Hl = null;
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function h0(e, t) {
      var a = [], l = { status: "pending", value: null, reason: null, then: function(n) {
        a.push(n);
      } };
      return e.then(function() {
        l.status = "fulfilled", l.value = t;
        for (var n = 0; n < a.length; n++) (0, a[n])(t);
      }, function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++) (0, a[n])(void 0);
      }), l;
    }
    var Of = T.S;
    T.S = function(e, t) {
      vd = Xe(), typeof t == "object" && t !== null && typeof t.then == "function" && d0(e, t), Of !== null && Of(e, t);
    };
    var el = m(null);
    function _c() {
      var e = el.current;
      return e !== null ? e : Ee.pooledCache;
    }
    function Ui(e, t) {
      t === null ? G(el, el.current) : G(el, t.pool);
    }
    function kf() {
      var e = _c();
      return e === null ? null : { parent: Be._currentValue, pool: e };
    }
    var Rl = Error(f(460)), Dc = Error(f(474)), Hi = Error(f(542)), Ri = { then: function() {
    } };
    function Uf(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function Hf(e, t, a) {
      switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(Ft, Ft), t = a), t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw e = t.reason, qf(e), e;
        default:
          if (typeof t.status == "string") t.then(Ft, Ft);
          else {
            if (e = Ee, e !== null && 100 < e.shellSuspendCounter) throw Error(f(482));
            e = t, e.status = "pending", e.then(function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = l;
              }
            }, function(l) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = l;
              }
            });
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw e = t.reason, qf(e), e;
          }
          throw al = t, Rl;
      }
    }
    function tl(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (a) {
        throw a !== null && typeof a == "object" && typeof a.then == "function" ? (al = a, Rl) : a;
      }
    }
    var al = null;
    function Rf() {
      if (al === null) throw Error(f(459));
      var e = al;
      return al = null, e;
    }
    function qf(e) {
      if (e === Rl || e === Hi) throw Error(f(483));
    }
    var ql = null, En = 0;
    function qi(e) {
      var t = En;
      return En += 1, ql === null && (ql = []), Hf(ql, e, t);
    }
    function _n(e, t) {
      t = t.props.ref, e.ref = t !== void 0 ? t : null;
    }
    function Bi(e, t) {
      throw t.$$typeof === x ? Error(f(525)) : (e = Object.prototype.toString.call(t), Error(f(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
    }
    function Bf(e) {
      function t(p, h) {
        if (e) {
          var j = p.deletions;
          j === null ? (p.deletions = [h], p.flags |= 16) : j.push(h);
        }
      }
      function a(p, h) {
        if (!e) return null;
        for (; h !== null; ) t(p, h), h = h.sibling;
        return null;
      }
      function l(p) {
        for (var h = /* @__PURE__ */ new Map(); p !== null; ) p.key !== null ? h.set(p.key, p) : h.set(p.index, p), p = p.sibling;
        return h;
      }
      function n(p, h) {
        return p = Pt(p, h), p.index = 0, p.sibling = null, p;
      }
      function i(p, h, j) {
        return p.index = j, e ? (j = p.alternate, j !== null ? (j = j.index, j < h ? (p.flags |= 67108866, h) : j) : (p.flags |= 67108866, h)) : (p.flags |= 1048576, h);
      }
      function c(p) {
        return e && p.alternate === null && (p.flags |= 67108866), p;
      }
      function o(p, h, j, _) {
        return h === null || h.tag !== 6 ? (h = pc(j, p.mode, _), h.return = p, h) : (h = n(h, j), h.return = p, h);
      }
      function d(p, h, j, _) {
        var P = j.type;
        return P === X ? E(p, h, j.props.children, _, j.key) : h !== null && (h.elementType === P || typeof P == "object" && P !== null && P.$$typeof === oe && tl(P) === h.type) ? (h = n(h, j.props), _n(h, j), h.return = p, h) : (h = Ci(j.type, j.key, j.props, null, p.mode, _), _n(h, j), h.return = p, h);
      }
      function S(p, h, j, _) {
        return h === null || h.tag !== 4 || h.stateNode.containerInfo !== j.containerInfo || h.stateNode.implementation !== j.implementation ? (h = bc(j, p.mode, _), h.return = p, h) : (h = n(h, j.children || []), h.return = p, h);
      }
      function E(p, h, j, _, P) {
        return h === null || h.tag !== 7 ? (h = Wa(j, p.mode, _, P), h.return = p, h) : (h = n(h, j), h.return = p, h);
      }
      function C(p, h, j) {
        if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint") return h = pc("" + h, p.mode, j), h.return = p, h;
        if (typeof h == "object" && h !== null) {
          switch (h.$$typeof) {
            case Q:
              return j = Ci(h.type, h.key, h.props, null, p.mode, j), _n(j, h), j.return = p, j;
            case w:
              return h = bc(h, p.mode, j), h.return = p, h;
            case oe:
              return h = tl(h), C(p, h, j);
          }
          if (vt(h) || V(h)) return h = Wa(h, p.mode, j, null), h.return = p, h;
          if (typeof h.then == "function") return C(p, qi(h), j);
          if (h.$$typeof === Z) return C(p, ki(p, h), j);
          Bi(p, h);
        }
        return null;
      }
      function z(p, h, j, _) {
        var P = h !== null ? h.key : null;
        if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint") return P !== null ? null : o(p, h, "" + j, _);
        if (typeof j == "object" && j !== null) {
          switch (j.$$typeof) {
            case Q:
              return j.key === P ? d(p, h, j, _) : null;
            case w:
              return j.key === P ? S(p, h, j, _) : null;
            case oe:
              return j = tl(j), z(p, h, j, _);
          }
          if (vt(j) || V(j)) return P !== null ? null : E(p, h, j, _, null);
          if (typeof j.then == "function") return z(p, h, qi(j), _);
          if (j.$$typeof === Z) return z(p, h, ki(p, j), _);
          Bi(p, j);
        }
        return null;
      }
      function N(p, h, j, _, P) {
        if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint") return p = p.get(j) || null, o(h, p, "" + _, P);
        if (typeof _ == "object" && _ !== null) {
          switch (_.$$typeof) {
            case Q:
              return p = p.get(_.key === null ? j : _.key) || null, d(h, p, _, P);
            case w:
              return p = p.get(_.key === null ? j : _.key) || null, S(h, p, _, P);
            case oe:
              return _ = tl(_), N(p, h, j, _, P);
          }
          if (vt(_) || V(_)) return p = p.get(j) || null, E(h, p, _, P, null);
          if (typeof _.then == "function") return N(p, h, j, qi(_), P);
          if (_.$$typeof === Z) return N(p, h, j, ki(h, _), P);
          Bi(h, _);
        }
        return null;
      }
      function J(p, h, j, _) {
        for (var P = null, ge = null, I = h, se = h = 0, he = null; I !== null && se < j.length; se++) {
          I.index > se ? (he = I, I = null) : he = I.sibling;
          var pe = z(p, I, j[se], _);
          if (pe === null) {
            I === null && (I = he);
            break;
          }
          e && I && pe.alternate === null && t(p, I), h = i(pe, h, se), ge === null ? P = pe : ge.sibling = pe, ge = pe, I = he;
        }
        if (se === j.length) return a(p, I), ye && ea(p, se), P;
        if (I === null) {
          for (; se < j.length; se++) I = C(p, j[se], _), I !== null && (h = i(I, h, se), ge === null ? P = I : ge.sibling = I, ge = I);
          return ye && ea(p, se), P;
        }
        for (I = l(I); se < j.length; se++) he = N(I, p, se, j[se], _), he !== null && (e && he.alternate !== null && I.delete(he.key === null ? se : he.key), h = i(he, h, se), ge === null ? P = he : ge.sibling = he, ge = he);
        return e && I.forEach(function(qa) {
          return t(p, qa);
        }), ye && ea(p, se), P;
      }
      function te(p, h, j, _) {
        if (j == null) throw Error(f(151));
        for (var P = null, ge = null, I = h, se = h = 0, he = null, pe = j.next(); I !== null && !pe.done; se++, pe = j.next()) {
          I.index > se ? (he = I, I = null) : he = I.sibling;
          var qa = z(p, I, pe.value, _);
          if (qa === null) {
            I === null && (I = he);
            break;
          }
          e && I && qa.alternate === null && t(p, I), h = i(qa, h, se), ge === null ? P = qa : ge.sibling = qa, ge = qa, I = he;
        }
        if (pe.done) return a(p, I), ye && ea(p, se), P;
        if (I === null) {
          for (; !pe.done; se++, pe = j.next()) pe = C(p, pe.value, _), pe !== null && (h = i(pe, h, se), ge === null ? P = pe : ge.sibling = pe, ge = pe);
          return ye && ea(p, se), P;
        }
        for (I = l(I); !pe.done; se++, pe = j.next()) pe = N(I, p, se, pe.value, _), pe !== null && (e && pe.alternate !== null && I.delete(pe.key === null ? se : pe.key), h = i(pe, h, se), ge === null ? P = pe : ge.sibling = pe, ge = pe);
        return e && I.forEach(function(M2) {
          return t(p, M2);
        }), ye && ea(p, se), P;
      }
      function Ne(p, h, j, _) {
        if (typeof j == "object" && j !== null && j.type === X && j.key === null && (j = j.props.children), typeof j == "object" && j !== null) {
          switch (j.$$typeof) {
            case Q:
              e: {
                for (var P = j.key; h !== null; ) {
                  if (h.key === P) {
                    if (P = j.type, P === X) {
                      if (h.tag === 7) {
                        a(p, h.sibling), _ = n(h, j.props.children), _.return = p, p = _;
                        break e;
                      }
                    } else if (h.elementType === P || typeof P == "object" && P !== null && P.$$typeof === oe && tl(P) === h.type) {
                      a(p, h.sibling), _ = n(h, j.props), _n(_, j), _.return = p, p = _;
                      break e;
                    }
                    a(p, h);
                    break;
                  } else t(p, h);
                  h = h.sibling;
                }
                j.type === X ? (_ = Wa(j.props.children, p.mode, _, j.key), _.return = p, p = _) : (_ = Ci(j.type, j.key, j.props, null, p.mode, _), _n(_, j), _.return = p, p = _);
              }
              return c(p);
            case w:
              e: {
                for (P = j.key; h !== null; ) {
                  if (h.key === P) if (h.tag === 4 && h.stateNode.containerInfo === j.containerInfo && h.stateNode.implementation === j.implementation) {
                    a(p, h.sibling), _ = n(h, j.children || []), _.return = p, p = _;
                    break e;
                  } else {
                    a(p, h);
                    break;
                  }
                  else t(p, h);
                  h = h.sibling;
                }
                _ = bc(j, p.mode, _), _.return = p, p = _;
              }
              return c(p);
            case oe:
              return j = tl(j), Ne(p, h, j, _);
          }
          if (vt(j)) return J(p, h, j, _);
          if (V(j)) {
            if (P = V(j), typeof P != "function") throw Error(f(150));
            return j = P.call(j), te(p, h, j, _);
          }
          if (typeof j.then == "function") return Ne(p, h, qi(j), _);
          if (j.$$typeof === Z) return Ne(p, h, ki(p, j), _);
          Bi(p, j);
        }
        return typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint" ? (j = "" + j, h !== null && h.tag === 6 ? (a(p, h.sibling), _ = n(h, j), _.return = p, p = _) : (a(p, h), _ = pc(j, p.mode, _), _.return = p, p = _), c(p)) : a(p, h);
      }
      return function(p, h, j, _) {
        try {
          En = 0;
          var P = Ne(p, h, j, _);
          return ql = null, P;
        } catch (I) {
          if (I === Rl || I === Hi) throw I;
          var ge = pt(29, I, null, p.mode);
          return ge.lanes = _, ge.return = p, ge;
        }
      };
    }
    var ll = Bf(true), Zf = Bf(false), ja = false;
    function Cc(e) {
      e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
    }
    function wc(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, callbacks: null });
    }
    function Sa(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function za(e, t, a) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (be & 2) !== 0) {
        var n = l.pending;
        return n === null ? t.next = t : (t.next = n.next, n.next = t), l.pending = t, t = Di(e), zf(e, null, a), t;
      }
      return _i(e, l, t, a), Di(e);
    }
    function Dn(e, t, a) {
      if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
        var l = t.lanes;
        l &= e.pendingLanes, a |= l, t.lanes = a, Do(e, a);
      }
    }
    function Oc(e, t) {
      var a = e.updateQueue, l = e.alternate;
      if (l !== null && (l = l.updateQueue, a === l)) {
        var n = null, i = null;
        if (a = a.firstBaseUpdate, a !== null) {
          do {
            var c = { lane: a.lane, tag: a.tag, payload: a.payload, callback: null, next: null };
            i === null ? n = i = c : i = i.next = c, a = a.next;
          } while (a !== null);
          i === null ? n = i = t : i = i.next = t;
        } else n = i = t;
        a = { baseState: l.baseState, firstBaseUpdate: n, lastBaseUpdate: i, shared: l.shared, callbacks: l.callbacks }, e.updateQueue = a;
        return;
      }
      e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
    }
    var kc = false;
    function Cn() {
      if (kc) {
        var e = Hl;
        if (e !== null) throw e;
      }
    }
    function wn(e, t, a, l) {
      kc = false;
      var n = e.updateQueue;
      ja = false;
      var i = n.firstBaseUpdate, c = n.lastBaseUpdate, o = n.shared.pending;
      if (o !== null) {
        n.shared.pending = null;
        var d = o, S = d.next;
        d.next = null, c === null ? i = S : c.next = S, c = d;
        var E = e.alternate;
        E !== null && (E = E.updateQueue, o = E.lastBaseUpdate, o !== c && (o === null ? E.firstBaseUpdate = S : o.next = S, E.lastBaseUpdate = d));
      }
      if (i !== null) {
        var C = n.baseState;
        c = 0, E = S = d = null, o = i;
        do {
          var z = o.lane & -536870913, N = z !== o.lane;
          if (N ? (de & z) === z : (l & z) === z) {
            z !== 0 && z === Ul && (kc = true), E !== null && (E = E.next = { lane: 0, tag: o.tag, payload: o.payload, callback: null, next: null });
            e: {
              var J = e, te = o;
              z = t;
              var Ne = a;
              switch (te.tag) {
                case 1:
                  if (J = te.payload, typeof J == "function") {
                    C = J.call(Ne, C, z);
                    break e;
                  }
                  C = J;
                  break e;
                case 3:
                  J.flags = J.flags & -65537 | 128;
                case 0:
                  if (J = te.payload, z = typeof J == "function" ? J.call(Ne, C, z) : J, z == null) break e;
                  C = U({}, C, z);
                  break e;
                case 2:
                  ja = true;
              }
            }
            z = o.callback, z !== null && (e.flags |= 64, N && (e.flags |= 8192), N = n.callbacks, N === null ? n.callbacks = [z] : N.push(z));
          } else N = { lane: z, tag: o.tag, payload: o.payload, callback: o.callback, next: null }, E === null ? (S = E = N, d = C) : E = E.next = N, c |= z;
          if (o = o.next, o === null) {
            if (o = n.shared.pending, o === null) break;
            N = o, o = N.next, N.next = null, n.lastBaseUpdate = N, n.shared.pending = null;
          }
        } while (true);
        E === null && (d = C), n.baseState = d, n.firstBaseUpdate = S, n.lastBaseUpdate = E, i === null && (n.shared.lanes = 0), Ea |= c, e.lanes = c, e.memoizedState = C;
      }
    }
    function Yf(e, t) {
      if (typeof e != "function") throw Error(f(191, e));
      e.call(t);
    }
    function Gf(e, t) {
      var a = e.callbacks;
      if (a !== null) for (e.callbacks = null, e = 0; e < a.length; e++) Yf(a[e], t);
    }
    var Bl = m(null), Zi = m(0);
    function Lf(e, t) {
      e = ra, G(Zi, e), G(Bl, t), ra = e | t.baseLanes;
    }
    function Uc() {
      G(Zi, ra), G(Bl, Bl.current);
    }
    function Hc() {
      ra = Zi.current, D(Bl), D(Zi);
    }
    var bt = m(null), wt = null;
    function Ma(e) {
      var t = e.alternate;
      G(He, He.current & 1), G(bt, e), wt === null && (t === null || Bl.current !== null || t.memoizedState !== null) && (wt = e);
    }
    function Rc(e) {
      G(He, He.current), G(bt, e), wt === null && (wt = e);
    }
    function Qf(e) {
      e.tag === 22 ? (G(He, He.current), G(bt, e), wt === null && (wt = e)) : Aa();
    }
    function Aa() {
      G(He, He.current), G(bt, bt.current);
    }
    function xt(e) {
      D(bt), wt === e && (wt = null), D(He);
    }
    var He = m(0);
    function Yi(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && (a = a.dehydrated, a === null || Ls(a) || Qs(a))) return t;
        } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    var la = 0, ce = null, Me = null, Ze = null, Gi = false, Zl = false, nl = false, Li = 0, On = 0, Yl = null, m0 = 0;
    function Oe() {
      throw Error(f(321));
    }
    function qc(e, t) {
      if (t === null) return false;
      for (var a = 0; a < t.length && a < e.length; a++) if (!gt(e[a], t[a])) return false;
      return true;
    }
    function Bc(e, t, a, l, n, i) {
      return la = i, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? Tr : es, nl = false, i = a(l, n), nl = false, Zl && (i = Vf(t, a, l, n)), Xf(e), i;
    }
    function Xf(e) {
      T.H = Hn;
      var t = Me !== null && Me.next !== null;
      if (la = 0, Ze = Me = ce = null, Gi = false, On = 0, Yl = null, t) throw Error(f(300));
      e === null || Ye || (e = e.dependencies, e !== null && Oi(e) && (Ye = true));
    }
    function Vf(e, t, a, l) {
      ce = e;
      var n = 0;
      do {
        if (Zl && (Yl = null), On = 0, Zl = false, 25 <= n) throw Error(f(301));
        if (n += 1, Ze = Me = null, e.updateQueue != null) {
          var i = e.updateQueue;
          i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
        }
        T.H = Er, i = t(a, l);
      } while (Zl);
      return i;
    }
    function y0() {
      var e = T.H, t = e.useState()[0];
      return t = typeof t.then == "function" ? kn(t) : t, e = e.useState()[0], (Me !== null ? Me.memoizedState : null) !== e && (ce.flags |= 1024), t;
    }
    function Zc() {
      var e = Li !== 0;
      return Li = 0, e;
    }
    function Yc(e, t, a) {
      t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
    }
    function Gc(e) {
      if (Gi) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        Gi = false;
      }
      la = 0, Ze = Me = ce = null, Zl = false, On = Li = 0, Yl = null;
    }
    function ut() {
      var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
      return Ze === null ? ce.memoizedState = Ze = e : Ze = Ze.next = e, Ze;
    }
    function Re() {
      if (Me === null) {
        var e = ce.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Me.next;
      var t = Ze === null ? ce.memoizedState : Ze.next;
      if (t !== null) Ze = t, Me = e;
      else {
        if (e === null) throw ce.alternate === null ? Error(f(467)) : Error(f(310));
        Me = e, e = { memoizedState: Me.memoizedState, baseState: Me.baseState, baseQueue: Me.baseQueue, queue: Me.queue, next: null }, Ze === null ? ce.memoizedState = Ze = e : Ze = Ze.next = e;
      }
      return Ze;
    }
    function Qi() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function kn(e) {
      var t = On;
      return On += 1, Yl === null && (Yl = []), e = Hf(Yl, e, t), t = ce, (Ze === null ? t.memoizedState : Ze.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? Tr : es), e;
    }
    function Xi(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return kn(e);
        if (e.$$typeof === Z) return Ie(e);
      }
      throw Error(f(438, String(e)));
    }
    function Lc(e) {
      var t = null, a = ce.updateQueue;
      if (a !== null && (t = a.memoCache), t == null) {
        var l = ce.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = { data: l.data.map(function(n) {
          return n.slice();
        }), index: 0 })));
      }
      if (t == null && (t = { data: [], index: 0 }), a === null && (a = Qi(), ce.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0) for (a = t.data[t.index] = Array(e), l = 0; l < e; l++) a[l] = mt;
      return t.index++, a;
    }
    function na(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Vi(e) {
      var t = Re();
      return Qc(t, Me, e);
    }
    function Qc(e, t, a) {
      var l = e.queue;
      if (l === null) throw Error(f(311));
      l.lastRenderedReducer = a;
      var n = e.baseQueue, i = l.pending;
      if (i !== null) {
        if (n !== null) {
          var c = n.next;
          n.next = i.next, i.next = c;
        }
        t.baseQueue = n = i, l.pending = null;
      }
      if (i = e.baseState, n === null) e.memoizedState = i;
      else {
        t = n.next;
        var o = c = null, d = null, S = t, E = false;
        do {
          var C = S.lane & -536870913;
          if (C !== S.lane ? (de & C) === C : (la & C) === C) {
            var z = S.revertLane;
            if (z === 0) d !== null && (d = d.next = { lane: 0, revertLane: 0, gesture: null, action: S.action, hasEagerState: S.hasEagerState, eagerState: S.eagerState, next: null }), C === Ul && (E = true);
            else if ((la & z) === z) {
              S = S.next, z === Ul && (E = true);
              continue;
            } else C = { lane: 0, revertLane: S.revertLane, gesture: null, action: S.action, hasEagerState: S.hasEagerState, eagerState: S.eagerState, next: null }, d === null ? (o = d = C, c = i) : d = d.next = C, ce.lanes |= z, Ea |= z;
            C = S.action, nl && a(i, C), i = S.hasEagerState ? S.eagerState : a(i, C);
          } else z = { lane: C, revertLane: S.revertLane, gesture: S.gesture, action: S.action, hasEagerState: S.hasEagerState, eagerState: S.eagerState, next: null }, d === null ? (o = d = z, c = i) : d = d.next = z, ce.lanes |= C, Ea |= C;
          S = S.next;
        } while (S !== null && S !== t);
        if (d === null ? c = i : d.next = o, !gt(i, e.memoizedState) && (Ye = true, E && (a = Hl, a !== null))) throw a;
        e.memoizedState = i, e.baseState = c, e.baseQueue = d, l.lastRenderedState = i;
      }
      return n === null && (l.lanes = 0), [e.memoizedState, l.dispatch];
    }
    function Xc(e) {
      var t = Re(), a = t.queue;
      if (a === null) throw Error(f(311));
      a.lastRenderedReducer = e;
      var l = a.dispatch, n = a.pending, i = t.memoizedState;
      if (n !== null) {
        a.pending = null;
        var c = n = n.next;
        do
          i = e(i, c.action), c = c.next;
        while (c !== n);
        gt(i, t.memoizedState) || (Ye = true), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), a.lastRenderedState = i;
      }
      return [i, l];
    }
    function Kf(e, t, a) {
      var l = ce, n = Re(), i = ye;
      if (i) {
        if (a === void 0) throw Error(f(407));
        a = a();
      } else a = t();
      var c = !gt((Me || n).memoizedState, a);
      if (c && (n.memoizedState = a, Ye = true), n = n.queue, Jc(Wf.bind(null, l, n, e), [e]), n.getSnapshot !== t || c || Ze !== null && Ze.memoizedState.tag & 1) {
        if (l.flags |= 2048, Gl(9, { destroy: void 0 }, $f.bind(null, l, n, a, t), null), Ee === null) throw Error(f(349));
        i || (la & 127) !== 0 || Jf(l, t, a);
      }
      return a;
    }
    function Jf(e, t, a) {
      e.flags |= 16384, e = { getSnapshot: t, value: a }, t = ce.updateQueue, t === null ? (t = Qi(), ce.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
    }
    function $f(e, t, a, l) {
      t.value = a, t.getSnapshot = l, Ff(t) && If(e);
    }
    function Wf(e, t, a) {
      return a(function() {
        Ff(t) && If(e);
      });
    }
    function Ff(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var a = t();
        return !gt(e, a);
      } catch (e3) {
        return true;
      }
    }
    function If(e) {
      var t = $a(e, 2);
      t !== null && ht(t, e, 2);
    }
    function Vc(e) {
      var t = ut();
      if (typeof e == "function") {
        var a = e;
        if (e = a(), nl) {
          Gt(true);
          try {
            a();
          } finally {
            Gt(false);
          }
        }
      }
      return t.memoizedState = t.baseState = e, t.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: na, lastRenderedState: e }, t;
    }
    function Pf(e, t, a, l) {
      return e.baseState = a, Qc(e, Me, typeof l == "function" ? l : na);
    }
    function v0(e, t, a, l, n) {
      if ($i(e)) throw Error(f(485));
      if (e = t.action, e !== null) {
        var i = { payload: n, action: e, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(c) {
          i.listeners.push(c);
        } };
        T.T !== null ? a(true) : i.isTransition = false, l(i), a = t.pending, a === null ? (i.next = t.pending = i, er(t, i)) : (i.next = a.next, t.pending = a.next = i);
      }
    }
    function er(e, t) {
      var a = t.action, l = t.payload, n = e.state;
      if (t.isTransition) {
        var i = T.T, c = {};
        T.T = c;
        try {
          var o = a(n, l), d = T.S;
          d !== null && d(c, o), tr(e, t, o);
        } catch (S) {
          Kc(e, t, S);
        } finally {
          i !== null && c.types !== null && (i.types = c.types), T.T = i;
        }
      } else try {
        i = a(n, l), tr(e, t, i);
      } catch (S) {
        Kc(e, t, S);
      }
    }
    function tr(e, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(l) {
        ar(e, t, l);
      }, function(l) {
        return Kc(e, t, l);
      }) : ar(e, t, a);
    }
    function ar(e, t, a) {
      t.status = "fulfilled", t.value = a, lr(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, er(e, a)));
    }
    function Kc(e, t, a) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do
          t.status = "rejected", t.reason = a, lr(t), t = t.next;
        while (t !== l);
      }
      e.action = null;
    }
    function lr(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function nr(e, t) {
      return t;
    }
    function ir(e, t) {
      if (ye) {
        var a = Ee.formState;
        if (a !== null) {
          e: {
            var l = ce;
            if (ye) {
              if (De) {
                t: {
                  for (var n = De, i = Ct; n.nodeType !== 8; ) {
                    if (!i) {
                      n = null;
                      break t;
                    }
                    if (n = Ot(n.nextSibling), n === null) {
                      n = null;
                      break t;
                    }
                  }
                  i = n.data, n = i === "F!" || i === "F" ? n : null;
                }
                if (n) {
                  De = Ot(n.nextSibling), l = n.data === "F!";
                  break e;
                }
              }
              ba(l);
            }
            l = false;
          }
          l && (t = a[0]);
        }
      }
      return a = ut(), a.memoizedState = a.baseState = t, l = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: nr, lastRenderedState: t }, a.queue = l, a = Mr.bind(null, ce, l), l.dispatch = a, l = Vc(false), i = Pc.bind(null, ce, false, l.queue), l = ut(), n = { state: t, dispatch: null, action: e, pending: null }, l.queue = n, a = v0.bind(null, ce, n, i, a), n.dispatch = a, l.memoizedState = e, [t, a, false];
    }
    function ur(e) {
      var t = Re();
      return cr(t, Me, e);
    }
    function cr(e, t, a) {
      if (t = Qc(e, t, nr)[0], e = Vi(na)[0], typeof t == "object" && t !== null && typeof t.then == "function") try {
        var l = kn(t);
      } catch (c) {
        throw c === Rl ? Hi : c;
      }
      else l = t;
      t = Re();
      var n = t.queue, i = n.dispatch;
      return a !== t.memoizedState && (ce.flags |= 2048, Gl(9, { destroy: void 0 }, g0.bind(null, n, a), null)), [l, i, e];
    }
    function g0(e, t) {
      e.action = t;
    }
    function sr(e) {
      var t = Re(), a = Me;
      if (a !== null) return cr(t, a, e);
      Re(), t = t.memoizedState, a = Re();
      var l = a.queue.dispatch;
      return a.memoizedState = e, [t, l, false];
    }
    function Gl(e, t, a, l) {
      return e = { tag: e, create: a, deps: l, inst: t, next: null }, t = ce.updateQueue, t === null && (t = Qi(), ce.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (l = a.next, a.next = e, e.next = l, t.lastEffect = e), e;
    }
    function or() {
      return Re().memoizedState;
    }
    function Ki(e, t, a, l) {
      var n = ut();
      ce.flags |= e, n.memoizedState = Gl(1 | t, { destroy: void 0 }, a, l === void 0 ? null : l);
    }
    function Ji(e, t, a, l) {
      var n = Re();
      l = l === void 0 ? null : l;
      var i = n.memoizedState.inst;
      Me !== null && l !== null && qc(l, Me.memoizedState.deps) ? n.memoizedState = Gl(t, i, a, l) : (ce.flags |= e, n.memoizedState = Gl(1 | t, i, a, l));
    }
    function fr(e, t) {
      Ki(8390656, 8, e, t);
    }
    function Jc(e, t) {
      Ji(2048, 8, e, t);
    }
    function p0(e) {
      ce.flags |= 4;
      var t = ce.updateQueue;
      if (t === null) t = Qi(), ce.updateQueue = t, t.events = [e];
      else {
        var a = t.events;
        a === null ? t.events = [e] : a.push(e);
      }
    }
    function rr(e) {
      var t = Re().memoizedState;
      return p0({ ref: t, nextImpl: e }), function() {
        if ((be & 2) !== 0) throw Error(f(440));
        return t.impl.apply(void 0, arguments);
      };
    }
    function dr(e, t) {
      return Ji(4, 2, e, t);
    }
    function hr(e, t) {
      return Ji(4, 4, e, t);
    }
    function mr(e, t) {
      if (typeof t == "function") {
        e = e();
        var a = t(e);
        return function() {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null) return e = e(), t.current = e, function() {
        t.current = null;
      };
    }
    function yr(e, t, a) {
      a = a != null ? a.concat([e]) : null, Ji(4, 4, mr.bind(null, t, e), a);
    }
    function $c() {
    }
    function vr(e, t) {
      var a = Re();
      t = t === void 0 ? null : t;
      var l = a.memoizedState;
      return t !== null && qc(t, l[1]) ? l[0] : (a.memoizedState = [e, t], e);
    }
    function gr(e, t) {
      var a = Re();
      t = t === void 0 ? null : t;
      var l = a.memoizedState;
      if (t !== null && qc(t, l[1])) return l[0];
      if (l = e(), nl) {
        Gt(true);
        try {
          e();
        } finally {
          Gt(false);
        }
      }
      return a.memoizedState = [l, t], l;
    }
    function Wc(e, t, a) {
      return a === void 0 || (la & 1073741824) !== 0 && (de & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = pd(), ce.lanes |= e, Ea |= e, a);
    }
    function pr(e, t, a, l) {
      return gt(a, t) ? a : Bl.current !== null ? (e = Wc(e, a, l), gt(e, t) || (Ye = true), e) : (la & 42) === 0 || (la & 1073741824) !== 0 && (de & 261930) === 0 ? (Ye = true, e.memoizedState = a) : (e = pd(), ce.lanes |= e, Ea |= e, t);
    }
    function br(e, t, a, l, n) {
      var i = L.p;
      L.p = i !== 0 && 8 > i ? i : 8;
      var c = T.T, o = {};
      T.T = o, Pc(e, false, t, a);
      try {
        var d = n(), S = T.S;
        if (S !== null && S(o, d), d !== null && typeof d == "object" && typeof d.then == "function") {
          var E = h0(d, l);
          Un(e, t, E, zt(e));
        } else Un(e, t, l, zt(e));
      } catch (C) {
        Un(e, t, { then: function() {
        }, status: "rejected", reason: C }, zt());
      } finally {
        L.p = i, c !== null && o.types !== null && (c.types = o.types), T.T = c;
      }
    }
    function b0() {
    }
    function Fc(e, t, a, l) {
      if (e.tag !== 5) throw Error(f(476));
      var n = xr(e).queue;
      br(e, n, t, ae, a === null ? b0 : function() {
        return jr(e), a(l);
      });
    }
    function xr(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = { memoizedState: ae, baseState: ae, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: na, lastRenderedState: ae }, next: null };
      var a = {};
      return t.next = { memoizedState: a, baseState: a, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: na, lastRenderedState: a }, next: null }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
    }
    function jr(e) {
      var t = xr(e);
      t.next === null && (t = e.alternate.memoizedState), Un(e, t.next.queue, {}, zt());
    }
    function Ic() {
      return Ie(In);
    }
    function Sr() {
      return Re().memoizedState;
    }
    function zr() {
      return Re().memoizedState;
    }
    function x0(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var a = zt();
            e = Sa(a);
            var l = za(t, e, a);
            l !== null && (ht(l, t, a), Dn(l, t, a)), t = { cache: Tc() }, e.payload = t;
            return;
        }
        t = t.return;
      }
    }
    function j0(e, t, a) {
      var l = zt();
      a = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: false, eagerState: null, next: null }, $i(e) ? Ar(t, a) : (a = vc(e, t, a, l), a !== null && (ht(a, e, l), Nr(a, t, l)));
    }
    function Mr(e, t, a) {
      var l = zt();
      Un(e, t, a, l);
    }
    function Un(e, t, a, l) {
      var n = { lane: l, revertLane: 0, gesture: null, action: a, hasEagerState: false, eagerState: null, next: null };
      if ($i(e)) Ar(t, n);
      else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
          var c = t.lastRenderedState, o = i(c, a);
          if (n.hasEagerState = true, n.eagerState = o, gt(o, c)) return _i(e, t, n, 0), Ee === null && Ei(), false;
        } catch (e3) {
        }
        if (a = vc(e, t, n, l), a !== null) return ht(a, e, l), Nr(a, t, l), true;
      }
      return false;
    }
    function Pc(e, t, a, l) {
      if (l = { lane: 2, revertLane: Cs(), gesture: null, action: l, hasEagerState: false, eagerState: null, next: null }, $i(e)) {
        if (t) throw Error(f(479));
      } else t = vc(e, a, l, 2), t !== null && ht(t, e, 2);
    }
    function $i(e) {
      var t = e.alternate;
      return e === ce || t !== null && t === ce;
    }
    function Ar(e, t) {
      Zl = Gi = true;
      var a = e.pending;
      a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
    }
    function Nr(e, t, a) {
      if ((a & 4194048) !== 0) {
        var l = t.lanes;
        l &= e.pendingLanes, a |= l, t.lanes = a, Do(e, a);
      }
    }
    var Hn = { readContext: Ie, use: Xi, useCallback: Oe, useContext: Oe, useEffect: Oe, useImperativeHandle: Oe, useLayoutEffect: Oe, useInsertionEffect: Oe, useMemo: Oe, useReducer: Oe, useRef: Oe, useState: Oe, useDebugValue: Oe, useDeferredValue: Oe, useTransition: Oe, useSyncExternalStore: Oe, useId: Oe, useHostTransitionStatus: Oe, useFormState: Oe, useActionState: Oe, useOptimistic: Oe, useMemoCache: Oe, useCacheRefresh: Oe };
    Hn.useEffectEvent = Oe;
    var Tr = { readContext: Ie, use: Xi, useCallback: function(e, t) {
      return ut().memoizedState = [e, t === void 0 ? null : t], e;
    }, useContext: Ie, useEffect: fr, useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Ki(4194308, 4, mr.bind(null, t, e), a);
    }, useLayoutEffect: function(e, t) {
      return Ki(4194308, 4, e, t);
    }, useInsertionEffect: function(e, t) {
      Ki(4, 2, e, t);
    }, useMemo: function(e, t) {
      var a = ut();
      t = t === void 0 ? null : t;
      var l = e();
      if (nl) {
        Gt(true);
        try {
          e();
        } finally {
          Gt(false);
        }
      }
      return a.memoizedState = [l, t], l;
    }, useReducer: function(e, t, a) {
      var l = ut();
      if (a !== void 0) {
        var n = a(t);
        if (nl) {
          Gt(true);
          try {
            a(t);
          } finally {
            Gt(false);
          }
        }
      } else n = t;
      return l.memoizedState = l.baseState = n, e = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: n }, l.queue = e, e = e.dispatch = j0.bind(null, ce, e), [l.memoizedState, e];
    }, useRef: function(e) {
      var t = ut();
      return e = { current: e }, t.memoizedState = e;
    }, useState: function(e) {
      e = Vc(e);
      var t = e.queue, a = Mr.bind(null, ce, t);
      return t.dispatch = a, [e.memoizedState, a];
    }, useDebugValue: $c, useDeferredValue: function(e, t) {
      var a = ut();
      return Wc(a, e, t);
    }, useTransition: function() {
      var e = Vc(false);
      return e = br.bind(null, ce, e.queue, true, false), ut().memoizedState = e, [false, e];
    }, useSyncExternalStore: function(e, t, a) {
      var l = ce, n = ut();
      if (ye) {
        if (a === void 0) throw Error(f(407));
        a = a();
      } else {
        if (a = t(), Ee === null) throw Error(f(349));
        (de & 127) !== 0 || Jf(l, t, a);
      }
      n.memoizedState = a;
      var i = { value: a, getSnapshot: t };
      return n.queue = i, fr(Wf.bind(null, l, i, e), [e]), l.flags |= 2048, Gl(9, { destroy: void 0 }, $f.bind(null, l, i, a, t), null), a;
    }, useId: function() {
      var e = ut(), t = Ee.identifierPrefix;
      if (ye) {
        var a = Xt, l = Qt;
        a = (l & ~(1 << 32 - it(l) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = Li++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else a = m0++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    }, useHostTransitionStatus: Ic, useFormState: ir, useActionState: ir, useOptimistic: function(e) {
      var t = ut();
      t.memoizedState = t.baseState = e;
      var a = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
      return t.queue = a, t = Pc.bind(null, ce, true, a), a.dispatch = t, [e, t];
    }, useMemoCache: Lc, useCacheRefresh: function() {
      return ut().memoizedState = x0.bind(null, ce);
    }, useEffectEvent: function(e) {
      var t = ut(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((be & 2) !== 0) throw Error(f(440));
        return a.impl.apply(void 0, arguments);
      };
    } }, es = { readContext: Ie, use: Xi, useCallback: vr, useContext: Ie, useEffect: Jc, useImperativeHandle: yr, useInsertionEffect: dr, useLayoutEffect: hr, useMemo: gr, useReducer: Vi, useRef: or, useState: function() {
      return Vi(na);
    }, useDebugValue: $c, useDeferredValue: function(e, t) {
      var a = Re();
      return pr(a, Me.memoizedState, e, t);
    }, useTransition: function() {
      var e = Vi(na)[0], t = Re().memoizedState;
      return [typeof e == "boolean" ? e : kn(e), t];
    }, useSyncExternalStore: Kf, useId: Sr, useHostTransitionStatus: Ic, useFormState: ur, useActionState: ur, useOptimistic: function(e, t) {
      var a = Re();
      return Pf(a, Me, e, t);
    }, useMemoCache: Lc, useCacheRefresh: zr };
    es.useEffectEvent = rr;
    var Er = { readContext: Ie, use: Xi, useCallback: vr, useContext: Ie, useEffect: Jc, useImperativeHandle: yr, useInsertionEffect: dr, useLayoutEffect: hr, useMemo: gr, useReducer: Xc, useRef: or, useState: function() {
      return Xc(na);
    }, useDebugValue: $c, useDeferredValue: function(e, t) {
      var a = Re();
      return Me === null ? Wc(a, e, t) : pr(a, Me.memoizedState, e, t);
    }, useTransition: function() {
      var e = Xc(na)[0], t = Re().memoizedState;
      return [typeof e == "boolean" ? e : kn(e), t];
    }, useSyncExternalStore: Kf, useId: Sr, useHostTransitionStatus: Ic, useFormState: sr, useActionState: sr, useOptimistic: function(e, t) {
      var a = Re();
      return Me !== null ? Pf(a, Me, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    }, useMemoCache: Lc, useCacheRefresh: zr };
    Er.useEffectEvent = rr;
    function ts(e, t, a, l) {
      t = e.memoizedState, a = a(l, t), a = a == null ? t : U({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
    }
    var as = { enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var l = zt(), n = Sa(l);
      n.payload = t, a != null && (n.callback = a), t = za(e, n, l), t !== null && (ht(t, e, l), Dn(t, e, l));
    }, enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var l = zt(), n = Sa(l);
      n.tag = 1, n.payload = t, a != null && (n.callback = a), t = za(e, n, l), t !== null && (ht(t, e, l), Dn(t, e, l));
    }, enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = zt(), l = Sa(a);
      l.tag = 2, t != null && (l.callback = t), t = za(e, l, a), t !== null && (ht(t, e, a), Dn(t, e, a));
    } };
    function _r(e, t, a, l, n, i, c) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, i, c) : t.prototype && t.prototype.isPureReactComponent ? !Sn(a, l) || !Sn(n, i) : true;
    }
    function Dr(e, t, a, l) {
      e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, l), t.state !== e && as.enqueueReplaceState(t, t.state, null);
    }
    function il(e, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var l in t) l !== "ref" && (a[l] = t[l]);
      }
      if (e = e.defaultProps) {
        a === t && (a = U({}, a));
        for (var n in e) a[n] === void 0 && (a[n] = e[n]);
      }
      return a;
    }
    function Cr(e) {
      Ti(e);
    }
    function wr(e) {
      console.error(e);
    }
    function Or(e) {
      Ti(e);
    }
    function Wi(e, t) {
      try {
        var a = e.onUncaughtError;
        a(t.value, { componentStack: t.stack });
      } catch (l) {
        setTimeout(function() {
          throw l;
        });
      }
    }
    function kr(e, t, a) {
      try {
        var l = e.onCaughtError;
        l(a.value, { componentStack: a.stack, errorBoundary: t.tag === 1 ? t.stateNode : null });
      } catch (n) {
        setTimeout(function() {
          throw n;
        });
      }
    }
    function ls(e, t, a) {
      return a = Sa(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
        Wi(e, t);
      }, a;
    }
    function Ur(e) {
      return e = Sa(e), e.tag = 3, e;
    }
    function Hr(e, t, a, l) {
      var n = a.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var i = l.value;
        e.payload = function() {
          return n(i);
        }, e.callback = function() {
          kr(t, a, l);
        };
      }
      var c = a.stateNode;
      c !== null && typeof c.componentDidCatch == "function" && (e.callback = function() {
        kr(t, a, l), typeof n != "function" && (_a === null ? _a = /* @__PURE__ */ new Set([this]) : _a.add(this));
        var o = l.stack;
        this.componentDidCatch(l.value, { componentStack: o !== null ? o : "" });
      });
    }
    function S0(e, t, a, l, n) {
      if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (t = a.alternate, t !== null && kl(t, a, n, true), a = bt.current, a !== null) {
          switch (a.tag) {
            case 31:
            case 13:
              return wt === null ? su() : a.alternate === null && ke === 0 && (ke = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === Ri ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : t.add(l), Es(e, l, n)), false;
            case 22:
              return a.flags |= 65536, l === Ri ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([l]) }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Es(e, l, n)), false;
          }
          throw Error(f(435, a.tag));
        }
        return Es(e, l, n), su(), false;
      }
      if (ye) return t = bt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, l !== Sc && (e = Error(f(422), { cause: l }), An(Et(e, a)))) : (l !== Sc && (t = Error(f(423), { cause: l }), An(Et(t, a))), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, l = Et(l, a), n = ls(e.stateNode, l, n), Oc(e, n), ke !== 4 && (ke = 2)), false;
      var i = Error(f(520), { cause: l });
      if (i = Et(i, a), Qn === null ? Qn = [i] : Qn.push(i), ke !== 4 && (ke = 2), t === null) return true;
      l = Et(l, a), a = t;
      do {
        switch (a.tag) {
          case 3:
            return a.flags |= 65536, e = n & -n, a.lanes |= e, e = ls(a.stateNode, l, e), Oc(a, e), false;
          case 1:
            if (t = a.type, i = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (_a === null || !_a.has(i)))) return a.flags |= 65536, n &= -n, a.lanes |= n, n = Ur(n), Hr(n, e, a, l), Oc(a, n), false;
        }
        a = a.return;
      } while (a !== null);
      return false;
    }
    var ns = Error(f(461)), Ye = false;
    function Pe(e, t, a, l) {
      t.child = e === null ? Zf(t, null, a, l) : ll(t, e.child, a, l);
    }
    function Rr(e, t, a, l, n) {
      a = a.render;
      var i = t.ref;
      if ("ref" in l) {
        var c = {};
        for (var o in l) o !== "ref" && (c[o] = l[o]);
      } else c = l;
      return Pa(t), l = Bc(e, t, a, c, i, n), o = Zc(), e !== null && !Ye ? (Yc(e, t, n), ia(e, t, n)) : (ye && o && xc(t), t.flags |= 1, Pe(e, t, l, n), t.child);
    }
    function qr(e, t, a, l, n) {
      if (e === null) {
        var i = a.type;
        return typeof i == "function" && !gc(i) && i.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = i, Br(e, t, i, l, n)) : (e = Ci(a.type, null, l, t, t.mode, n), e.ref = t.ref, e.return = t, t.child = e);
      }
      if (i = e.child, !ds(e, n)) {
        var c = i.memoizedProps;
        if (a = a.compare, a = a !== null ? a : Sn, a(c, l) && e.ref === t.ref) return ia(e, t, n);
      }
      return t.flags |= 1, e = Pt(i, l), e.ref = t.ref, e.return = t, t.child = e;
    }
    function Br(e, t, a, l, n) {
      if (e !== null) {
        var i = e.memoizedProps;
        if (Sn(i, l) && e.ref === t.ref) if (Ye = false, t.pendingProps = l = i, ds(e, n)) (e.flags & 131072) !== 0 && (Ye = true);
        else return t.lanes = e.lanes, ia(e, t, n);
      }
      return is(e, t, a, l, n);
    }
    function Zr(e, t, a, l) {
      var n = l.children, i = e !== null ? e.memoizedState : null;
      if (e === null && t.stateNode === null && (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), l.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
          if (i = i !== null ? i.baseLanes | a : a, e !== null) {
            for (l = t.child = e.child, n = 0; l !== null; ) n = n | l.lanes | l.childLanes, l = l.sibling;
            l = n & ~i;
          } else l = 0, t.child = null;
          return Yr(e, t, i, a, l);
        }
        if ((a & 536870912) !== 0) t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ui(t, i !== null ? i.cachePool : null), i !== null ? Lf(t, i) : Uc(), Qf(t);
        else return l = t.lanes = 536870912, Yr(e, t, i !== null ? i.baseLanes | a : a, a, l);
      } else i !== null ? (Ui(t, i.cachePool), Lf(t, i), Aa(), t.memoizedState = null) : (e !== null && Ui(t, null), Uc(), Aa());
      return Pe(e, t, n, a), t.child;
    }
    function Rn(e, t) {
      return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t.sibling;
    }
    function Yr(e, t, a, l, n) {
      var i = _c();
      return i = i === null ? null : { parent: Be._currentValue, pool: i }, t.memoizedState = { baseLanes: a, cachePool: i }, e !== null && Ui(t, null), Uc(), Qf(t), e !== null && kl(e, t, l, true), t.childLanes = n, null;
    }
    function Fi(e, t) {
      return t = Pi({ mode: t.mode, children: t.children }, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
    }
    function Gr(e, t, a) {
      return ll(t, e.child, null, a), e = Fi(t, t.pendingProps), e.flags |= 2, xt(t), t.memoizedState = null, e;
    }
    function z0(e, t, a) {
      var l = t.pendingProps, n = (t.flags & 128) !== 0;
      if (t.flags &= -129, e === null) {
        if (ye) {
          if (l.mode === "hidden") return e = Fi(t, l), t.lanes = 536870912, Rn(null, e);
          if (Rc(t), (e = De) ? (e = e1(e, Ct), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = { dehydrated: e, treeContext: ga !== null ? { id: Qt, overflow: Xt } : null, retryLane: 536870912, hydrationErrors: null }, a = Af(e), a.return = t, t.child = a, Fe = t, De = null)) : e = null, e === null) throw ba(t);
          return t.lanes = 536870912, null;
        }
        return Fi(t, l);
      }
      var i = e.memoizedState;
      if (i !== null) {
        var c = i.dehydrated;
        if (Rc(t), n) if (t.flags & 256) t.flags &= -257, t = Gr(e, t, a);
        else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
        else throw Error(f(558));
        else if (Ye || kl(e, t, a, false), n = (a & e.childLanes) !== 0, Ye || n) {
          if (l = Ee, l !== null && (c = Co(l, a), c !== 0 && c !== i.retryLane)) throw i.retryLane = c, $a(e, c), ht(l, e, c), ns;
          su(), t = Gr(e, t, a);
        } else e = i.treeContext, De = Ot(c.nextSibling), Fe = t, ye = true, pa = null, Ct = false, e !== null && Ef(t, e), t = Fi(t, l), t.flags |= 4096;
        return t;
      }
      return e = Pt(e.child, { mode: l.mode, children: l.children }), e.ref = t.ref, t.child = e, e.return = t, e;
    }
    function Ii(e, t) {
      var a = t.ref;
      if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object") throw Error(f(284));
        (e === null || e.ref !== a) && (t.flags |= 4194816);
      }
    }
    function is(e, t, a, l, n) {
      return Pa(t), a = Bc(e, t, a, l, void 0, n), l = Zc(), e !== null && !Ye ? (Yc(e, t, n), ia(e, t, n)) : (ye && l && xc(t), t.flags |= 1, Pe(e, t, a, n), t.child);
    }
    function Lr(e, t, a, l, n, i) {
      return Pa(t), t.updateQueue = null, a = Vf(t, l, a, n), Xf(e), l = Zc(), e !== null && !Ye ? (Yc(e, t, i), ia(e, t, i)) : (ye && l && xc(t), t.flags |= 1, Pe(e, t, a, i), t.child);
    }
    function Qr(e, t, a, l, n) {
      if (Pa(t), t.stateNode === null) {
        var i = Dl, c = a.contextType;
        typeof c == "object" && c !== null && (i = Ie(c)), i = new a(l, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = as, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = l, i.state = t.memoizedState, i.refs = {}, Cc(t), c = a.contextType, i.context = typeof c == "object" && c !== null ? Ie(c) : Dl, i.state = t.memoizedState, c = a.getDerivedStateFromProps, typeof c == "function" && (ts(t, a, c, l), i.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (c = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), c !== i.state && as.enqueueReplaceState(i, i.state, null), wn(t, l, i, n), Cn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = true;
      } else if (e === null) {
        i = t.stateNode;
        var o = t.memoizedProps, d = il(a, o);
        i.props = d;
        var S = i.context, E = a.contextType;
        c = Dl, typeof E == "object" && E !== null && (c = Ie(E));
        var C = a.getDerivedStateFromProps;
        E = typeof C == "function" || typeof i.getSnapshotBeforeUpdate == "function", o = t.pendingProps !== o, E || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o || S !== c) && Dr(t, i, l, c), ja = false;
        var z = t.memoizedState;
        i.state = z, wn(t, l, i, n), Cn(), S = t.memoizedState, o || z !== S || ja ? (typeof C == "function" && (ts(t, a, C, l), S = t.memoizedState), (d = ja || _r(t, a, d, l, z, S, c)) ? (E || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = S), i.props = l, i.state = S, i.context = c, l = d) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), l = false);
      } else {
        i = t.stateNode, wc(e, t), c = t.memoizedProps, E = il(a, c), i.props = E, C = t.pendingProps, z = i.context, S = a.contextType, d = Dl, typeof S == "object" && S !== null && (d = Ie(S)), o = a.getDerivedStateFromProps, (S = typeof o == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c !== C || z !== d) && Dr(t, i, l, d), ja = false, z = t.memoizedState, i.state = z, wn(t, l, i, n), Cn();
        var N = t.memoizedState;
        c !== C || z !== N || ja || e !== null && e.dependencies !== null && Oi(e.dependencies) ? (typeof o == "function" && (ts(t, a, o, l), N = t.memoizedState), (E = ja || _r(t, a, E, l, z, N, d) || e !== null && e.dependencies !== null && Oi(e.dependencies)) ? (S || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, N, d), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(l, N, d)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = N), i.props = l, i.state = N, i.context = d, l = E) : (typeof i.componentDidUpdate != "function" || c === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), l = false);
      }
      return i = l, Ii(e, t), l = (t.flags & 128) !== 0, i || l ? (i = t.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && l ? (t.child = ll(t, e.child, null, n), t.child = ll(t, null, a, n)) : Pe(e, t, a, n), t.memoizedState = i.state, e = t.child) : e = ia(e, t, n), e;
    }
    function Xr(e, t, a, l) {
      return Fa(), t.flags |= 256, Pe(e, t, a, l), t.child;
    }
    var us = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
    function cs(e) {
      return { baseLanes: e, cachePool: kf() };
    }
    function ss(e, t, a) {
      return e = e !== null ? e.childLanes & ~a : 0, t && (e |= St), e;
    }
    function Vr(e, t, a) {
      var l = t.pendingProps, n = false, i = (t.flags & 128) !== 0, c;
      if ((c = i) || (c = e !== null && e.memoizedState === null ? false : (He.current & 2) !== 0), c && (n = true, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
        if (ye) {
          if (n ? Ma(t) : Aa(), (e = De) ? (e = e1(e, Ct), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = { dehydrated: e, treeContext: ga !== null ? { id: Qt, overflow: Xt } : null, retryLane: 536870912, hydrationErrors: null }, a = Af(e), a.return = t, t.child = a, Fe = t, De = null)) : e = null, e === null) throw ba(t);
          return Qs(e) ? t.lanes = 32 : t.lanes = 536870912, null;
        }
        var o = l.children;
        return l = l.fallback, n ? (Aa(), n = t.mode, o = Pi({ mode: "hidden", children: o }, n), l = Wa(l, n, a, null), o.return = t, l.return = t, o.sibling = l, t.child = o, l = t.child, l.memoizedState = cs(a), l.childLanes = ss(e, c, a), t.memoizedState = us, Rn(null, l)) : (Ma(t), os(t, o));
      }
      var d = e.memoizedState;
      if (d !== null && (o = d.dehydrated, o !== null)) {
        if (i) t.flags & 256 ? (Ma(t), t.flags &= -257, t = fs(e, t, a)) : t.memoizedState !== null ? (Aa(), t.child = e.child, t.flags |= 128, t = null) : (Aa(), o = l.fallback, n = t.mode, l = Pi({ mode: "visible", children: l.children }, n), o = Wa(o, n, a, null), o.flags |= 2, l.return = t, o.return = t, l.sibling = o, t.child = l, ll(t, e.child, null, a), l = t.child, l.memoizedState = cs(a), l.childLanes = ss(e, c, a), t.memoizedState = us, t = Rn(null, l));
        else if (Ma(t), Qs(o)) {
          if (c = o.nextSibling && o.nextSibling.dataset, c) var S = c.dgst;
          c = S, l = Error(f(419)), l.stack = "", l.digest = c, An({ value: l, source: null, stack: null }), t = fs(e, t, a);
        } else if (Ye || kl(e, t, a, false), c = (a & e.childLanes) !== 0, Ye || c) {
          if (c = Ee, c !== null && (l = Co(c, a), l !== 0 && l !== d.retryLane)) throw d.retryLane = l, $a(e, l), ht(c, e, l), ns;
          Ls(o) || su(), t = fs(e, t, a);
        } else Ls(o) ? (t.flags |= 192, t.child = e.child, t = null) : (e = d.treeContext, De = Ot(o.nextSibling), Fe = t, ye = true, pa = null, Ct = false, e !== null && Ef(t, e), t = os(t, l.children), t.flags |= 4096);
        return t;
      }
      return n ? (Aa(), o = l.fallback, n = t.mode, d = e.child, S = d.sibling, l = Pt(d, { mode: "hidden", children: l.children }), l.subtreeFlags = d.subtreeFlags & 65011712, S !== null ? o = Pt(S, o) : (o = Wa(o, n, a, null), o.flags |= 2), o.return = t, l.return = t, l.sibling = o, t.child = l, Rn(null, l), l = t.child, o = e.child.memoizedState, o === null ? o = cs(a) : (n = o.cachePool, n !== null ? (d = Be._currentValue, n = n.parent !== d ? { parent: d, pool: d } : n) : n = kf(), o = { baseLanes: o.baseLanes | a, cachePool: n }), l.memoizedState = o, l.childLanes = ss(e, c, a), t.memoizedState = us, Rn(e.child, l)) : (Ma(t), a = e.child, e = a.sibling, a = Pt(a, { mode: "visible", children: l.children }), a.return = t, a.sibling = null, e !== null && (c = t.deletions, c === null ? (t.deletions = [e], t.flags |= 16) : c.push(e)), t.child = a, t.memoizedState = null, a);
    }
    function os(e, t) {
      return t = Pi({ mode: "visible", children: t }, e.mode), t.return = e, e.child = t;
    }
    function Pi(e, t) {
      return e = pt(22, e, null, t), e.lanes = 0, e;
    }
    function fs(e, t, a) {
      return ll(t, e.child, null, a), e = os(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
    }
    function Kr(e, t, a) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t), Ac(e.return, t, a);
    }
    function rs(e, t, a, l, n, i) {
      var c = e.memoizedState;
      c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: l, tail: a, tailMode: n, treeForkCount: i } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = l, c.tail = a, c.tailMode = n, c.treeForkCount = i);
    }
    function Jr(e, t, a) {
      var l = t.pendingProps, n = l.revealOrder, i = l.tail;
      l = l.children;
      var c = He.current, o = (c & 2) !== 0;
      if (o ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, G(He, c), Pe(e, t, l, a), l = ye ? Mn : 0, !o && e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Kr(e, a, t);
        else if (e.tag === 19) Kr(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      switch (n) {
        case "forwards":
          for (a = t.child, n = null; a !== null; ) e = a.alternate, e !== null && Yi(e) === null && (n = a), a = a.sibling;
          a = n, a === null ? (n = t.child, t.child = null) : (n = a.sibling, a.sibling = null), rs(t, false, n, a, i, l);
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, n = t.child, t.child = null; n !== null; ) {
            if (e = n.alternate, e !== null && Yi(e) === null) {
              t.child = n;
              break;
            }
            e = n.sibling, n.sibling = a, a = n, n = e;
          }
          rs(t, true, a, null, i, l);
          break;
        case "together":
          rs(t, false, null, null, void 0, l);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function ia(e, t, a) {
      if (e !== null && (t.dependencies = e.dependencies), Ea |= t.lanes, (a & t.childLanes) === 0) if (e !== null) {
        if (kl(e, t, a, false), (a & t.childLanes) === 0) return null;
      } else return null;
      if (e !== null && t.child !== e.child) throw Error(f(153));
      if (t.child !== null) {
        for (e = t.child, a = Pt(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; ) e = e.sibling, a = a.sibling = Pt(e, e.pendingProps), a.return = t;
        a.sibling = null;
      }
      return t.child;
    }
    function ds(e, t) {
      return (e.lanes & t) !== 0 ? true : (e = e.dependencies, !!(e !== null && Oi(e)));
    }
    function M0(e, t, a) {
      switch (t.tag) {
        case 3:
          Le(t, t.stateNode.containerInfo), xa(t, Be, e.memoizedState.cache), Fa();
          break;
        case 27:
        case 5:
          nt(t);
          break;
        case 4:
          Le(t, t.stateNode.containerInfo);
          break;
        case 10:
          xa(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return t.flags |= 128, Rc(t), null;
          break;
        case 13:
          var l = t.memoizedState;
          if (l !== null) return l.dehydrated !== null ? (Ma(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Vr(e, t, a) : (Ma(t), e = ia(e, t, a), e !== null ? e.sibling : null);
          Ma(t);
          break;
        case 19:
          var n = (e.flags & 128) !== 0;
          if (l = (a & t.childLanes) !== 0, l || (kl(e, t, a, false), l = (a & t.childLanes) !== 0), n) {
            if (l) return Jr(e, t, a);
            t.flags |= 128;
          }
          if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), G(He, He.current), l) break;
          return null;
        case 22:
          return t.lanes = 0, Zr(e, t, a, t.pendingProps);
        case 24:
          xa(t, Be, e.memoizedState.cache);
      }
      return ia(e, t, a);
    }
    function $r(e, t, a) {
      if (e !== null) if (e.memoizedProps !== t.pendingProps) Ye = true;
      else {
        if (!ds(e, a) && (t.flags & 128) === 0) return Ye = false, M0(e, t, a);
        Ye = (e.flags & 131072) !== 0;
      }
      else Ye = false, ye && (t.flags & 1048576) !== 0 && Tf(t, Mn, t.index);
      switch (t.lanes = 0, t.tag) {
        case 16:
          e: {
            var l = t.pendingProps;
            if (e = tl(t.elementType), t.type = e, typeof e == "function") gc(e) ? (l = il(e, l), t.tag = 1, t = Qr(null, t, e, l, a)) : (t.tag = 0, t = is(null, t, e, l, a));
            else {
              if (e != null) {
                var n = e.$$typeof;
                if (n === H) {
                  t.tag = 11, t = Rr(null, t, e, l, a);
                  break e;
                } else if (n === ee) {
                  t.tag = 14, t = qr(null, t, e, l, a);
                  break e;
                }
              }
              throw t = yt(e) || e, Error(f(306, t, ""));
            }
          }
          return t;
        case 0:
          return is(e, t, t.type, t.pendingProps, a);
        case 1:
          return l = t.type, n = il(l, t.pendingProps), Qr(e, t, l, n, a);
        case 3:
          e: {
            if (Le(t, t.stateNode.containerInfo), e === null) throw Error(f(387));
            l = t.pendingProps;
            var i = t.memoizedState;
            n = i.element, wc(e, t), wn(t, l, null, a);
            var c = t.memoizedState;
            if (l = c.cache, xa(t, Be, l), l !== i.cache && Nc(t, [Be], a, true), Cn(), l = c.element, i.isDehydrated) if (i = { element: l, isDehydrated: false, cache: c.cache }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Xr(e, t, l, a);
              break e;
            } else if (l !== n) {
              n = Et(Error(f(424)), t), An(n), t = Xr(e, t, l, a);
              break e;
            } else for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, De = Ot(e.firstChild), Fe = t, ye = true, pa = null, Ct = true, a = Zf(t, null, l, a), t.child = a; a; ) a.flags = a.flags & -3 | 4096, a = a.sibling;
            else {
              if (Fa(), l === n) {
                t = ia(e, t, a);
                break e;
              }
              Pe(e, t, l, a);
            }
            t = t.child;
          }
          return t;
        case 26:
          return Ii(e, t), e === null ? (a = u1(t.type, null, t.pendingProps, null)) ? t.memoizedState = a : ye || (a = t.type, e = t.pendingProps, l = yu(W.current).createElement(a), l[We] = t, l[ct] = e, et(l, a, e), Je(l), t.stateNode = l) : t.memoizedState = u1(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
        case 27:
          return nt(t), e === null && ye && (l = t.stateNode = l1(t.type, t.pendingProps, W.current), Fe = t, Ct = true, n = De, Oa(t.type) ? (Xs = n, De = Ot(l.firstChild)) : De = n), Pe(e, t, t.pendingProps.children, a), Ii(e, t), e === null && (t.flags |= 4194304), t.child;
        case 5:
          return e === null && ye && ((n = l = De) && (l = e2(l, t.type, t.pendingProps, Ct), l !== null ? (t.stateNode = l, Fe = t, De = Ot(l.firstChild), Ct = false, n = true) : n = false), n || ba(t)), nt(t), n = t.type, i = t.pendingProps, c = e !== null ? e.memoizedProps : null, l = i.children, Zs(n, i) ? l = null : c !== null && Zs(n, c) && (t.flags |= 32), t.memoizedState !== null && (n = Bc(e, t, y0, null, null, a), In._currentValue = n), Ii(e, t), Pe(e, t, l, a), t.child;
        case 6:
          return e === null && ye && ((e = a = De) && (a = t2(a, t.pendingProps, Ct), a !== null ? (t.stateNode = a, Fe = t, De = null, e = true) : e = false), e || ba(t)), null;
        case 13:
          return Vr(e, t, a);
        case 4:
          return Le(t, t.stateNode.containerInfo), l = t.pendingProps, e === null ? t.child = ll(t, null, l, a) : Pe(e, t, l, a), t.child;
        case 11:
          return Rr(e, t, t.type, t.pendingProps, a);
        case 7:
          return Pe(e, t, t.pendingProps, a), t.child;
        case 8:
          return Pe(e, t, t.pendingProps.children, a), t.child;
        case 12:
          return Pe(e, t, t.pendingProps.children, a), t.child;
        case 10:
          return l = t.pendingProps, xa(t, t.type, l.value), Pe(e, t, l.children, a), t.child;
        case 9:
          return n = t.type._context, l = t.pendingProps.children, Pa(t), n = Ie(n), l = l(n), t.flags |= 1, Pe(e, t, l, a), t.child;
        case 14:
          return qr(e, t, t.type, t.pendingProps, a);
        case 15:
          return Br(e, t, t.type, t.pendingProps, a);
        case 19:
          return Jr(e, t, a);
        case 31:
          return z0(e, t, a);
        case 22:
          return Zr(e, t, a, t.pendingProps);
        case 24:
          return Pa(t), l = Ie(Be), e === null ? (n = _c(), n === null && (n = Ee, i = Tc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= a), n = i), t.memoizedState = { parent: l, cache: n }, Cc(t), xa(t, Be, n)) : ((e.lanes & a) !== 0 && (wc(e, t), wn(t, null, null, a), Cn()), n = e.memoizedState, i = t.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), xa(t, Be, l)) : (l = i.cache, xa(t, Be, l), l !== n.cache && Nc(t, [Be], a, true))), Pe(e, t, t.pendingProps.children, a), t.child;
        case 29:
          throw t.pendingProps;
      }
      throw Error(f(156, t.tag));
    }
    function ua(e) {
      e.flags |= 4;
    }
    function hs(e, t, a, l, n) {
      if ((t = (e.mode & 32) !== 0) && (t = false), t) {
        if (e.flags |= 16777216, (n & 335544128) === n) if (e.stateNode.complete) e.flags |= 8192;
        else if (Sd()) e.flags |= 8192;
        else throw al = Ri, Dc;
      } else e.flags &= -16777217;
    }
    function Wr(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0) e.flags &= -16777217;
      else if (e.flags |= 16777216, !r1(t)) if (Sd()) e.flags |= 8192;
      else throw al = Ri, Dc;
    }
    function eu(e, t) {
      t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Eo() : 536870912, e.lanes |= t, Vl |= t);
    }
    function qn(e, t) {
      if (!ye) switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; ) t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var l = null; a !== null; ) a.alternate !== null && (l = a), a = a.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null;
      }
    }
    function Ce(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, a = 0, l = 0;
      if (t) for (var n = e.child; n !== null; ) a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 65011712, l |= n.flags & 65011712, n.return = e, n = n.sibling;
      else for (n = e.child; n !== null; ) a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = e, n = n.sibling;
      return e.subtreeFlags |= l, e.childLanes = a, t;
    }
    function A0(e, t, a) {
      var l = t.pendingProps;
      switch (jc(t), t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return Ce(t), null;
        case 1:
          return Ce(t), null;
        case 3:
          return a = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), aa(Be), _e(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Ol(t) ? ua(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, zc())), Ce(t), null;
        case 26:
          var n = t.type, i = t.memoizedState;
          return e === null ? (ua(t), i !== null ? (Ce(t), Wr(t, i)) : (Ce(t), hs(t, n, null, l, a))) : i ? i !== e.memoizedState ? (ua(t), Ce(t), Wr(t, i)) : (Ce(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && ua(t), Ce(t), hs(t, n, e, l, a)), null;
        case 27:
          if (hl(t), a = W.current, n = t.type, e !== null && t.stateNode != null) e.memoizedProps !== l && ua(t);
          else {
            if (!l) {
              if (t.stateNode === null) throw Error(f(166));
              return Ce(t), null;
            }
            e = K.current, Ol(t) ? _f(t) : (e = l1(n, l, a), t.stateNode = e, ua(t));
          }
          return Ce(t), null;
        case 5:
          if (hl(t), n = t.type, e !== null && t.stateNode != null) e.memoizedProps !== l && ua(t);
          else {
            if (!l) {
              if (t.stateNode === null) throw Error(f(166));
              return Ce(t), null;
            }
            if (i = K.current, Ol(t)) _f(t);
            else {
              var c = yu(W.current);
              switch (i) {
                case 1:
                  i = c.createElementNS("http://www.w3.org/2000/svg", n);
                  break;
                case 2:
                  i = c.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                  break;
                default:
                  switch (n) {
                    case "svg":
                      i = c.createElementNS("http://www.w3.org/2000/svg", n);
                      break;
                    case "math":
                      i = c.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                      break;
                    case "script":
                      i = c.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(i.firstChild);
                      break;
                    case "select":
                      i = typeof l.is == "string" ? c.createElement("select", { is: l.is }) : c.createElement("select"), l.multiple ? i.multiple = true : l.size && (i.size = l.size);
                      break;
                    default:
                      i = typeof l.is == "string" ? c.createElement(n, { is: l.is }) : c.createElement(n);
                  }
              }
              i[We] = t, i[ct] = l;
              e: for (c = t.child; c !== null; ) {
                if (c.tag === 5 || c.tag === 6) i.appendChild(c.stateNode);
                else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                  c.child.return = c, c = c.child;
                  continue;
                }
                if (c === t) break e;
                for (; c.sibling === null; ) {
                  if (c.return === null || c.return === t) break e;
                  c = c.return;
                }
                c.sibling.return = c.return, c = c.sibling;
              }
              t.stateNode = i;
              e: switch (et(i, n, l), n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break e;
                case "img":
                  l = true;
                  break e;
                default:
                  l = false;
              }
              l && ua(t);
            }
          }
          return Ce(t), hs(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a), null;
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== l && ua(t);
          else {
            if (typeof l != "string" && t.stateNode === null) throw Error(f(166));
            if (e = W.current, Ol(t)) {
              if (e = t.stateNode, a = t.memoizedProps, l = null, n = Fe, n !== null) switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
              e[We] = t, e = !!(e.nodeValue === a || l !== null && l.suppressHydrationWarning === true || Vd(e.nodeValue, a)), e || ba(t, true);
            } else e = yu(e).createTextNode(l), e[We] = t, t.stateNode = e;
          }
          return Ce(t), null;
        case 31:
          if (a = t.memoizedState, e === null || e.memoizedState !== null) {
            if (l = Ol(t), a !== null) {
              if (e === null) {
                if (!l) throw Error(f(318));
                if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(557));
                e[We] = t;
              } else Fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
              Ce(t), e = false;
            } else a = zc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = true;
            if (!e) return t.flags & 256 ? (xt(t), t) : (xt(t), null);
            if ((t.flags & 128) !== 0) throw Error(f(558));
          }
          return Ce(t), null;
        case 13:
          if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (n = Ol(t), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!n) throw Error(f(318));
                if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
                n[We] = t;
              } else Fa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
              Ce(t), n = false;
            } else n = zc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = true;
            if (!n) return t.flags & 256 ? (xt(t), t) : (xt(t), null);
          }
          return xt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = l !== null, e = e !== null && e.memoizedState !== null, a && (l = t.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== n && (l.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), eu(t, t.updateQueue), Ce(t), null);
        case 4:
          return _e(), e === null && Us(t.stateNode.containerInfo), Ce(t), null;
        case 10:
          return aa(t.type), Ce(t), null;
        case 19:
          if (D(He), l = t.memoizedState, l === null) return Ce(t), null;
          if (n = (t.flags & 128) !== 0, i = l.rendering, i === null) if (n) qn(l, false);
          else {
            if (ke !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
              if (i = Yi(e), i !== null) {
                for (t.flags |= 128, qn(l, false), e = i.updateQueue, t.updateQueue = e, eu(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; ) Mf(a, e), a = a.sibling;
                return G(He, He.current & 1 | 2), ye && ea(t, l.treeForkCount), t.child;
              }
              e = e.sibling;
            }
            l.tail !== null && Xe() > iu && (t.flags |= 128, n = true, qn(l, false), t.lanes = 4194304);
          }
          else {
            if (!n) if (e = Yi(i), e !== null) {
              if (t.flags |= 128, n = true, e = e.updateQueue, t.updateQueue = e, eu(t, e), qn(l, true), l.tail === null && l.tailMode === "hidden" && !i.alternate && !ye) return Ce(t), null;
            } else 2 * Xe() - l.renderingStartTime > iu && a !== 536870912 && (t.flags |= 128, n = true, qn(l, false), t.lanes = 4194304);
            l.isBackwards ? (i.sibling = t.child, t.child = i) : (e = l.last, e !== null ? e.sibling = i : t.child = i, l.last = i);
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Xe(), e.sibling = null, a = He.current, G(He, n ? a & 1 | 2 : a & 1), ye && ea(t, l.treeForkCount), e) : (Ce(t), null);
        case 22:
        case 23:
          return xt(t), Hc(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ce(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ce(t), a = t.updateQueue, a !== null && eu(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== a && (t.flags |= 2048), e !== null && D(el), null;
        case 24:
          return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), aa(Be), Ce(t), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(f(156, t.tag));
    }
    function N0(e, t) {
      switch (jc(t), t.tag) {
        case 1:
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
          return aa(Be), _e(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5:
          return hl(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if (xt(t), t.alternate === null) throw Error(f(340));
            Fa();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 13:
          if (xt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
            if (t.alternate === null) throw Error(f(340));
            Fa();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
          return D(He), null;
        case 4:
          return _e(), null;
        case 10:
          return aa(t.type), null;
        case 22:
        case 23:
          return xt(t), Hc(), e !== null && D(el), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 24:
          return aa(Be), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Fr(e, t) {
      switch (jc(t), t.tag) {
        case 3:
          aa(Be), _e();
          break;
        case 26:
        case 27:
        case 5:
          hl(t);
          break;
        case 4:
          _e();
          break;
        case 31:
          t.memoizedState !== null && xt(t);
          break;
        case 13:
          xt(t);
          break;
        case 19:
          D(He);
          break;
        case 10:
          aa(t.type);
          break;
        case 22:
        case 23:
          xt(t), Hc(), e !== null && D(el);
          break;
        case 24:
          aa(Be);
      }
    }
    function Bn(e, t) {
      try {
        var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
        if (l !== null) {
          var n = l.next;
          a = n;
          do {
            if ((a.tag & e) === e) {
              l = void 0;
              var i = a.create, c = a.inst;
              l = i(), c.destroy = l;
            }
            a = a.next;
          } while (a !== n);
        }
      } catch (o) {
        ze(t, t.return, o);
      }
    }
    function Na(e, t, a) {
      try {
        var l = t.updateQueue, n = l !== null ? l.lastEffect : null;
        if (n !== null) {
          var i = n.next;
          l = i;
          do {
            if ((l.tag & e) === e) {
              var c = l.inst, o = c.destroy;
              if (o !== void 0) {
                c.destroy = void 0, n = t;
                var d = a, S = o;
                try {
                  S();
                } catch (E) {
                  ze(n, d, E);
                }
              }
            }
            l = l.next;
          } while (l !== i);
        }
      } catch (E) {
        ze(t, t.return, E);
      }
    }
    function Ir(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var a = e.stateNode;
        try {
          Gf(t, a);
        } catch (l) {
          ze(e, e.return, l);
        }
      }
    }
    function Pr(e, t, a) {
      a.props = il(e.type, e.memoizedProps), a.state = e.memoizedState;
      try {
        a.componentWillUnmount();
      } catch (l) {
        ze(e, t, l);
      }
    }
    function Zn(e, t) {
      try {
        var a = e.ref;
        if (a !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var l = e.stateNode;
              break;
            case 30:
              l = e.stateNode;
              break;
            default:
              l = e.stateNode;
          }
          typeof a == "function" ? e.refCleanup = a(l) : a.current = l;
        }
      } catch (n) {
        ze(e, t, n);
      }
    }
    function Vt(e, t) {
      var a = e.ref, l = e.refCleanup;
      if (a !== null) if (typeof l == "function") try {
        l();
      } catch (n) {
        ze(e, t, n);
      } finally {
        e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
      }
      else if (typeof a == "function") try {
        a(null);
      } catch (n) {
        ze(e, t, n);
      }
      else a.current = null;
    }
    function ed(e) {
      var t = e.type, a = e.memoizedProps, l = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            a.autoFocus && l.focus();
            break e;
          case "img":
            a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
        }
      } catch (n) {
        ze(e, e.return, n);
      }
    }
    function ms(e, t, a) {
      try {
        var l = e.stateNode;
        J0(l, e.type, a, t), l[ct] = t;
      } catch (n) {
        ze(e, e.return, n);
      }
    }
    function td(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Oa(e.type) || e.tag === 4;
    }
    function ys(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || td(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Oa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function vs(e, t, a) {
      var l = e.tag;
      if (l === 5 || l === 6) e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ft));
      else if (l !== 4 && (l === 27 && Oa(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null)) for (vs(e, t, a), e = e.sibling; e !== null; ) vs(e, t, a), e = e.sibling;
    }
    function tu(e, t, a) {
      var l = e.tag;
      if (l === 5 || l === 6) e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
      else if (l !== 4 && (l === 27 && Oa(e.type) && (a = e.stateNode), e = e.child, e !== null)) for (tu(e, t, a), e = e.sibling; e !== null; ) tu(e, t, a), e = e.sibling;
    }
    function ad(e) {
      var t = e.stateNode, a = e.memoizedProps;
      try {
        for (var l = e.type, n = t.attributes; n.length; ) t.removeAttributeNode(n[0]);
        et(t, l, a), t[We] = e, t[ct] = a;
      } catch (i) {
        ze(e, e.return, i);
      }
    }
    var ca = false, Ge = false, gs = false, ld = typeof WeakSet == "function" ? WeakSet : Set, $e = null;
    function T0(e, t) {
      if (e = e.containerInfo, qs = Su, e = yf(e), fc(e)) {
        if ("selectionStart" in e) var a = { start: e.selectionStart, end: e.selectionEnd };
        else e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var n = l.anchorOffset, i = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch (e3) {
              a = null;
              break e;
            }
            var c = 0, o = -1, d = -1, S = 0, E = 0, C = e, z = null;
            t: for (; ; ) {
              for (var N; C !== a || n !== 0 && C.nodeType !== 3 || (o = c + n), C !== i || l !== 0 && C.nodeType !== 3 || (d = c + l), C.nodeType === 3 && (c += C.nodeValue.length), (N = C.firstChild) !== null; ) z = C, C = N;
              for (; ; ) {
                if (C === e) break t;
                if (z === a && ++S === n && (o = c), z === i && ++E === l && (d = c), (N = C.nextSibling) !== null) break;
                C = z, z = C.parentNode;
              }
              C = N;
            }
            a = o === -1 || d === -1 ? null : { start: o, end: d };
          } else a = null;
        }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (Bs = { focusedElem: e, selectionRange: a }, Su = false, $e = t; $e !== null; ) if (t = $e, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, $e = e;
      else for (; $e !== null; ) {
        switch (t = $e, i = t.alternate, e = t.flags, t.tag) {
          case 0:
            if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null)) for (a = 0; a < e.length; a++) n = e[a], n.ref.impl = n.nextImpl;
            break;
          case 11:
          case 15:
            break;
          case 1:
            if ((e & 1024) !== 0 && i !== null) {
              e = void 0, a = t, n = i.memoizedProps, i = i.memoizedState, l = a.stateNode;
              try {
                var J = il(a.type, n);
                e = l.getSnapshotBeforeUpdate(J, i), l.__reactInternalSnapshotBeforeUpdate = e;
              } catch (te) {
                ze(a, a.return, te);
              }
            }
            break;
          case 3:
            if ((e & 1024) !== 0) {
              if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9) Gs(e);
              else if (a === 1) switch (e.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Gs(e);
                  break;
                default:
                  e.textContent = "";
              }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          default:
            if ((e & 1024) !== 0) throw Error(f(163));
        }
        if (e = t.sibling, e !== null) {
          e.return = t.return, $e = e;
          break;
        }
        $e = t.return;
      }
    }
    function nd(e, t, a) {
      var l = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          oa(e, a), l & 4 && Bn(5, a);
          break;
        case 1:
          if (oa(e, a), l & 4) if (e = a.stateNode, t === null) try {
            e.componentDidMount();
          } catch (c) {
            ze(a, a.return, c);
          }
          else {
            var n = il(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (c) {
              ze(a, a.return, c);
            }
          }
          l & 64 && Ir(a), l & 512 && Zn(a, a.return);
          break;
        case 3:
          if (oa(e, a), l & 64 && (e = a.updateQueue, e !== null)) {
            if (t = null, a.child !== null) switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
            try {
              Gf(e, t);
            } catch (c) {
              ze(a, a.return, c);
            }
          }
          break;
        case 27:
          t === null && l & 4 && ad(a);
        case 26:
        case 5:
          oa(e, a), t === null && l & 4 && ed(a), l & 512 && Zn(a, a.return);
          break;
        case 12:
          oa(e, a);
          break;
        case 31:
          oa(e, a), l & 4 && cd(e, a);
          break;
        case 13:
          oa(e, a), l & 4 && sd(e, a), l & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = H0.bind(null, a), a2(e, a))));
          break;
        case 22:
          if (l = a.memoizedState !== null || ca, !l) {
            t = t !== null && t.memoizedState !== null || Ge, n = ca;
            var i = Ge;
            ca = l, (Ge = t) && !i ? fa(e, a, (a.subtreeFlags & 8772) !== 0) : oa(e, a), ca = n, Ge = i;
          }
          break;
        case 30:
          break;
        default:
          oa(e, a);
      }
    }
    function id(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, id(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ku(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    var we = null, ot = false;
    function sa(e, t, a) {
      for (a = a.child; a !== null; ) ud(e, t, a), a = a.sibling;
    }
    function ud(e, t, a) {
      if (at && typeof at.onCommitFiberUnmount == "function") try {
        at.onCommitFiberUnmount(La, a);
      } catch (e3) {
      }
      switch (a.tag) {
        case 26:
          Ge || Vt(a, t), sa(e, t, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
          break;
        case 27:
          Ge || Vt(a, t);
          var l = we, n = ot;
          Oa(a.type) && (we = a.stateNode, ot = false), sa(e, t, a), $n(a.stateNode), we = l, ot = n;
          break;
        case 5:
          Ge || Vt(a, t);
        case 6:
          if (l = we, n = ot, we = null, sa(e, t, a), we = l, ot = n, we !== null) if (ot) try {
            (we.nodeType === 9 ? we.body : we.nodeName === "HTML" ? we.ownerDocument.body : we).removeChild(a.stateNode);
          } catch (i) {
            ze(a, t, i);
          }
          else try {
            we.removeChild(a.stateNode);
          } catch (i) {
            ze(a, t, i);
          }
          break;
        case 18:
          we !== null && (ot ? (e = we, Id(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, a.stateNode), en(e)) : Id(we, a.stateNode));
          break;
        case 4:
          l = we, n = ot, we = a.stateNode.containerInfo, ot = true, sa(e, t, a), we = l, ot = n;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Na(2, a, t), Ge || Na(4, a, t), sa(e, t, a);
          break;
        case 1:
          Ge || (Vt(a, t), l = a.stateNode, typeof l.componentWillUnmount == "function" && Pr(a, t, l)), sa(e, t, a);
          break;
        case 21:
          sa(e, t, a);
          break;
        case 22:
          Ge = (l = Ge) || a.memoizedState !== null, sa(e, t, a), Ge = l;
          break;
        default:
          sa(e, t, a);
      }
    }
    function cd(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          en(e);
        } catch (a) {
          ze(t, t.return, a);
        }
      }
    }
    function sd(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
        en(e);
      } catch (a) {
        ze(t, t.return, a);
      }
    }
    function E0(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new ld()), t;
        case 22:
          return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ld()), t;
        default:
          throw Error(f(435, e.tag));
      }
    }
    function au(e, t) {
      var a = E0(e);
      t.forEach(function(l) {
        if (!a.has(l)) {
          a.add(l);
          var n = R0.bind(null, e, l);
          l.then(n, n);
        }
      });
    }
    function ft(e, t) {
      var a = t.deletions;
      if (a !== null) for (var l = 0; l < a.length; l++) {
        var n = a[l], i = e, c = t, o = c;
        e: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Oa(o.type)) {
                we = o.stateNode, ot = false;
                break e;
              }
              break;
            case 5:
              we = o.stateNode, ot = false;
              break e;
            case 3:
            case 4:
              we = o.stateNode.containerInfo, ot = true;
              break e;
          }
          o = o.return;
        }
        if (we === null) throw Error(f(160));
        ud(i, c, n), we = null, ot = false, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
      if (t.subtreeFlags & 13886) for (t = t.child; t !== null; ) od(t, e), t = t.sibling;
    }
    var Ht = null;
    function od(e, t) {
      var a = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ft(t, e), rt(e), l & 4 && (Na(3, e, e.return), Bn(3, e), Na(5, e, e.return));
          break;
        case 1:
          ft(t, e), rt(e), l & 512 && (Ge || a === null || Vt(a, a.return)), l & 64 && ca && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
          break;
        case 26:
          var n = Ht;
          if (ft(t, e), rt(e), l & 512 && (Ge || a === null || Vt(a, a.return)), l & 4) {
            var i = a !== null ? a.memoizedState : null;
            if (l = e.memoizedState, a === null) if (l === null) if (e.stateNode === null) {
              e: {
                l = e.type, a = e.memoizedProps, n = n.ownerDocument || n;
                t: switch (l) {
                  case "title":
                    i = n.getElementsByTagName("title")[0], (!i || i[hn] || i[We] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = n.createElement(l), n.head.insertBefore(i, n.querySelector("head > title"))), et(i, l, a), i[We] = e, Je(i), l = i;
                    break e;
                  case "link":
                    var c = o1("link", "href", n).get(l + (a.href || ""));
                    if (c) {
                      for (var o = 0; o < c.length; o++) if (i = c[o], i.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && i.getAttribute("rel") === (a.rel == null ? null : a.rel) && i.getAttribute("title") === (a.title == null ? null : a.title) && i.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                        c.splice(o, 1);
                        break t;
                      }
                    }
                    i = n.createElement(l), et(i, l, a), n.head.appendChild(i);
                    break;
                  case "meta":
                    if (c = o1("meta", "content", n).get(l + (a.content || ""))) {
                      for (o = 0; o < c.length; o++) if (i = c[o], i.getAttribute("content") === (a.content == null ? null : "" + a.content) && i.getAttribute("name") === (a.name == null ? null : a.name) && i.getAttribute("property") === (a.property == null ? null : a.property) && i.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && i.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                        c.splice(o, 1);
                        break t;
                      }
                    }
                    i = n.createElement(l), et(i, l, a), n.head.appendChild(i);
                    break;
                  default:
                    throw Error(f(468, l));
                }
                i[We] = e, Je(i), l = i;
              }
              e.stateNode = l;
            } else f1(n, e.type, e.stateNode);
            else e.stateNode = s1(n, l, e.memoizedProps);
            else i !== l ? (i === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : i.count--, l === null ? f1(n, e.type, e.stateNode) : s1(n, l, e.memoizedProps)) : l === null && e.stateNode !== null && ms(e, e.memoizedProps, a.memoizedProps);
          }
          break;
        case 27:
          ft(t, e), rt(e), l & 512 && (Ge || a === null || Vt(a, a.return)), a !== null && l & 4 && ms(e, e.memoizedProps, a.memoizedProps);
          break;
        case 5:
          if (ft(t, e), rt(e), l & 512 && (Ge || a === null || Vt(a, a.return)), e.flags & 32) {
            n = e.stateNode;
            try {
              zl(n, "");
            } catch (J) {
              ze(e, e.return, J);
            }
          }
          l & 4 && e.stateNode != null && (n = e.memoizedProps, ms(e, n, a !== null ? a.memoizedProps : n)), l & 1024 && (gs = true);
          break;
        case 6:
          if (ft(t, e), rt(e), l & 4) {
            if (e.stateNode === null) throw Error(f(162));
            l = e.memoizedProps, a = e.stateNode;
            try {
              a.nodeValue = l;
            } catch (J) {
              ze(e, e.return, J);
            }
          }
          break;
        case 3:
          if (pu = null, n = Ht, Ht = vu(t.containerInfo), ft(t, e), Ht = n, rt(e), l & 4 && a !== null && a.memoizedState.isDehydrated) try {
            en(t.containerInfo);
          } catch (J) {
            ze(e, e.return, J);
          }
          gs && (gs = false, fd(e));
          break;
        case 4:
          l = Ht, Ht = vu(e.stateNode.containerInfo), ft(t, e), rt(e), Ht = l;
          break;
        case 12:
          ft(t, e), rt(e);
          break;
        case 31:
          ft(t, e), rt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, au(e, l)));
          break;
        case 13:
          ft(t, e), rt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (nu = Xe()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, au(e, l)));
          break;
        case 22:
          n = e.memoizedState !== null;
          var d = a !== null && a.memoizedState !== null, S = ca, E = Ge;
          if (ca = S || n, Ge = E || d, ft(t, e), Ge = E, ca = S, rt(e), l & 8192) e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (a === null || d || ca || Ge || ul(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                d = a = t;
                try {
                  if (i = d.stateNode, n) c = i.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none";
                  else {
                    o = d.stateNode;
                    var C = d.memoizedProps.style, z = C != null && C.hasOwnProperty("display") ? C.display : null;
                    o.style.display = z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (J) {
                  ze(d, d.return, J);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                d = t;
                try {
                  d.stateNode.nodeValue = n ? "" : d.memoizedProps;
                } catch (J) {
                  ze(d, d.return, J);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                d = t;
                try {
                  var N = d.stateNode;
                  n ? Pd(N, true) : Pd(d.stateNode, false);
                } catch (J) {
                  ze(d, d.return, J);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
          l & 4 && (l = e.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, au(e, a))));
          break;
        case 19:
          ft(t, e), rt(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, au(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          ft(t, e), rt(e);
      }
    }
    function rt(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var a, l = e.return; l !== null; ) {
            if (td(l)) {
              a = l;
              break;
            }
            l = l.return;
          }
          if (a == null) throw Error(f(160));
          switch (a.tag) {
            case 27:
              var n = a.stateNode, i = ys(e);
              tu(e, i, n);
              break;
            case 5:
              var c = a.stateNode;
              a.flags & 32 && (zl(c, ""), a.flags &= -33);
              var o = ys(e);
              tu(e, o, c);
              break;
            case 3:
            case 4:
              var d = a.stateNode.containerInfo, S = ys(e);
              vs(e, S, d);
              break;
            default:
              throw Error(f(161));
          }
        } catch (E) {
          ze(e, e.return, E);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function fd(e) {
      if (e.subtreeFlags & 1024) for (e = e.child; e !== null; ) {
        var t = e;
        fd(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
    }
    function oa(e, t) {
      if (t.subtreeFlags & 8772) for (t = t.child; t !== null; ) nd(e, t.alternate, t), t = t.sibling;
    }
    function ul(e) {
      for (e = e.child; e !== null; ) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Na(4, t, t.return), ul(t);
            break;
          case 1:
            Vt(t, t.return);
            var a = t.stateNode;
            typeof a.componentWillUnmount == "function" && Pr(t, t.return, a), ul(t);
            break;
          case 27:
            $n(t.stateNode);
          case 26:
          case 5:
            Vt(t, t.return), ul(t);
            break;
          case 22:
            t.memoizedState === null && ul(t);
            break;
          case 30:
            ul(t);
            break;
          default:
            ul(t);
        }
        e = e.sibling;
      }
    }
    function fa(e, t, a) {
      for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
        var l = t.alternate, n = e, i = t, c = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            fa(n, i, a), Bn(4, i);
            break;
          case 1:
            if (fa(n, i, a), l = i, n = l.stateNode, typeof n.componentDidMount == "function") try {
              n.componentDidMount();
            } catch (S) {
              ze(l, l.return, S);
            }
            if (l = i, n = l.updateQueue, n !== null) {
              var o = l.stateNode;
              try {
                var d = n.shared.hiddenCallbacks;
                if (d !== null) for (n.shared.hiddenCallbacks = null, n = 0; n < d.length; n++) Yf(d[n], o);
              } catch (S) {
                ze(l, l.return, S);
              }
            }
            a && c & 64 && Ir(i), Zn(i, i.return);
            break;
          case 27:
            ad(i);
          case 26:
          case 5:
            fa(n, i, a), a && l === null && c & 4 && ed(i), Zn(i, i.return);
            break;
          case 12:
            fa(n, i, a);
            break;
          case 31:
            fa(n, i, a), a && c & 4 && cd(n, i);
            break;
          case 13:
            fa(n, i, a), a && c & 4 && sd(n, i);
            break;
          case 22:
            i.memoizedState === null && fa(n, i, a), Zn(i, i.return);
            break;
          case 30:
            break;
          default:
            fa(n, i, a);
        }
        t = t.sibling;
      }
    }
    function ps(e, t) {
      var a = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Nn(a));
    }
    function bs(e, t) {
      e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Nn(e));
    }
    function Rt(e, t, a, l) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) rd(e, t, a, l), t = t.sibling;
    }
    function rd(e, t, a, l) {
      var n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Rt(e, t, a, l), n & 2048 && Bn(9, t);
          break;
        case 1:
          Rt(e, t, a, l);
          break;
        case 3:
          Rt(e, t, a, l), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Nn(e)));
          break;
        case 12:
          if (n & 2048) {
            Rt(e, t, a, l), e = t.stateNode;
            try {
              var i = t.memoizedProps, c = i.id, o = i.onPostCommit;
              typeof o == "function" && o(c, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
            } catch (d) {
              ze(t, t.return, d);
            }
          } else Rt(e, t, a, l);
          break;
        case 31:
          Rt(e, t, a, l);
          break;
        case 13:
          Rt(e, t, a, l);
          break;
        case 23:
          break;
        case 22:
          i = t.stateNode, c = t.alternate, t.memoizedState !== null ? i._visibility & 2 ? Rt(e, t, a, l) : Yn(e, t) : i._visibility & 2 ? Rt(e, t, a, l) : (i._visibility |= 2, Ll(e, t, a, l, (t.subtreeFlags & 10256) !== 0 || false)), n & 2048 && ps(c, t);
          break;
        case 24:
          Rt(e, t, a, l), n & 2048 && bs(t.alternate, t);
          break;
        default:
          Rt(e, t, a, l);
      }
    }
    function Ll(e, t, a, l, n) {
      for (n = n && ((t.subtreeFlags & 10256) !== 0 || false), t = t.child; t !== null; ) {
        var i = e, c = t, o = a, d = l, S = c.flags;
        switch (c.tag) {
          case 0:
          case 11:
          case 15:
            Ll(i, c, o, d, n), Bn(8, c);
            break;
          case 23:
            break;
          case 22:
            var E = c.stateNode;
            c.memoizedState !== null ? E._visibility & 2 ? Ll(i, c, o, d, n) : Yn(i, c) : (E._visibility |= 2, Ll(i, c, o, d, n)), n && S & 2048 && ps(c.alternate, c);
            break;
          case 24:
            Ll(i, c, o, d, n), n && S & 2048 && bs(c.alternate, c);
            break;
          default:
            Ll(i, c, o, d, n);
        }
        t = t.sibling;
      }
    }
    function Yn(e, t) {
      if (t.subtreeFlags & 10256) for (t = t.child; t !== null; ) {
        var a = e, l = t, n = l.flags;
        switch (l.tag) {
          case 22:
            Yn(a, l), n & 2048 && ps(l.alternate, l);
            break;
          case 24:
            Yn(a, l), n & 2048 && bs(l.alternate, l);
            break;
          default:
            Yn(a, l);
        }
        t = t.sibling;
      }
    }
    var Gn = 8192;
    function Ql(e, t, a) {
      if (e.subtreeFlags & Gn) for (e = e.child; e !== null; ) dd(e, t, a), e = e.sibling;
    }
    function dd(e, t, a) {
      switch (e.tag) {
        case 26:
          Ql(e, t, a), e.flags & Gn && e.memoizedState !== null && m2(a, Ht, e.memoizedState, e.memoizedProps);
          break;
        case 5:
          Ql(e, t, a);
          break;
        case 3:
        case 4:
          var l = Ht;
          Ht = vu(e.stateNode.containerInfo), Ql(e, t, a), Ht = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Gn, Gn = 16777216, Ql(e, t, a), Gn = l) : Ql(e, t, a));
          break;
        default:
          Ql(e, t, a);
      }
    }
    function hd(e) {
      var t = e.alternate;
      if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do
          t = e.sibling, e.sibling = null, e = t;
        while (e !== null);
      }
    }
    function Ln(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null) for (var a = 0; a < t.length; a++) {
          var l = t[a];
          $e = l, yd(l, e);
        }
        hd(e);
      }
      if (e.subtreeFlags & 10256) for (e = e.child; e !== null; ) md(e), e = e.sibling;
    }
    function md(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Ln(e), e.flags & 2048 && Na(9, e, e.return);
          break;
        case 3:
          Ln(e);
          break;
        case 12:
          Ln(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, lu(e)) : Ln(e);
          break;
        default:
          Ln(e);
      }
    }
    function lu(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null) for (var a = 0; a < t.length; a++) {
          var l = t[a];
          $e = l, yd(l, e);
        }
        hd(e);
      }
      for (e = e.child; e !== null; ) {
        switch (t = e, t.tag) {
          case 0:
          case 11:
          case 15:
            Na(8, t, t.return), lu(t);
            break;
          case 22:
            a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, lu(t));
            break;
          default:
            lu(t);
        }
        e = e.sibling;
      }
    }
    function yd(e, t) {
      for (; $e !== null; ) {
        var a = $e;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            Na(8, a, t);
            break;
          case 23:
          case 22:
            if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
              var l = a.memoizedState.cachePool.pool;
              l != null && l.refCount++;
            }
            break;
          case 24:
            Nn(a.memoizedState.cache);
        }
        if (l = a.child, l !== null) l.return = a, $e = l;
        else e: for (a = e; $e !== null; ) {
          l = $e;
          var n = l.sibling, i = l.return;
          if (id(l), l === a) {
            $e = null;
            break e;
          }
          if (n !== null) {
            n.return = i, $e = n;
            break e;
          }
          $e = i;
        }
      }
    }
    var _0 = { getCacheForType: function(e) {
      var t = Ie(Be), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    }, cacheSignal: function() {
      return Ie(Be).controller.signal;
    } }, D0 = typeof WeakMap == "function" ? WeakMap : Map, be = 0, Ee = null, fe = null, de = 0, Se = 0, jt = null, Ta = false, Xl = false, xs = false, ra = 0, ke = 0, Ea = 0, cl = 0, js = 0, St = 0, Vl = 0, Qn = null, dt = null, Ss = false, nu = 0, vd = 0, iu = 1 / 0, uu = null, _a = null, Ve = 0, Da = null, Kl = null, da = 0, zs = 0, Ms = null, gd = null, Xn = 0, As = null;
    function zt() {
      return (be & 2) !== 0 && de !== 0 ? de & -de : T.T !== null ? Cs() : wo();
    }
    function pd() {
      if (St === 0) if ((de & 536870912) === 0 || ye) {
        var e = $t;
        $t <<= 1, ($t & 3932160) === 0 && ($t = 262144), St = e;
      } else St = 536870912;
      return e = bt.current, e !== null && (e.flags |= 32), St;
    }
    function ht(e, t, a) {
      (e === Ee && (Se === 2 || Se === 9) || e.cancelPendingCommit !== null) && (Jl(e, 0), Ca(e, de, St, false)), dn(e, a), ((be & 2) === 0 || e !== Ee) && (e === Ee && ((be & 2) === 0 && (cl |= a), ke === 4 && Ca(e, de, St, false)), Kt(e));
    }
    function bd(e, t, a) {
      if ((be & 6) !== 0) throw Error(f(327));
      var l = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || rn(e, t), n = l ? O0(e, t) : Ts(e, t, true), i = l;
      do {
        if (n === 0) {
          Xl && !l && Ca(e, t, 0, false);
          break;
        } else {
          if (a = e.current.alternate, i && !C0(a)) {
            n = Ts(e, t, false), i = false;
            continue;
          }
          if (n === 2) {
            if (i = t, e.errorRecoveryDisabledLanes & i) var c = 0;
            else c = e.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
            if (c !== 0) {
              t = c;
              e: {
                var o = e;
                n = Qn;
                var d = o.current.memoizedState.isDehydrated;
                if (d && (Jl(o, c).flags |= 256), c = Ts(o, c, false), c !== 2) {
                  if (xs && !d) {
                    o.errorRecoveryDisabledLanes |= i, cl |= i, n = 4;
                    break e;
                  }
                  i = dt, dt = n, i !== null && (dt === null ? dt = i : dt.push.apply(dt, i));
                }
                n = c;
              }
              if (i = false, n !== 2) continue;
            }
          }
          if (n === 1) {
            Jl(e, 0), Ca(e, t, 0, true);
            break;
          }
          e: {
            switch (l = e, i = n, i) {
              case 0:
              case 1:
                throw Error(f(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                Ca(l, t, St, !Ta);
                break e;
              case 2:
                dt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(f(329));
            }
            if ((t & 62914560) === t && (n = nu + 300 - Xe(), 10 < n)) {
              if (Ca(l, t, St, !Ta), vi(l, 0, true) !== 0) break e;
              da = t, l.timeoutHandle = Wd(xd.bind(null, l, a, dt, uu, Ss, t, St, cl, Vl, Ta, i, "Throttled", -0, 0), n);
              break e;
            }
            xd(l, a, dt, uu, Ss, t, St, cl, Vl, Ta, i, null, -0, 0);
          }
        }
        break;
      } while (true);
      Kt(e);
    }
    function xd(e, t, a, l, n, i, c, o, d, S, E, C, z, N) {
      if (e.timeoutHandle = -1, C = t.subtreeFlags, C & 8192 || (C & 16785408) === 16785408) {
        C = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: Ft }, dd(t, i, C);
        var J = (i & 62914560) === i ? nu - Xe() : (i & 4194048) === i ? vd - Xe() : 0;
        if (J = y2(C, J), J !== null) {
          da = i, e.cancelPendingCommit = J(Ed.bind(null, e, t, i, a, l, n, c, o, d, E, C, null, z, N)), Ca(e, i, c, !S);
          return;
        }
      }
      Ed(e, t, i, a, l, n, c, o, d);
    }
    function C0(e) {
      for (var t = e; ; ) {
        var a = t.tag;
        if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null))) for (var l = 0; l < a.length; l++) {
          var n = a[l], i = n.getSnapshot;
          n = n.value;
          try {
            if (!gt(i(), n)) return false;
          } catch (e3) {
            return false;
          }
        }
        if (a = t.child, t.subtreeFlags & 16384 && a !== null) a.return = t, t = a;
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return true;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      }
      return true;
    }
    function Ca(e, t, a, l) {
      t &= ~js, t &= ~cl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
      for (var n = t; 0 < n; ) {
        var i = 31 - it(n), c = 1 << i;
        l[i] = -1, n &= ~c;
      }
      a !== 0 && _o(e, a, t);
    }
    function cu() {
      return (be & 6) === 0 ? (Vn(0), false) : true;
    }
    function Ns() {
      if (fe !== null) {
        if (Se === 0) var e = fe.return;
        else e = fe, ta = Ia = null, Gc(e), ql = null, En = 0, e = fe;
        for (; e !== null; ) Fr(e.alternate, e), e = e.return;
        fe = null;
      }
    }
    function Jl(e, t) {
      var a = e.timeoutHandle;
      a !== -1 && (e.timeoutHandle = -1, F0(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), da = 0, Ns(), Ee = e, fe = a = Pt(e.current, null), de = t, Se = 0, jt = null, Ta = false, Xl = rn(e, t), xs = false, Vl = St = js = cl = Ea = ke = 0, dt = Qn = null, Ss = false, (t & 8) !== 0 && (t |= t & 32);
      var l = e.entangledLanes;
      if (l !== 0) for (e = e.entanglements, l &= t; 0 < l; ) {
        var n = 31 - it(l), i = 1 << n;
        t |= e[n], l &= ~i;
      }
      return ra = t, Ei(), a;
    }
    function jd(e, t) {
      ce = null, T.H = Hn, t === Rl || t === Hi ? (t = Rf(), Se = 3) : t === Dc ? (t = Rf(), Se = 4) : Se = t === ns ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, jt = t, fe === null && (ke = 1, Wi(e, Et(t, e.current)));
    }
    function Sd() {
      var e = bt.current;
      return e === null ? true : (de & 4194048) === de ? wt === null : (de & 62914560) === de || (de & 536870912) !== 0 ? e === wt : false;
    }
    function zd() {
      var e = T.H;
      return T.H = Hn, e === null ? Hn : e;
    }
    function Md() {
      var e = T.A;
      return T.A = _0, e;
    }
    function su() {
      ke = 4, Ta || (de & 4194048) !== de && bt.current !== null || (Xl = true), (Ea & 134217727) === 0 && (cl & 134217727) === 0 || Ee === null || Ca(Ee, de, St, false);
    }
    function Ts(e, t, a) {
      var l = be;
      be |= 2;
      var n = zd(), i = Md();
      (Ee !== e || de !== t) && (uu = null, Jl(e, t)), t = false;
      var c = ke;
      e: do
        try {
          if (Se !== 0 && fe !== null) {
            var o = fe, d = jt;
            switch (Se) {
              case 8:
                Ns(), c = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                bt.current === null && (t = true);
                var S = Se;
                if (Se = 0, jt = null, $l(e, o, d, S), a && Xl) {
                  c = 0;
                  break e;
                }
                break;
              default:
                S = Se, Se = 0, jt = null, $l(e, o, d, S);
            }
          }
          w0(), c = ke;
          break;
        } catch (E) {
          jd(e, E);
        }
      while (true);
      return t && e.shellSuspendCounter++, ta = Ia = null, be = l, T.H = n, T.A = i, fe === null && (Ee = null, de = 0, Ei()), c;
    }
    function w0() {
      for (; fe !== null; ) Ad(fe);
    }
    function O0(e, t) {
      var a = be;
      be |= 2;
      var l = zd(), n = Md();
      Ee !== e || de !== t ? (uu = null, iu = Xe() + 500, Jl(e, t)) : Xl = rn(e, t);
      e: do
        try {
          if (Se !== 0 && fe !== null) {
            t = fe;
            var i = jt;
            t: switch (Se) {
              case 1:
                Se = 0, jt = null, $l(e, t, i, 1);
                break;
              case 2:
              case 9:
                if (Uf(i)) {
                  Se = 0, jt = null, Nd(t);
                  break;
                }
                t = function() {
                  Se !== 2 && Se !== 9 || Ee !== e || (Se = 7), Kt(e);
                }, i.then(t, t);
                break e;
              case 3:
                Se = 7;
                break e;
              case 4:
                Se = 5;
                break e;
              case 7:
                Uf(i) ? (Se = 0, jt = null, Nd(t)) : (Se = 0, jt = null, $l(e, t, i, 7));
                break;
              case 5:
                var c = null;
                switch (fe.tag) {
                  case 26:
                    c = fe.memoizedState;
                  case 5:
                  case 27:
                    var o = fe;
                    if (c ? r1(c) : o.stateNode.complete) {
                      Se = 0, jt = null;
                      var d = o.sibling;
                      if (d !== null) fe = d;
                      else {
                        var S = o.return;
                        S !== null ? (fe = S, ou(S)) : fe = null;
                      }
                      break t;
                    }
                }
                Se = 0, jt = null, $l(e, t, i, 5);
                break;
              case 6:
                Se = 0, jt = null, $l(e, t, i, 6);
                break;
              case 8:
                Ns(), ke = 6;
                break e;
              default:
                throw Error(f(462));
            }
          }
          k0();
          break;
        } catch (E) {
          jd(e, E);
        }
      while (true);
      return ta = Ia = null, T.H = l, T.A = n, be = a, fe !== null ? 0 : (Ee = null, de = 0, Ei(), ke);
    }
    function k0() {
      for (; fe !== null && !mi(); ) Ad(fe);
    }
    function Ad(e) {
      var t = $r(e.alternate, e, ra);
      e.memoizedProps = e.pendingProps, t === null ? ou(e) : fe = t;
    }
    function Nd(e) {
      var t = e, a = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Lr(a, t, t.pendingProps, t.type, void 0, de);
          break;
        case 11:
          t = Lr(a, t, t.pendingProps, t.type.render, t.ref, de);
          break;
        case 5:
          Gc(t);
        default:
          Fr(a, t), t = fe = Mf(t, ra), t = $r(a, t, ra);
      }
      e.memoizedProps = e.pendingProps, t === null ? ou(e) : fe = t;
    }
    function $l(e, t, a, l) {
      ta = Ia = null, Gc(t), ql = null, En = 0;
      var n = t.return;
      try {
        if (S0(e, n, t, a, de)) {
          ke = 1, Wi(e, Et(a, e.current)), fe = null;
          return;
        }
      } catch (i) {
        if (n !== null) throw fe = n, i;
        ke = 1, Wi(e, Et(a, e.current)), fe = null;
        return;
      }
      t.flags & 32768 ? (ye || l === 1 ? e = true : Xl || (de & 536870912) !== 0 ? e = false : (Ta = e = true, (l === 2 || l === 9 || l === 3 || l === 6) && (l = bt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Td(t, e)) : ou(t);
    }
    function ou(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          Td(t, Ta);
          return;
        }
        e = t.return;
        var a = A0(t.alternate, t, ra);
        if (a !== null) {
          fe = a;
          return;
        }
        if (t = t.sibling, t !== null) {
          fe = t;
          return;
        }
        fe = t = e;
      } while (t !== null);
      ke === 0 && (ke = 5);
    }
    function Td(e, t) {
      do {
        var a = N0(e.alternate, e);
        if (a !== null) {
          a.flags &= 32767, fe = a;
          return;
        }
        if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
          fe = e;
          return;
        }
        fe = e = a;
      } while (e !== null);
      ke = 6, fe = null;
    }
    function Ed(e, t, a, l, n, i, c, o, d) {
      e.cancelPendingCommit = null;
      do
        fu();
      while (Ve !== 0);
      if ((be & 6) !== 0) throw Error(f(327));
      if (t !== null) {
        if (t === e.current) throw Error(f(177));
        if (i = t.lanes | t.childLanes, i |= yc, hm(e, a, i, c, o, d), e === Ee && (fe = Ee = null, de = 0), Kl = t, Da = e, da = a, zs = i, Ms = n, gd = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, q0(yl, function() {
          return Od(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
          l = T.T, T.T = null, n = L.p, L.p = 2, c = be, be |= 4;
          try {
            T0(e, t, a);
          } finally {
            be = c, L.p = n, T.T = l;
          }
        }
        Ve = 1, _d(), Dd(), Cd();
      }
    }
    function _d() {
      if (Ve === 1) {
        Ve = 0;
        var e = Da, t = Kl, a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
          a = T.T, T.T = null;
          var l = L.p;
          L.p = 2;
          var n = be;
          be |= 4;
          try {
            od(t, e);
            var i = Bs, c = yf(e.containerInfo), o = i.focusedElem, d = i.selectionRange;
            if (c !== o && o && o.ownerDocument && mf(o.ownerDocument.documentElement, o)) {
              if (d !== null && fc(o)) {
                var S = d.start, E = d.end;
                if (E === void 0 && (E = S), "selectionStart" in o) o.selectionStart = S, o.selectionEnd = Math.min(E, o.value.length);
                else {
                  var C = o.ownerDocument || document, z = C && C.defaultView || window;
                  if (z.getSelection) {
                    var N = z.getSelection(), J = o.textContent.length, te = Math.min(d.start, J), Ne = d.end === void 0 ? te : Math.min(d.end, J);
                    !N.extend && te > Ne && (c = Ne, Ne = te, te = c);
                    var p = hf(o, te), h = hf(o, Ne);
                    if (p && h && (N.rangeCount !== 1 || N.anchorNode !== p.node || N.anchorOffset !== p.offset || N.focusNode !== h.node || N.focusOffset !== h.offset)) {
                      var j = C.createRange();
                      j.setStart(p.node, p.offset), N.removeAllRanges(), te > Ne ? (N.addRange(j), N.extend(h.node, h.offset)) : (j.setEnd(h.node, h.offset), N.addRange(j));
                    }
                  }
                }
              }
              for (C = [], N = o; N = N.parentNode; ) N.nodeType === 1 && C.push({ element: N, left: N.scrollLeft, top: N.scrollTop });
              for (typeof o.focus == "function" && o.focus(), o = 0; o < C.length; o++) {
                var _ = C[o];
                _.element.scrollLeft = _.left, _.element.scrollTop = _.top;
              }
            }
            Su = !!qs, Bs = qs = null;
          } finally {
            be = n, L.p = l, T.T = a;
          }
        }
        e.current = t, Ve = 2;
      }
    }
    function Dd() {
      if (Ve === 2) {
        Ve = 0;
        var e = Da, t = Kl, a = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || a) {
          a = T.T, T.T = null;
          var l = L.p;
          L.p = 2;
          var n = be;
          be |= 4;
          try {
            nd(e, t.alternate, t);
          } finally {
            be = n, L.p = l, T.T = a;
          }
        }
        Ve = 3;
      }
    }
    function Cd() {
      if (Ve === 4 || Ve === 3) {
        Ve = 0, Qe();
        var e = Da, t = Kl, a = da, l = gd;
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Ve = 5 : (Ve = 0, Kl = Da = null, wd(e, e.pendingLanes));
        var n = e.pendingLanes;
        if (n === 0 && (_a = null), Xu(a), t = t.stateNode, at && typeof at.onCommitFiberRoot == "function") try {
          at.onCommitFiberRoot(La, t, void 0, (t.current.flags & 128) === 128);
        } catch (e3) {
        }
        if (l !== null) {
          t = T.T, n = L.p, L.p = 2, T.T = null;
          try {
            for (var i = e.onRecoverableError, c = 0; c < l.length; c++) {
              var o = l[c];
              i(o.value, { componentStack: o.stack });
            }
          } finally {
            T.T = t, L.p = n;
          }
        }
        (da & 3) !== 0 && fu(), Kt(e), n = e.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? e === As ? Xn++ : (Xn = 0, As = e) : Xn = 0, Vn(0);
      }
    }
    function wd(e, t) {
      (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Nn(t)));
    }
    function fu() {
      return _d(), Dd(), Cd(), Od();
    }
    function Od() {
      if (Ve !== 5) return false;
      var e = Da, t = zs;
      zs = 0;
      var a = Xu(da), l = T.T, n = L.p;
      try {
        L.p = 32 > a ? 32 : a, T.T = null, a = Ms, Ms = null;
        var i = Da, c = da;
        if (Ve = 0, Kl = Da = null, da = 0, (be & 6) !== 0) throw Error(f(331));
        var o = be;
        if (be |= 4, md(i.current), rd(i, i.current, c, a), be = o, Vn(0, false), at && typeof at.onPostCommitFiberRoot == "function") try {
          at.onPostCommitFiberRoot(La, i);
        } catch (e3) {
        }
        return true;
      } finally {
        L.p = n, T.T = l, wd(e, t);
      }
    }
    function kd(e, t, a) {
      t = Et(a, t), t = ls(e.stateNode, t, 2), e = za(e, t, 2), e !== null && (dn(e, 2), Kt(e));
    }
    function ze(e, t, a) {
      if (e.tag === 3) kd(e, e, a);
      else for (; t !== null; ) {
        if (t.tag === 3) {
          kd(t, e, a);
          break;
        } else if (t.tag === 1) {
          var l = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (_a === null || !_a.has(l))) {
            e = Et(a, e), a = Ur(2), l = za(t, a, 2), l !== null && (Hr(a, l, t, e), dn(l, 2), Kt(l));
            break;
          }
        }
        t = t.return;
      }
    }
    function Es(e, t, a) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new D0();
        var n = /* @__PURE__ */ new Set();
        l.set(t, n);
      } else n = l.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(t, n));
      n.has(a) || (xs = true, n.add(a), e = U0.bind(null, e, t, a), t.then(e, e));
    }
    function U0(e, t, a) {
      var l = e.pingCache;
      l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, Ee === e && (de & a) === a && (ke === 4 || ke === 3 && (de & 62914560) === de && 300 > Xe() - nu ? (be & 2) === 0 && Jl(e, 0) : js |= a, Vl === de && (Vl = 0)), Kt(e);
    }
    function Ud(e, t) {
      t === 0 && (t = Eo()), e = $a(e, t), e !== null && (dn(e, t), Kt(e));
    }
    function H0(e) {
      var t = e.memoizedState, a = 0;
      t !== null && (a = t.retryLane), Ud(e, a);
    }
    function R0(e, t) {
      var a = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var l = e.stateNode, n = e.memoizedState;
          n !== null && (a = n.retryLane);
          break;
        case 19:
          l = e.stateNode;
          break;
        case 22:
          l = e.stateNode._retryCache;
          break;
        default:
          throw Error(f(314));
      }
      l !== null && l.delete(t), Ud(e, a);
    }
    function q0(e, t) {
      return sn(e, t);
    }
    var ru = null, Wl = null, _s = false, du = false, Ds = false, wa = 0;
    function Kt(e) {
      e !== Wl && e.next === null && (Wl === null ? ru = Wl = e : Wl = Wl.next = e), du = true, _s || (_s = true, Z0());
    }
    function Vn(e, t) {
      if (!Ds && du) {
        Ds = true;
        do
          for (var a = false, l = ru; l !== null; ) {
            if (e !== 0) {
              var n = l.pendingLanes;
              if (n === 0) var i = 0;
              else {
                var c = l.suspendedLanes, o = l.pingedLanes;
                i = (1 << 31 - it(42 | e) + 1) - 1, i &= n & ~(c & ~o), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
              }
              i !== 0 && (a = true, Bd(l, i));
            } else i = de, i = vi(l, l === Ee ? i : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (i & 3) === 0 || rn(l, i) || (a = true, Bd(l, i));
            l = l.next;
          }
        while (a);
        Ds = false;
      }
    }
    function B0() {
      Hd();
    }
    function Hd() {
      du = _s = false;
      var e = 0;
      wa !== 0 && W0() && (e = wa);
      for (var t = Xe(), a = null, l = ru; l !== null; ) {
        var n = l.next, i = Rd(l, t);
        i === 0 ? (l.next = null, a === null ? ru = n : a.next = n, n === null && (Wl = a)) : (a = l, (e !== 0 || (i & 3) !== 0) && (du = true)), l = n;
      }
      Ve !== 0 && Ve !== 5 || Vn(e), wa !== 0 && (wa = 0);
    }
    function Rd(e, t) {
      for (var a = e.suspendedLanes, l = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
        var c = 31 - it(i), o = 1 << c, d = n[c];
        d === -1 ? ((o & a) === 0 || (o & l) !== 0) && (n[c] = dm(o, t)) : d <= t && (e.expiredLanes |= o), i &= ~o;
      }
      if (t = Ee, a = de, a = vi(e, e === t ? a : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l = e.callbackNode, a === 0 || e === t && (Se === 2 || Se === 9) || e.cancelPendingCommit !== null) return l !== null && l !== null && on(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((a & 3) === 0 || rn(e, a)) {
        if (t = a & -a, t === e.callbackPriority) return t;
        switch (l !== null && on(l), Xu(a)) {
          case 2:
          case 8:
            a = Yt;
            break;
          case 32:
            a = yl;
            break;
          case 268435456:
            a = yi;
            break;
          default:
            a = yl;
        }
        return l = qd.bind(null, e), a = sn(a, l), e.callbackPriority = t, e.callbackNode = a, t;
      }
      return l !== null && l !== null && on(l), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function qd(e, t) {
      if (Ve !== 0 && Ve !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
      var a = e.callbackNode;
      if (fu() && e.callbackNode !== a) return null;
      var l = de;
      return l = vi(e, e === Ee ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l === 0 ? null : (bd(e, l, t), Rd(e, Xe()), e.callbackNode != null && e.callbackNode === a ? qd.bind(null, e) : null);
    }
    function Bd(e, t) {
      if (fu()) return null;
      bd(e, t, true);
    }
    function Z0() {
      I0(function() {
        (be & 6) !== 0 ? sn(Ga, B0) : Hd();
      });
    }
    function Cs() {
      if (wa === 0) {
        var e = Ul;
        e === 0 && (e = qe, qe <<= 1, (qe & 261888) === 0 && (qe = 256)), wa = e;
      }
      return wa;
    }
    function Zd(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : xi("" + e);
    }
    function Yd(e, t) {
      var a = t.ownerDocument.createElement("input");
      return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
    }
    function Y0(e, t, a, l, n) {
      if (t === "submit" && a && a.stateNode === n) {
        var i = Zd((n[ct] || null).action), c = l.submitter;
        c && (t = (t = c[ct] || null) ? Zd(t.formAction) : c.getAttribute("formAction"), t !== null && (i = t, c = null));
        var o = new Mi("action", "action", null, l, n);
        e.push({ event: o, listeners: [{ instance: null, listener: function() {
          if (l.defaultPrevented) {
            if (wa !== 0) {
              var d = c ? Yd(n, c) : new FormData(n);
              Fc(a, { pending: true, data: d, method: n.method, action: i }, null, d);
            }
          } else typeof i == "function" && (o.preventDefault(), d = c ? Yd(n, c) : new FormData(n), Fc(a, { pending: true, data: d, method: n.method, action: i }, i, d));
        }, currentTarget: n }] });
      }
    }
    for (var ws = 0; ws < mc.length; ws++) {
      var Os = mc[ws], G0 = Os.toLowerCase(), L0 = Os[0].toUpperCase() + Os.slice(1);
      Ut(G0, "on" + L0);
    }
    Ut(pf, "onAnimationEnd"), Ut(bf, "onAnimationIteration"), Ut(xf, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(i0, "onTransitionRun"), Ut(u0, "onTransitionStart"), Ut(c0, "onTransitionCancel"), Ut(jf, "onTransitionEnd"), jl("onMouseEnter", ["mouseout", "mouseover"]), jl("onMouseLeave", ["mouseout", "mouseover"]), jl("onPointerEnter", ["pointerout", "pointerover"]), jl("onPointerLeave", ["pointerout", "pointerover"]), Xa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Xa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Xa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Xa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Xa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Xa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Kn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Q0 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Kn));
    function Gd(e, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < e.length; a++) {
        var l = e[a], n = l.event;
        l = l.listeners;
        e: {
          var i = void 0;
          if (t) for (var c = l.length - 1; 0 <= c; c--) {
            var o = l[c], d = o.instance, S = o.currentTarget;
            if (o = o.listener, d !== i && n.isPropagationStopped()) break e;
            i = o, n.currentTarget = S;
            try {
              i(n);
            } catch (E) {
              Ti(E);
            }
            n.currentTarget = null, i = d;
          }
          else for (c = 0; c < l.length; c++) {
            if (o = l[c], d = o.instance, S = o.currentTarget, o = o.listener, d !== i && n.isPropagationStopped()) break e;
            i = o, n.currentTarget = S;
            try {
              i(n);
            } catch (E) {
              Ti(E);
            }
            n.currentTarget = null, i = d;
          }
        }
      }
    }
    function re(e, t) {
      var a = t[Vu];
      a === void 0 && (a = t[Vu] = /* @__PURE__ */ new Set());
      var l = e + "__bubble";
      a.has(l) || (Ld(t, e, 2, false), a.add(l));
    }
    function ks(e, t, a) {
      var l = 0;
      t && (l |= 4), Ld(a, e, l, t);
    }
    var hu = "_reactListening" + Math.random().toString(36).slice(2);
    function Us(e) {
      if (!e[hu]) {
        e[hu] = true, Uo.forEach(function(a) {
          a !== "selectionchange" && (Q0.has(a) || ks(a, false, e), ks(a, true, e));
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[hu] || (t[hu] = true, ks("selectionchange", false, t));
      }
    }
    function Ld(e, t, a, l) {
      switch (p1(t)) {
        case 2:
          var n = p2;
          break;
        case 8:
          n = b2;
          break;
        default:
          n = Ws;
      }
      a = n.bind(null, t, a, e), n = void 0, !tc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = true), l ? n !== void 0 ? e.addEventListener(t, a, { capture: true, passive: n }) : e.addEventListener(t, a, true) : n !== void 0 ? e.addEventListener(t, a, { passive: n }) : e.addEventListener(t, a, false);
    }
    function Hs(e, t, a, l, n) {
      var i = l;
      if ((t & 1) === 0 && (t & 2) === 0 && l !== null) e: for (; ; ) {
        if (l === null) return;
        var c = l.tag;
        if (c === 3 || c === 4) {
          var o = l.stateNode.containerInfo;
          if (o === n) break;
          if (c === 4) for (c = l.return; c !== null; ) {
            var d = c.tag;
            if ((d === 3 || d === 4) && c.stateNode.containerInfo === n) return;
            c = c.return;
          }
          for (; o !== null; ) {
            if (c = pl(o), c === null) return;
            if (d = c.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              l = i = c;
              continue e;
            }
            o = o.parentNode;
          }
        }
        l = l.return;
      }
      Ko(function() {
        var S = i, E = Pu(a), C = [];
        e: {
          var z = Sf.get(e);
          if (z !== void 0) {
            var N = Mi, J = e;
            switch (e) {
              case "keypress":
                if (Si(a) === 0) break e;
              case "keydown":
              case "keyup":
                N = Rm;
                break;
              case "focusin":
                J = "focus", N = ic;
                break;
              case "focusout":
                J = "blur", N = ic;
                break;
              case "beforeblur":
              case "afterblur":
                N = ic;
                break;
              case "click":
                if (a.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                N = Wo;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                N = Am;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                N = Zm;
                break;
              case pf:
              case bf:
              case xf:
                N = Em;
                break;
              case jf:
                N = Gm;
                break;
              case "scroll":
              case "scrollend":
                N = zm;
                break;
              case "wheel":
                N = Qm;
                break;
              case "copy":
              case "cut":
              case "paste":
                N = Dm;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                N = Io;
                break;
              case "toggle":
              case "beforetoggle":
                N = Vm;
            }
            var te = (t & 4) !== 0, Ne = !te && (e === "scroll" || e === "scrollend"), p = te ? z !== null ? z + "Capture" : null : z;
            te = [];
            for (var h = S, j; h !== null; ) {
              var _ = h;
              if (j = _.stateNode, _ = _.tag, _ !== 5 && _ !== 26 && _ !== 27 || j === null || p === null || (_ = yn(h, p), _ != null && te.push(Jn(h, _, j))), Ne) break;
              h = h.return;
            }
            0 < te.length && (z = new N(z, J, null, a, E), C.push({ event: z, listeners: te }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (z = e === "mouseover" || e === "pointerover", N = e === "mouseout" || e === "pointerout", z && a !== Iu && (J = a.relatedTarget || a.fromElement) && (pl(J) || J[gl])) break e;
            if ((N || z) && (z = E.window === E ? E : (z = E.ownerDocument) ? z.defaultView || z.parentWindow : window, N ? (J = a.relatedTarget || a.toElement, N = S, J = J ? pl(J) : null, J !== null && (Ne = M(J), te = J.tag, J !== Ne || te !== 5 && te !== 27 && te !== 6) && (J = null)) : (N = null, J = S), N !== J)) {
              if (te = Wo, _ = "onMouseLeave", p = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (te = Io, _ = "onPointerLeave", p = "onPointerEnter", h = "pointer"), Ne = N == null ? z : mn(N), j = J == null ? z : mn(J), z = new te(_, h + "leave", N, a, E), z.target = Ne, z.relatedTarget = j, _ = null, pl(E) === S && (te = new te(p, h + "enter", J, a, E), te.target = j, te.relatedTarget = Ne, _ = te), Ne = _, N && J) t: {
                for (te = X0, p = N, h = J, j = 0, _ = p; _; _ = te(_)) j++;
                _ = 0;
                for (var P = h; P; P = te(P)) _++;
                for (; 0 < j - _; ) p = te(p), j--;
                for (; 0 < _ - j; ) h = te(h), _--;
                for (; j--; ) {
                  if (p === h || h !== null && p === h.alternate) {
                    te = p;
                    break t;
                  }
                  p = te(p), h = te(h);
                }
                te = null;
              }
              else te = null;
              N !== null && Qd(C, z, N, te, false), J !== null && Ne !== null && Qd(C, Ne, J, te, true);
            }
          }
          e: {
            if (z = S ? mn(S) : window, N = z.nodeName && z.nodeName.toLowerCase(), N === "select" || N === "input" && z.type === "file") var ge = cf;
            else if (nf(z)) if (sf) ge = a0;
            else {
              ge = e0;
              var I = Pm;
            }
            else N = z.nodeName, !N || N.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? S && Fu(S.elementType) && (ge = cf) : ge = t0;
            if (ge && (ge = ge(e, S))) {
              uf(C, ge, a, E);
              break e;
            }
            I && I(e, z, S), e === "focusout" && S && z.type === "number" && S.memoizedProps.value != null && Wu(z, "number", z.value);
          }
          switch (I = S ? mn(S) : window, e) {
            case "focusin":
              (nf(I) || I.contentEditable === "true") && (Tl = I, rc = S, zn = null);
              break;
            case "focusout":
              zn = rc = Tl = null;
              break;
            case "mousedown":
              dc = true;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              dc = false, vf(C, a, E);
              break;
            case "selectionchange":
              if (n0) break;
            case "keydown":
            case "keyup":
              vf(C, a, E);
          }
          var se;
          if (cc) e: {
            switch (e) {
              case "compositionstart":
                var he = "onCompositionStart";
                break e;
              case "compositionend":
                he = "onCompositionEnd";
                break e;
              case "compositionupdate":
                he = "onCompositionUpdate";
                break e;
            }
            he = void 0;
          }
          else Nl ? af(e, a) && (he = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (he = "onCompositionStart");
          he && (Po && a.locale !== "ko" && (Nl || he !== "onCompositionStart" ? he === "onCompositionEnd" && Nl && (se = Jo()) : (va = E, ac = "value" in va ? va.value : va.textContent, Nl = true)), I = mu(S, he), 0 < I.length && (he = new Fo(he, e, null, a, E), C.push({ event: he, listeners: I }), se ? he.data = se : (se = lf(a), se !== null && (he.data = se)))), (se = Jm ? $m(e, a) : Wm(e, a)) && (he = mu(S, "onBeforeInput"), 0 < he.length && (I = new Fo("onBeforeInput", "beforeinput", null, a, E), C.push({ event: I, listeners: he }), I.data = se)), Y0(C, e, S, a, E);
        }
        Gd(C, t);
      });
    }
    function Jn(e, t, a) {
      return { instance: e, listener: t, currentTarget: a };
    }
    function mu(e, t) {
      for (var a = t + "Capture", l = []; e !== null; ) {
        var n = e, i = n.stateNode;
        if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = yn(e, a), n != null && l.unshift(Jn(e, n, i)), n = yn(e, t), n != null && l.push(Jn(e, n, i))), e.tag === 3) return l;
        e = e.return;
      }
      return [];
    }
    function X0(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Qd(e, t, a, l, n) {
      for (var i = t._reactName, c = []; a !== null && a !== l; ) {
        var o = a, d = o.alternate, S = o.stateNode;
        if (o = o.tag, d !== null && d === l) break;
        o !== 5 && o !== 26 && o !== 27 || S === null || (d = S, n ? (S = yn(a, i), S != null && c.unshift(Jn(a, S, d))) : n || (S = yn(a, i), S != null && c.push(Jn(a, S, d)))), a = a.return;
      }
      c.length !== 0 && e.push({ event: t, listeners: c });
    }
    var V0 = /\r\n?/g, K0 = /\u0000|\uFFFD/g;
    function Xd(e) {
      return (typeof e == "string" ? e : "" + e).replace(V0, "\n").replace(K0, "");
    }
    function Vd(e, t) {
      return t = Xd(t), Xd(e) === t;
    }
    function Ae(e, t, a, l, n, i) {
      switch (a) {
        case "children":
          typeof l == "string" ? t === "body" || t === "textarea" && l === "" || zl(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && zl(e, "" + l);
          break;
        case "className":
          pi(e, "class", l);
          break;
        case "tabIndex":
          pi(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          pi(e, a, l);
          break;
        case "style":
          Xo(e, l, i);
          break;
        case "data":
          if (t !== "object") {
            pi(e, "data", l);
            break;
          }
        case "src":
        case "href":
          if (l === "" && (t !== "a" || a !== "href")) {
            e.removeAttribute(a);
            break;
          }
          if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(a);
            break;
          }
          l = xi("" + l), e.setAttribute(a, l);
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            e.setAttribute(a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break;
          } else typeof i == "function" && (a === "formAction" ? (t !== "input" && Ae(e, t, "name", n.name, n, null), Ae(e, t, "formEncType", n.formEncType, n, null), Ae(e, t, "formMethod", n.formMethod, n, null), Ae(e, t, "formTarget", n.formTarget, n, null)) : (Ae(e, t, "encType", n.encType, n, null), Ae(e, t, "method", n.method, n, null), Ae(e, t, "target", n.target, n, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(a);
            break;
          }
          l = xi("" + l), e.setAttribute(a, l);
          break;
        case "onClick":
          l != null && (e.onclick = Ft);
          break;
        case "onScroll":
          l != null && re("scroll", e);
          break;
        case "onScrollEnd":
          l != null && re("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(f(61));
            if (a = l.__html, a != null) {
              if (n.children != null) throw Error(f(60));
              e.innerHTML = a;
            }
          }
          break;
        case "multiple":
          e.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          e.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
            e.removeAttribute("xlink:href");
            break;
          }
          a = xi("" + l), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "" + l) : e.removeAttribute(a);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
          break;
        case "capture":
        case "download":
          l === true ? e.setAttribute(a, "") : l !== false && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(a, l) : e.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(a, l) : e.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(a) : e.setAttribute(a, l);
          break;
        case "popover":
          re("beforetoggle", e), re("toggle", e), gi(e, "popover", l);
          break;
        case "xlinkActuate":
          Wt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          Wt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          Wt(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          Wt(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          Wt(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          Wt(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          Wt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          gi(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = jm.get(a) || a, gi(e, a, l));
      }
    }
    function Rs(e, t, a, l, n, i) {
      switch (a) {
        case "style":
          Xo(e, l, i);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(f(61));
            if (a = l.__html, a != null) {
              if (n.children != null) throw Error(f(60));
              e.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof l == "string" ? zl(e, l) : (typeof l == "number" || typeof l == "bigint") && zl(e, "" + l);
          break;
        case "onScroll":
          l != null && re("scroll", e);
          break;
        case "onScrollEnd":
          l != null && re("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Ft);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!Ho.hasOwnProperty(a)) e: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), t = a.slice(2, n ? a.length - 7 : void 0), i = e[ct] || null, i = i != null ? i[a] : null, typeof i == "function" && e.removeEventListener(t, i, n), typeof l == "function")) {
              typeof i != "function" && i !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, l, n);
              break e;
            }
            a in e ? e[a] = l : l === true ? e.setAttribute(a, "") : gi(e, a, l);
          }
      }
    }
    function et(e, t, a) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          re("error", e), re("load", e);
          var l = false, n = false, i;
          for (i in a) if (a.hasOwnProperty(i)) {
            var c = a[i];
            if (c != null) switch (i) {
              case "src":
                l = true;
                break;
              case "srcSet":
                n = true;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, t));
              default:
                Ae(e, t, i, c, a, null);
            }
          }
          n && Ae(e, t, "srcSet", a.srcSet, a, null), l && Ae(e, t, "src", a.src, a, null);
          return;
        case "input":
          re("invalid", e);
          var o = i = c = n = null, d = null, S = null;
          for (l in a) if (a.hasOwnProperty(l)) {
            var E = a[l];
            if (E != null) switch (l) {
              case "name":
                n = E;
                break;
              case "type":
                c = E;
                break;
              case "checked":
                d = E;
                break;
              case "defaultChecked":
                S = E;
                break;
              case "value":
                i = E;
                break;
              case "defaultValue":
                o = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null) throw Error(f(137, t));
                break;
              default:
                Ae(e, t, l, E, a, null);
            }
          }
          Yo(e, i, o, d, S, c, n, false);
          return;
        case "select":
          re("invalid", e), l = c = i = null;
          for (n in a) if (a.hasOwnProperty(n) && (o = a[n], o != null)) switch (n) {
            case "value":
              i = o;
              break;
            case "defaultValue":
              c = o;
              break;
            case "multiple":
              l = o;
            default:
              Ae(e, t, n, o, a, null);
          }
          t = i, a = c, e.multiple = !!l, t != null ? Sl(e, !!l, t, false) : a != null && Sl(e, !!l, a, true);
          return;
        case "textarea":
          re("invalid", e), i = n = l = null;
          for (c in a) if (a.hasOwnProperty(c) && (o = a[c], o != null)) switch (c) {
            case "value":
              l = o;
              break;
            case "defaultValue":
              n = o;
              break;
            case "children":
              i = o;
              break;
            case "dangerouslySetInnerHTML":
              if (o != null) throw Error(f(91));
              break;
            default:
              Ae(e, t, c, o, a, null);
          }
          Lo(e, l, n, i);
          return;
        case "option":
          for (d in a) a.hasOwnProperty(d) && (l = a[d], l != null) && (d === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Ae(e, t, d, l, a, null));
          return;
        case "dialog":
          re("beforetoggle", e), re("toggle", e), re("cancel", e), re("close", e);
          break;
        case "iframe":
        case "object":
          re("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < Kn.length; l++) re(Kn[l], e);
          break;
        case "image":
          re("error", e), re("load", e);
          break;
        case "details":
          re("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          re("error", e), re("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (S in a) if (a.hasOwnProperty(S) && (l = a[S], l != null)) switch (S) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(f(137, t));
            default:
              Ae(e, t, S, l, a, null);
          }
          return;
        default:
          if (Fu(t)) {
            for (E in a) a.hasOwnProperty(E) && (l = a[E], l !== void 0 && Rs(e, t, E, l, a, void 0));
            return;
          }
      }
      for (o in a) a.hasOwnProperty(o) && (l = a[o], l != null && Ae(e, t, o, l, a, null));
    }
    function J0(e, t, a, l) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var n = null, i = null, c = null, o = null, d = null, S = null, E = null;
          for (N in a) {
            var C = a[N];
            if (a.hasOwnProperty(N) && C != null) switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = C;
              default:
                l.hasOwnProperty(N) || Ae(e, t, N, null, l, C);
            }
          }
          for (var z in l) {
            var N = l[z];
            if (C = a[z], l.hasOwnProperty(z) && (N != null || C != null)) switch (z) {
              case "type":
                i = N;
                break;
              case "name":
                n = N;
                break;
              case "checked":
                S = N;
                break;
              case "defaultChecked":
                E = N;
                break;
              case "value":
                c = N;
                break;
              case "defaultValue":
                o = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null) throw Error(f(137, t));
                break;
              default:
                N !== C && Ae(e, t, z, N, l, C);
            }
          }
          $u(e, c, o, d, S, E, i, n);
          return;
        case "select":
          N = c = o = z = null;
          for (i in a) if (d = a[i], a.hasOwnProperty(i) && d != null) switch (i) {
            case "value":
              break;
            case "multiple":
              N = d;
            default:
              l.hasOwnProperty(i) || Ae(e, t, i, null, l, d);
          }
          for (n in l) if (i = l[n], d = a[n], l.hasOwnProperty(n) && (i != null || d != null)) switch (n) {
            case "value":
              z = i;
              break;
            case "defaultValue":
              o = i;
              break;
            case "multiple":
              c = i;
            default:
              i !== d && Ae(e, t, n, i, l, d);
          }
          t = o, a = c, l = N, z != null ? Sl(e, !!a, z, false) : !!l != !!a && (t != null ? Sl(e, !!a, t, true) : Sl(e, !!a, a ? [] : "", false));
          return;
        case "textarea":
          N = z = null;
          for (o in a) if (n = a[o], a.hasOwnProperty(o) && n != null && !l.hasOwnProperty(o)) switch (o) {
            case "value":
              break;
            case "children":
              break;
            default:
              Ae(e, t, o, null, l, n);
          }
          for (c in l) if (n = l[c], i = a[c], l.hasOwnProperty(c) && (n != null || i != null)) switch (c) {
            case "value":
              z = n;
              break;
            case "defaultValue":
              N = n;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (n != null) throw Error(f(91));
              break;
            default:
              n !== i && Ae(e, t, c, n, l, i);
          }
          Go(e, z, N);
          return;
        case "option":
          for (var J in a) z = a[J], a.hasOwnProperty(J) && z != null && !l.hasOwnProperty(J) && (J === "selected" ? e.selected = false : Ae(e, t, J, null, l, z));
          for (d in l) z = l[d], N = a[d], l.hasOwnProperty(d) && z !== N && (z != null || N != null) && (d === "selected" ? e.selected = z && typeof z != "function" && typeof z != "symbol" : Ae(e, t, d, z, l, N));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var te in a) z = a[te], a.hasOwnProperty(te) && z != null && !l.hasOwnProperty(te) && Ae(e, t, te, null, l, z);
          for (S in l) if (z = l[S], N = a[S], l.hasOwnProperty(S) && z !== N && (z != null || N != null)) switch (S) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (z != null) throw Error(f(137, t));
              break;
            default:
              Ae(e, t, S, z, l, N);
          }
          return;
        default:
          if (Fu(t)) {
            for (var Ne in a) z = a[Ne], a.hasOwnProperty(Ne) && z !== void 0 && !l.hasOwnProperty(Ne) && Rs(e, t, Ne, void 0, l, z);
            for (E in l) z = l[E], N = a[E], !l.hasOwnProperty(E) || z === N || z === void 0 && N === void 0 || Rs(e, t, E, z, l, N);
            return;
          }
      }
      for (var p in a) z = a[p], a.hasOwnProperty(p) && z != null && !l.hasOwnProperty(p) && Ae(e, t, p, null, l, z);
      for (C in l) z = l[C], N = a[C], !l.hasOwnProperty(C) || z === N || z == null && N == null || Ae(e, t, C, z, l, N);
    }
    function Kd(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return true;
        default:
          return false;
      }
    }
    function $0() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
          var n = a[l], i = n.transferSize, c = n.initiatorType, o = n.duration;
          if (i && o && Kd(c)) {
            for (c = 0, o = n.responseEnd, l += 1; l < a.length; l++) {
              var d = a[l], S = d.startTime;
              if (S > o) break;
              var E = d.transferSize, C = d.initiatorType;
              E && Kd(C) && (d = d.responseEnd, c += E * (d < o ? 1 : (o - S) / (d - S)));
            }
            if (--l, t += 8 * (i + c) / (n.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    var qs = null, Bs = null;
    function yu(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Jd(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function $d(e, t) {
      if (e === 0) switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
      return e === 1 && t === "foreignObject" ? 0 : e;
    }
    function Zs(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    var Ys = null;
    function W0() {
      var e = window.event;
      return e && e.type === "popstate" ? e === Ys ? false : (Ys = e, true) : (Ys = null, false);
    }
    var Wd = typeof setTimeout == "function" ? setTimeout : void 0, F0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Fd = typeof Promise == "function" ? Promise : void 0, I0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Fd < "u" ? function(e) {
      return Fd.resolve(null).then(e).catch(P0);
    } : Wd;
    function P0(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function Oa(e) {
      return e === "head";
    }
    function Id(e, t) {
      var a = t, l = 0;
      do {
        var n = a.nextSibling;
        if (e.removeChild(a), n && n.nodeType === 8) if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            e.removeChild(n), en(t);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") l++;
        else if (a === "html") $n(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, $n(a);
          for (var i = a.firstChild; i; ) {
            var c = i.nextSibling, o = i.nodeName;
            i[hn] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = c;
          }
        } else a === "body" && $n(e.ownerDocument.body);
        a = n;
      } while (a);
      en(t);
    }
    function Pd(e, t) {
      var a = e;
      e = 0;
      do {
        var l = a.nextSibling;
        if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8) if (a = l.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
        a = l;
      } while (a);
    }
    function Gs(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var a = t;
        switch (t = t.nextSibling, a.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Gs(a), Ku(a);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(a);
      }
    }
    function e2(e, t, a, l) {
      for (; e.nodeType === 1; ) {
        var n = a;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
        } else if (l) {
          if (!e[hn]) switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence")) break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title)) break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
              return e;
            default:
              return e;
          }
        } else if (t === "input" && e.type === "hidden") {
          var i = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && e.getAttribute("name") === i) return e;
        } else return e;
        if (e = Ot(e.nextSibling), e === null) break;
      }
      return null;
    }
    function t2(e, t, a) {
      if (t === "") return null;
      for (; e.nodeType !== 3; ) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Ot(e.nextSibling), e === null)) return null;
      return e;
    }
    function e1(e, t) {
      for (; e.nodeType !== 8; ) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ot(e.nextSibling), e === null)) return null;
      return e;
    }
    function Ls(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function Qs(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
    }
    function a2(e, t) {
      var a = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = t;
      else if (e.data !== "$?" || a.readyState !== "loading") t();
      else {
        var l = function() {
          t(), a.removeEventListener("DOMContentLoaded", l);
        };
        a.addEventListener("DOMContentLoaded", l), e._reactRetry = l;
      }
    }
    function Ot(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return e;
    }
    var Xs = null;
    function t1(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === "/$" || a === "/&") {
            if (t === 0) return Ot(e.nextSibling);
            t--;
          } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function a1(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
            if (t === 0) return e;
            t--;
          } else a !== "/$" && a !== "/&" || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function l1(e, t, a) {
      switch (t = yu(a), e) {
        case "html":
          if (e = t.documentElement, !e) throw Error(f(452));
          return e;
        case "head":
          if (e = t.head, !e) throw Error(f(453));
          return e;
        case "body":
          if (e = t.body, !e) throw Error(f(454));
          return e;
        default:
          throw Error(f(451));
      }
    }
    function $n(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      Ku(e);
    }
    var kt = /* @__PURE__ */ new Map(), n1 = /* @__PURE__ */ new Set();
    function vu(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    var ha = L.d;
    L.d = { f: l2, r: n2, D: i2, C: u2, L: c2, m: s2, X: f2, S: o2, M: r2 };
    function l2() {
      var e = ha.f(), t = cu();
      return e || t;
    }
    function n2(e) {
      var t = bl(e);
      t !== null && t.tag === 5 && t.type === "form" ? jr(t) : ha.r(e);
    }
    var Fl = typeof document > "u" ? null : document;
    function i1(e, t, a) {
      var l = Fl;
      if (l && typeof t == "string" && t) {
        var n = Nt(t);
        n = 'link[rel="' + e + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), n1.has(n) || (n1.add(n), e = { rel: e, crossOrigin: a, href: t }, l.querySelector(n) === null && (t = l.createElement("link"), et(t, "link", e), Je(t), l.head.appendChild(t)));
      }
    }
    function i2(e) {
      ha.D(e), i1("dns-prefetch", e, null);
    }
    function u2(e, t) {
      ha.C(e, t), i1("preconnect", e, t);
    }
    function c2(e, t, a) {
      ha.L(e, t, a);
      var l = Fl;
      if (l && e && t) {
        var n = 'link[rel="preload"][as="' + Nt(t) + '"]';
        t === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + Nt(a.imageSrcSet) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + Nt(a.imageSizes) + '"]')) : n += '[href="' + Nt(e) + '"]';
        var i = n;
        switch (t) {
          case "style":
            i = Il(e);
            break;
          case "script":
            i = Pl(e);
        }
        kt.has(i) || (e = U({ rel: "preload", href: t === "image" && a && a.imageSrcSet ? void 0 : e, as: t }, a), kt.set(i, e), l.querySelector(n) !== null || t === "style" && l.querySelector(Wn(i)) || t === "script" && l.querySelector(Fn(i)) || (t = l.createElement("link"), et(t, "link", e), Je(t), l.head.appendChild(t)));
      }
    }
    function s2(e, t) {
      ha.m(e, t);
      var a = Fl;
      if (a && e) {
        var l = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Nt(l) + '"][href="' + Nt(e) + '"]', i = n;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            i = Pl(e);
        }
        if (!kt.has(i) && (e = U({ rel: "modulepreload", href: e }, t), kt.set(i, e), a.querySelector(n) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (a.querySelector(Fn(i))) return;
          }
          l = a.createElement("link"), et(l, "link", e), Je(l), a.head.appendChild(l);
        }
      }
    }
    function o2(e, t, a) {
      ha.S(e, t, a);
      var l = Fl;
      if (l && e) {
        var n = xl(l).hoistableStyles, i = Il(e);
        t = t || "default";
        var c = n.get(i);
        if (!c) {
          var o = { loading: 0, preload: null };
          if (c = l.querySelector(Wn(i))) o.loading = 5;
          else {
            e = U({ rel: "stylesheet", href: e, "data-precedence": t }, a), (a = kt.get(i)) && Vs(e, a);
            var d = c = l.createElement("link");
            Je(d), et(d, "link", e), d._p = new Promise(function(S, E) {
              d.onload = S, d.onerror = E;
            }), d.addEventListener("load", function() {
              o.loading |= 1;
            }), d.addEventListener("error", function() {
              o.loading |= 2;
            }), o.loading |= 4, gu(c, t, l);
          }
          c = { type: "stylesheet", instance: c, count: 1, state: o }, n.set(i, c);
        }
      }
    }
    function f2(e, t) {
      ha.X(e, t);
      var a = Fl;
      if (a && e) {
        var l = xl(a).hoistableScripts, n = Pl(e), i = l.get(n);
        i || (i = a.querySelector(Fn(n)), i || (e = U({ src: e, async: true }, t), (t = kt.get(n)) && Ks(e, t), i = a.createElement("script"), Je(i), et(i, "link", e), a.head.appendChild(i)), i = { type: "script", instance: i, count: 1, state: null }, l.set(n, i));
      }
    }
    function r2(e, t) {
      ha.M(e, t);
      var a = Fl;
      if (a && e) {
        var l = xl(a).hoistableScripts, n = Pl(e), i = l.get(n);
        i || (i = a.querySelector(Fn(n)), i || (e = U({ src: e, async: true, type: "module" }, t), (t = kt.get(n)) && Ks(e, t), i = a.createElement("script"), Je(i), et(i, "link", e), a.head.appendChild(i)), i = { type: "script", instance: i, count: 1, state: null }, l.set(n, i));
      }
    }
    function u1(e, t, a, l) {
      var n = (n = W.current) ? vu(n) : null;
      if (!n) throw Error(f(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Il(a.href), a = xl(n).hoistableStyles, l = a.get(t), l || (l = { type: "style", instance: null, count: 0, state: null }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
            e = Il(a.href);
            var i = xl(n).hoistableStyles, c = i.get(e);
            if (c || (n = n.ownerDocument || n, c = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, i.set(e, c), (i = n.querySelector(Wn(e))) && !i._p && (c.instance = i, c.state.loading = 5), kt.has(e) || (a = { rel: "preload", as: "style", href: a.href, crossOrigin: a.crossOrigin, integrity: a.integrity, media: a.media, hrefLang: a.hrefLang, referrerPolicy: a.referrerPolicy }, kt.set(e, a), i || d2(n, e, a, c.state))), t && l === null) throw Error(f(528, ""));
            return c;
          }
          if (t && l !== null) throw Error(f(529, ""));
          return null;
        case "script":
          return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pl(a), a = xl(n).hoistableScripts, l = a.get(t), l || (l = { type: "script", instance: null, count: 0, state: null }, a.set(t, l)), l) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(f(444, e));
      }
    }
    function Il(e) {
      return 'href="' + Nt(e) + '"';
    }
    function Wn(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function c1(e) {
      return U({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function d2(e, t, a, l) {
      e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
        return l.loading |= 1;
      }), t.addEventListener("error", function() {
        return l.loading |= 2;
      }), et(t, "link", a), Je(t), e.head.appendChild(t));
    }
    function Pl(e) {
      return '[src="' + Nt(e) + '"]';
    }
    function Fn(e) {
      return "script[async]" + e;
    }
    function s1(e, t, a) {
      if (t.count++, t.instance === null) switch (t.type) {
        case "style":
          var l = e.querySelector('style[data-href~="' + Nt(a.href) + '"]');
          if (l) return t.instance = l, Je(l), l;
          var n = U({}, a, { "data-href": a.href, "data-precedence": a.precedence, href: null, precedence: null });
          return l = (e.ownerDocument || e).createElement("style"), Je(l), et(l, "style", n), gu(l, a.precedence, e), t.instance = l;
        case "stylesheet":
          n = Il(a.href);
          var i = e.querySelector(Wn(n));
          if (i) return t.state.loading |= 4, t.instance = i, Je(i), i;
          l = c1(a), (n = kt.get(n)) && Vs(l, n), i = (e.ownerDocument || e).createElement("link"), Je(i);
          var c = i;
          return c._p = new Promise(function(o, d) {
            c.onload = o, c.onerror = d;
          }), et(i, "link", l), t.state.loading |= 4, gu(i, a.precedence, e), t.instance = i;
        case "script":
          return i = Pl(a.src), (n = e.querySelector(Fn(i))) ? (t.instance = n, Je(n), n) : (l = a, (n = kt.get(i)) && (l = U({}, a), Ks(l, n)), e = e.ownerDocument || e, n = e.createElement("script"), Je(n), et(n, "link", l), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, t.type));
      }
      else t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, gu(l, a.precedence, e));
      return t.instance;
    }
    function gu(e, t, a) {
      for (var l = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), n = l.length ? l[l.length - 1] : null, i = n, c = 0; c < l.length; c++) {
        var o = l[c];
        if (o.dataset.precedence === t) i = o;
        else if (i !== n) break;
      }
      i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
    }
    function Vs(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
    }
    function Ks(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
    }
    var pu = null;
    function o1(e, t, a) {
      if (pu === null) {
        var l = /* @__PURE__ */ new Map(), n = pu = /* @__PURE__ */ new Map();
        n.set(a, l);
      } else n = pu, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
      if (l.has(e)) return l;
      for (l.set(e, null), a = a.getElementsByTagName(e), n = 0; n < a.length; n++) {
        var i = a[n];
        if (!(i[hn] || i[We] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
          var c = i.getAttribute(t) || "";
          c = e + c;
          var o = l.get(c);
          o ? o.push(i) : l.set(c, [i]);
        }
      }
      return l;
    }
    function f1(e, t, a) {
      e = e.ownerDocument || e, e.head.insertBefore(a, t === "title" ? e.querySelector("head > title") : null);
    }
    function h2(e, t, a) {
      if (a === 1 || t.itemProp != null) return false;
      switch (e) {
        case "meta":
        case "title":
          return true;
        case "style":
          if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
          return true;
        case "link":
          if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
          return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : true;
        case "script":
          if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return true;
      }
      return false;
    }
    function r1(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function m2(e, t, a, l) {
      if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== false) && (a.state.loading & 4) === 0) {
        if (a.instance === null) {
          var n = Il(l.href), i = t.querySelector(Wn(n));
          if (i) {
            t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = bu.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = i, Je(i);
            return;
          }
          i = t.ownerDocument || t, l = c1(l), (n = kt.get(n)) && Vs(l, n), i = i.createElement("link"), Je(i);
          var c = i;
          c._p = new Promise(function(o, d) {
            c.onload = o, c.onerror = d;
          }), et(i, "link", l), a.instance = i;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = bu.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
      }
    }
    var Js = 0;
    function y2(e, t) {
      return e.stylesheets && e.count === 0 && ju(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
        var l = setTimeout(function() {
          if (e.stylesheets && ju(e, e.stylesheets), e.unsuspend) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        }, 6e4 + t);
        0 < e.imgBytes && Js === 0 && (Js = 62500 * $0());
        var n = setTimeout(function() {
          if (e.waitingForImages = false, e.count === 0 && (e.stylesheets && ju(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        }, (e.imgBytes > Js ? 50 : 800) + t);
        return e.unsuspend = a, function() {
          e.unsuspend = null, clearTimeout(l), clearTimeout(n);
        };
      } : null;
    }
    function bu() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) ju(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    var xu = null;
    function ju(e, t) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, xu = /* @__PURE__ */ new Map(), t.forEach(v2, e), xu = null, bu.call(e));
    }
    function v2(e, t) {
      if (!(t.state.loading & 4)) {
        var a = xu.get(e);
        if (a) var l = a.get(null);
        else {
          a = /* @__PURE__ */ new Map(), xu.set(e, a);
          for (var n = e.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < n.length; i++) {
            var c = n[i];
            (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (a.set(c.dataset.precedence, c), l = c);
          }
          l && a.set(null, l);
        }
        n = t.instance, c = n.getAttribute("data-precedence"), i = a.get(c) || l, i === l && a.set(null, n), a.set(c, n), this.count++, l = bu.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
      }
    }
    var In = { $$typeof: Z, Provider: null, Consumer: null, _currentValue: ae, _currentValue2: ae, _threadCount: 0 };
    function g2(e, t, a, l, n, i, c, o, d) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Lu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Lu(0), this.hiddenUpdates = Lu(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function d1(e, t, a, l, n, i, c, o, d, S, E, C) {
      return e = new g2(e, t, a, c, d, S, E, C, o), t = 1, i === true && (t |= 24), i = pt(3, null, null, t), e.current = i, i.stateNode = e, t = Tc(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = { element: l, isDehydrated: a, cache: t }, Cc(i), e;
    }
    function h1(e) {
      return e ? (e = Dl, e) : Dl;
    }
    function m1(e, t, a, l, n, i) {
      n = h1(n), l.context === null ? l.context = n : l.pendingContext = n, l = Sa(t), l.payload = { element: a }, i = i === void 0 ? null : i, i !== null && (l.callback = i), a = za(e, l, t), a !== null && (ht(a, e, t), Dn(a, e, t));
    }
    function y1(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var a = e.retryLane;
        e.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function $s(e, t) {
      y1(e, t), (e = e.alternate) && y1(e, t);
    }
    function v1(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = $a(e, 67108864);
        t !== null && ht(t, e, 67108864), $s(e, 67108864);
      }
    }
    function g1(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = zt();
        t = Qu(t);
        var a = $a(e, t);
        a !== null && ht(a, e, t), $s(e, t);
      }
    }
    var Su = true;
    function p2(e, t, a, l) {
      var n = T.T;
      T.T = null;
      var i = L.p;
      try {
        L.p = 2, Ws(e, t, a, l);
      } finally {
        L.p = i, T.T = n;
      }
    }
    function b2(e, t, a, l) {
      var n = T.T;
      T.T = null;
      var i = L.p;
      try {
        L.p = 8, Ws(e, t, a, l);
      } finally {
        L.p = i, T.T = n;
      }
    }
    function Ws(e, t, a, l) {
      if (Su) {
        var n = Fs(l);
        if (n === null) Hs(e, t, l, zu, a), b1(e, l);
        else if (j2(n, e, t, a, l)) l.stopPropagation();
        else if (b1(e, l), t & 4 && -1 < x2.indexOf(e)) {
          for (; n !== null; ) {
            var i = bl(n);
            if (i !== null) switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var c = Qa(i.pendingLanes);
                  if (c !== 0) {
                    var o = i;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; c; ) {
                      var d = 1 << 31 - it(c);
                      o.entanglements[1] |= d, c &= ~d;
                    }
                    Kt(i), (be & 6) === 0 && (iu = Xe() + 500, Vn(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = $a(i, 2), o !== null && ht(o, i, 2), cu(), $s(i, 2);
            }
            if (i = Fs(l), i === null && Hs(e, t, l, zu, a), i === n) break;
            n = i;
          }
          n !== null && l.stopPropagation();
        } else Hs(e, t, l, null, a);
      }
    }
    function Fs(e) {
      return e = Pu(e), Is(e);
    }
    var zu = null;
    function Is(e) {
      if (zu = null, e = pl(e), e !== null) {
        var t = M(e);
        if (t === null) e = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (e = A(t), e !== null) return e;
            e = null;
          } else if (a === 31) {
            if (e = B(t), e !== null) return e;
            e = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return zu = e, null;
    }
    function p1(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (fn()) {
            case Ga:
              return 2;
            case Yt:
              return 8;
            case yl:
            case vl:
              return 32;
            case yi:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Ps = false, ka = null, Ua = null, Ha = null, Pn = /* @__PURE__ */ new Map(), ei = /* @__PURE__ */ new Map(), Ra = [], x2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function b1(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          ka = null;
          break;
        case "dragenter":
        case "dragleave":
          Ua = null;
          break;
        case "mouseover":
        case "mouseout":
          Ha = null;
          break;
        case "pointerover":
        case "pointerout":
          Pn.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          ei.delete(t.pointerId);
      }
    }
    function ti(e, t, a, l, n, i) {
      return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: a, eventSystemFlags: l, nativeEvent: i, targetContainers: [n] }, t !== null && (t = bl(t), t !== null && v1(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
    }
    function j2(e, t, a, l, n) {
      switch (t) {
        case "focusin":
          return ka = ti(ka, e, t, a, l, n), true;
        case "dragenter":
          return Ua = ti(Ua, e, t, a, l, n), true;
        case "mouseover":
          return Ha = ti(Ha, e, t, a, l, n), true;
        case "pointerover":
          var i = n.pointerId;
          return Pn.set(i, ti(Pn.get(i) || null, e, t, a, l, n)), true;
        case "gotpointercapture":
          return i = n.pointerId, ei.set(i, ti(ei.get(i) || null, e, t, a, l, n)), true;
      }
      return false;
    }
    function x1(e) {
      var t = pl(e.target);
      if (t !== null) {
        var a = M(t);
        if (a !== null) {
          if (t = a.tag, t === 13) {
            if (t = A(a), t !== null) {
              e.blockedOn = t, Oo(e.priority, function() {
                g1(a);
              });
              return;
            }
          } else if (t === 31) {
            if (t = B(a), t !== null) {
              e.blockedOn = t, Oo(e.priority, function() {
                g1(a);
              });
              return;
            }
          } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Mu(e) {
      if (e.blockedOn !== null) return false;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var a = Fs(e.nativeEvent);
        if (a === null) {
          a = e.nativeEvent;
          var l = new a.constructor(a.type, a);
          Iu = l, a.target.dispatchEvent(l), Iu = null;
        } else return t = bl(a), t !== null && v1(t), e.blockedOn = a, false;
        t.shift();
      }
      return true;
    }
    function j1(e, t, a) {
      Mu(e) && a.delete(t);
    }
    function S2() {
      Ps = false, ka !== null && Mu(ka) && (ka = null), Ua !== null && Mu(Ua) && (Ua = null), Ha !== null && Mu(Ha) && (Ha = null), Pn.forEach(j1), ei.forEach(j1);
    }
    function Au(e, t) {
      e.blockedOn === t && (e.blockedOn = null, Ps || (Ps = true, s.unstable_scheduleCallback(s.unstable_NormalPriority, S2)));
    }
    var Nu = null;
    function S1(e) {
      Nu !== e && (Nu = e, s.unstable_scheduleCallback(s.unstable_NormalPriority, function() {
        Nu === e && (Nu = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], l = e[t + 1], n = e[t + 2];
          if (typeof l != "function") {
            if (Is(l || a) === null) continue;
            break;
          }
          var i = bl(a);
          i !== null && (e.splice(t, 3), t -= 3, Fc(i, { pending: true, data: n, method: a.method, action: l }, l, n));
        }
      }));
    }
    function en(e) {
      function t(d) {
        return Au(d, e);
      }
      ka !== null && Au(ka, e), Ua !== null && Au(Ua, e), Ha !== null && Au(Ha, e), Pn.forEach(t), ei.forEach(t);
      for (var a = 0; a < Ra.length; a++) {
        var l = Ra[a];
        l.blockedOn === e && (l.blockedOn = null);
      }
      for (; 0 < Ra.length && (a = Ra[0], a.blockedOn === null); ) x1(a), a.blockedOn === null && Ra.shift();
      if (a = (e.ownerDocument || e).$$reactFormReplay, a != null) for (l = 0; l < a.length; l += 3) {
        var n = a[l], i = a[l + 1], c = n[ct] || null;
        if (typeof i == "function") c || S1(a);
        else if (c) {
          var o = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, c = i[ct] || null) o = c.formAction;
            else if (Is(n) !== null) continue;
          } else o = c.action;
          typeof o == "function" ? a[l + 1] = o : (a.splice(l, 3), l -= 3), S1(a);
        }
      }
    }
    function z1() {
      function e(i) {
        i.canIntercept && i.info === "react-transition" && i.intercept({ handler: function() {
          return new Promise(function(c) {
            return n = c;
          });
        }, focusReset: "manual", scroll: "manual" });
      }
      function t() {
        n !== null && (n(), n = null), l || setTimeout(a, 20);
      }
      function a() {
        if (!l && !navigation.transition) {
          var i = navigation.currentEntry;
          i && i.url != null && navigation.navigate(i.url, { state: i.getState(), info: "react-transition", history: "replace" });
        }
      }
      if (typeof navigation == "object") {
        var l = false, n = null;
        return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
          l = true, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
        };
      }
    }
    function eo(e) {
      this._internalRoot = e;
    }
    Tu.prototype.render = eo.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) throw Error(f(409));
      var a = t.current, l = zt();
      m1(a, l, e, t, null, null);
    }, Tu.prototype.unmount = eo.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        m1(e.current, 2, null, e, null, null), cu(), t[gl] = null;
      }
    };
    function Tu(e) {
      this._internalRoot = e;
    }
    Tu.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = wo();
        e = { blockedOn: null, target: e, priority: t };
        for (var a = 0; a < Ra.length && t !== 0 && t < Ra[a].priority; a++) ;
        Ra.splice(a, 0, e), a === 0 && x1(e);
      }
    };
    var M1 = r.version;
    if (M1 !== "19.2.6") throw Error(f(527, M1, "19.2.6"));
    L.findDOMNode = function(e) {
      var t = e._reactInternals;
      if (t === void 0) throw typeof e.render == "function" ? Error(f(188)) : (e = Object.keys(e).join(","), Error(f(268, e)));
      return e = v(t), e = e !== null ? k(e) : null, e = e === null ? null : e.stateNode, e;
    };
    var z2 = { bundleType: 0, version: "19.2.6", rendererPackageName: "react-dom", currentDispatcherRef: T, reconcilerVersion: "19.2.6" };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      var Eu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Eu.isDisabled && Eu.supportsFiber) try {
        La = Eu.inject(z2), at = Eu;
      } catch (e) {
      }
    }
    return li.createRoot = function(e, t) {
      if (!g(e)) throw Error(f(299));
      var a = false, l = "", n = Cr, i = wr, c = Or;
      return t != null && (t.unstable_strictMode === true && (a = true), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = d1(e, 1, false, null, null, a, l, null, n, i, c, z1), e[gl] = t.current, Us(e), new eo(t);
    }, li.hydrateRoot = function(e, t, a) {
      if (!g(e)) throw Error(f(299));
      var l = false, n = "", i = Cr, c = wr, o = Or, d = null;
      return a != null && (a.unstable_strictMode === true && (l = true), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (c = a.onCaughtError), a.onRecoverableError !== void 0 && (o = a.onRecoverableError), a.formState !== void 0 && (d = a.formState)), t = d1(e, 1, true, t, a != null ? a : null, l, n, d, i, c, o, z1), t.context = h1(null), a = t.current, l = zt(), l = Qu(l), n = Sa(l), n.callback = null, za(a, n, l), a = l, t.current.lanes = a, dn(t, a), Kt(t), e[gl] = t.current, Us(e), new Tu(t);
    }, li.version = "19.2.6", li;
  }
  var k1;
  function O2() {
    if (k1) return lo.exports;
    k1 = 1;
    function s() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (r) {
        console.error(r);
      }
    }
    return s(), lo.exports = w2(), lo.exports;
  }
  var k2 = O2();
  const U2 = (s) => {
    var _a;
    return ((_a = s.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)) != null ? _a : []).join("-").toLowerCase();
  };
  function H2(s, r, y = []) {
    if (r == null) throw new Error("[lucide]: iconNode is required when icon name is used");
    return __spreadValues({ name: U2(s), size: 24, node: r }, y.length > 0 ? { aliases: y } : {});
  }
  const R2 = (s) => {
    let r = "", y = false;
    for (const f of s) {
      if (f === "-" || f === "_" || f <= " ") {
        y = r.length > 0;
        continue;
      }
      r.length === 0 ? r += f.toLowerCase() : r += y ? f.toUpperCase() : f, y = false;
    }
    return r;
  };
  const q2 = (s) => {
    const r = R2(s);
    return r.charAt(0).toUpperCase() + r.slice(1);
  };
  const fo = (...s) => {
    const r = /* @__PURE__ */ new Set();
    for (const y of s) if (typeof y == "string") for (const f of y.split(/\s+/)) f && r.add(f);
    return [...r].join(" ");
  };
  const tn = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" };
  function co(s) {
    return s != null;
  }
  function B2(s, r = {}) {
    var _a, _b, _c, _d, _e, _f, _g, _h2, _i, _j, _k, _l, _m, _n;
    const y = (_a = r.attributeNames) != null ? _a : {}, f = (x) => {
      var _a2;
      return (_a2 = y[x]) != null ? _a2 : x;
    }, g = (_c = (_b = s.size) != null ? _b : s.width) != null ? _c : tn.width, M = (_e = (_d = s.size) != null ? _d : s.height) != null ? _e : tn.height, A = (_g = (_f = s.aliases) == null ? void 0 : _f.filter((x) => typeof x == "string" && x.trim() !== "").map((x) => "lucide-".concat(x))) != null ? _g : [], B = [...s.name ? ["lucide-".concat(s.name)] : [], ...A], b = (_i = (_h2 = r.className) == null ? void 0 : _h2.split(" ").filter(Boolean)) != null ? _i : [], v = r.includeDefaultClasses === false ? fo(...b) : fo("lucide", ...B, ...b);
    let k = (_j = r.strokeWidth) != null ? _j : tn["stroke-width"];
    if (r.absoluteStrokeWidth) {
      const x = Number(k) * Number((_l = (_k = s.size) != null ? _k : s.width) != null ? _l : tn.width) / Number((_n = (_m = r.size) != null ? _m : r.width) != null ? _n : tn.width);
      Number.isFinite(x) && (k = x);
    }
    return ["svg", __spreadValues(__spreadValues(__spreadProps(__spreadValues(__spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, Object.entries(tn).reduce((x, [Q, w]) => (x[f(Q)] = w, x), {})), "color" in r && r.color && { [f("stroke")]: r.color }), "size" in r && co(r.size) && { [f("width")]: r.size, [f("height")]: r.size }), "width" in r && co(r.width) && { [f("width")]: r.width }), "height" in r && co(r.height) && { [f("height")]: r.height }), { [f("stroke-width")]: k }), v && { [f("class")]: v }), { [f("viewBox")]: "0 0 ".concat(g, " ").concat(M) }), r.hasA11yProp === false ? { [f("aria-hidden")]: "true" } : {}), "attributes" in r && r.attributes), s.node.map((x) => {
      const [Q, w, X] = x, Y = r.nonScalingStroke ? __spreadValues({ [f("vector-effect")]: "non-scaling-stroke" }, w) : w;
      return X ? [Q, Y, X] : [Q, Y];
    })];
  }
  function Z2(s, r = {}) {
    return B2(s, __spreadProps(__spreadValues({}, r), { attributeNames: __spreadProps(__spreadValues({}, r.attributeNames), { class: "className", "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin", "vector-effect": "vectorEffect" }) }));
  }
  const Y2 = (s) => {
    if (s == null || typeof s != "object") return false;
    for (const r in s) if (Object.prototype.hasOwnProperty.call(s, r) && (r.startsWith("aria-") || r === "role" || r === "title") && s[r] != null) return true;
    return false;
  };
  const G2 = q.createContext({});
  const L2 = () => q.useContext(G2);
  const Q2 = q.forwardRef((_a, x) => {
    var _b = _a, { color: s, size: r, width: y, height: f, strokeWidth: g, absoluteStrokeWidth: M, nonScalingStroke: A, className: B = "", children: b, iconNode: v = [], icon: k = { node: v, aliases: [], size: 24 } } = _b, U = __objRest(_b, ["color", "size", "width", "height", "strokeWidth", "absoluteStrokeWidth", "nonScalingStroke", "className", "children", "iconNode", "icon"]);
    var _a2, _b2, _c;
    const { size: Q = 24, strokeWidth: w = 2, absoluteStrokeWidth: X = false, nonScalingStroke: Y = false, color: $ = "currentColor", className: R = "" } = (_a2 = L2()) != null ? _a2 : {}, Z = Y2(U), [H, le, me = []] = Z2(k, { color: s != null ? s : $, width: (_b2 = y != null ? y : r) != null ? _b2 : Q, height: (_c = f != null ? f : r) != null ? _c : Q, strokeWidth: g != null ? g : w, absoluteStrokeWidth: M != null ? M : X, nonScalingStroke: A != null ? A : Y, className: fo(R, B), hasA11yProp: Z, attributes: U });
    return q.createElement(H, __spreadValues({ ref: x }, le), [...me.map(([ee, oe]) => q.createElement(ee, oe)), ...Array.isArray(b) ? b : [b]]);
  });
  function F(s, r = [], y = []) {
    const f = typeof s == "string" ? H2(s, r, y) : s, g = q.forwardRef((_a, B) => {
      var _b = _a, { className: M } = _b, A = __objRest(_b, ["className"]);
      return q.createElement(Q2, __spreadValues({ ref: B, icon: f, className: M }, A));
    });
    return f.name && (g.displayName = q2(f.name)), g;
  }
  const G1 = { name: "app-window", size: 24, node: [["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }], ["path", { d: "M14 4v4", key: "o72zus" }], ["path", { d: "M18 4v4", key: "3b56o8" }], ["path", { d: "M2 8h20", key: "d11cs7" }]] };
  G1.node;
  const X2 = F(G1);
  const L1 = { name: "arrow-left", size: 24, node: [["path", { d: "m12 19-7-7 7-7", key: "1l729n" }], ["path", { d: "M19 12H5", key: "x3x0zl" }]] };
  L1.node;
  const ni = F(L1);
  const Q1 = { name: "arrow-right", size: 24, node: [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]] };
  Q1.node;
  const V2 = F(Q1);
  const X1 = { name: "arrow-up-left", size: 24, node: [["path", { d: "M7 17V7h10", key: "11bw93" }], ["path", { d: "M17 17 7 7", key: "2786uv" }]] };
  X1.node;
  const U1 = F(X1);
  const V1 = { name: "bell-ring", size: 24, node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }], ["path", { d: "M22 8c0-2.3-.8-4.3-2-6", key: "5bb3ad" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326", key: "11g9vi" }], ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8", key: "tap9e0" }]] };
  V1.node;
  const K2 = F(V1);
  const K1 = { name: "bell", size: 24, node: [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326", key: "11g9vi" }]] };
  K1.node;
  const ci = F(K1);
  const J1 = { name: "book-open", size: 24, node: [["path", { d: "M12 5v16", key: "1f6ucr" }], ["path", { d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z", key: "1hjely" }]] };
  J1.node;
  const J2 = F(J1);
  const $1 = { name: "cable", size: 24, node: [["path", { d: "M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z", key: "trhst0" }], ["path", { d: "M17 21v-2", key: "ds4u3f" }], ["path", { d: "M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10", key: "1mo9zo" }], ["path", { d: "M21 21v-2", key: "eo0ou" }], ["path", { d: "M3 5V3", key: "1k5hjh" }], ["path", { d: "M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z", key: "1dd30t" }], ["path", { d: "M7 5V3", key: "1t1388" }]] };
  $1.node;
  const ro = F($1);
  const W1 = { name: "calendar-days", size: 24, node: [["path", { d: "M8 2v3", key: "1ioesn" }], ["path", { d: "M16 2v3", key: "otl347" }], ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }], ["path", { d: "M3 9h18", key: "1pudct" }], ["path", { d: "M8 13h.01", key: "1sbv64" }], ["path", { d: "M12 13h.01", key: "y0uutt" }], ["path", { d: "M16 13h.01", key: "wip0gl" }], ["path", { d: "M8 17h.01", key: "p3bg7i" }], ["path", { d: "M12 17h.01", key: "p32p05" }], ["path", { d: "M16 17h.01", key: "ql8jdd" }]] };
  W1.node;
  const Ou = F(W1);
  const F1 = { name: "calendar-plus", size: 24, node: [["path", { d: "M16 18h6", key: "987eiv" }], ["path", { d: "M16 2v3", key: "otl347" }], ["path", { d: "M19 15v6", key: "10aioa" }], ["path", { d: "M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3", key: "19px6g" }], ["path", { d: "M3 9h18", key: "1pudct" }], ["path", { d: "M8 2v3", key: "1ioesn" }]] };
  F1.node;
  const H1 = F(F1);
  const I1 = { name: "check", size: 24, node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]] };
  I1.node;
  const qt = F(I1);
  const P1 = { name: "chevron-down", size: 24, node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]] };
  P1.node;
  const $2 = F(P1);
  const eh = { name: "chevron-left", size: 24, node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]] };
  eh.node;
  const ku = F(eh);
  const th = { name: "chevron-right", size: 24, node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]] };
  th.node;
  const W2 = F(th);
  const ah = { name: "clock-3", size: 24, node: [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M12 6v6h4", key: "135r8i" }]] };
  ah.node;
  const ho = F(ah);
  const lh = { name: "cloud-rain", size: 24, node: [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }], ["path", { d: "M16 14v6", key: "1j4efv" }], ["path", { d: "M8 14v6", key: "17c4r9" }], ["path", { d: "M12 16v6", key: "c8a4gj" }]] };
  lh.node;
  const F2 = F(lh);
  const nh = { name: "cloud-sun", size: 24, node: [["path", { d: "M12 2v2", key: "tus03m" }], ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }], ["path", { d: "M20 12h2", key: "1q8mjw" }], ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }], ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128", key: "dpwdj0" }], ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6", key: "13v94r" }]] };
  nh.node;
  const zo = F(nh);
  const ih = { name: "cloud", size: 24, node: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9", key: "1dankx" }]] };
  ih.node;
  const I2 = F(ih);
  const uh = { name: "download", size: 24, node: [["path", { d: "M12 15V3", key: "m9g1x1" }], ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }], ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]] };
  uh.node;
  const mo = F(uh);
  const ch = { name: "earth", size: 24, node: [["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }], ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17", key: "15o9aq" }], ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", key: "f02343" }], ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], aliases: ["globe-2"] };
  ch.node;
  const sh = F(ch);
  const oh = { name: "external-link", size: 24, node: [["path", { d: "M15 3h6v6", key: "1q9fwt" }], ["path", { d: "M10 14 21 3", key: "gplh6r" }], ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]] };
  oh.node;
  const P2 = F(oh);
  const fh = { name: "file-down", size: 24, node: [["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", key: "1oefj6" }], ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }], ["path", { d: "M12 18v-6", key: "17g6i2" }], ["path", { d: "m9 15 3 3 3-3", key: "1npd3o" }]] };
  fh.node;
  const ey = F(fh);
  const rh = { name: "file-up", size: 24, node: [["path", { d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", key: "1oefj6" }], ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }], ["path", { d: "M12 12v6", key: "3ahymv" }], ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]] };
  rh.node;
  const ty = F(rh);
  const dh = { name: "gamepad-2", size: 24, node: [["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }], ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }], ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }], ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }], ["path", { d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5", key: "lku51s" }]] };
  dh.node;
  const ay = F(dh);
  const hh = { name: "grid-2x2", size: 24, node: [["path", { d: "M12 3v18", key: "108xh3" }], ["path", { d: "M3 12h18", key: "1i2n21" }], ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]], aliases: ["grid-2-x-2"] };
  hh.node;
  const ly = F(hh);
  const mh = { name: "grip-vertical", size: 24, node: [["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }], ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }], ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }], ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }], ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }], ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]] };
  mh.node;
  const R1 = F(mh);
  const yh = { name: "heart", size: 24, node: [["path", { d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5", key: "mvr1a0" }]] };
  yh.node;
  const ny = F(yh);
  const vh = { name: "house", size: 24, node: [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", key: "r6nss1" }]], aliases: ["home"] };
  vh.node;
  const iy = F(vh);
  const gh = { name: "image", size: 24, node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }], ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }], ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]] };
  gh.node;
  const ph = F(gh);
  const bh = { name: "info", size: 24, node: [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M12 16v-4", key: "1dtifu" }], ["path", { d: "M12 8h.01", key: "e9boi3" }]] };
  bh.node;
  const xh = F(bh);
  const jh = { name: "map-pin", size: 24, node: [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0", key: "1r0f0z" }], ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]] };
  jh.node;
  const si = F(jh);
  const Sh = { name: "maximize-2", size: 24, node: [["path", { d: "M15 3h6v6", key: "1q9fwt" }], ["path", { d: "m21 3-7 7", key: "1l2asr" }], ["path", { d: "m3 21 7-7", key: "tjx5ai" }], ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]] };
  Sh.node;
  const uy = F(Sh);
  const zh = { name: "message-square-text", size: 24, node: [["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z", key: "18887p" }], ["path", { d: "M7 11h10", key: "1twpyw" }], ["path", { d: "M7 15h6", key: "d9of3u" }], ["path", { d: "M7 7h8", key: "af5zfr" }]] };
  zh.node;
  const Mh = F(zh);
  const Ah = { name: "monitor-cog", size: 24, node: [["path", { d: "M12 17v4", key: "1riwvh" }], ["path", { d: "m14.305 7.53.923-.382", key: "1mlnsw" }], ["path", { d: "m15.228 4.852-.923-.383", key: "82mpwg" }], ["path", { d: "m16.852 3.228-.383-.924", key: "ln4sir" }], ["path", { d: "m16.852 8.772-.383.923", key: "1dejw0" }], ["path", { d: "m19.148 3.228.383-.924", key: "192kgf" }], ["path", { d: "m19.53 9.696-.382-.924", key: "fiavlr" }], ["path", { d: "m20.772 4.852.924-.383", key: "1j8mgp" }], ["path", { d: "m20.772 7.148.924.383", key: "zix9be" }], ["path", { d: "M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7", key: "1tnzv8" }], ["path", { d: "M8 21h8", key: "1ev6f3" }], ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }]] };
  Ah.node;
  const cy = F(Ah);
  const Nh = { name: "monitor", size: 24, node: [["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }], ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }], ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]] };
  Nh.node;
  const sy = F(Nh);
  const Th = { name: "moon-star", size: 24, node: [["path", { d: "M18 5h4", key: "1lhgn2" }], ["path", { d: "M20 3v4", key: "1olli1" }], ["path", { d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401", key: "kfwtm" }]] };
  Th.node;
  const ma = F(Th);
  const Eh = { name: "moon", size: 24, node: [["path", { d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401", key: "kfwtm" }]] };
  Eh.node;
  const _h = F(Eh);
  const Dh = { name: "network", size: 24, node: [["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }], ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }], ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }], ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }], ["path", { d: "M12 12V8", key: "2874zd" }]] };
  Dh.node;
  const oy = F(Dh);
  const Ch = { name: "newspaper", size: 24, node: [["path", { d: "M15 18h-5", key: "95g1m2" }], ["path", { d: "M18 14h-8", key: "sponae" }], ["path", { d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2", key: "39pd36" }], ["rect", { width: "8", height: "4", x: "10", y: "6", rx: "1", key: "aywv1n" }]] };
  Ch.node;
  const fy = F(Ch);
  const wh = { name: "pencil", size: 24, node: [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z", key: "1a8usu" }], ["path", { d: "m15 5 4 4", key: "1mk7zo" }]] };
  wh.node;
  const ry = F(wh);
  const Oh = { name: "person-wheelchair-mobility", size: 24, node: [["path", { d: "M13.76 17.5a5 5 0 0 0-6.88-6", key: "2qq6rc" }], ["path", { d: "M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13", key: "7ev2qy" }], ["path", { d: "M4.24 14.5a5 5 0 0 0 6.88 6", key: "10kmtu" }], ["path", { d: "m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5", key: "gw8268" }], ["circle", { cx: "16", cy: "4", r: "1", fill: "currentColor", key: "1j6u0g" }]], aliases: ["accessibility"] };
  Oh.node;
  const dy = F(Oh);
  const kh = { name: "play", size: 24, node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z", key: "10ikf1" }]] };
  kh.node;
  const hy = F(kh);
  const Uh = { name: "plus", size: 24, node: [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "M12 5v14", key: "s699le" }]] };
  Uh.node;
  const my = F(Uh);
  const Hh = { name: "radio-tower", size: 24, node: [["path", { d: "M4.9 16.1C1 12.2 1 5.8 4.9 1.9", key: "s0qx1y" }], ["path", { d: "M7.8 4.7a6.14 6.14 0 0 0-.8 7.5", key: "1idnkw" }], ["circle", { cx: "12", cy: "9", r: "2", key: "1092wv" }], ["path", { d: "M16.2 4.8c2 2 2.26 5.11.8 7.47", key: "ojru2q" }], ["path", { d: "M19.1 1.9a9.96 9.96 0 0 1 0 14.1", key: "rhi7fg" }], ["path", { d: "M9.5 18h5", key: "mfy3pd" }], ["path", { d: "m8 22 4-11 4 11", key: "25yftu" }]] };
  Hh.node;
  const yy = F(Hh);
  const Rh = { name: "refresh-cw", size: 24, node: [["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }], ["path", { d: "M21 3v5h-5", key: "1q7to0" }], ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }], ["path", { d: "M8 16H3v5", key: "1cv678" }]] };
  Rh.node;
  const Bu = F(Rh);
  const qh = { name: "rotate-ccw", size: 24, node: [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }], ["path", { d: "M3 3v5h5", key: "1xhq8a" }]] };
  qh.node;
  const yo = F(qh);
  const Bh = { name: "search", size: 24, node: [["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }], ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]] };
  Bh.node;
  const Uu = F(Bh);
  const Zh = { name: "send", size: 24, node: [["path", { d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z", key: "16rpl6" }], ["path", { d: "M20.7 3.3 9.34 14.66", key: "zlf921" }]] };
  Zh.node;
  const vy = F(Zh);
  const Yh = { name: "settings-2", size: 24, node: [["path", { d: "M14 17H5", key: "gfn3mx" }], ["path", { d: "M19 7h-9", key: "6i9tg" }], ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }], ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]] };
  Yh.node;
  const Mo = F(Yh);
  const Gh = { name: "shield", size: 24, node: [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", key: "oel41y" }]] };
  Gh.node;
  const q1 = F(Gh);
  const Lh = { name: "sliders-horizontal", size: 24, node: [["path", { d: "M10 5H3", key: "1qgfaw" }], ["path", { d: "M12 19H3", key: "yhmn1j" }], ["path", { d: "M14 3v4", key: "1sua03" }], ["path", { d: "M16 17v4", key: "1q0r14" }], ["path", { d: "M21 12h-9", key: "1o4lsq" }], ["path", { d: "M21 19h-5", key: "1rlt1p" }], ["path", { d: "M21 5h-7", key: "1oszz2" }], ["path", { d: "M8 10v4", key: "tgpxqk" }], ["path", { d: "M8 12H3", key: "a7s4jb" }]] };
  Lh.node;
  const Ao = F(Lh);
  const Qh = { name: "sparkles", size: 24, node: [["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z", key: "1s2grr" }], ["path", { d: "M20 2v4", key: "1rf3ol" }], ["path", { d: "M22 4h-4", key: "gwowj6" }], ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]], aliases: ["stars"] };
  Qh.node;
  const Xh = F(Qh);
  const Vh = { name: "speaker", size: 24, node: [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }], ["path", { d: "M12 6h.01", key: "1vi96p" }], ["circle", { cx: "12", cy: "14", r: "4", key: "1jruaj" }], ["path", { d: "M12 14h.01", key: "1etili" }]] };
  Vh.node;
  const gy = F(Vh);
  const Kh = { name: "sun", size: 24, node: [["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }], ["path", { d: "M12 2v2", key: "tus03m" }], ["path", { d: "M12 20v2", key: "1lh1kg" }], ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }], ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }], ["path", { d: "M2 12h2", key: "1t8f8n" }], ["path", { d: "M20 12h2", key: "1q8mjw" }], ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }], ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]] };
  Kh.node;
  const vo = F(Kh);
  const Jh = { name: "sunrise", size: 24, node: [["path", { d: "M12 3v6", key: "1holv5" }], ["path", { d: "M16 17a4 4 0 0 0-8 0", key: "180win" }], ["path", { d: "m19.07 9.93-1.41 1.41", key: "1vdfeg" }], ["path", { d: "M2 17h2", key: "7oei6x" }], ["path", { d: "M20 17h2", key: "1fpfkl" }], ["path", { d: "M22 21H2", key: "1gy6en" }], ["path", { d: "m4.93 9.93 1.41 1.41", key: "1vwisp" }], ["path", { d: "m9 6 3-3 3 3", key: "1t5rr5" }]] };
  Jh.node;
  const py = F(Jh);
  const $h = { name: "sunset", size: 24, node: [["path", { d: "M12 9V3", key: "da5inc" }], ["path", { d: "m15 6-3 3-3-3", key: "u8yd54" }], ["path", { d: "M16 17a4 4 0 0 0-8 0", key: "180win" }], ["path", { d: "m19.07 9.93-1.41 1.41", key: "1vdfeg" }], ["path", { d: "M2 17h2", key: "7oei6x" }], ["path", { d: "M20 17h2", key: "1fpfkl" }], ["path", { d: "M22 21H2", key: "1gy6en" }], ["path", { d: "m4.93 9.93 1.41 1.41", key: "1vwisp" }]] };
  $h.node;
  const by = F($h);
  const Wh = { name: "thermometer", size: 24, node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0", key: "1qwqy4" }]] };
  Wh.node;
  const xy = F(Wh);
  const Fh = { name: "trash", size: 24, node: [["path", { d: "M10 11v6", key: "nco0om" }], ["path", { d: "M14 11v6", key: "outv1u" }], ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }], ["path", { d: "M3 6h18", key: "d0wm0j" }], ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]], aliases: ["trash-2"] };
  Fh.node;
  const go = F(Fh);
  const Ih = { name: "trophy", size: 24, node: [["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }], ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }], ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }], ["path", { d: "M4 22h16", key: "57wxv0" }], ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }], ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]] };
  Ih.node;
  const po = F(Ih);
  const Ph = { name: "tv", size: 24, node: [["path", { d: "m17 2-5 5-5-5", key: "16satq" }], ["rect", { width: "20", height: "15", x: "2", y: "7", rx: "2", key: "1e6viu" }]] };
  Ph.node;
  const Zu = F(Ph);
  const em = { name: "wifi", size: 24, node: [["path", { d: "M12 20h.01", key: "zekei9" }], ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }], ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]] };
  em.node;
  const jy = F(em);
  const tm = { name: "wind", size: 24, node: [["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }], ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }], ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]] };
  tm.node;
  const am = F(tm);
  const lm = { name: "x", size: 24, node: [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]] };
  lm.node;
  const ui = F(lm);
  function Sy({ images: s, seconds: r, reducedMotion: y, nightOpacity: f, accent: g }) {
    const M = s.join("|"), [A, B] = q.useState(0);
    return q.useEffect(() => B(0), [M]), q.useEffect(() => {
      if (s.length < 2 || y) return;
      const b = window.setInterval(() => B((v) => (v + 1) % s.length), Math.max(12, r) * 1e3);
      return () => window.clearInterval(b);
    }, [s.length, y, r, M]), u.jsxs("div", { className: "mural-background", "aria-hidden": "true", style: { "--mural-duration": "".concat(Math.max(20, r * 1.8), "s"), "--night-opacity": f }, children: [s.map((b, v) => u.jsx("div", { className: "mural-layer ".concat(v === A % s.length ? "is-active" : "", " ").concat(y ? "no-motion" : ""), children: u.jsx("img", { src: b, alt: "", draggable: false }) }, b)), u.jsx("div", { className: "mural-vignette" }), u.jsx("div", { className: "mural-grain" }), u.jsx("div", { className: "night-shade" }), u.jsx("div", { className: "accent-haze", style: { background: "radial-gradient(circle at 20% 85%, ".concat(g, "26, transparent 42%)") } })] });
  }
  const oi = [{ id: "ummalqura", name: "\u0623\u0645 \u0627\u0644\u0642\u0631\u0649 \u2014 \u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629", fajr: 18.5, ishaMinutes: 90 }, { id: "mwl", name: "\u0631\u0627\u0628\u0637\u0629 \u0627\u0644\u0639\u0627\u0644\u0645 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064A", fajr: 18, ishaAngle: 17 }, { id: "egypt", name: "\u0627\u0644\u0647\u064A\u0626\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0644\u0644\u0645\u0633\u0627\u062D\u0629", fajr: 19.5, ishaAngle: 17.5 }, { id: "karachi", name: "\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0639\u0644\u0648\u0645 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064A\u0629 \u2014 \u0643\u0631\u0627\u062A\u0634\u064A", fajr: 18, ishaAngle: 18 }, { id: "isna", name: "\u0623\u0645\u0631\u064A\u0643\u0627 \u0627\u0644\u0634\u0645\u0627\u0644\u064A\u0629 \u2014 ISNA", fajr: 15, ishaAngle: 15 }, { id: "turkey", name: "\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u062F\u064A\u0646\u064A\u0629 \u2014 \u062A\u0631\u0643\u064A\u0627", fajr: 18, ishaAngle: 17 }, { id: "france", name: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064A \u2014 \u0641\u0631\u0646\u0633\u0627", fajr: 12, ishaAngle: 12 }, { id: "kuwait", name: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0623\u0648\u0642\u0627\u0641 \u2014 \u0627\u0644\u0643\u0648\u064A\u062A", fajr: 18, ishaAngle: 17.5 }, { id: "qatar", name: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0623\u0648\u0642\u0627\u0641 \u2014 \u0642\u0637\u0631", fajr: 18, ishaMinutes: 90 }, { id: "singapore", name: "\u0645\u062C\u0644\u0633 \u0627\u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064A\u0629 \u2014 \u0633\u0646\u063A\u0627\u0641\u0648\u0631\u0629", fajr: 20, ishaAngle: 18 }, { id: "dubai", name: "\u0627\u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064A\u0629 \u0648\u0627\u0644\u0623\u0648\u0642\u0627\u0641 \u2014 \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A", fajr: 18.2, ishaAngle: 18.2 }, { id: "gulf", name: "\u0627\u0644\u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u062E\u0644\u064A\u062C\u064A", fajr: 19.5, ishaMinutes: 90 }];
  const B1 = { fajr: "\u0627\u0644\u0641\u062C\u0631", sunrise: "\u0627\u0644\u0634\u0631\u0648\u0642", dhuhr: "\u0627\u0644\u0638\u0647\u0631", asr: "\u0627\u0644\u0639\u0635\u0631", maghrib: "\u0627\u0644\u0645\u063A\u0631\u0628", isha: "\u0627\u0644\u0639\u0634\u0627\u0621" };
  const sl = Math.PI / 180;
  const Ba = (s) => Math.sin(s * sl);
  const Hu = (s) => Math.cos(s * sl);
  const zy = (s) => Math.tan(s * sl);
  const My = (s) => Math.asin(s) / sl;
  const Ay = (s) => Math.acos(s) / sl;
  const Ny = (s) => Math.atan(1 / s) / sl;
  const Z1 = (s) => (s % 24 + 24) % 24;
  function Ty(s, r, y) {
    let f = s, g = r;
    g <= 2 && (f -= 1, g += 12);
    const M = Math.floor(f / 100), A = 2 - M + Math.floor(M / 4);
    return Math.floor(365.25 * (f + 4716)) + Math.floor(30.6001 * (g + 1)) + y + A - 1524.5;
  }
  function so(s) {
    const r = s - 2451545, y = (357.529 + 0.98560028 * r) % 360, f = (280.459 + 0.98564736 * r) % 360, g = (f + 1.915 * Ba(y) + 0.02 * Ba(2 * y)) % 360, M = 23.439 - 36e-8 * r, A = My(Ba(M) * Ba(g));
    let B = Math.atan2(Hu(M) * Ba(g), Hu(g)) / sl / 15;
    B = (B % 24 + 24) % 24;
    const b = f / 15 - B;
    return { declination: A, equation: ((b + 12) % 24 + 24) % 24 - 12 };
  }
  function di(s, r) {
    const y = new Intl.DateTimeFormat("en-CA", { timeZone: r, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(s), f = (g) => {
      var _a;
      return Number(((_a = y.find((M) => M.type === g)) == null ? void 0 : _a.value) || 0);
    };
    return { year: f("year"), month: f("month"), day: f("day"), hour: f("hour"), minute: f("minute"), second: f("second") };
  }
  function nm(s, r) {
    const y = di(s, r);
    return Date.UTC(y.year, y.month - 1, y.day, y.hour, y.minute, y.second) - Math.floor(s.getTime() / 1e3) * 1e3;
  }
  function Cu(s, r, y = 0) {
    const f = Date.UTC(s.year, s.month - 1, s.day) + y * 36e5;
    let g = f;
    for (let M = 0; M < 3; M += 1) g = f - nm(new Date(g), r);
    return new Date(g);
  }
  function Ru(s, r, y = "auto", f = 1) {
    var _a, _b, _c, _d, _e;
    const g = di(s, r.timeZone), M = oi.find((R) => R.id === (y === "auto" ? r.method : y)) || oi[0], A = Ty(g.year, g.month, g.day) - r.lng / 360, B = (R) => Z1(12 - so(A + R).equation), b = (R, Z, H) => {
      const le = so(A + Z).declination, me = B(Z), ee = -Ba(R) - Ba(le) * Ba(r.lat), oe = Hu(le) * Hu(r.lat), Ke = Ay(ee / oe) / 15;
      return me + H * Ke;
    }, v = (R, Z) => {
      const H = so(A + Z).declination, le = -Ny(R + zy(Math.abs(r.lat - H)));
      return b(le, Z, 1);
    }, k = { fajr: 5 / 24, sunrise: 6 / 24, dhuhr: 12 / 24, asr: 13 / 24, maghrib: 18 / 24, isha: 18 / 24 }, U = Cu(g, r.timeZone, 12), x = Number(new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { timeZone: r.timeZone, month: "numeric" }).format(U)), Q = M.id === "ummalqura" && x === 9 ? 120 : M.ishaMinutes;
    let w = { fajr: b(M.fajr, k.fajr, -1), sunrise: b(0.833, k.sunrise, -1), dhuhr: B(k.dhuhr) + 1 / 60, asr: v(f, k.asr), maghrib: b((_a = M.maghribAngle) != null ? _a : 0.833, k.maghrib, 1), isha: 0 };
    w.isha = Q != null ? w.maghrib + Q / 60 : b((_b = M.ishaAngle) != null ? _b : 17, k.isha, 1), w = __spreadProps(__spreadValues({}, w), { fajr: b(M.fajr, w.fajr / 24, -1), sunrise: b(0.833, w.sunrise / 24, -1), dhuhr: B(w.dhuhr / 24) + 1 / 60, asr: v(f, w.asr / 24), maghrib: b((_c = M.maghribAngle) != null ? _c : 0.833, w.maghrib / 24, 1) }), w.isha = Q != null ? w.maghrib + Q / 60 : b((_d = M.ishaAngle) != null ? _d : 17, w.isha / 24, 1);
    const X = Z1(w.sunrise - w.maghrib);
    !Number.isFinite(w.fajr) && Number.isFinite(w.sunrise) && (w.fajr = w.sunrise - X * (M.fajr / 60)), !Number.isFinite(w.isha) && Number.isFinite(w.maghrib) && (w.isha = w.maghrib + X * (((_e = M.ishaAngle) != null ? _e : 17) / 60));
    const Y = Cu(g, r.timeZone, 12), $ = nm(Y, r.timeZone) / 36e5 - r.lng / 15;
    return Object.keys(w).forEach((R) => {
      w[R] += $;
    }), Object.keys(B1).map((R) => ({ name: R, label: B1[R], date: Cu(g, r.timeZone, w[R]) }));
  }
  function Ey(s, r, y = "auto", f = 1) {
    const M = Ru(s, r, y, f).filter((A) => A.name !== "sunrise").find((A) => A.date.getTime() > s.getTime());
    return M || Ru(new Date(s.getTime() + 24 * 36e5), r, y, f).find((A) => A.name === "fajr");
  }
  function im(s) {
    const r = Math.max(0, Math.floor(s / 1e3)), y = Math.floor(r / 3600), f = Math.floor(r % 3600 / 60), g = r % 60;
    return { hours: y, minutes: f, seconds: g, text: "".concat(String(y).padStart(2, "0"), ":").concat(String(f).padStart(2, "0"), ":").concat(String(g).padStart(2, "0")) };
  }
  function Ya(s, r, y, f = false) {
    return new Intl.DateTimeFormat("ar-SA", { timeZone: r, hour: "2-digit", minute: "2-digit", second: f ? "2-digit" : void 0, hourCycle: y ? "h23" : "h12" }).format(s);
  }
  function No(s) {
    try {
      const r = localStorage.getItem(s);
      return r ? JSON.parse(r) : null;
    } catch (e) {
      return null;
    }
  }
  function To(s, r) {
    try {
      localStorage.setItem(s, JSON.stringify(r));
    } catch (e) {
    }
  }
  const um = { 0: "\u0635\u0627\u0641\u064D", 1: "\u063A\u0627\u0626\u0645 \u062C\u0632\u0626\u064A\u064B\u0627", 2: "\u0645\u062A\u0642\u0644\u0628", 3: "\u063A\u0627\u0626\u0645", 45: "\u0636\u0628\u0627\u0628", 48: "\u0636\u0628\u0627\u0628 \u0645\u062A\u062C\u0645\u062F", 51: "\u0631\u0630\u0627\u0630 \u062E\u0641\u064A\u0641", 53: "\u0631\u0630\u0627\u0630", 55: "\u0631\u0630\u0627\u0630 \u0643\u062B\u064A\u0641", 56: "\u0631\u0630\u0627\u0630 \u0628\u0627\u0631\u062F", 57: "\u0631\u0630\u0627\u0630 \u0645\u062A\u062C\u0645\u062F", 61: "\u0645\u0637\u0631 \u062E\u0641\u064A\u0641", 63: "\u0645\u0637\u0631", 65: "\u0645\u0637\u0631 \u063A\u0632\u064A\u0631", 66: "\u0645\u0637\u0631 \u0645\u062A\u062C\u0645\u062F", 67: "\u0645\u0637\u0631 \u0645\u062A\u062C\u0645\u062F \u063A\u0632\u064A\u0631", 71: "\u062B\u0644\u062C \u062E\u0641\u064A\u0641", 73: "\u062B\u0644\u062C", 75: "\u062B\u0644\u062C \u0643\u062B\u064A\u0641", 77: "\u062D\u0628\u064A\u0628\u0627\u062A \u062B\u0644\u062C\u064A\u0629", 80: "\u0632\u062E\u0627\u062A \u062E\u0641\u064A\u0641\u0629", 81: "\u0632\u062E\u0627\u062A \u0645\u0637\u0631", 82: "\u0632\u062E\u0627\u062A \u063A\u0632\u064A\u0631\u0629", 85: "\u0632\u062E\u0627\u062A \u062B\u0644\u062C\u064A\u0629", 86: "\u062B\u0644\u0648\u062C \u063A\u0632\u064A\u0631\u0629", 95: "\u0639\u0627\u0635\u0641\u0629 \u0631\u0639\u062F\u064A\u0629", 96: "\u0631\u0639\u062F \u0648\u0628\u064E\u0631\u064E\u062F", 99: "\u0639\u0627\u0635\u0641\u0629 \u0648\u0628\u064E\u0631\u064E\u062F \u063A\u0632\u064A\u0631" };
  function _y(s) {
    return __async(this, null, function* () {
      const r = "sakina-weather-".concat(s.id), y = No(r);
      try {
        const f = new AbortController(), g = window.setTimeout(() => f.abort(), 1e4), M = new URL("https://api.open-meteo.com/v1/forecast");
        M.searchParams.set("latitude", String(s.lat)), M.searchParams.set("longitude", String(s.lng)), M.searchParams.set("current", "temperature_2m,weather_code,wind_speed_10m"), M.searchParams.set("daily", "temperature_2m_max,temperature_2m_min"), M.searchParams.set("timezone", "auto"), M.searchParams.set("forecast_days", "2");
        const A = yield fetch(M, { signal: f.signal });
        if (window.clearTimeout(g), !A.ok) throw new Error("HTTP ".concat(A.status));
        const B = yield A.json(), b = { temperature: B.current.temperature_2m, weatherCode: B.current.weather_code, windSpeed: B.current.wind_speed_10m, tomorrowMax: B.daily.temperature_2m_max[1], tomorrowMin: B.daily.temperature_2m_min[1], updatedAt: Date.now() };
        return To(r, b), { weather: b, cached: false };
      } catch (e) {
        return { weather: y, cached: true, error: y ? "\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u061B \u062A\u064F\u0639\u0631\u0636 \u0622\u062E\u0631 \u0642\u0631\u0627\u0621\u0629 \u0645\u062D\u0641\u0648\u0638\u0629." : "\u0627\u0644\u0637\u0642\u0633 \u064A\u062D\u062A\u0627\u062C \u0627\u062A\u0635\u0627\u0644\u064B\u0627 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A. \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0639\u0646\u062F \u062A\u0648\u0641\u0631\u0647." };
      }
    });
  }
  function Dy(s, r) {
    var _a, _b;
    return { id: "".concat(r, "-").concat(s.idEvent || "".concat(s.strHomeTeam, "-").concat(s.dateEvent)), home: s.strHomeTeam || "\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0645\u0636\u064A\u0641", away: s.strAwayTeam || "\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0636\u064A\u0641", homeBadge: s.strHomeTeamBadge || void 0, awayBadge: s.strAwayTeamBadge || void 0, date: s.dateEvent || "", time: s.strTime || "00:00:00", competition: s.strLeague || (r === "national" ? "\u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0633\u0639\u0648\u062F\u064A" : "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646"), venue: s.strVenue || void 0, homeScore: s.intHomeScore === "" ? null : (_a = s.intHomeScore) != null ? _a : null, awayScore: s.intAwayScore === "" ? null : (_b = s.intAwayScore) != null ? _b : null, thumb: s.strThumb, source: r };
  }
  function Cy() {
    return __async(this, null, function* () {
      const s = "sakina-sports-cache", r = No(s), y = [{ url: "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4668", source: "league" }, { url: "https://www.thesportsdb.com/api/v1/json/123/eventsnext.php?id=136137", source: "national" }, { url: "https://www.thesportsdb.com/api/v1/json/123/eventslast.php?id=136137", source: "national" }], f = yield Promise.allSettled(y.map((_0) => __async(null, [_0], function* ({ url: A }) {
        const B = yield fetch(A);
        if (!B.ok) throw new Error("Sports source unavailable");
        const b = yield B.json();
        return b.events || b.results || [];
      }))), g = [];
      f.forEach((A, B) => {
        A.status === "fulfilled" && A.value.forEach((b) => g.push(Dy(b, y[B].source)));
      });
      const M = [...new Map(g.map((A) => ["".concat(A.home, "-").concat(A.away, "-").concat(A.date), A])).values()];
      if (M.length) {
        window.__rb && window.__rb(M);
        try {
          window.__fill && (yield window.__fill(M));
        } catch (e) {
        }
        window.__rb && window.__rb(M);
        const A = { matches: M, updatedAt: Date.now() };
        return To(s, A), __spreadProps(__spreadValues({}, A), { cached: false });
      }
      return { matches: (r == null ? void 0 : r.matches) || [], updatedAt: (r == null ? void 0 : r.updatedAt) || 0, cached: true, error: r ? "\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u061B \u062A\u064F\u0639\u0631\u0636 \u0622\u062E\u0631 \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062D\u0641\u0648\u0638\u0629." : "\u0644\u0645 \u062A\u0635\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0623\u0648 \u0623\u0636\u0641 \u0645\u0648\u0639\u062F\u064B\u0627 \u064A\u062F\u0648\u064A\u064B\u0627." };
    });
  }
  function wy() {
    return __async(this, null, function* () {
      const s = "sakina-news-cache", r = No(s);
      try {
        const f = yield fetch("https://api.rss2json.com/v1/api.json?rss_url=".concat(encodeURIComponent("https://news.google.com/rss/search?q=%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AE%D8%A8%20%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%20%D8%A3%D9%88%20%D8%AF%D9%88%D8%B1%D9%8A%20%D8%B1%D9%88%D8%B4%D9%86&hl=ar&gl=SA&ceid=SA:ar")));
        if (!f.ok) throw new Error("News service unavailable");
        const g = yield f.json();
        if (g.status !== "ok") throw new Error(g.message || "News feed unavailable");
        const M = (g.items || []).slice(0, 10).map((B) => {
          const b = B.title || "\u062E\u0628\u0631 \u0631\u064A\u0627\u0636\u064A", v = b.split(" - "), k = v.length > 1 ? v.pop() : void 0;
          return { title: v.join(" - ") || b, link: B.link || "", publishedAt: B.pubDate || "", source: B.author || k || "Google News" };
        });
        if (!M.length) throw new Error("No news items");
        const A = { news: M, updatedAt: Date.now() };
        return To(s, A), __spreadProps(__spreadValues({}, A), { cached: false });
      } catch (e) {
        return { news: (r == null ? void 0 : r.news) || [], updatedAt: (r == null ? void 0 : r.updatedAt) || 0, cached: true, error: r ? "\u062A\u0639\u0630\u0631 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0623\u062E\u0628\u0627\u0631\u061B \u062A\u064F\u0639\u0631\u0636 \u0622\u062E\u0631 \u0646\u0634\u0631\u0629 \u0645\u062D\u0641\u0648\u0638\u0629." : "\u0627\u0644\u0623\u062E\u0628\u0627\u0631 \u062A\u062D\u062A\u0627\u062C \u0627\u062A\u0635\u0627\u0644\u064B\u0627. \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0631\u0633\u0645\u064A\u0629 \u0645\u062A\u0627\u062D\u0629 \u0623\u062F\u0646\u0627\u0647." };
      }
    });
  }
  const ol = '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>';
  const fl = '</title><path d="';
  const rl = '"/></svg>';
  const Oy = { title: "Apple TV", slug: "appletv", get svg() {
    return ol + "Apple TV" + fl + this.path + rl;
  }, path: "M20.57 17.735h-1.815l-3.34-9.203h1.633l2.02 5.987c.075.231.273.9.586 2.012l.297-.997.33-1.006 2.094-6.004H24zm-5.344-.066a5.76 5.76 0 0 1-1.55.207c-1.23 0-1.84-.693-1.84-2.087V9.646h-1.063V8.532h1.121V7.081l1.476-.602v2.062h1.707v1.113H13.38v5.805c0 .446.074.75.214.932.14.182.396.264.75.264.207 0 .495-.041.883-.115zm-7.29-5.343c.017 1.764 1.55 2.358 1.567 2.366-.017.042-.248.842-.808 1.658-.487.71-.99 1.418-1.79 1.435-.783.016-1.03-.462-1.93-.462-.89 0-1.17.445-1.913.478-.758.025-1.344-.775-1.838-1.484-.998-1.451-1.765-4.098-.734-5.88.51-.89 1.426-1.451 2.416-1.46.75-.016 1.468.512 1.93.512.461 0 1.327-.627 2.234-.536.38.016 1.452.157 2.136 1.154-.058.033-1.278.743-1.27 2.219M6.468 7.988c.404-.495.685-1.18.61-1.864-.585.025-1.294.388-1.723.883-.38.437-.71 1.138-.619 1.806.652.05 1.328-.338 1.732-.825Z", source: "https://en.wikipedia.org/wiki/File:Apple_TV_(logo).svg", hex: "000000" };
  const ky = { title: "Jellyfin", slug: "jellyfin", get svg() {
    return ol + "Jellyfin" + fl + this.path + rl;
  }, path: "M12 .002C8.826.002-1.398 18.537.16 21.666c1.56 3.129 22.14 3.094 23.682 0C25.384 18.573 15.177 0 12 0zm7.76 18.949c-1.008 2.028-14.493 2.05-15.514 0C3.224 16.9 9.92 4.755 12.003 4.755c2.081 0 8.77 12.166 7.759 14.196zM12 9.198c-1.054 0-4.446 6.15-3.93 7.189.518 1.04 7.348 1.027 7.86 0 .511-1.027-2.874-7.19-3.93-7.19z", source: "https://jellyfin.org/docs/general/contributing/branding.html", hex: "00A4DC", guidelines: "https://jellyfin.org/docs/general/contributing/branding.html" };
  const Uy = { title: "Netflix", slug: "netflix", get svg() {
    return ol + "Netflix" + fl + this.path + rl;
  }, path: "m5.398 0 8.348 23.602c2.346.059 4.856.398 4.856.398L10.113 0H5.398zm8.489 0v9.172l4.715 13.33V0h-4.715zM5.398 1.5V24c1.873-.225 2.81-.312 4.715-.398V14.83L5.398 1.5z", source: "https://brand.netflix.com/en/assets/logos", hex: "E50914", guidelines: "https://brand.netflix.com/en/assets/logos" };
  const Hy = { title: "Plex", slug: "plex", get svg() {
    return ol + "Plex" + fl + this.path + rl;
  }, path: "M3.987 8.409c-.96 0-1.587.28-2.12.933v-.72H0v8.88s.038.018.127.037c.138.03.821.187 1.331-.249.441-.377.542-.814.542-1.318v-1.283c.533.573 1.147.813 2 .813 1.84 0 3.253-1.493 3.253-3.48 0-2.12-1.36-3.613-3.266-3.613Zm16.748 5.595.406.591c.391.614.894.906 1.492.908.621-.012 1.064-.562 1.226-.755 0 0-.307-.27-.686-.72-.517-.614-1.214-1.755-1.24-1.803l-1.198 1.779Zm-3.205-1.955c0-2.08-1.52-3.64-3.52-3.64s-3.467 1.587-3.467 3.573a3.48 3.48 0 0 0 3.507 3.52c1.413 0 2.626-.84 3.253-2.293h-2.04l-.093.093c-.427.4-.72.533-1.227.533-.787 0-1.373-.506-1.453-1.266h4.986c.04-.214.054-.307.054-.52Zm-7.671-.219c0 .769.11 1.701.868 2.722l.056.069c-.306.526-.742.88-1.248.88-.399 0-.814-.211-1.138-.579a2.177 2.177 0 0 1-.538-1.441V6.409H9.86l-.001 5.421Zm9.283 3.46h-2.39l2.247-3.332-2.247-3.335h2.39l2.248 3.335-2.248 3.332Zm1.593-1.286Zm-17.162-.342c-.933 0-1.68-.773-1.68-1.72s.76-1.666 1.68-1.666c.92 0 1.68.733 1.68 1.68 0 .946-.733 1.706-1.68 1.706Zm18.361-1.974L24 8.622h-2.391l-.87 1.293 1.195 1.773Zm-9.404-.466c.16-.706.72-1.133 1.493-1.133.773 0 1.373.467 1.507 1.133h-3Z", source: "https://brand.plex.tv", hex: "EBAF00", guidelines: "https://brand.plex.tv" };
  const Ry = { title: "Spotify", slug: "spotify", get svg() {
    return ol + "Spotify" + fl + this.path + rl;
  }, path: "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z", source: "https://developer.spotify.com/documentation/general/design-and-branding/#using-our-logo", hex: "1ED760", guidelines: "https://developer.spotify.com/documentation/general/design-and-branding/#using-our-logo" };
  const qy = { title: "Twitch", slug: "twitch", get svg() {
    return ol + "Twitch" + fl + this.path + rl;
  }, path: "M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z", source: "https://brand.twitch.tv", hex: "9146FF", guidelines: "https://brand.twitch.tv" };
  const cm = { title: "YouTube", slug: "youtube", get svg() {
    return ol + "YouTube" + fl + this.path + rl;
  }, path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", source: "https://www.youtube.com/howyoutubeworks/resources/brand-resources/#logos-icons-and-colors", hex: "FF0000", guidelines: "https://www.youtube.com/howyoutubeworks/resources/brand-resources/#logos-icons-and-colors" };
  const By = { youtube: cm, netflix: Uy, appletv: Oy, spotify: Ry, twitch: qy, plex: Hy, jellyfin: ky };
  function Zy({ app: s, size: r = "normal" }) {
    const [y, f] = q.useState(false);
    if (q.useEffect(() => f(false), [s.iconUrl]), s.iconUrl && !y) return u.jsx("img", { className: "brand-image brand-".concat(r), src: s.iconUrl, alt: "", onError: () => f(true) });
    const g = s.brand ? By[s.brand] : null;
    return g ? u.jsx("svg", { className: "brand-svg brand-".concat(r), viewBox: "0 0 24 24", "aria-hidden": "true", children: u.jsx("path", { fill: "currentColor", d: g.path }) }) : s.brand === "primevideo" ? u.jsxs("span", { className: "wordmark prime-mark brand-".concat(r), children: ["prime", u.jsx("span", { children: "video" })] }) : s.brand === "disneyplus" ? u.jsxs("span", { className: "wordmark disney-mark brand-".concat(r), children: ["Disney", u.jsx("span", { children: "+" })] }) : s.brand === "shahid" ? u.jsxs("span", { className: "wordmark shahid-mark brand-".concat(r), children: [u.jsx("i", {}), "\u0634\u0627\u0647\u062F"] }) : s.brand === "tod" ? u.jsx("span", { className: "wordmark tod-mark brand-".concat(r), children: "TOD" }) : s.brand === "stc" ? u.jsxs("span", { className: "wordmark stc-mark brand-".concat(r), children: ["stc", u.jsx("span", { children: "tv" })] }) : s.brand === "osn" ? u.jsxs("span", { className: "wordmark osn-mark brand-".concat(r), children: ["OSN", u.jsx("span", { children: "+" })] }) : s.brand === "kids" ? u.jsxs("span", { className: "kids-mark", children: [u.jsx("svg", { className: "brand-svg brand-".concat(r), viewBox: "0 0 24 24", children: u.jsx("path", { fill: "currentColor", d: cm.path }) }), u.jsx("b", { children: "KIDS" })] }) : s.brand === "channels" ? u.jsx(yy, { className: "brand-svg brand-".concat(r), strokeWidth: 1.5 }) : s.brand === "browser" ? u.jsx(sh, { className: "brand-svg brand-".concat(r), strokeWidth: 1.5 }) : u.jsx("span", { className: "wordmark brand-".concat(r), children: s.name.slice(0, 2) });
  }
  function an({ checked: s, onChange: r, label: y }) {
    return u.jsx("button", { type: "button", "data-focusable": true, className: "toggle ".concat(s ? "is-on" : ""), role: "switch", "aria-checked": s, "aria-label": y, onClick: () => r(!s), children: u.jsx("span", {}) });
  }
  function Ue({ title: s, description: r, children: y }) {
    return u.jsxs("div", { className: "setting-row", children: [u.jsxs("div", { children: [u.jsx("h4", { children: s }), r && u.jsx("p", { children: r })] }), u.jsx("div", { className: "setting-control", children: y })] });
  }
  function dl({ eyebrow: s, title: r, description: y, action: f }) {
    return u.jsxs("div", { className: "section-title reveal-item", children: [u.jsxs("div", { children: [u.jsx("span", { className: "eyebrow", children: s }), u.jsx("h1", { children: r }), y && u.jsx("p", { children: y })] }), f] });
  }
  function sm({ title: s, children: r, onClose: y, wide: f = false }) {
    return u.jsx("div", { className: "modal-scrim", role: "presentation", onMouseDown: (g) => {
      g.target === g.currentTarget && y();
    }, children: u.jsxs("section", { className: "modal-card ".concat(f ? "modal-wide" : ""), role: "dialog", "aria-modal": "true", "aria-label": s, children: [u.jsxs("header", { children: [u.jsx("h2", { children: s }), u.jsx("button", { className: "icon-button", "data-focusable": true, onClick: y, "aria-label": "\u0625\u063A\u0644\u0627\u0642", children: u.jsx(ui, {}) })] }), u.jsx("div", { className: "modal-body", children: r })] }) });
  }
  function om({ icon: s, title: r, description: y }) {
    return u.jsxs("div", { className: "empty-state", children: [u.jsx("div", { children: s }), u.jsx("h3", { children: r }), u.jsx("p", { children: y })] });
  }
  function fm({ app: s, favorite: r, onOpen: y, onFavorite: f, onPreview: g, compact: M = false }) {
    const [, rf] = q.useState(0), rr = q.useRef(null);
    q.useEffect(() => window.__mvSub(() => rf((n) => n + 1)), []);
    const gb = window.__mv.key === s.key;
    q.useEffect(() => {
      gb && rr.current && rr.current.focus();
    });
    return u.jsxs("article", { className: "app-card ".concat(M ? "app-card-compact" : "", " ").concat(gb ? "is-grabbed" : ""), style: { "--app-color": s.color }, onMouseEnter: () => g(s), onMouseLeave: () => g(null), children: [u.jsxs("button", __spreadProps(__spreadValues({ className: "app-launch", ref: rr, "data-focusable": true, onFocus: () => g(s) }, window.__lp(s, y)), { "aria-label": "\u0641\u062A\u062D ".concat(s.name), children: [u.jsx("span", { className: "app-icon-wrap", children: u.jsx(Zy, { app: s, size: M ? "normal" : "large" }) }), u.jsxs("span", { className: "app-copy", children: [u.jsx("strong", { children: s.name }), u.jsx("small", { children: s.description })] }), M && u.jsx("span", { className: "app-open-hint", children: "\u0641\u062A\u062D" })] }))] });
  }
  const Yy = [{ id: "all", label: "\u0627\u0644\u0643\u0644" }, { id: "video", label: "\u0623\u0641\u0644\u0627\u0645 \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u062A" }, { id: "arabic", label: "\u0639\u0631\u0628\u064A" }, { id: "sports", label: "\u0631\u064A\u0627\u0636\u0629" }, { id: "music", label: "\u0645\u0648\u0633\u064A\u0642\u0649" }, { id: "kids", label: "\u0623\u0637\u0641\u0627\u0644" }];
  function Gy({ apps: s, favorites: r, appOrder: y, loading: f, sourceNote: g, onRefresh: M, onOpen: A, onFavorite: B, onPreview: b, onReorder: v }) {
    const [k, U] = q.useState("all"), [x, Q] = q.useState(""), [w, X] = q.useState(false), Y = q.useMemo(() => s.filter((Z) => (k === "all" || (k === "favorites" ? r.includes(Z.key) : Z.category === k || k === "video" && ["video", "cinema", "tv", "arabic"].includes(Z.category))) && "".concat(Z.name, " ").concat(Z.description).toLowerCase().includes(x.trim().toLowerCase())).sort((Z, H) => {
      const le = y.indexOf(Z.key), me = y.indexOf(H.key);
      if (le >= 0 || me >= 0) return (le < 0 ? 999 : le) - (me < 0 ? 999 : me);
      const ee = Number(r.includes(H.key)) - Number(r.includes(Z.key));
      return ee || Z.name.localeCompare(H.name, "ar");
    }), [s, r, y, k, x]), $ = (R, Z) => {
      const H = R + Z;
      if (H < 0 || H >= Y.length) return;
      const le = [...Y];
      [le[R], le[H]] = [le[H], le[R]], v(le.map((me) => me.key));
    };
    return u.jsxs("div", { className: "panel-page apps-page scene-enter", children: [u.jsx(dl, { eyebrow: "\u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F \u0644\u0643\u0644 \u0645\u0627 \u062A\u062D\u0628", title: "\u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A", description: "\u0645\u0631\u0651\u0631 \u0639\u0644\u0649 \u0623\u064A \u062A\u0637\u0628\u064A\u0642 \u0644\u062A\u062A\u062D\u0648\u0644 \u0627\u0644\u0644\u0648\u062D\u0629 \u0625\u0644\u0649 \u0623\u062C\u0648\u0627\u0626\u0647\u060C \u0648\u0627\u0636\u063A\u0637 OK \u0644\u0644\u0641\u062A\u062D. \u0627\u0636\u063A\u0637 OK \u0645\u0637\u0648\u0644\u064B\u0627 \u0644\u062A\u062D\u0631\u064A\u0643 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u062A\u062B\u0628\u064A\u062A\u0647 \u0641\u064A \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0630\u064A \u062A\u0631\u064A\u062F.", action: u.jsxs("div", { className: "button-pair", children: [u.jsxs("button", { className: "glass-button ".concat(w ? "active" : ""), "data-focusable": true, onClick: () => X((R) => !R), children: [w ? u.jsx(qt, { size: 18 }) : u.jsx(R1, { size: 18 }), w ? "\u062A\u0645 \u0627\u0644\u062A\u0631\u062A\u064A\u0628" : "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A"] }), u.jsxs("button", { className: "glass-button", "data-focusable": true, onClick: M, disabled: f, children: [u.jsx(Bu, { className: f ? "spin" : "", size: 19 }), "\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u0626\u0645\u0629"] })] }) }), u.jsxs("div", { className: "source-note reveal-item", children: [u.jsx("span", { className: "status-dot" }), g] }), u.jsxs("div", { className: "apps-toolbar reveal-item", children: [u.jsxs("div", { className: "filter-row", children: [u.jsx(Ao, { size: 18 }), Yy.map((R) => u.jsx("button", { "data-focusable": true, className: "filter-chip ".concat(k === R.id ? "active" : ""), onClick: () => U(R.id), children: R.label }, R.id))] }), u.jsxs("label", { className: "search-field", children: [u.jsx(Uu, { size: 18 }), u.jsx("input", { "data-focusable": true, value: x, onChange: (R) => Q(R.target.value), placeholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u062A\u0637\u0628\u064A\u0642", "aria-label": "\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A" })] })] }), Y.length ? u.jsx("div", { className: "apps-grid reveal-item ".concat(w ? "is-organizing" : "", " ").concat((window.__mvCtx(Y.map((R) => R.key), (O) => v([...O, ...y.filter((K) => !O.includes(K))])), "")), children: Y.map((R, Z) => u.jsxs("div", { className: "organize-item", children: [u.jsx(fm, { app: R, favorite: r.includes(R.key), onOpen: A, onFavorite: B, onPreview: b }), w && u.jsxs("div", { className: "organize-controls", children: [u.jsx("button", { "data-focusable": true, disabled: Z === Y.length - 1, onClick: () => $(Z, 1), "aria-label": "\u062A\u0642\u062F\u064A\u0645 ".concat(R.name), children: u.jsx(V2, { size: 17 }) }), u.jsxs("span", { children: [u.jsx(R1, { size: 15 }), Z + 1] }), u.jsx("button", { "data-focusable": true, disabled: Z === 0, onClick: () => $(Z, -1), "aria-label": "\u062A\u0623\u062E\u064A\u0631 ".concat(R.name), children: u.jsx(ni, { size: 17 }) })] })] }, R.runtimeId)) }) : u.jsx(om, { icon: u.jsx(Uu, { size: 32 }), title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0647\u0646\u0627", description: x ? "\u062C\u0631\u0651\u0628 \u0643\u0644\u0645\u0629 \u0628\u062D\u062B \u0623\u062E\u0631\u0649 \u0623\u0648 \u0627\u062E\u062A\u0631 \u062A\u0635\u0646\u064A\u0641 \xAB\u0627\u0644\u0643\u0644\xBB." : "\u062D\u062F\u0651\u062B \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0623\u0648 \u063A\u064A\u0651\u0631 \u0627\u0644\u062A\u0635\u0646\u064A\u0641 \u0627\u0644\u062D\u0627\u0644\u064A." }), u.jsxs("div", { className: "remote-tip reveal-item", children: [u.jsx("kbd", { children: "OK" }), " \u0641\u062A\u062D \u0627\u0644\u062A\u0637\u0628\u064A\u0642 ", u.jsx("span", {}), " ", u.jsx("kbd", { children: "OK \u0645\u0637\u0648\u0644\u064B\u0627" }), " \u062A\u062D\u0631\u064A\u0643 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u062A\u062B\u0628\u064A\u062A\u0647"] })] });
  }
  const Y1 = [{ id: "makkah", name: "\u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 21.3891, lng: 39.8579, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "madinah", name: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0648\u0631\u0629", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 24.5247, lng: 39.5692, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "riyadh", name: "\u0627\u0644\u0631\u064A\u0627\u0636", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 24.7136, lng: 46.6753, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "jeddah", name: "\u062C\u062F\u0629", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 21.4858, lng: 39.1925, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "dammam", name: "\u0627\u0644\u062F\u0645\u0627\u0645", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 26.4207, lng: 50.0888, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "abha", name: "\u0623\u0628\u0647\u0627", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 18.2465, lng: 42.5117, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "jazan", name: "\u062C\u0627\u0632\u0627\u0646", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 16.8892, lng: 42.5511, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "farasan", name: "\u0641\u0631\u0633\u0627\u0646", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 16.7019, lng: 42.118, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "tabuk", name: "\u062A\u0628\u0648\u0643", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 28.3838, lng: 36.555, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "buraidah", name: "\u0628\u0631\u064A\u062F\u0629", country: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", countryCode: "SA", lat: 26.326, lng: 43.975, timeZone: "Asia/Riyadh", method: "ummalqura" }, { id: "doha", name: "\u0627\u0644\u062F\u0648\u062D\u0629", country: "\u0642\u0637\u0631", countryCode: "QA", lat: 25.2854, lng: 51.531, timeZone: "Asia/Qatar", method: "qatar" }, { id: "dubai", name: "\u062F\u0628\u064A", country: "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A", countryCode: "AE", lat: 25.2048, lng: 55.2708, timeZone: "Asia/Dubai", method: "dubai" }, { id: "abudhabi", name: "\u0623\u0628\u0648\u0638\u0628\u064A", country: "\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A", countryCode: "AE", lat: 24.4539, lng: 54.3773, timeZone: "Asia/Dubai", method: "dubai" }, { id: "kuwait", name: "\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0643\u0648\u064A\u062A", country: "\u0627\u0644\u0643\u0648\u064A\u062A", countryCode: "KW", lat: 29.3759, lng: 47.9774, timeZone: "Asia/Kuwait", method: "kuwait" }, { id: "manama", name: "\u0627\u0644\u0645\u0646\u0627\u0645\u0629", country: "\u0627\u0644\u0628\u062D\u0631\u064A\u0646", countryCode: "BH", lat: 26.2285, lng: 50.586, timeZone: "Asia/Bahrain", method: "gulf" }, { id: "muscat", name: "\u0645\u0633\u0642\u0637", country: "\u0639\u064F\u0645\u0627\u0646", countryCode: "OM", lat: 23.588, lng: 58.3829, timeZone: "Asia/Muscat", method: "gulf" }, { id: "cairo", name: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629", country: "\u0645\u0635\u0631", countryCode: "EG", lat: 30.0444, lng: 31.2357, timeZone: "Africa/Cairo", method: "egypt" }, { id: "amman", name: "\u0639\u0645\u0651\u0627\u0646", country: "\u0627\u0644\u0623\u0631\u062F\u0646", countryCode: "JO", lat: 31.9539, lng: 35.9106, timeZone: "Asia/Amman", method: "mwl" }, { id: "jerusalem", name: "\u0627\u0644\u0642\u062F\u0633", country: "\u0641\u0644\u0633\u0637\u064A\u0646", countryCode: "PS", lat: 31.7683, lng: 35.2137, timeZone: "Asia/Jerusalem", method: "mwl" }, { id: "baghdad", name: "\u0628\u063A\u062F\u0627\u062F", country: "\u0627\u0644\u0639\u0631\u0627\u0642", countryCode: "IQ", lat: 33.3152, lng: 44.3661, timeZone: "Asia/Baghdad", method: "mwl" }, { id: "beirut", name: "\u0628\u064A\u0631\u0648\u062A", country: "\u0644\u0628\u0646\u0627\u0646", countryCode: "LB", lat: 33.8938, lng: 35.5018, timeZone: "Asia/Beirut", method: "mwl" }, { id: "damascus", name: "\u062F\u0645\u0634\u0642", country: "\u0633\u0648\u0631\u064A\u0627", countryCode: "SY", lat: 33.5138, lng: 36.2765, timeZone: "Asia/Damascus", method: "mwl" }, { id: "tunis", name: "\u062A\u0648\u0646\u0633", country: "\u062A\u0648\u0646\u0633", countryCode: "TN", lat: 36.8065, lng: 10.1815, timeZone: "Africa/Tunis", method: "mwl" }, { id: "algiers", name: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631", country: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631", countryCode: "DZ", lat: 36.7538, lng: 3.0588, timeZone: "Africa/Algiers", method: "mwl" }, { id: "casablanca", name: "\u0627\u0644\u062F\u0627\u0631 \u0627\u0644\u0628\u064A\u0636\u0627\u0621", country: "\u0627\u0644\u0645\u063A\u0631\u0628", countryCode: "MA", lat: 33.5731, lng: -7.5898, timeZone: "Africa/Casablanca", method: "mwl" }, { id: "khartoum", name: "\u0627\u0644\u062E\u0631\u0637\u0648\u0645", country: "\u0627\u0644\u0633\u0648\u062F\u0627\u0646", countryCode: "SD", lat: 15.5007, lng: 32.5599, timeZone: "Africa/Khartoum", method: "egypt" }, { id: "sanaa", name: "\u0635\u0646\u0639\u0627\u0621", country: "\u0627\u0644\u064A\u0645\u0646", countryCode: "YE", lat: 15.3694, lng: 44.191, timeZone: "Asia/Aden", method: "ummalqura" }, { id: "istanbul", name: "\u0625\u0633\u0637\u0646\u0628\u0648\u0644", country: "\u062A\u0631\u0643\u064A\u0627", countryCode: "TR", lat: 41.0082, lng: 28.9784, timeZone: "Europe/Istanbul", method: "turkey" }, { id: "london", name: "\u0644\u0646\u062F\u0646", country: "\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629", countryCode: "GB", lat: 51.5072, lng: -0.1276, timeZone: "Europe/London", method: "mwl" }, { id: "paris", name: "\u0628\u0627\u0631\u064A\u0633", country: "\u0641\u0631\u0646\u0633\u0627", countryCode: "FR", lat: 48.8566, lng: 2.3522, timeZone: "Europe/Paris", method: "france" }, { id: "berlin", name: "\u0628\u0631\u0644\u064A\u0646", country: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627", countryCode: "DE", lat: 52.52, lng: 13.405, timeZone: "Europe/Berlin", method: "mwl" }, { id: "newyork", name: "\u0646\u064A\u0648\u064A\u0648\u0631\u0643", country: "\u0627\u0644\u0648\u0644\u0627\u064A\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u0629", countryCode: "US", lat: 40.7128, lng: -74.006, timeZone: "America/New_York", method: "isna" }, { id: "toronto", name: "\u062A\u0648\u0631\u0648\u0646\u062A\u0648", country: "\u0643\u0646\u062F\u0627", countryCode: "CA", lat: 43.6532, lng: -79.3832, timeZone: "America/Toronto", method: "isna" }, { id: "sydney", name: "\u0633\u064A\u062F\u0646\u064A", country: "\u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627", countryCode: "AU", lat: -33.8688, lng: 151.2093, timeZone: "Australia/Sydney", method: "mwl" }, { id: "kualalumpur", name: "\u0643\u0648\u0627\u0644\u0627\u0644\u0645\u0628\u0648\u0631", country: "\u0645\u0627\u0644\u064A\u0632\u064A\u0627", countryCode: "MY", lat: 3.139, lng: 101.6869, timeZone: "Asia/Kuala_Lumpur", method: "singapore" }, { id: "jakarta", name: "\u062C\u0627\u0643\u0631\u062A\u0627", country: "\u0625\u0646\u062F\u0648\u0646\u064A\u0633\u064A\u0627", countryCode: "ID", lat: -6.2088, lng: 106.8456, timeZone: "Asia/Jakarta", method: "singapore" }];
  const ii = [{ id: "heritage", name: "\u0627\u0644\u0628\u064A\u062A", eyebrow: "\u0644\u0648\u062D\u0629 \u0645\u0646 \u062A\u0631\u0627\u062B\u0646\u0627", title: "\u0633\u0643\u064A\u0646\u0629 \u062A\u0645\u0644\u0623 \u0627\u0644\u0645\u0643\u0627\u0646", description: "\u0627\u0644\u062D\u0631\u0645 \u0648\u0627\u0644\u0646\u062E\u064A\u0644 \u0648\u0627\u0644\u0633\u062F\u0648 \u0648\u0627\u0644\u0628\u064A\u062A \u0627\u0644\u0646\u062C\u062F\u064A \u0641\u064A \u0644\u0648\u062D\u0629 \u0647\u0627\u062F\u0626\u0629\u060C \u0648\u0643\u0644 \u0645\u0627 \u064A\u0647\u0645 \u0623\u0647\u0644 \u0627\u0644\u0628\u064A\u062A \u0623\u0645\u0627\u0645\u0647\u0645.", images: ["images/haram.jpg", "images/najd.jpg", "images/desert.jpg"], accent: "#d6b778", accentRgb: "214,183,120", secondary: "#123c38", appCategories: ["video", "arabic", "tv", "music"] }, { id: "sports", name: "\u0627\u0644\u0631\u064A\u0627\u0636\u0629", eyebrow: "\u0627\u0644\u0623\u062E\u0636\u0631 \u0641\u064A \u0642\u0644\u0628 \u0627\u0644\u0645\u0634\u0647\u062F", title: "\u0645\u0644\u0639\u0628\u0643\u060C \u0623\u062E\u0628\u0627\u0631\u0643\u060C \u0645\u0628\u0627\u0631\u064A\u0627\u062A\u0643", description: "\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0648\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0648\u0622\u062E\u0631 \u0627\u0644\u0623\u062E\u0628\u0627\u0631\u060C \u0645\u0639 \u0623\u062C\u0648\u0627\u0621 \u0627\u0644\u0645\u0644\u0639\u0628 \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0631\u064A\u0627\u0636\u0629 \u0623\u0648\u0644\u064B\u0627.", images: ["images/sports.jpg"], accent: "#63e6a5", accentRgb: "99,230,165", secondary: "#075b3b", appCategories: ["sports", "video", "tv", "arabic"] }, { id: "cinema", name: "\u0627\u0644\u0633\u064A\u0646\u0645\u0627", eyebrow: "\u0633\u0647\u0631\u0629 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627", title: "\u0627\u0644\u0634\u0627\u0634\u0629 \u0635\u0627\u0631\u062A \u062F\u0627\u0631 \u0633\u064A\u0646\u0645\u0627", description: "\u0623\u062C\u0648\u0627\u0621 \u062F\u0627\u0643\u0646\u0629 \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0623\u0641\u0644\u0627\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u062F\u0645\u0629\u060C \u0645\u0639 \u0625\u0636\u0627\u0621\u0629 \u0623\u0647\u062F\u0623 \u0648\u062A\u0646\u0642\u0651\u0644 \u0633\u0631\u064A\u0639 \u0628\u064A\u0646 \u0645\u0646\u0635\u0627\u062A\u0643.", images: ["images/cinema.jpg", "images/drama.jpg"], accent: "#ff8a79", accentRgb: "255,138,121", secondary: "#69233a", appCategories: ["video", "arabic", "cinema", "tv"] }, { id: "ramadan", name: "\u0631\u0645\u0636\u0627\u0646", eyebrow: "\u0644\u064A\u0627\u0644\u064D \u0623\u0642\u0631\u0628", title: "\u0631\u0645\u0636\u0627\u0646 \u064A\u062C\u0645\u0639\u0646\u0627", description: "\u0627\u0644\u0625\u0645\u0633\u0627\u0643 \u0648\u0627\u0644\u0625\u0641\u0637\u0627\u0631 \u0648\u0627\u0644\u0623\u0630\u0643\u0627\u0631 \u0648\u0639\u062F\u0651\u0627\u062F \u0627\u0644\u0639\u064A\u062F \u0641\u064A \u0648\u0627\u062C\u0647\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0645\u0639 \u0647\u062F\u0648\u0621 \u064A\u0644\u064A\u0642 \u0628\u0627\u0644\u0644\u064A\u0627\u0644\u064A.", images: ["images/ramadan.jpg", "images/haram.jpg"], accent: "#f2d28b", accentRgb: "242,210,139", secondary: "#28305f", appCategories: ["arabic", "video", "music", "tv"] }, { id: "family", name: "\u0627\u0644\u0639\u0627\u0626\u0644\u0629", eyebrow: "\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0644\u0643\u0644 \u0627\u0644\u0628\u064A\u062A", title: "\u0648\u0642\u062A\u0646\u0627 \u0623\u062D\u0644\u0649 \u0645\u0639 \u0628\u0639\u0636", description: "\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0648\u0627\u0644\u0639\u0627\u0626\u0644\u0629 \u0623\u0648\u0644\u064B\u0627\u060C \u0628\u0623\u0644\u0648\u0627\u0646 \u062F\u0627\u0641\u0626\u0629 \u0648\u0623\u0632\u0631\u0627\u0631 \u0643\u0628\u064A\u0631\u0629 \u064A\u0633\u0647\u0644 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u064A\u0647\u0627 \u0628\u0627\u0644\u0631\u064A\u0645\u0648\u062A.", images: ["images/desert.jpg", "images/najd.jpg"], accent: "#ffcb78", accentRgb: "255,203,120", secondary: "#8b4c57", appCategories: ["kids", "video", "arabic", "music"] }, { id: "music", name: "\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649", eyebrow: "\u0625\u064A\u0642\u0627\u0639 \u0627\u0644\u0645\u0643\u0627\u0646", title: "\u0645\u0633\u0627\u062D\u062A\u0643 \u0639\u0644\u0649 \u0630\u0648\u0642\u0643", description: "\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u0627\u0644\u0628\u0648\u062F\u0643\u0627\u0633\u062A \u0648\u0635\u0646\u0627\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0641\u064A \u0627\u0644\u0645\u0642\u062F\u0645\u0629 \u0645\u0639 \u0644\u0648\u062D\u0629 \u0644\u0648\u0646\u064A\u0629 \u0646\u0627\u0628\u0636\u0629 \u0648\u0647\u0627\u062F\u0626\u0629 \u0641\u064A \u0622\u0646.", images: ["images/music.jpg", "images/creator.jpg"], accent: "#c8a7ff", accentRgb: "200,167,255", secondary: "#463474", appCategories: ["music", "creator", "video", "gaming"] }];
  const wu = [{ key: "youtube", ids: ["youtube.leanback.v4", "youtube.leanback"], name: "YouTube", description: "\u0641\u064A\u062F\u064A\u0648 \u0648\u0635\u0646\u0651\u0627\u0639 \u0645\u062D\u062A\u0648\u0649", category: "creator", color: "#ff0033", backdrop: "images/creator.jpg", url: "https://www.youtube.com/tv", brand: "youtube" }, { key: "netflix", ids: ["netflix"], name: "Netflix", description: "\u0623\u0641\u0644\u0627\u0645 \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u062A", category: "video", color: "#e50914", backdrop: "images/cinema.jpg", url: "https://www.netflix.com", brand: "netflix" }, { key: "shahid", ids: ["com.mbc.shahid", "com.shahid.shahid", "shahid"], name: "\u0634\u0627\u0647\u062F", description: "\u062F\u0631\u0627\u0645\u0627 \u0639\u0631\u0628\u064A\u0629 \u0648\u0628\u0631\u0627\u0645\u062C", category: "arabic", color: "#00d6a4", backdrop: "images/drama.jpg", url: "https://shahid.mbc.net", brand: "shahid" }, { key: "prime", ids: ["com.amazon.amazonvideo.webos", "amazon", "primevideo"], name: "Prime Video", description: "\u0623\u0641\u0644\u0627\u0645 \u0648\u0623\u0639\u0645\u0627\u0644 \u0623\u0635\u0644\u064A\u0629", category: "video", color: "#00a8e1", backdrop: "images/drama.jpg", url: "https://www.primevideo.com", brand: "primevideo" }, { key: "disney", ids: ["com.disney.disneyplus-prod", "disneyplus"], name: "Disney+", description: "\u0639\u0627\u0626\u0644\u0629 \u0648\u0645\u063A\u0627\u0645\u0631\u0627\u062A", category: "kids", color: "#75bfff", backdrop: "images/cinema.jpg", url: "https://www.disneyplus.com", brand: "disneyplus" }, { key: "appletv", ids: ["com.apple.appletv", "com.apple.atve"], name: "Apple TV", description: "\u0623\u0641\u0644\u0627\u0645 \u0648\u0628\u0631\u0627\u0645\u062C Apple", category: "video", color: "#e9edf5", backdrop: "images/cinema.jpg", url: "https://tv.apple.com", brand: "appletv" }, { key: "spotify", ids: ["spotify-beehive", "spotify"], name: "Spotify", description: "\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u0628\u0648\u062F\u0643\u0627\u0633\u062A", category: "music", color: "#1ed760", backdrop: "images/music.jpg", url: "https://open.spotify.com", brand: "spotify" }, { key: "twitch", ids: ["tv.twitch.tv.starshot.lg", "twitch", "tv.twitch"], name: "Twitch", description: "\u0628\u062B\u0648\u062B \u0648\u0623\u0644\u0639\u0627\u0628", category: "gaming", color: "#a970ff", backdrop: "images/gaming.jpg", url: "https://www.twitch.tv", brand: "twitch" }, { key: "tod", ids: ["com.tod.webos", "tod"], name: "TOD", description: "\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0648\u0628\u0637\u0648\u0644\u0627\u062A", category: "sports", color: "#f2ca52", backdrop: "images/sports.jpg", url: "https://www.tod.tv", brand: "tod" }, { key: "stctv", ids: ["com.intigral.stctv", "com.stctv.webos"], name: "stc tv", description: "\u0642\u0646\u0648\u0627\u062A \u0648\u0623\u0639\u0645\u0627\u0644 \u0639\u0631\u0628\u064A\u0629", category: "tv", color: "#b594ff", backdrop: "images/drama.jpg", url: "https://www.stctv.com", brand: "stc" }, { key: "osn", ids: ["com.osn.plus", "com.osn.osnplus"], name: "OSN+", description: "\u0645\u0633\u0644\u0633\u0644\u0627\u062A \u0648\u0623\u0641\u0644\u0627\u0645 \u0645\u062E\u062A\u0627\u0631\u0629", category: "cinema", color: "#e6b866", backdrop: "images/drama.jpg", url: "https://www.osnplus.com", brand: "osn" }, { key: "youtubeKids", ids: ["youtube.leanback.kids", "com.google.youtube.kids"], name: "YouTube Kids", description: "\u0645\u062D\u062A\u0648\u0649 \u0645\u062E\u0635\u0635 \u0644\u0644\u0623\u0637\u0641\u0627\u0644", category: "kids", color: "#ff604e", backdrop: "images/desert.jpg", url: "https://www.youtubekids.com", brand: "kids" }, { key: "plex", ids: ["com.plexapp.webos", "plex"], name: "Plex", description: "\u0645\u0643\u062A\u0628\u062A\u0643 \u0627\u0644\u0645\u0646\u0632\u0644\u064A\u0629", category: "video", color: "#e5a00d", backdrop: "images/cinema.jpg", url: "https://www.plex.tv", brand: "plex" }, { key: "jellyfin", ids: ["org.jellyfin.webos"], name: "Jellyfin", description: "\u0648\u0633\u0627\u0626\u0637\u0643 \u0639\u0644\u0649 \u062E\u0627\u062F\u0645\u0643", category: "video", color: "#9e7bff", backdrop: "images/cinema.jpg", url: "https://jellyfin.org", brand: "jellyfin" }, { key: "lgchannels", ids: ["com.webos.app.lgchannels", "com.webos.app.livetv"], name: "LG Channels", description: "\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0627\u0644\u0645\u062F\u0645\u062C\u0629", category: "tv", color: "#ee4b86", backdrop: "images/desert.jpg", url: "", brand: "channels" }, { key: "browser", ids: ["com.webos.app.browser", "com.webos.app.webbrowser"], name: "\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A", description: "\u0627\u0644\u0648\u064A\u0628 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629", category: "other", color: "#77a7ff", backdrop: "images/creator.jpg", url: "https://www.google.com", brand: "browser" }];
  const bo = { mode: "heritage", cityId: "riyadh", methodId: "auto", asrFactor: 1, clock24: false, hijriOffset: 0, alertsEnabled: true, alertMinutes: 10, prayerTone: "soft", nightDim: true, nightBrightness: 38, idleMural: true, idleSeconds: 90, muralSeconds: 35, message: "\u0627\u0644\u0644\u0647\u0645 \u0627\u062C\u0639\u0644 \u0647\u0630\u0627 \u0627\u0644\u0628\u064A\u062A \u0639\u0627\u0645\u0631\u064B\u0627 \u0628\u0627\u0644\u0633\u0643\u064A\u0646\u0629 \u0648\u0627\u0644\u0645\u062D\u0628\u0629", weatherUnit: "c", favorites: ["shahid", "youtube", "netflix", "prime"], appOrder: [], showSeconds: false, reduceMotion: false };
  const Ly = [{ name: "\u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0627\u0644\u0633\u0639\u0648\u062F\u064A \u0644\u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645", description: "\u0623\u062E\u0628\u0627\u0631 \u0627\u0644\u0645\u0646\u062A\u062E\u0628\u0627\u062A \u0648\u0627\u0644\u0628\u0637\u0648\u0644\u0627\u062A \u0645\u0646 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A", url: "https://www.saff.com.sa" }, { name: "\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0627\u0644\u0633\u0639\u0648\u062F\u064A", description: "\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0644\u062F\u0648\u0631\u064A \u0648\u0627\u0644\u0623\u0646\u062F\u064A\u0629 \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F", url: "https://www.spl.com.sa" }, { name: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0631\u064A\u0627\u0636\u0629", description: "\u0627\u0644\u0645\u0628\u0627\u062F\u0631\u0627\u062A \u0648\u0627\u0644\u0623\u062E\u0628\u0627\u0631 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u0645\u0644\u0643\u0629", url: "https://mos.gov.sa" }];
  const Bt = typeof window < "u" && !!(window.PalmServiceBridge || window.PalmSystem || /web0s|webos|smart-tv/i.test(navigator.userAgent));
  function qu(s, r, y = {}) {
    const f = "luna://".concat(s, "/").concat(r);
    return new Promise((g, M) => {
      var _a, _b;
      if (!Bt) {
        M(new Error("\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D"));
        return;
      }
      let A = false;
      const B = window.setTimeout(() => {
        A || (A = true, M(new Error("\u0627\u0646\u062A\u0647\u062A \u0645\u0647\u0644\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u062E\u062F\u0645\u0629 \u0627\u0644\u062A\u0644\u0641\u0627\u0632")));
      }, 8e3), b = (v) => {
        A || (A = true, window.clearTimeout(B), v());
      };
      if ((_b = (_a = window.webOS) == null ? void 0 : _a.service) == null ? void 0 : _b.request) {
        window.webOS.service.request(f, { parameters: y, onSuccess: (v) => b(() => g(v)), onFailure: (v) => b(() => M(new Error(v.errorText || "\u0631\u0641\u0636 \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0627\u0644\u0637\u0644\u0628"))) });
        return;
      }
      if (!window.PalmServiceBridge) {
        b(() => M(new Error("\u062C\u0633\u0631 webOS \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631")));
        return;
      }
      try {
        const v = new window.PalmServiceBridge();
        v.onservicecallback = (k) => {
          try {
            const U = JSON.parse(k);
            U.returnValue === false ? b(() => M(new Error(U.errorText || "\u062A\u0639\u0630\u0631 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0637\u0644\u0628"))) : b(() => g(U));
          } catch (e) {
            b(() => M(new Error("\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0645\u0646 \u0627\u0644\u062A\u0644\u0641\u0627\u0632")));
          }
        }, v.call(f, JSON.stringify(y));
      } catch (v) {
        b(() => M(v instanceof Error ? v : new Error("\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062A\u0644\u0641\u0627\u0632")));
      }
    });
  }
  function fi(_0) {
    return __async(this, arguments, function* (s, r = {}) {
      yield qu("com.webos.applicationManager", "launch", { id: s, params: r });
    });
  }
  function xo(s) {
    return __async(this, null, function* () {
      if (Bt) try {
        yield fi("com.webos.app.browser", { target: s });
        return;
      } catch (e) {
        yield fi("com.webos.app.webbrowser", { target: s });
        return;
      }
      window.open(s, "_blank", "noopener,noreferrer");
    });
  }
  function Qy(s) {
    return s.filter((r) => (r.id || r.appId) && (r.id || r.appId) !== "com.sakina.home").map((r) => {
      const y = r.id || r.appId || "", f = wu.find((g) => g.ids.includes(y));
      return __spreadProps(__spreadValues({}, f || { key: y, ids: [y], name: r.title || y, description: "\u062A\u0637\u0628\u064A\u0642 \u0645\u062B\u0628\u062A \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632", category: "other", color: "#596579", backdrop: "images/cinema.jpg", url: "" }), { key: (f == null ? void 0 : f.key) || y, runtimeId: y, name: r.title || (f == null ? void 0 : f.name) || y, iconUrl: window.__ico ? window.__ico(r) : r.largeIcon || r.icon, discovered: true });
    });
  }
  function Xy() {
    return __async(this, null, function* () {
      if (!Bt) return { apps: wu.map((y) => __spreadProps(__spreadValues({}, y), { runtimeId: y.ids[0], discovered: false })), source: "preview", note: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u2014 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u062A\u0638\u0647\u0631 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0645\u062B\u0628\u062A\u0629 \u0641\u0639\u0644\u064A\u064B\u0627." };
      try {
        const y = yield qu("com.webos.applicationManager", "listLaunchPoints"), f = y.launchpoints || y.launchPoints || [];
        if (f.length) return { apps: Qy(f), source: "launchPoints", note: "\u062A\u0645\u062A \u0642\u0631\u0627\u0621\u0629 ".concat(f.length, " \u062A\u0637\u0628\u064A\u0642\u064B\u0627 \u0645\u0646 \u0627\u0644\u062A\u0644\u0641\u0627\u0632.") };
      } catch (e) {
      }
      try {
        const sa = window.__tvApps ? yield window.__tvApps() : null;
        if (sa && sa.length) return { apps: Qy(sa), source: "launchPoints", note: "\u062A\u0645\u062A \u0642\u0631\u0627\u0621\u0629 ".concat(sa.length, " \u062A\u0637\u0628\u064A\u0642\u064B\u0627 \u0645\u0646 \u0627\u0644\u062A\u0644\u0641\u0627\u0632.") };
      } catch (e) {
      }
      const r = (yield Promise.all(wu.map((y) => __async(null, null, function* () {
        for (const f of y.ids) try {
          if ((yield qu("com.webos.applicationManager", "getAppLoadStatus", { appId: f })).exist) return __spreadProps(__spreadValues({}, y), { runtimeId: f, discovered: true });
        } catch (e) {
        }
        return null;
      })))).filter(Boolean);
      return r.length ? { apps: r, source: "status", note: "\u062A\u0645 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 ".concat(r.length, " \u062A\u0637\u0628\u064A\u0642\u064B\u0627 \u0645\u062B\u0628\u062A\u064B\u0627 \u0639\u0628\u0631 \u0645\u0639\u0631\u0651\u0641\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631.") } : { apps: wu.map((y) => __spreadProps(__spreadValues({}, y), { runtimeId: y.ids[0], discovered: false })), source: "status", note: "\u0645\u0646\u0639 webOS \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u061B \u0647\u0630\u0627 \u062F\u0644\u064A\u0644 \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0645\u0639\u0631\u0648\u0641\u0629 \u0648\u0644\u064A\u0633 \u062A\u0623\u0643\u064A\u062F\u064B\u0627 \u0644\u062A\u062B\u0628\u064A\u062A\u0647\u0627. \u0633\u064A\u064F\u0641\u062A\u062D \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0641\u0642\u0637 \u0625\u0630\u0627 \u0643\u0627\u0646 \u0645\u062B\u0628\u062A\u064B\u0627." };
    });
  }
  function Vy() {
    return __async(this, null, function* () {
      const s = [1, 2, 3, 4].map((r) => ({ id: "com.webos.app.hdmi".concat(r), label: "HDMI ".concat(r), subLabel: Bt ? "\u0627\u0636\u063A\u0637 OK \u0644\u0644\u0641\u062A\u062D \u0648\u0627\u0644\u062A\u062D\u0642\u0642" : "\u0645\u0639\u0627\u064A\u0646\u0629 \u0645\u0646\u0641\u0630 HDMI", kind: "hdmi" }));
      if (s.push({ id: "com.webos.app.livetv", label: "\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062A\u0644\u0641\u0632\u064A\u0648\u0646\u064A\u0629", subLabel: "\u0627\u0644\u0645\u0648\u0627\u0644\u0641 \u0627\u0644\u0645\u062F\u0645\u062C", kind: "tv" }), !Bt) return { inputs: s, live: false, note: "\u062D\u0627\u0644\u0629 \u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u062A\u064F\u0642\u0631\u0623 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0641\u0642\u0637." };
      try {
        const y = (yield qu("com.webos.service.eim", "getAllInputStatus")).devices || [];
        if (y.length) return { inputs: y.map((f, g) => ({ id: f.appId || f.id || "com.webos.app.hdmi".concat(g + 1), label: f.label || "HDMI ".concat(g + 1), subLabel: f.connected ? "\u062C\u0647\u0627\u0632 \u0645\u062A\u0635\u0644" : "\u0644\u0627 \u064A\u0648\u062C\u062F \u062C\u0647\u0627\u0632 \u0645\u062A\u0635\u0644", connected: !!f.connected, iconUrl: f.icon, kind: (f.appId || f.id || "").includes("hdmi") ? "hdmi" : "other" })), live: true, note: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062F\u0627\u062E\u0644 \u0645\u0642\u0631\u0648\u0621\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0627\u0644\u062A\u0644\u0641\u0627\u0632." };
      } catch (e) {
      }
      return { inputs: s, live: false, note: "\u062A\u0639\u0630\u0631 \u0642\u0631\u0627\u0621\u0629 \u062D\u0627\u0644\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644\u061B \u0645\u0627 \u0632\u0627\u0644 \u0628\u0625\u0645\u0643\u0627\u0646\u0643 \u0641\u062A\u062D \u0627\u0644\u0645\u062F\u0627\u062E\u0644 \u0645\u0628\u0627\u0634\u0631\u0629." };
    });
  }
  function Ky(s) {
    return __async(this, null, function* () {
      const r = ["com.webos.app.settings", "com.palm.app.settings"];
      let y;
      for (const f of r) try {
        yield fi(f, s ? { target: s } : {});
        return;
      } catch (g) {
        y = g;
      }
      throw y instanceof Error ? y : new Error("\u062A\u0639\u0630\u0631 \u0641\u062A\u062D \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0644\u0641\u0627\u0632");
    });
  }
  function ri(s, r) {
    const [y, f] = q.useState(() => {
      try {
        const g = localStorage.getItem(s);
        if (!g) return r;
        const M = JSON.parse(g);
        return typeof r == "object" && r !== null && !Array.isArray(r) ? __spreadValues(__spreadValues({}, r), M) : M;
      } catch (e) {
        return r;
      }
    });
    return q.useEffect(() => {
      try {
        localStorage.setItem(s, JSON.stringify(y));
      } catch (e) {
      }
    }, [s, y]), [y, f];
  }
  function _u(s, r) {
    if (!s.date) return null;
    if (s.source === "custom") {
      const [g, M, A] = s.date.split("-").map(Number), [B = 20, b = 0] = s.time.split(":").map(Number);
      return Cu({ year: g, month: M, day: A }, r, B + b / 60);
    }
    const y = s.time && s.time !== "00:00:00" ? s.time.replace("+00:00", "") : "12:00:00", f = new Date("".concat(s.date, "T").concat(y, "Z"));
    return Number.isNaN(f.getTime()) ? null : f;
  }
  function rm({ now: s, city: r, compact: y = false, onExpand: f }) {
    const [g, M] = q.useState([]), [A, B] = q.useState([]), [b, v] = ri("sakina-custom-matches", []), [k, U] = q.useState(true), [x, Q] = q.useState("\u062C\u0627\u0631\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0645\u0635\u062F\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0648\u0627\u0644\u0623\u062E\u0628\u0627\u0631\u2026"), [w, X] = q.useState(0), [Y, $] = q.useState(false), [R, Z] = q.useState({ home: "", away: "", date: "", time: "20:00", competition: "\u0645\u0628\u0627\u0631\u0627\u0629 \u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0633\u0639\u0648\u062F\u064A" }), H = q.useCallback(() => __async(null, null, function* () {
      U(true);
      const [V, Te] = yield Promise.all([Cy(), wy()]);
      M(V.matches), B(Te.news), X(Math.max(V.updatedAt, Te.updatedAt)), Q([V.error, Te.error].filter(Boolean).join(" ") || "\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0648\u0627\u0644\u0623\u062E\u0628\u0627\u0631 \u0645\u0646 \u0627\u0644\u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629."), U(false);
    }), []);
    q.useEffect(() => {
      H();
    }, [H]);
    const le = q.useMemo(() => [...g, ...b].sort((V, Te) => {
      var _a, _b;
      return (((_a = _u(V, r.timeZone)) == null ? void 0 : _a.getTime()) || 0) - (((_b = _u(Te, r.timeZone)) == null ? void 0 : _b.getTime()) || 0);
    }), [g, b, r.timeZone]), me = le.filter((V) => {
      const Te = _u(V, r.timeZone);
      return Te && Te.getTime() > s.getTime() - 3 * 36e5 && V.homeScore == null;
    }), ee = le.filter((V) => V.homeScore != null).reverse(), oe = me[0] || ee[0] || le[0], Ke = [...me.slice(1), ...ee].slice(0, y ? 3 : 5), mt = () => {
      !R.home.trim() || !R.away.trim() || !R.date || (v((V) => [...V, __spreadProps(__spreadValues({}, R), { home: R.home.trim(), away: R.away.trim(), time: "".concat(R.time, ":00"), id: "custom-".concat(Date.now()), source: "custom" })]), Z({ home: "", away: "", date: "", time: "20:00", competition: "\u0645\u0628\u0627\u0631\u0627\u0629 \u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0633\u0639\u0648\u062F\u064A" }), $(false));
    }, tt = (V) => {
      const Te = _u(V, r.timeZone);
      return Te ? new Intl.DateTimeFormat("ar-SA", { timeZone: r.timeZone, weekday: "long", day: "numeric", month: "long", hour: V.time === "00:00:00" ? void 0 : "2-digit", minute: V.time === "00:00:00" ? void 0 : "2-digit" }).format(Te) : "\u0627\u0644\u0645\u0648\u0639\u062F \u063A\u064A\u0631 \u0645\u0624\u0643\u062F";
    };
    return u.jsxs("div", { className: "sports-center ".concat(y ? "sports-compact" : "panel-page scene-enter"), children: [!y && u.jsx(dl, { eyebrow: "\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0641\u064A \u0642\u0644\u0628 \u0627\u0644\u0645\u0634\u0647\u062F", title: "\u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u0631\u064A\u0627\u0636\u064A", description: "\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0648\u062F\u0648\u0631\u064A \u0631\u0648\u0634\u0646 \u0648\u0622\u062E\u0631 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0648\u0627\u0644\u0623\u062E\u0628\u0627\u0631. \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 \u0645\u0648\u0633\u0648\u0645\u0629 \u0628\u0648\u0642\u062A \u062A\u062D\u062F\u064A\u062B\u0647\u0627\u060C \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u064A\u062F\u0648\u064A\u0629 \u0645\u0644\u0643\u0643.", action: u.jsxs("div", { className: "button-pair", children: [u.jsxs("button", { className: "glass-button", "data-focusable": true, onClick: () => $(true), children: [u.jsx(H1, { size: 18 }), "\u0625\u0636\u0627\u0641\u0629 \u0645\u0648\u0639\u062F"] }), u.jsxs("button", { className: "glass-button", "data-focusable": true, onClick: () => {
      H();
    }, disabled: k, children: [u.jsx(Bu, { size: 18, className: k ? "spin" : "" }), "\u062A\u062D\u062F\u064A\u062B"] })] }) }), u.jsxs("div", { className: "source-note reveal-item", children: [u.jsx("span", { className: "status-dot ".concat(x.includes("\u062A\u0639\u0630\u0631") ? "" : "online") }), x, y && f && u.jsxs("button", { className: "text-button", "data-focusable": true, onClick: f, children: ["\u0643\u0644 \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0648\u0627\u0644\u0623\u062E\u0628\u0627\u0631", u.jsx(ku, { size: 15 })] }), w > 0 && u.jsxs("time", { children: ["\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B: ", new Intl.DateTimeFormat("ar-SA", { hour: "2-digit", minute: "2-digit" }).format(w)] })] }), oe ? u.jsxs("section", { className: "featured-match reveal-item", children: [u.jsxs("div", { className: "match-competition", children: [u.jsx(po, { size: 18 }), window.__ar(oe.competition), u.jsx("span", { children: oe.source === "national" ? "\u0627\u0644\u0645\u0646\u062A\u062E\u0628" : oe.source === "custom" ? "\u0645\u0648\u0639\u062F\u0643" : "\u0627\u0644\u062F\u0648\u0631\u064A" }), oe.source === "custom" && u.jsxs("button", { className: "delete-feature", "data-focusable": true, onClick: () => v((V) => V.filter((Te) => Te.id !== oe.id)), children: [u.jsx(go, { size: 14 }), "\u062D\u0630\u0641 \u0627\u0644\u0645\u0648\u0639\u062F"] })] }), u.jsxs("div", { className: "match-teams", children: [u.jsxs("div", { children: [window.__crest(u, q1, oe.home, oe.homeBadge, ""), u.jsx("strong", { children: window.__ar(oe.home) })] }), u.jsx("b", { children: oe.homeScore != null ? u.jsxs("span", { dir: "ltr", children: [oe.homeScore, " \u2014 ", oe.awayScore] }) : "\u0636\u062F" }), u.jsxs("div", { children: [window.__crest(u, q1, oe.away, oe.awayBadge, " away"), u.jsx("strong", { children: window.__ar(oe.away) })] })] }), u.jsxs("div", { className: "match-meta", children: [u.jsx("time", { children: tt(oe) }), oe.venue && u.jsx("span", { children: oe.venue })] })] }) : u.jsx(om, { icon: u.jsx(po, { size: 31 }), title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0642\u0627\u062F\u0645\u0629 \u062D\u0627\u0644\u064A\u064B\u0627", description: "\u062D\u062F\u0651\u062B \u0639\u0646\u062F \u062A\u0648\u0641\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0623\u0648 \u0623\u0636\u0641 \u0645\u0648\u0639\u062F \u0645\u0628\u0627\u0631\u0627\u0629 \u064A\u062F\u0648\u064A\u064B\u0627 \u0644\u064A\u0638\u0647\u0631 \u0644\u0644\u0628\u064A\u062A." }), u.jsxs("div", { className: "sports-columns", children: [u.jsxs("section", { className: "matches-list glass-panel reveal-item", children: [u.jsxs("header", { children: [u.jsxs("h3", { children: [u.jsx(H1, { size: 19 }), "\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F \u0648\u0627\u0644\u0646\u062A\u0627\u0626\u062C"] }), u.jsxs("span", { children: [me.length, " \u0642\u0627\u062F\u0645\u0629"] })] }), Ke.map((V) => u.jsxs("div", { className: "match-row", children: [u.jsxs("div", { children: [u.jsxs("strong", { className: "row-teams", children: [window.__crest(u, q1, V.home, V.homeBadge, " mini"), window.__ar(V.home), u.jsx("span", { children: "\xD7" }), window.__crest(u, q1, V.away, V.awayBadge, " mini"), window.__ar(V.away)] }), u.jsxs("small", { children: [window.__ar(V.competition), " \xB7 ", tt(V)] })] }), V.homeScore != null ? u.jsxs("b", { className: "match-score", dir: "ltr", children: [V.homeScore, " \u2014 ", V.awayScore] }) : u.jsx(ku, { size: 19 }), V.source === "custom" && u.jsx("button", { "data-focusable": true, className: "delete-match", onClick: () => v((Te) => Te.filter((yt) => yt.id !== V.id)), "aria-label": "\u062D\u0630\u0641 \u0627\u0644\u0645\u0648\u0639\u062F", children: u.jsx(go, { size: 15 }) })] }, V.id)), !me.length && !ee.length && u.jsx("p", { className: "inline-empty", children: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0648\u0627\u0639\u064A\u062F \u0645\u062D\u0641\u0648\u0638\u0629 \u0628\u0639\u062F." })] }), u.jsxs("section", { className: "news-list glass-panel reveal-item", children: [u.jsxs("header", { children: [u.jsxs("h3", { children: [u.jsx(fy, { size: 19 }), "\u0623\u062E\u0628\u0627\u0631 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629"] }), u.jsx("span", { children: "Google News" })] }), A.slice(0, y ? 3 : 5).map((V, Te) => u.jsxs("button", { "data-focusable": true, className: "news-row", onClick: () => {
      xo(V.link);
    }, children: [u.jsxs("span", { children: [u.jsx("strong", { children: V.title }), u.jsxs("small", { children: [V.source, V.publishedAt && " \xB7 ".concat(new Intl.DateTimeFormat("ar-SA", { day: "numeric", month: "short" }).format(new Date(V.publishedAt)))] })] }), u.jsx(U1, { size: 18 })] }, "".concat(V.link, "-").concat(Te))), !A.length && u.jsx("p", { className: "inline-empty", children: "\u0633\u062A\u0638\u0647\u0631 \u0627\u0644\u0623\u062E\u0628\u0627\u0631 \u0647\u0646\u0627 \u0628\u0639\u062F \u0623\u0648\u0644 \u0627\u062A\u0635\u0627\u0644 \u0646\u0627\u062C\u062D." })] })] }), !y && u.jsxs("section", { className: "official-sources reveal-item", children: [u.jsx("h3", { children: "\u0645\u0646 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A" }), u.jsx("div", { children: Ly.map((V) => u.jsxs("button", { "data-focusable": true, onClick: () => {
      xo(V.url);
    }, children: [u.jsxs("span", { children: [u.jsx("strong", { children: V.name }), u.jsx("small", { children: V.description })] }), u.jsx(U1, {})] }, V.url)) })] }), Y && u.jsx(sm, { title: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0648\u0639\u062F \u0645\u0628\u0627\u0631\u0627\u0629", onClose: () => $(false), children: u.jsxs("div", { className: "match-form", children: [u.jsxs("label", { children: ["\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u0648\u0644", u.jsx("input", { autoFocus: true, "data-focusable": true, value: R.home, onChange: (V) => Z(__spreadProps(__spreadValues({}, R), { home: V.target.value })), placeholder: "\u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0627\u0644\u0633\u0639\u0648\u062F\u064A" })] }), u.jsxs("label", { children: ["\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A", u.jsx("input", { "data-focusable": true, value: R.away, onChange: (V) => Z(__spreadProps(__spreadValues({}, R), { away: V.target.value })), placeholder: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062A\u062E\u0628 \u0623\u0648 \u0627\u0644\u0641\u0631\u064A\u0642" })] }), u.jsxs("label", { children: ["\u0627\u0644\u0628\u0637\u0648\u0644\u0629", u.jsx("input", { "data-focusable": true, value: R.competition, onChange: (V) => Z(__spreadProps(__spreadValues({}, R), { competition: V.target.value })) })] }), u.jsxs("div", { className: "form-pair", children: [u.jsxs("label", { children: ["\u0627\u0644\u062A\u0627\u0631\u064A\u062E", u.jsx("input", { "data-focusable": true, type: "date", value: R.date, onChange: (V) => Z(__spreadProps(__spreadValues({}, R), { date: V.target.value })) })] }), u.jsxs("label", { children: ["\u0627\u0644\u0648\u0642\u062A", u.jsx("input", { "data-focusable": true, type: "time", value: R.time, onChange: (V) => Z(__spreadProps(__spreadValues({}, R), { time: V.target.value })) })] })] }), u.jsx("p", { children: "\u064A\u064F\u062D\u0641\u0638 \u0627\u0644\u0645\u0648\u0639\u062F \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u064A\u0638\u0647\u0631 \u0636\u0645\u0646 \u0627\u0644\u0645\u0648\u062F \u0627\u0644\u0631\u064A\u0627\u0636\u064A. \u0644\u0627 \u064A\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 \u0623\u064A \u062E\u062F\u0645\u0629 \u062E\u0627\u0631\u062C\u064A\u0629." }), u.jsx("button", { className: "primary-button", "data-focusable": true, disabled: !R.home.trim() || !R.away.trim() || !R.date, onClick: mt, children: "\u062D\u0641\u0638 \u0627\u0644\u0645\u0648\u0639\u062F" })] }) })] });
  }
  function Jy({ now: s, city: r, mode: y, preferences: f, next: g, schedule: M, hijriDate: A, occasions: B, weather: b, apps: v, onNavigate: k, onOpenApp: U, onFavorite: x, onPreview: Q, onReorder: oR }) {
    const w = im(g.date.getTime() - s.getTime()), X = B[0], Y = (Z) => Math.round(f.weatherUnit === "c" ? Z : Z * 9 / 5 + 32), $ = f.weatherUnit === "c" ? "\xB0\u0645" : "\xB0\u0641", R = [...v].sort((Z, H) => {
      const me = f.appOrder.indexOf(Z.key), ee = f.appOrder.indexOf(H.key);
      if (me >= 0 || ee >= 0) return (me < 0 ? 999 : me) - (ee < 0 ? 999 : ee);
      const le = Number(f.favorites.includes(H.key)) - Number(f.favorites.includes(Z.key));
      if (le) return le;
      const oe = (Ke) => {
        const mt = y.appCategories.indexOf(Ke);
        return mt < 0 ? 999 : mt;
      };
      return oe(Z.category) - oe(H.category);
    });
    return u.jsxs("div", { className: "home-screen home-mode-".concat(y.id, " scene-enter"), children: [u.jsxs("section", { className: "home-intro", children: [u.jsxs("div", { className: "home-copy reveal-item", children: [u.jsxs("span", { className: "eyebrow", children: [u.jsx(Xh, { size: 16 }), y.eyebrow] }), u.jsx("h1", { children: y.title }), u.jsx("p", { children: y.description }), u.jsxs("button", { className: "family-message", "data-focusable": true, onClick: () => k("events"), children: [u.jsx(Mh, { size: 20 }), u.jsx("span", { children: f.message }), u.jsx(ku, { size: 18 })] })] }), u.jsxs("button", { className: "home-next-prayer reveal-item", "data-focusable": true, onClick: () => k("prayer"), children: [u.jsxs("div", { className: "next-card-heading", children: [u.jsxs("span", { children: [u.jsx(ma, { size: 18 }), "\u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629"] }), u.jsx("small", { children: r.name })] }), u.jsxs("div", { className: "next-card-main", children: [u.jsxs("div", { children: [u.jsx("strong", { children: g.label }), u.jsx("time", { children: Ya(g.date, r.timeZone, f.clock24) })] }), u.jsxs("div", { className: "home-countdown", dir: "ltr", children: [u.jsx("b", { children: String(w.hours).padStart(2, "0") }), u.jsx("i", { children: ":" }), u.jsx("b", { children: String(w.minutes).padStart(2, "0") }), u.jsx("i", { children: ":" }), u.jsx("b", { children: String(w.seconds).padStart(2, "0") })] })] }), u.jsx("div", { className: "mini-schedule", children: M.filter((Z) => Z.name !== "sunrise").map((Z) => u.jsxs("span", { className: Z.name === g.name ? "active" : "", children: [u.jsx("small", { children: Z.label }), u.jsx("b", { children: Ya(Z.date, r.timeZone, true) })] }, Z.name)) }), u.jsxs("span", { className: "card-link", children: ["\u0643\u0644 \u0627\u0644\u0645\u0648\u0627\u0642\u064A\u062A \u0648\u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A", u.jsx(ni, { size: 17 })] })] })] }), y.id === "sports" ? u.jsx(rm, { now: s, city: r, compact: true, onExpand: () => k("sports") }) : u.jsxs("section", { className: "home-info-row reveal-item", children: [u.jsxs("button", { className: "home-weather", "data-focusable": true, onClick: () => k("events"), children: [u.jsx(zo, { size: 35, strokeWidth: 1.35 }), u.jsxs("div", { children: [u.jsxs("small", { children: ["\u0637\u0642\u0633 ", r.name] }), u.jsx("strong", { children: b ? "".concat(Y(b.temperature)).concat($) : "\u2014" }), u.jsx("span", { children: b ? um[b.weatherCode] || "\u0627\u0644\u0637\u0642\u0633 \u0627\u0644\u0622\u0646" : "\u0627\u0636\u063A\u0637 \u0644\u0644\u062A\u062D\u062F\u064A\u062B" })] }), b && u.jsxs("div", { className: "weather-tomorrow", children: [u.jsx("small", { children: "\u0639\u0638\u0645\u0649 \u0628\u0643\u0631\u0629" }), u.jsxs("b", { children: [Y(b.tomorrowMax), $] }), u.jsxs("span", { children: [u.jsx(am, { size: 13 }), Math.round(b.windSpeed), " \u0643\u0645/\u0633"] })] })] }), u.jsxs("button", { className: "home-athkar", "data-focusable": true, onClick: () => k("athkar"), children: [u.jsx("span", { className: "athkar-symbol", children: u.jsx(ma, { size: 29 }) }), u.jsxs("div", { children: [u.jsx("small", { children: "\u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645\u064A" }), u.jsx("strong", { children: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D \u0648\u0627\u0644\u0645\u0633\u0627\u0621" }), u.jsx("span", { children: "\u0639\u062F\u0627\u062F\u0627\u062A \u0643\u0628\u064A\u0631\u0629 \u0648\u062A\u0642\u062F\u0645 \u0645\u062D\u0641\u0648\u0638" })] }), u.jsx(ni, { size: 20 })] }), X && u.jsxs("button", { className: "home-occasion", "data-focusable": true, onClick: () => k("events"), children: [u.jsx(Ou, { size: 27 }), u.jsxs("div", { children: [u.jsx("small", { children: "\u0623\u0642\u0631\u0628 \u0645\u0646\u0627\u0633\u0628\u0629" }), u.jsx("strong", { children: X.name }), u.jsx("span", { children: X.days === 0 ? "\u0627\u0644\u064A\u0648\u0645" : "\u0628\u0639\u062F ".concat(X.days, " \u064A\u0648\u0645") })] }), u.jsx(ni, { size: 20 })] }), u.jsxs("div", { className: "home-hijri", children: [u.jsx("span", { children: A.split("\u060C")[0] }), u.jsx("strong", { children: A }), u.jsx("small", { children: "\u0627\u0644\u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u0647\u062C\u0631\u064A \xB7 \u0623\u0645 \u0627\u0644\u0642\u0631\u0649" })] })] }), u.jsxs("section", { className: "home-app-shelf reveal-item", children: [u.jsxs("header", { children: [u.jsxs("div", { children: [u.jsx("span", { className: "eyebrow", children: "\u0627\u0636\u063A\u0637 OK \u0645\u0637\u0648\u0644\u064B\u0627 \u0639\u0644\u0649 \u0623\u064A \u062A\u0637\u0628\u064A\u0642 \u0644\u062A\u062D\u0631\u064A\u0643\u0647" }), u.jsx("h2", { children: y.id === "sports" ? "\u062A\u0627\u0628\u0639 \u0645\u0646 \u062A\u0637\u0628\u064A\u0642\u0643" : y.id === "cinema" ? "\u0627\u062E\u062A\u0631 \u0633\u0647\u0631\u062A\u0643" : "\u062A\u0637\u0628\u064A\u0642\u0627\u062A\u0643" })] }), u.jsxs("button", { "data-focusable": true, className: "text-button", onClick: () => k("apps"), children: ["\u0643\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A", u.jsx(ni, { size: 18 })] })] }), u.jsx("div", { className: "app-shelf-grid app-shelf-scroll ".concat((window.__mvCtx(R.map((Z) => Z.key), oR), "")), children: R.map((Z) => u.jsx(fm, { app: Z, compact: true, favorite: f.favorites.includes(Z.key), onOpen: U, onFavorite: x, onPreview: Q }, Z.runtimeId)) })] })] });
  }
  function $y({ inputs: s, loading: r, live: y, note: f, onRefresh: g, onOpen: M }) {
    const [A, B] = ri("sakina-input-names", {}), [b, v] = q.useState(null), [k, U] = q.useState(""), x = (w) => {
      v(w.id), U(A[w.id] || w.label);
    }, Q = (w) => {
      k.trim() && B((X) => __spreadProps(__spreadValues({}, X), { [w]: k.trim() })), v(null);
    };
    return u.jsxs("div", { className: "panel-page inputs-page scene-enter", children: [u.jsx(dl, { eyebrow: "\u0643\u0644 \u0623\u062C\u0647\u0632\u062A\u0643 \u0645\u062A\u0635\u0644\u0629 \u0647\u0646\u0627", title: "\u0627\u0644\u0645\u062F\u0627\u062E\u0644", description: "\u0627\u0641\u062A\u062D \u0623\u064A \u0645\u0646\u0641\u0630 HDMI \u0623\u0648 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0645\u0628\u0627\u0634\u0631\u0629. \u064A\u0645\u0643\u0646\u0643 \u062A\u0633\u0645\u064A\u0629 \u0643\u0644 \u0645\u062F\u062E\u0644 \u0628\u0627\u0633\u0645 \u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u0645\u062A\u0635\u0644 \u0628\u0647.", action: u.jsxs("button", { className: "glass-button", "data-focusable": true, onClick: g, disabled: r, children: [u.jsx(Bu, { size: 19, className: r ? "spin" : "" }), "\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u062D\u0627\u0644\u0629"] }) }), u.jsxs("div", { className: "source-note reveal-item", children: [u.jsx("span", { className: "status-dot ".concat(y ? "online" : "") }), f] }), u.jsx("div", { className: "inputs-grid reveal-item", children: s.map((w, X) => {
      const Y = A[w.id] || w.label, $ = w.kind === "tv" ? Zu : w.kind === "av" ? ro : X % 3 === 1 ? ay : sy;
      return u.jsxs("article", { className: "input-card", style: { "--delay": "".concat(X * 70, "ms") }, children: [u.jsxs("button", { className: "input-main", "data-focusable": true, onClick: () => M(__spreadProps(__spreadValues({}, w), { label: Y })), children: [u.jsxs("span", { className: "input-visual", children: [u.jsx($, { size: 44, strokeWidth: 1.35 }), u.jsx("i", { children: "IN" })] }), u.jsx("span", { className: "input-number", children: w.kind === "hdmi" ? String(X + 1).padStart(2, "0") : "TV" }), u.jsx("strong", { children: Y }), u.jsx("small", { children: w.label !== Y ? w.label : w.subLabel }), typeof w.connected == "boolean" && u.jsxs("span", { className: "connection-badge ".concat(w.connected ? "connected" : ""), children: [u.jsx("i", {}), w.connected ? "\u0645\u062A\u0635\u0644" : "\u063A\u064A\u0631 \u0645\u062A\u0635\u0644"] }), u.jsx("span", { className: "input-open", children: "\u0641\u062A\u062D \u0627\u0644\u0645\u062F\u062E\u0644" })] }), u.jsx("button", { className: "input-edit", "data-focusable": true, "aria-label": "\u0625\u0639\u0627\u062F\u0629 \u062A\u0633\u0645\u064A\u0629 ".concat(Y), onClick: () => x(w), children: u.jsx(ry, { size: 17 }) }), b === w.id && u.jsxs("div", { className: "rename-popover", children: [u.jsxs("label", { children: ["\u0627\u0633\u0645 \u0627\u0644\u062C\u0647\u0627\u0632", u.jsx("input", { autoFocus: true, "data-focusable": true, value: k, maxLength: 24, onChange: (R) => U(R.target.value), onKeyDown: (R) => {
        R.key === "Enter" && Q(w.id);
      }, placeholder: "\u0645\u062B\u0627\u0644: \u062C\u0647\u0627\u0632 \u0627\u0644\u0623\u0644\u0639\u0627\u0628" })] }), u.jsxs("div", { children: [u.jsxs("button", { "data-focusable": true, className: "mini-button confirm", onClick: () => Q(w.id), children: [u.jsx(qt, { size: 16 }), "\u062D\u0641\u0638"] }), u.jsxs("button", { "data-focusable": true, className: "mini-button", onClick: () => v(null), children: [u.jsx(ui, { size: 16 }), "\u0625\u0644\u063A\u0627\u0621"] })] })] })] }, w.id);
    }) }), u.jsxs("div", { className: "input-help reveal-item", children: [u.jsx(ro, { size: 23 }), u.jsxs("div", { children: [u.jsx("strong", { children: "\u0644\u0627 \u062A\u0631\u0649 \u0627\u0633\u0645 \u062C\u0647\u0627\u0632\u0643\u061F" }), u.jsx("p", { children: "\u0627\u062E\u062A\u0631 \xAB\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0633\u0645\u064A\u0629\xBB \u0648\u0627\u0643\u062A\u0628 \u0645\u062B\u0644\u064B\u0627: \u0628\u0644\u064A\u0633\u062A\u064A\u0634\u0646\u060C \u062C\u0647\u0627\u0632 stc\u060C \u0623\u0648 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631. \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0645\u062D\u0641\u0648\u0638\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u0644\u0627 \u062A\u063A\u064A\u0651\u0631 \u0625\u0639\u062F\u0627\u062F\u0627\u062A webOS." })] })] })] });
  }
  function Wy(s) {
    return { SA: "ummalqura", AE: "dubai", QA: "qatar", KW: "kuwait", BH: "gulf", OM: "gulf", EG: "egypt", TR: "turkey", FR: "france", US: "isna", CA: "isna", SG: "singapore", MY: "singapore", ID: "singapore", PK: "karachi", BD: "karachi", IN: "karachi" }[s.toUpperCase()] || "mwl";
  }
  function Fy({ customCities: s, onAdd: r, onRemove: y }) {
    const [f, g] = q.useState(false), [M, A] = q.useState("search"), [B, b] = q.useState(""), [v, k] = q.useState([]), [U, x] = q.useState(false), [Q, w] = q.useState("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629."), [X, Y] = q.useState({ name: "", country: "", countryCode: "", lat: "24.7136", lng: "46.6753", timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Riyadh", method: "mwl" }), $ = () => __async(null, null, function* () {
      var _a;
      if (B.trim().length < 2) {
        w("\u0627\u0643\u062A\u0628 \u062D\u0631\u0641\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.");
        return;
      }
      x(true), w("\u062C\u0627\u0631\u064A \u0627\u0644\u0628\u062D\u062B \u0641\u064A \u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u062F\u0646\u2026");
      try {
        const H = yield fetch("https://geocoding-api.open-meteo.com/v1/search?name=".concat(encodeURIComponent(B.trim()), "&count=8&language=ar&format=json"));
        if (!H.ok) throw new Error("search");
        const le = yield H.json();
        k(le.results || []), w(((_a = le.results) == null ? void 0 : _a.length) ? "\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 \u0644\u062D\u0641\u0638\u0647\u0627 \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632." : "\u0644\u0645 \u0646\u062C\u062F \u0645\u062F\u064A\u0646\u0629 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645. \u062C\u0631\u0651\u0628 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u064A\u062F\u0648\u064A.");
      } catch (e) {
        w("\u0627\u0644\u0628\u062D\u062B \u064A\u062D\u062A\u0627\u062C \u0627\u062A\u0635\u0627\u0644\u064B\u0627. \u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0628\u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u0645\u0646 \u0627\u0644\u062A\u0628\u0648\u064A\u0628 \u0627\u0644\u0622\u062E\u0631.");
      }
      x(false);
    }), R = (H) => {
      r({ id: "geo-".concat(H.id), name: H.name, country: H.country, countryCode: H.country_code, lat: H.latitude, lng: H.longitude, timeZone: H.timezone, method: Wy(H.country_code) }), g(false), k([]), b("");
    }, Z = () => {
      const H = Number(X.lat), le = Number(X.lng);
      if (!X.name.trim() || !X.country.trim() || !Number.isFinite(H) || !Number.isFinite(le) || Math.abs(H) > 90 || Math.abs(le) > 180) {
        w("\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A: \u0627\u0644\u0639\u0631\u0636 \u0628\u064A\u0646 \u0669\u0660 \u0648\u2212\u0669\u0660\u060C \u0648\u0627\u0644\u0637\u0648\u0644 \u0628\u064A\u0646 \u0661\u0668\u0660 \u0648\u2212\u0661\u0668\u0660.");
        return;
      }
      try {
        new Intl.DateTimeFormat("ar", { timeZone: X.timeZone }).format();
      } catch (e) {
        w("\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0632\u0645\u0646\u064A\u0629 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629. \u0627\u0633\u062A\u062E\u062F\u0645 \u0635\u064A\u063A\u0629 \u0645\u062B\u0644 Asia/Riyadh \u0623\u0648 Europe/Paris.");
        return;
      }
      r({ id: "manual-".concat(Date.now()), name: X.name.trim(), country: X.country.trim(), countryCode: X.countryCode.trim().toUpperCase() || "XX", lat: H, lng: le, timeZone: X.timeZone, method: X.method }), g(false), w("\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0648\u062D\u0641\u0638\u0647\u0627 \u0644\u0644\u062D\u0633\u0627\u0628 \u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A.");
    };
    return u.jsxs(u.Fragment, { children: [u.jsxs("button", { className: "glass-button", "data-focusable": true, onClick: () => g(true), children: [u.jsx(my, { size: 17 }), "\u0623\u064A \u0645\u062F\u064A\u0646\u0629"] }), f && u.jsx(sm, { title: "\u0625\u0636\u0627\u0641\u0629 \u0645\u062F\u064A\u0646\u0629 \u0644\u0645\u0648\u0627\u0642\u064A\u062A \u0627\u0644\u0635\u0644\u0627\u0629", onClose: () => g(false), wide: true, children: u.jsxs("div", { className: "city-picker", children: [u.jsxs("div", { className: "setting-callout", children: [u.jsx(sh, { size: 18 }), u.jsx("p", { children: "\u0627\u0644\u0628\u062D\u062B \u064A\u062D\u062A\u0627\u062C \u0625\u0646\u062A\u0631\u0646\u062A \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A. \u0628\u0639\u062F \u0627\u0644\u062D\u0641\u0638 \u062A\u064F\u062D\u0633\u0628 \u0627\u0644\u0645\u0648\u0627\u0642\u064A\u062A \u0645\u062D\u0644\u064A\u064B\u0627 \u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A\u060C \u0645\u0639 \u062A\u0635\u062D\u064A\u062D \u0627\u0644\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0635\u064A\u0641\u064A \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627." })] }), u.jsxs("div", { className: "segmented city-tabs", children: [u.jsxs("button", { "data-focusable": true, className: M === "search" ? "active" : "", onClick: () => A("search"), children: [u.jsx(Uu, { size: 15 }), "\u0628\u062D\u062B \u0639\u0627\u0644\u0645\u064A"] }), u.jsxs("button", { "data-focusable": true, className: M === "manual" ? "active" : "", onClick: () => A("manual"), children: [u.jsx(si, { size: 15 }), "\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u064A\u062F\u0648\u064A\u064B\u0627"] })] }), M === "search" ? u.jsxs(u.Fragment, { children: [u.jsxs("div", { className: "city-search", children: [u.jsx("input", { autoFocus: true, "data-focusable": true, value: B, onChange: (H) => b(H.target.value), onKeyDown: (H) => {
      H.key === "Enter" && $();
    }, placeholder: "\u0645\u062B\u0627\u0644: \u0627\u0644\u0631\u064A\u0627\u0636\u060C Sarajevo\u060C \u0643\u0648\u0627\u0644\u0627\u0644\u0645\u0628\u0648\u0631" }), u.jsxs("button", { className: "primary-button", "data-focusable": true, disabled: U, onClick: () => {
      $();
    }, children: [u.jsx(Uu, { size: 17 }), U ? "\u062C\u0627\u0631\u064A \u0627\u0644\u0628\u062D\u062B" : "\u0628\u062D\u062B"] })] }), u.jsx("p", { className: "city-status", children: Q }), u.jsx("div", { className: "city-results", children: v.map((H) => u.jsxs("button", { "data-focusable": true, onClick: () => R(H), children: [u.jsx(si, { size: 18 }), u.jsxs("span", { children: [u.jsxs("strong", { children: [H.name, H.admin1 && H.admin1 !== H.name ? "\u060C ".concat(H.admin1) : ""] }), u.jsxs("small", { children: [H.country, " \xB7 ", H.latitude.toFixed(3), "\u060C ", H.longitude.toFixed(3), " \xB7 ", H.timezone] })] }), u.jsx(qt, { size: 17 })] }, H.id)) })] }) : u.jsxs("div", { className: "manual-city-form", children: [u.jsxs("div", { className: "form-pair", children: [u.jsxs("label", { children: ["\u0627\u0633\u0645 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", u.jsx("input", { autoFocus: true, "data-focusable": true, value: X.name, onChange: (H) => Y(__spreadProps(__spreadValues({}, X), { name: H.target.value })) })] }), u.jsxs("label", { children: ["\u0627\u0644\u062F\u0648\u0644\u0629", u.jsx("input", { "data-focusable": true, value: X.country, onChange: (H) => Y(__spreadProps(__spreadValues({}, X), { country: H.target.value })) })] })] }), u.jsxs("div", { className: "form-pair", children: [u.jsxs("label", { children: ["\u062E\u0637 \u0627\u0644\u0639\u0631\u0636", u.jsx("input", { "data-focusable": true, inputMode: "decimal", dir: "ltr", value: X.lat, onChange: (H) => Y(__spreadProps(__spreadValues({}, X), { lat: H.target.value })) })] }), u.jsxs("label", { children: ["\u062E\u0637 \u0627\u0644\u0637\u0648\u0644", u.jsx("input", { "data-focusable": true, inputMode: "decimal", dir: "ltr", value: X.lng, onChange: (H) => Y(__spreadProps(__spreadValues({}, X), { lng: H.target.value })) })] })] }), u.jsxs("label", { children: ["\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0632\u0645\u0646\u064A\u0629", u.jsx("input", { "data-focusable": true, dir: "ltr", value: X.timeZone, onChange: (H) => Y(__spreadProps(__spreadValues({}, X), { timeZone: H.target.value })), placeholder: "Asia/Riyadh" })] }), u.jsxs("label", { children: ["\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062D\u0633\u0627\u0628", u.jsx("select", { "data-focusable": true, value: X.method, onChange: (H) => Y(__spreadProps(__spreadValues({}, X), { method: H.target.value })), children: oi.map((H) => u.jsx("option", { value: H.id, children: H.name }, H.id)) })] }), u.jsx("p", { className: "city-status", children: Q }), u.jsx("button", { className: "primary-button full-button", "data-focusable": true, onClick: Z, children: "\u062D\u0641\u0638 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0648\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627" })] }), s.length > 0 && u.jsxs("div", { className: "saved-cities", children: [u.jsx("h3", { children: "\u0645\u062F\u0646\u0643 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629" }), s.map((H) => u.jsxs("div", { children: [u.jsxs("span", { children: [u.jsx("strong", { children: H.name }), u.jsxs("small", { children: [H.country, " \xB7 ", H.timeZone] })] }), u.jsx("button", { "data-focusable": true, onClick: () => y(H.id), "aria-label": "\u062D\u0630\u0641 ".concat(H.name), children: u.jsx(go, { size: 16 }) })] }, H.id))] })] }) })] });
  }
  const Iy = { fajr: ma, sunrise: py, dhuhr: ho, asr: ho, maghrib: by, isha: ma };
  function Py({ now: s, city: r, schedule: y, next: f, preferences: g, onChange: M, onPreviewAlert: A, availableCities: B, savedCities: b, onAddCity: v, onRemoveCity: k }) {
    const U = im(f.date.getTime() - s.getTime());
    return u.jsxs("div", { className: "panel-page prayer-page scene-enter", children: [u.jsx(dl, { eyebrow: "\u062D\u0633\u0627\u0628 \u0641\u0644\u0643\u064A \u0645\u062D\u0644\u064A \u062F\u0642\u064A\u0642", title: "\u0645\u0648\u0627\u0642\u064A\u062A \u0627\u0644\u0635\u0644\u0627\u0629", description: "".concat(r.name, "\u060C ").concat(r.country, " \u2014 \u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0648\u0627\u0642\u064A\u062A \u0648\u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A \u0648\u0641\u0642 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0632\u0645\u0646\u064A\u0629 \u0648\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062D\u0633\u0627\u0628."), action: u.jsxs("div", { className: "button-pair", children: [u.jsx(Fy, { customCities: b, onAdd: v, onRemove: k }), u.jsxs("div", { className: "offline-seal", children: [u.jsx(qt, { size: 17 }), "\u0644\u0627 \u064A\u062D\u062A\u0627\u062C \u0625\u0646\u062A\u0631\u0646\u062A"] })] }) }), u.jsxs("div", { className: "prayer-layout", children: [u.jsxs("section", { className: "next-prayer-feature reveal-item", children: [u.jsx("span", { className: "eyebrow", children: "\u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u0642\u0627\u062F\u0645\u0629" }), u.jsxs("div", { className: "next-prayer-name", children: [u.jsx(ma, {}), u.jsx("h2", { children: f.label })] }), u.jsx("time", { children: Ya(f.date, r.timeZone, g.clock24) }), u.jsxs("div", { className: "countdown-large", dir: "ltr", children: [u.jsx("span", { children: String(U.hours).padStart(2, "0") }), u.jsx("i", { children: ":" }), u.jsx("span", { children: String(U.minutes).padStart(2, "0") }), u.jsx("i", { children: ":" }), u.jsx("span", { children: String(U.seconds).padStart(2, "0") })] }), u.jsxs("div", { className: "countdown-labels", children: [u.jsx("span", { children: "\u0633\u0627\u0639\u0629" }), u.jsx("span", { children: "\u062F\u0642\u064A\u0642\u0629" }), u.jsx("span", { children: "\u062B\u0627\u0646\u064A\u0629" })] }), u.jsxs("div", { className: "prayer-alert-state", children: [u.jsx(K2, { size: 18 }), g.alertsEnabled ? "\u062A\u0646\u0628\u064A\u0647 \u0642\u0628\u0644 ".concat(g.alertMinutes, " \u062F\u0642\u0627\u0626\u0642\u060C \u0648\u0634\u0627\u0634\u0629 \u0639\u0646\u062F \u062F\u062E\u0648\u0644 \u0627\u0644\u0648\u0642\u062A") : "\u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0645\u062A\u0648\u0642\u0641\u0629 \u062D\u0627\u0644\u064A\u064B\u0627"] }), u.jsx("small", { className: "background-alert-note", children: "\u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0624\u0642\u062A\u0627\u062A \u0645\u0627 \u062F\u0627\u0645\u062A \u0633\u0643\u064A\u0646\u0629 \u0645\u0641\u062A\u0648\u062D\u0629\u061B \u0642\u062F \u064A\u0648\u0642\u0641 webOS \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0639\u0646\u062F \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u062A\u0637\u0628\u064A\u0642 \u0622\u062E\u0631." })] }), u.jsx("div", { className: "schedule-grid reveal-item", children: y.map((x) => {
      const Q = Iy[x.name], w = x.name === f.name && x.date.getTime() === f.date.getTime();
      return u.jsxs("article", { className: "schedule-card ".concat(w ? "is-next" : ""), children: [u.jsx(Q, { size: 22 }), u.jsx("span", { children: x.label }), u.jsx("time", { children: Ya(x.date, r.timeZone, g.clock24) }), w && u.jsx("small", { children: "\u0627\u0644\u0642\u0627\u062F\u0645\u0629" })] }, x.name);
    }) })] }), u.jsxs("section", { className: "prayer-settings glass-panel reveal-item", children: [u.jsxs("div", { className: "settings-column", children: [u.jsx(Ue, { title: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629", description: "\u064A\u062A\u063A\u064A\u0631 \u0627\u0644\u062A\u0648\u0642\u064A\u062A \u0648\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0632\u0645\u0646\u064A\u0629 \u0648\u0627\u0644\u0637\u0642\u0633 \u0645\u0639\u0647\u0627", children: u.jsxs("label", { className: "select-with-icon", children: [u.jsx(si, { size: 17 }), u.jsx("select", { "data-focusable": true, value: r.id, onChange: (x) => {
      M({ cityId: x.target.value, methodId: "auto" });
    }, children: B.map((x) => u.jsxs("option", { value: x.id, children: [x.name, " \u2014 ", x.country] }, x.id)) })] }) }), u.jsx(Ue, { title: "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062D\u0633\u0627\u0628", description: "\u062A\u0644\u0642\u0627\u0626\u064A \u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0645\u0639\u062A\u0645\u062F\u0629 \u0644\u0644\u0628\u0644\u062F", children: u.jsxs("select", { "data-focusable": true, value: g.methodId, onChange: (x) => M({ methodId: x.target.value }), children: [u.jsx("option", { value: "auto", children: "\u062A\u0644\u0642\u0627\u0626\u064A \u062D\u0633\u0628 \u0627\u0644\u062F\u0648\u0644\u0629" }), oi.map((x) => u.jsx("option", { value: x.id, children: x.name }, x.id))] }) }), u.jsx(Ue, { title: "\u0648\u0642\u062A \u0627\u0644\u0639\u0635\u0631", description: "\u0627\u0644\u062C\u0645\u0647\u0648\u0631 \u0623\u0648 \u0627\u0644\u0645\u0630\u0647\u0628 \u0627\u0644\u062D\u0646\u0641\u064A", children: u.jsxs("div", { className: "segmented", children: [u.jsx("button", { "data-focusable": true, className: g.asrFactor === 1 ? "active" : "", onClick: () => M({ asrFactor: 1 }), children: "\u0627\u0644\u062C\u0645\u0647\u0648\u0631" }), u.jsx("button", { "data-focusable": true, className: g.asrFactor === 2 ? "active" : "", onClick: () => M({ asrFactor: 2 }), children: "\u062D\u0646\u0641\u064A" })] }) })] }), u.jsxs("div", { className: "settings-column", children: [u.jsx(Ue, { title: "\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u0644\u0635\u0644\u0627\u0629", description: "\u062A\u0646\u0628\u064A\u0647 \u0645\u0631\u0626\u064A \u0648\u0646\u063A\u0645\u0629 \u0647\u0627\u062F\u0626\u0629 \u0645\u0648\u0644\u062F\u0629 \u0645\u062D\u0644\u064A\u064B\u0627", children: u.jsx(an, { label: "\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u0644\u0635\u0644\u0627\u0629", checked: g.alertsEnabled, onChange: (x) => M({ alertsEnabled: x }) }) }), u.jsx(Ue, { title: "\u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0645\u0633\u0628\u0642", description: "\u064A\u0645\u0643\u0646 \u062A\u063A\u064A\u064A\u0631\u0647 \u0645\u0646 \u0665 \u0625\u0644\u0649 \u0663\u0660 \u062F\u0642\u064A\u0642\u0629", children: u.jsxs("div", { className: "range-control", children: [u.jsx("input", { "data-focusable": true, "aria-label": "\u062F\u0642\u0627\u0626\u0642 \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0645\u0633\u0628\u0642", type: "range", min: "5", max: "30", step: "5", value: g.alertMinutes, onChange: (x) => M({ alertMinutes: Number(x.target.value) }) }), u.jsxs("b", { children: [g.alertMinutes, " \u062F"] })] }) }), u.jsx(Ue, { title: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u062A\u0646\u0628\u064A\u0647", description: "\u062C\u0631\u0651\u0628 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0635\u0648\u062A \u062F\u0648\u0646 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0648\u0639\u062F", children: u.jsxs("div", { className: "button-pair", children: [u.jsxs("button", { "data-focusable": true, className: "mini-button", onClick: () => A("before"), children: [u.jsx(ci, { size: 16 }), "\u0642\u0628\u0644 \u0627\u0644\u0635\u0644\u0627\u0629"] }), u.jsxs("button", { "data-focusable": true, className: "mini-button confirm", onClick: () => A("now"), children: [u.jsx(hy, { size: 16 }), "\u062D\u0627\u0646 \u0627\u0644\u0648\u0642\u062A"] })] }) })] })] })] });
  }
  const ev = [{ id: "m-ayat", text: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E \u0627\u0644\u0652\u062D\u064E\u064A\u064F\u0651 \u0627\u0644\u0652\u0642\u064E\u064A\u064F\u0651\u0648\u0645\u064F\u060C \u0644\u064E\u0627 \u062A\u064E\u0623\u0652\u062E\u064F\u0630\u064F\u0647\u064F \u0633\u0650\u0646\u064E\u0629\u064C \u0648\u064E\u0644\u064E\u0627 \u0646\u064E\u0648\u0652\u0645\u064C\u060C \u0644\u064E\u0647\u064F \u0645\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0648\u064E\u0627\u062A\u0650 \u0648\u064E\u0645\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650\u060C \u0645\u064E\u0646\u0652 \u0630\u064E\u0627 \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u064A\u064E\u0634\u0652\u0641\u064E\u0639\u064F \u0639\u0650\u0646\u0652\u062F\u064E\u0647\u064F \u0625\u0650\u0644\u064E\u0651\u0627 \u0628\u0650\u0625\u0650\u0630\u0652\u0646\u0650\u0647\u0650\u060C \u064A\u064E\u0639\u0652\u0644\u064E\u0645\u064F \u0645\u064E\u0627 \u0628\u064E\u064A\u0652\u0646\u064E \u0623\u064E\u064A\u0652\u062F\u0650\u064A\u0647\u0650\u0645\u0652 \u0648\u064E\u0645\u064E\u0627 \u062E\u064E\u0644\u0652\u0641\u064E\u0647\u064F\u0645\u0652\u060C \u0648\u064E\u0644\u064E\u0627 \u064A\u064F\u062D\u0650\u064A\u0637\u064F\u0648\u0646\u064E \u0628\u0650\u0634\u064E\u064A\u0652\u0621\u064D \u0645\u0650\u0646\u0652 \u0639\u0650\u0644\u0652\u0645\u0650\u0647\u0650 \u0625\u0650\u0644\u064E\u0651\u0627 \u0628\u0650\u0645\u064E\u0627 \u0634\u064E\u0627\u0621\u064E\u060C \u0648\u064E\u0633\u0650\u0639\u064E \u0643\u064F\u0631\u0652\u0633\u0650\u064A\u064F\u0651\u0647\u064F \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0648\u064E\u0627\u062A\u0650 \u0648\u064E\u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u064E\u060C \u0648\u064E\u0644\u064E\u0627 \u064A\u064E\u0626\u064F\u0648\u062F\u064F\u0647\u064F \u062D\u0650\u0641\u0652\u0638\u064F\u0647\u064F\u0645\u064E\u0627\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0627\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u064F\u0651 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u064F.", repeat: 1, source: "\u0622\u064A\u0629 \u0627\u0644\u0643\u0631\u0633\u064A \u2014 \u0627\u0644\u0628\u0642\u0631\u0629 \u0662\u0665\u0665" }, { id: "m-qul", text: "\u0642\u064F\u0644\u0652 \u0647\u064F\u0648\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u062D\u064E\u062F\u064C\u060C \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0627\u0644\u0635\u064E\u0651\u0645\u064E\u062F\u064F\u060C \u0644\u064E\u0645\u0652 \u064A\u064E\u0644\u0650\u062F\u0652 \u0648\u064E\u0644\u064E\u0645\u0652 \u064A\u064F\u0648\u0644\u064E\u062F\u0652\u060C \u0648\u064E\u0644\u064E\u0645\u0652 \u064A\u064E\u0643\u064F\u0646\u0652 \u0644\u064E\u0647\u064F \u0643\u064F\u0641\u064F\u0648\u064B\u0627 \u0623\u064E\u062D\u064E\u062F\u064C. \u062B\u0645 \u0642\u064F\u0644\u0652 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0631\u064E\u0628\u0650\u0651 \u0627\u0644\u0652\u0641\u064E\u0644\u064E\u0642\u0650\u060C \u062B\u0645 \u0642\u064F\u0644\u0652 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0631\u064E\u0628\u0650\u0651 \u0627\u0644\u0646\u064E\u0651\u0627\u0633\u0650.", repeat: 3, source: "\u0627\u0644\u0625\u062E\u0644\u0627\u0635 \u0648\u0627\u0644\u0645\u0639\u0648\u0630\u062A\u0627\u0646", note: "\u062A\u064F\u0642\u0631\u0623 \u0627\u0644\u0633\u0648\u0631 \u0627\u0644\u062B\u0644\u0627\u062B \u0643\u0627\u0645\u0644\u0629 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629." }, { id: "m-asbahna", text: "\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u064E \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650\u060C \u0648\u064E\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650\u060C \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0650\u0651 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C.", repeat: 1, source: "\u0631\u0648\u0627\u0647 \u0645\u0633\u0644\u0645" }, { id: "m-sayyid", text: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0623\u064E\u0646\u0652\u062A\u064E \u0631\u064E\u0628\u0650\u0651\u064A \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0623\u064E\u0646\u0652\u062A\u064E\u060C \u062E\u064E\u0644\u064E\u0642\u0652\u062A\u064E\u0646\u0650\u064A \u0648\u064E\u0623\u064E\u0646\u064E\u0627 \u0639\u064E\u0628\u0652\u062F\u064F\u0643\u064E\u060C \u0648\u064E\u0623\u064E\u0646\u064E\u0627 \u0639\u064E\u0644\u064E\u0649 \u0639\u064E\u0647\u0652\u062F\u0650\u0643\u064E \u0648\u064E\u0648\u064E\u0639\u0652\u062F\u0650\u0643\u064E \u0645\u064E\u0627 \u0627\u0633\u0652\u062A\u064E\u0637\u064E\u0639\u0652\u062A\u064F\u060C \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u0635\u064E\u0646\u064E\u0639\u0652\u062A\u064F\u060C \u0623\u064E\u0628\u064F\u0648\u0621\u064F \u0644\u064E\u0643\u064E \u0628\u0650\u0646\u0650\u0639\u0652\u0645\u064E\u062A\u0650\u0643\u064E \u0639\u064E\u0644\u064E\u064A\u064E\u0651 \u0648\u064E\u0623\u064E\u0628\u064F\u0648\u0621\u064F \u0628\u0650\u0630\u064E\u0646\u0652\u0628\u0650\u064A \u0641\u064E\u0627\u063A\u0652\u0641\u0650\u0631\u0652 \u0644\u0650\u064A\u060C \u0641\u064E\u0625\u0650\u0646\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u064A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0630\u064F\u0651\u0646\u064F\u0648\u0628\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0623\u064E\u0646\u0652\u062A\u064E.", repeat: 1, source: "\u0633\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u063A\u0641\u0627\u0631 \u2014 \u0631\u0648\u0627\u0647 \u0627\u0644\u0628\u062E\u0627\u0631\u064A" }, { id: "m-raditu", text: "\u0631\u064E\u0636\u0650\u064A\u062A\u064F \u0628\u0650\u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0631\u064E\u0628\u064B\u0651\u0627\u060C \u0648\u064E\u0628\u0650\u0627\u0644\u0652\u0625\u0650\u0633\u0652\u0644\u064E\u0627\u0645\u0650 \u062F\u0650\u064A\u0646\u064B\u0627\u060C \u0648\u064E\u0628\u0650\u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064D \u0635\u064E\u0644\u064E\u0651\u0649 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u0648\u064E\u0633\u064E\u0644\u064E\u0651\u0645\u064E \u0646\u064E\u0628\u0650\u064A\u064B\u0651\u0627.", repeat: 3, source: "\u0631\u0648\u0627\u0647 \u0623\u0628\u0648 \u062F\u0627\u0648\u062F" }, { id: "m-hafiz", text: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0625\u0650\u0646\u0650\u0651\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u0627\u0644\u0652\u0639\u064E\u0627\u0641\u0650\u064A\u064E\u0629\u064E \u0641\u0650\u064A \u0627\u0644\u062F\u064F\u0651\u0646\u0652\u064A\u064E\u0627 \u0648\u064E\u0627\u0644\u0652\u0622\u062E\u0650\u0631\u064E\u0629\u0650\u060C \u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0625\u0650\u0646\u0650\u0651\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u0627\u0644\u0652\u0639\u064E\u0641\u0652\u0648\u064E \u0648\u064E\u0627\u0644\u0652\u0639\u064E\u0627\u0641\u0650\u064A\u064E\u0629\u064E \u0641\u0650\u064A \u062F\u0650\u064A\u0646\u0650\u064A \u0648\u064E\u062F\u064F\u0646\u0652\u064A\u064E\u0627\u064A\u064E \u0648\u064E\u0623\u064E\u0647\u0652\u0644\u0650\u064A \u0648\u064E\u0645\u064E\u0627\u0644\u0650\u064A.", repeat: 1, source: "\u0631\u0648\u0627\u0647 \u0627\u0628\u0646 \u0645\u0627\u062C\u0647" }, { id: "m-hasbi", text: "\u062D\u064E\u0633\u0652\u0628\u0650\u064A\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E\u060C \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u062A\u064E\u0648\u064E\u0643\u064E\u0651\u0644\u0652\u062A\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0631\u064E\u0628\u064F\u0651 \u0627\u0644\u0652\u0639\u064E\u0631\u0652\u0634\u0650 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650.", repeat: 7, source: "\u0631\u0648\u0627\u0647 \u0623\u0628\u0648 \u062F\u0627\u0648\u062F" }, { id: "m-bismillah", text: "\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u0644\u064E\u0627 \u064A\u064E\u0636\u064F\u0631\u064F\u0651 \u0645\u064E\u0639\u064E \u0627\u0633\u0652\u0645\u0650\u0647\u0650 \u0634\u064E\u064A\u0652\u0621\u064C \u0641\u0650\u064A \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650 \u0648\u064E\u0644\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0621\u0650 \u0648\u064E\u0647\u064F\u0648\u064E \u0627\u0644\u0633\u064E\u0651\u0645\u0650\u064A\u0639\u064F \u0627\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u0645\u064F.", repeat: 3, source: "\u0631\u0648\u0627\u0647 \u0623\u0628\u0648 \u062F\u0627\u0648\u062F \u0648\u0627\u0644\u062A\u0631\u0645\u0630\u064A" }, { id: "m-subhan", text: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650.", repeat: 100, source: "\u0631\u0648\u0627\u0647 \u0645\u0633\u0644\u0645" }, { id: "m-tahlil", text: "\u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0650\u0651 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C.", repeat: 10, source: "\u0631\u0648\u0627\u0647 \u0627\u0644\u0646\u0633\u0627\u0626\u064A" }];
  const tv = [{ id: "e-ayat", text: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E \u0627\u0644\u0652\u062D\u064E\u064A\u064F\u0651 \u0627\u0644\u0652\u0642\u064E\u064A\u064F\u0651\u0648\u0645\u064F\u060C \u0644\u064E\u0627 \u062A\u064E\u0623\u0652\u062E\u064F\u0630\u064F\u0647\u064F \u0633\u0650\u0646\u064E\u0629\u064C \u0648\u064E\u0644\u064E\u0627 \u0646\u064E\u0648\u0652\u0645\u064C\u060C \u0644\u064E\u0647\u064F \u0645\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0648\u064E\u0627\u062A\u0650 \u0648\u064E\u0645\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650\u060C \u0645\u064E\u0646\u0652 \u0630\u064E\u0627 \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u064A\u064E\u0634\u0652\u0641\u064E\u0639\u064F \u0639\u0650\u0646\u0652\u062F\u064E\u0647\u064F \u0625\u0650\u0644\u064E\u0651\u0627 \u0628\u0650\u0625\u0650\u0630\u0652\u0646\u0650\u0647\u0650\u060C \u064A\u064E\u0639\u0652\u0644\u064E\u0645\u064F \u0645\u064E\u0627 \u0628\u064E\u064A\u0652\u0646\u064E \u0623\u064E\u064A\u0652\u062F\u0650\u064A\u0647\u0650\u0645\u0652 \u0648\u064E\u0645\u064E\u0627 \u062E\u064E\u0644\u0652\u0641\u064E\u0647\u064F\u0645\u0652\u060C \u0648\u064E\u0644\u064E\u0627 \u064A\u064F\u062D\u0650\u064A\u0637\u064F\u0648\u0646\u064E \u0628\u0650\u0634\u064E\u064A\u0652\u0621\u064D \u0645\u0650\u0646\u0652 \u0639\u0650\u0644\u0652\u0645\u0650\u0647\u0650 \u0625\u0650\u0644\u064E\u0651\u0627 \u0628\u0650\u0645\u064E\u0627 \u0634\u064E\u0627\u0621\u064E\u060C \u0648\u064E\u0633\u0650\u0639\u064E \u0643\u064F\u0631\u0652\u0633\u0650\u064A\u064F\u0651\u0647\u064F \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0648\u064E\u0627\u062A\u0650 \u0648\u064E\u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u064E\u060C \u0648\u064E\u0644\u064E\u0627 \u064A\u064E\u0626\u064F\u0648\u062F\u064F\u0647\u064F \u062D\u0650\u0641\u0652\u0638\u064F\u0647\u064F\u0645\u064E\u0627\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0627\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u064F\u0651 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u064F.", repeat: 1, source: "\u0622\u064A\u0629 \u0627\u0644\u0643\u0631\u0633\u064A \u2014 \u0627\u0644\u0628\u0642\u0631\u0629 \u0662\u0665\u0665" }, { id: "e-qul", text: "\u0642\u064F\u0644\u0652 \u0647\u064F\u0648\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0623\u064E\u062D\u064E\u062F\u064C\u060C \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0627\u0644\u0635\u064E\u0651\u0645\u064E\u062F\u064F\u060C \u0644\u064E\u0645\u0652 \u064A\u064E\u0644\u0650\u062F\u0652 \u0648\u064E\u0644\u064E\u0645\u0652 \u064A\u064F\u0648\u0644\u064E\u062F\u0652\u060C \u0648\u064E\u0644\u064E\u0645\u0652 \u064A\u064E\u0643\u064F\u0646\u0652 \u0644\u064E\u0647\u064F \u0643\u064F\u0641\u064F\u0648\u064B\u0627 \u0623\u064E\u062D\u064E\u062F\u064C. \u062B\u0645 \u0642\u064F\u0644\u0652 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0631\u064E\u0628\u0650\u0651 \u0627\u0644\u0652\u0641\u064E\u0644\u064E\u0642\u0650\u060C \u062B\u0645 \u0642\u064F\u0644\u0652 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0631\u064E\u0628\u0650\u0651 \u0627\u0644\u0646\u064E\u0651\u0627\u0633\u0650.", repeat: 3, source: "\u0627\u0644\u0625\u062E\u0644\u0627\u0635 \u0648\u0627\u0644\u0645\u0639\u0648\u0630\u062A\u0627\u0646", note: "\u062A\u064F\u0642\u0631\u0623 \u0627\u0644\u0633\u0648\u0631 \u0627\u0644\u062B\u0644\u0627\u062B \u0643\u0627\u0645\u0644\u0629 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629." }, { id: "e-amsayna", text: "\u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0645\u0652\u0633\u064E\u0649 \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650\u060C \u0648\u064E\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650\u060C \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0650\u0651 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C.", repeat: 1, source: "\u0631\u0648\u0627\u0647 \u0645\u0633\u0644\u0645" }, { id: "e-audhu", text: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E\u0644\u0650\u0645\u064E\u0627\u062A\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u062A\u064E\u0651\u0627\u0645\u064E\u0651\u0627\u062A\u0650 \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u062E\u064E\u0644\u064E\u0642\u064E.", repeat: 3, source: "\u0631\u0648\u0627\u0647 \u0645\u0633\u0644\u0645" }, { id: "e-sayyid", text: "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0623\u064E\u0646\u0652\u062A\u064E \u0631\u064E\u0628\u0650\u0651\u064A \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0623\u064E\u0646\u0652\u062A\u064E\u060C \u062E\u064E\u0644\u064E\u0642\u0652\u062A\u064E\u0646\u0650\u064A \u0648\u064E\u0623\u064E\u0646\u064E\u0627 \u0639\u064E\u0628\u0652\u062F\u064F\u0643\u064E\u060C \u0648\u064E\u0623\u064E\u0646\u064E\u0627 \u0639\u064E\u0644\u064E\u0649 \u0639\u064E\u0647\u0652\u062F\u0650\u0643\u064E \u0648\u064E\u0648\u064E\u0639\u0652\u062F\u0650\u0643\u064E \u0645\u064E\u0627 \u0627\u0633\u0652\u062A\u064E\u0637\u064E\u0639\u0652\u062A\u064F\u060C \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u0635\u064E\u0646\u064E\u0639\u0652\u062A\u064F\u060C \u0623\u064E\u0628\u064F\u0648\u0621\u064F \u0644\u064E\u0643\u064E \u0628\u0650\u0646\u0650\u0639\u0652\u0645\u064E\u062A\u0650\u0643\u064E \u0639\u064E\u0644\u064E\u064A\u064E\u0651 \u0648\u064E\u0623\u064E\u0628\u064F\u0648\u0621\u064F \u0628\u0650\u0630\u064E\u0646\u0652\u0628\u0650\u064A \u0641\u064E\u0627\u063A\u0652\u0641\u0650\u0631\u0652 \u0644\u0650\u064A\u060C \u0641\u064E\u0625\u0650\u0646\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u064A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0630\u064F\u0651\u0646\u064F\u0648\u0628\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0623\u064E\u0646\u0652\u062A\u064E.", repeat: 1, source: "\u0633\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u063A\u0641\u0627\u0631 \u2014 \u0631\u0648\u0627\u0647 \u0627\u0644\u0628\u062E\u0627\u0631\u064A" }, { id: "e-raditu", text: "\u0631\u064E\u0636\u0650\u064A\u062A\u064F \u0628\u0650\u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0631\u064E\u0628\u064B\u0651\u0627\u060C \u0648\u064E\u0628\u0650\u0627\u0644\u0652\u0625\u0650\u0633\u0652\u0644\u064E\u0627\u0645\u0650 \u062F\u0650\u064A\u0646\u064B\u0627\u060C \u0648\u064E\u0628\u0650\u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064D \u0635\u064E\u0644\u064E\u0651\u0649 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u0648\u064E\u0633\u064E\u0644\u064E\u0651\u0645\u064E \u0646\u064E\u0628\u0650\u064A\u064B\u0651\u0627.", repeat: 3, source: "\u0631\u0648\u0627\u0647 \u0623\u0628\u0648 \u062F\u0627\u0648\u062F" }, { id: "e-bismillah", text: "\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u0644\u064E\u0627 \u064A\u064E\u0636\u064F\u0631\u064F\u0651 \u0645\u064E\u0639\u064E \u0627\u0633\u0652\u0645\u0650\u0647\u0650 \u0634\u064E\u064A\u0652\u0621\u064C \u0641\u0650\u064A \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650 \u0648\u064E\u0644\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0621\u0650 \u0648\u064E\u0647\u064F\u0648\u064E \u0627\u0644\u0633\u064E\u0651\u0645\u0650\u064A\u0639\u064F \u0627\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u0645\u064F.", repeat: 3, source: "\u0631\u0648\u0627\u0647 \u0623\u0628\u0648 \u062F\u0627\u0648\u062F \u0648\u0627\u0644\u062A\u0631\u0645\u0630\u064A" }, { id: "e-hasbi", text: "\u062D\u064E\u0633\u0652\u0628\u0650\u064A\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0647\u064F\u0648\u064E\u060C \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u062A\u064E\u0648\u064E\u0643\u064E\u0651\u0644\u0652\u062A\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0631\u064E\u0628\u064F\u0651 \u0627\u0644\u0652\u0639\u064E\u0631\u0652\u0634\u0650 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650.", repeat: 7, source: "\u0631\u0648\u0627\u0647 \u0623\u0628\u0648 \u062F\u0627\u0648\u062F" }, { id: "e-subhan", text: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650.", repeat: 100, source: "\u0631\u0648\u0627\u0647 \u0645\u0633\u0644\u0645" }, { id: "e-tahlil", text: "\u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064C \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u064E\u0627 \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0650\u0651 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C.", repeat: 10, source: "\u0645\u0646 \u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621" }];
  function av({ autoPeriod: s, dayKey: r }) {
    var _a;
    const [y, f] = q.useState(s), [g, M] = q.useState(0), [A, B] = ri("sakina-athkar-counts", {});
    q.useEffect(() => {
      f(s), M(0);
    }, [s, r]);
    const b = y === "morning" ? ev : tv, v = b[Math.min(g, b.length - 1)], k = "".concat(r, "-").concat(v.id), U = (_a = A[k]) != null ? _a : v.repeat, x = q.useMemo(() => b.filter(($) => {
      var _a2;
      return ((_a2 = A["".concat(r, "-").concat($.id)]) != null ? _a2 : $.repeat) === 0;
    }).length, [A, r, b]), Q = Math.round(x / b.length * 100), w = () => {
      const $ = Math.max(0, U - 1);
      if (B((R) => __spreadProps(__spreadValues({}, R), { [k]: $ })), $ === 0) {
        const R = b.findIndex((Z, H) => {
          var _a2;
          return H > g && ((_a2 = A["".concat(r, "-").concat(Z.id)]) != null ? _a2 : Z.repeat) > 0;
        });
        R >= 0 && window.setTimeout(() => M(R), 280);
      }
    }, X = () => B(($) => __spreadProps(__spreadValues({}, $), { [k]: v.repeat })), Y = () => {
      const $ = __spreadValues({}, A);
      b.forEach((R) => {
        $["".concat(r, "-").concat(R.id)] = R.repeat;
      }), B($), M(0);
    };
    return u.jsxs("div", { className: "panel-page athkar-page scene-enter", children: [u.jsx(dl, { eyebrow: y === "morning" ? "\u062D\u0635\u0651\u0646 \u064A\u0648\u0645\u0643" : "\u0633\u0643\u064A\u0646\u0629 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u064A\u0648\u0645", title: "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D \u0648\u0627\u0644\u0645\u0633\u0627\u0621", description: "\u0627\u062E\u062A\u0631\u0646\u0627 ".concat(y === "morning" ? "\u0627\u0644\u0635\u0628\u0627\u062D" : "\u0627\u0644\u0645\u0633\u0627\u0621", " \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u062D\u0633\u0628 \u0648\u0642\u062A \u0645\u062F\u064A\u0646\u062A\u0643. \u0643\u0644 \u0636\u063A\u0637\u0629 OK \u062A\u064F\u0646\u0642\u0635 \u0627\u0644\u0639\u062F\u0651\u0627\u062F \u0648\u062A\u062D\u0641\u0638 \u062A\u0642\u062F\u0645\u0643."), action: u.jsx("div", { className: "athkar-progress-ring", style: { "--progress": "".concat(Q * 3.6, "deg") }, children: u.jsxs("span", { children: [Q, u.jsx("small", { children: "%" })] }) }) }), u.jsxs("div", { className: "period-switch reveal-item", children: [u.jsxs("button", { "data-focusable": true, className: y === "morning" ? "active" : "", onClick: () => {
      f("morning"), M(0);
    }, children: [u.jsx(vo, { size: 20 }), "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062D"] }), u.jsxs("button", { "data-focusable": true, className: y === "evening" ? "active" : "", onClick: () => {
      f("evening"), M(0);
    }, children: [u.jsx(_h, { size: 20 }), "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621"] }), u.jsxs("span", { children: [x, " \u0645\u0646 ", b.length, " \u0645\u0643\u062A\u0645\u0644"] })] }), u.jsxs("section", { className: "dhikr-card reveal-item ".concat(U === 0 ? "is-complete" : ""), children: [u.jsxs("div", { className: "dhikr-index", children: [u.jsx("span", { children: String(g + 1).padStart(2, "0") }), u.jsx("i", {}), String(b.length).padStart(2, "0")] }), u.jsx("p", { className: v.text.length > 280 ? "long-dhikr" : "", children: v.text }), v.note && u.jsx("small", { className: "dhikr-note", children: v.note }), u.jsx("div", { className: "dhikr-source", children: v.source }), u.jsxs("div", { className: "dhikr-counter-row", children: [u.jsx("button", { className: "counter-reset", "data-focusable": true, onClick: X, "aria-label": "\u0625\u0639\u0627\u062F\u0629 \u0639\u062F\u0627\u062F \u0627\u0644\u0630\u0643\u0631", children: u.jsx(yo, { size: 19 }) }), u.jsxs("button", { className: "dhikr-ok", "data-focusable": true, onClick: w, disabled: U === 0, children: [u.jsx("span", { className: "ok-key", children: "OK" }), u.jsx("span", { children: U === 0 ? "\u062A\u0645 \u0627\u0644\u0630\u0643\u0631" : "\u0627\u0636\u063A\u0637 \u0644\u0644\u062A\u0633\u0628\u064A\u062D" }), u.jsx("b", { children: U }), u.jsx("small", { children: "\u0627\u0644\u0645\u062A\u0628\u0642\u064A" }), U === 0 && u.jsx(qt, { className: "complete-check" })] }), u.jsxs("span", { className: "original-count", children: ["\u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628", u.jsx("strong", { children: v.repeat })] })] })] }), u.jsxs("div", { className: "dhikr-navigation reveal-item", children: [u.jsxs("button", { "data-focusable": true, className: "glass-button", disabled: g === 0, onClick: () => M(($) => Math.max(0, $ - 1)), children: [u.jsx(W2, { size: 19 }), "\u0627\u0644\u0633\u0627\u0628\u0642"] }), u.jsx("div", { className: "dhikr-dots", children: b.map(($, R) => {
      var _a2;
      return u.jsx("button", { "data-focusable": true, "aria-label": "\u0627\u0644\u0630\u0643\u0631 ".concat(R + 1), className: "".concat(R === g ? "active" : "", " ").concat(((_a2 = A["".concat(r, "-").concat($.id)]) != null ? _a2 : $.repeat) === 0 ? "done" : ""), onClick: () => M(R) }, $.id);
    }) }), u.jsxs("button", { "data-focusable": true, className: "glass-button", disabled: g === b.length - 1, onClick: () => M(($) => Math.min(b.length - 1, $ + 1)), children: ["\u0627\u0644\u062A\u0627\u0644\u064A", u.jsx(ku, { size: 19 })] })] }), u.jsxs("button", { className: "reset-all-athkar", "data-focusable": true, onClick: Y, children: [u.jsx(yo, { size: 15 }), "\u0625\u0639\u0627\u062F\u0629 \u0648\u0631\u062F ", y === "morning" ? "\u0627\u0644\u0635\u0628\u0627\u062D" : "\u0627\u0644\u0645\u0633\u0627\u0621"] })] });
  }
  const lv = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { month: "numeric", day: "numeric" });
  function nv(s, r) {
    var _a, _b;
    const y = new Date(s.getTime() + r * 864e5), f = lv.formatToParts(y);
    return { month: Number((_a = f.find((g) => g.type === "month")) == null ? void 0 : _a.value), day: Number((_b = f.find((g) => g.type === "day")) == null ? void 0 : _b.value) };
  }
  function Du(s, r) {
    const y = di(s, r);
    return Math.floor(Date.UTC(y.year, y.month - 1, y.day) / 864e5);
  }
  function iv(s, r, y = 0) {
    const f = Du(s, r), g = [{ id: "ramadan", name: "\u0631\u0645\u0636\u0627\u0646", description: "\u0623\u0648\u0644 \u0634\u0647\u0631 \u0631\u0645\u0636\u0627\u0646 \u0627\u0644\u0645\u0628\u0627\u0631\u0643", month: 9, day: 1, kind: "islamic" }, { id: "arafah", name: "\u064A\u0648\u0645 \u0639\u0631\u0641\u0629", description: "\u0627\u0644\u062A\u0627\u0633\u0639 \u0645\u0646 \u0630\u064A \u0627\u0644\u062D\u062C\u0629", month: 12, day: 9, kind: "islamic" }, { id: "fitr", name: "\u0639\u064A\u062F \u0627\u0644\u0641\u0637\u0631", description: "\u0623\u0648\u0644 \u0623\u064A\u0627\u0645 \u0639\u064A\u062F \u0627\u0644\u0641\u0637\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0643", month: 10, day: 1, kind: "islamic" }, { id: "adha", name: "\u0639\u064A\u062F \u0627\u0644\u0623\u0636\u062D\u0649", description: "\u0627\u0644\u0639\u0627\u0634\u0631 \u0645\u0646 \u0630\u064A \u0627\u0644\u062D\u062C\u0629", month: 12, day: 10, kind: "islamic" }], M = /* @__PURE__ */ new Map();
    for (let b = 0; b < 760 && M.size < g.length; b += 1) {
      const v = new Date(s.getTime() + b * 864e5), k = nv(v, y), U = g.find((x) => x.month === k.month && x.day === k.day && !M.has(x.id));
      U && M.set(U.id, __spreadProps(__spreadValues({}, U), { date: v, days: Du(v, r) - f }));
    }
    const A = di(s, r);
    return [{ id: "founding", name: "\u064A\u0648\u0645 \u0627\u0644\u062A\u0623\u0633\u064A\u0633", description: "\u0662\u0662 \u0641\u0628\u0631\u0627\u064A\u0631 \u2014 \u0630\u0643\u0631\u0649 \u062A\u0623\u0633\u064A\u0633 \u0627\u0644\u062F\u0648\u0644\u0629 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629", month: 2, day: 22 }, { id: "national", name: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0648\u0637\u0646\u064A", description: "\u0662\u0663 \u0633\u0628\u062A\u0645\u0628\u0631 \u2014 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0648\u0637\u0646\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A", month: 9, day: 23 }].forEach((b) => {
      let v = new Date(Date.UTC(A.year, b.month - 1, b.day, 12));
      Du(v, r) < f && (v = new Date(Date.UTC(A.year + 1, b.month - 1, b.day, 12))), M.set(b.id, __spreadProps(__spreadValues({}, b), { kind: "national", date: v, days: Du(v, r) - f }));
    }), [...M.values()].sort((b, v) => b.days - v.days);
  }
  function uv(s, r, y = 0) {
    const f = new Date(s.getTime() + y * 864e5);
    return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { timeZone: r, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(f);
  }
  function cv(s, r) {
    return new Intl.DateTimeFormat("ar-SA", { timeZone: r, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(s);
  }
  function sv(s, r) {
    return new Intl.DateTimeFormat("ar-SA", { timeZone: r, day: "numeric", month: "long", year: "numeric" }).format(s);
  }
  function ov({ occasions: s, weather: r, weatherStatus: y, city: f, preferences: g, onChange: M, onRefreshWeather: A, weatherLoading: B }) {
    const [b, v] = q.useState(g.message), [k, U] = q.useState(false);
    q.useEffect(() => v(g.message), [g.message]);
    const x = g.weatherUnit === "c" ? "\xB0\u0645" : "\xB0\u0641", Q = (Y) => Math.round(g.weatherUnit === "c" ? Y : Y * 9 / 5 + 32), w = r ? r.weatherCode === 0 ? vo : [61, 63, 65, 80, 81, 82, 95].includes(r.weatherCode) ? F2 : I2 : zo, X = () => {
      M({ message: b.trim() || "\u0623\u0647\u0644\u064B\u0627 \u0628\u0643\u0645 \u0641\u064A \u0628\u064A\u062A\u0646\u0627" }), U(true), window.setTimeout(() => U(false), 1800);
    };
    return u.jsxs("div", { className: "panel-page events-page scene-enter", children: [u.jsx(dl, { eyebrow: "\u0645\u0627 \u064A\u0646\u062A\u0638\u0631\u0647 \u0627\u0644\u0628\u064A\u062A", title: "\u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062A \u0648\u0627\u0644\u0631\u0633\u0627\u0644\u0629", description: "\u0639\u062F\u0627\u062F\u0627\u062A \u0645\u062D\u0633\u0648\u0628\u0629 \u0645\u0646 \u0627\u0644\u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u0647\u062C\u0631\u064A \u0623\u0645 \u0627\u0644\u0642\u0631\u0649 \u0648\u0627\u0644\u0645\u064A\u0644\u0627\u062F\u064A\u060C \u0645\u0639 \u0631\u0633\u0627\u0644\u062A\u0643 \u0627\u0644\u062E\u0627\u0635\u0629 \u0627\u0644\u062A\u064A \u062A\u0638\u0647\u0631 \u0639\u0644\u0649 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629." }), u.jsxs("div", { className: "events-layout", children: [u.jsxs("section", { className: "occasions-section reveal-item", children: [u.jsxs("div", { className: "subsection-heading", children: [u.jsx(Ou, { size: 20 }), u.jsx("h2", { children: "\u0627\u0644\u0639\u062F\u0651 \u0627\u0644\u062A\u0646\u0627\u0632\u0644\u064A" }), u.jsxs("span", { children: [s.length, " \u0645\u0646\u0627\u0633\u0628\u0627\u062A"] })] }), u.jsx("div", { className: "occasions-grid", children: s.map((Y, $) => u.jsxs("article", { className: "occasion-card ".concat($ === 0 ? "is-nearest" : ""), children: [u.jsx("div", { className: "occasion-icon", children: Y.kind === "islamic" ? u.jsx(ma, {}) : u.jsx(Ou, {}) }), u.jsx("span", { children: Y.name }), u.jsxs("strong", { children: [Y.days === 0 ? "\u0627\u0644\u064A\u0648\u0645" : Y.days, u.jsx("small", { children: Y.days === 0 ? "" : (Y.days === 1, "\u064A\u0648\u0645") })] }), u.jsx("p", { children: Y.description }), u.jsx("time", { children: sv(Y.date, f.timeZone) })] }, Y.id)) })] }), u.jsxs("aside", { className: "events-side", children: [u.jsxs("section", { className: "weather-card-large reveal-item", children: [u.jsxs("header", { children: [u.jsxs("div", { children: [u.jsx("span", { className: "eyebrow", children: "\u0637\u0642\u0633 \u0645\u062F\u064A\u0646\u062A\u0643" }), u.jsx("h2", { children: f.name })] }), u.jsx("button", { className: "icon-button", "data-focusable": true, onClick: A, "aria-label": "\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0637\u0642\u0633", children: u.jsx(Bu, { size: 18, className: B ? "spin" : "" }) })] }), u.jsxs("div", { className: "weather-current", children: [u.jsx(w, { size: 58, strokeWidth: 1.2 }), u.jsxs("strong", { children: [r ? Q(r.temperature) : "\u2014", u.jsx("small", { children: x })] }), u.jsxs("div", { children: [u.jsx("b", { children: r ? um[r.weatherCode] || "\u062D\u0627\u0644\u0629 \u062C\u0648\u064A\u0629 \u0645\u062A\u063A\u064A\u0631\u0629" : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0631\u0627\u0621\u0629" }), r && u.jsxs("span", { children: [u.jsx(am, { size: 15 }), Math.round(r.windSpeed), " \u0643\u0645/\u0633"] })] })] }), u.jsxs("div", { className: "tomorrow-weather", children: [u.jsxs("div", { children: [u.jsx(vo, { size: 19 }), u.jsx("span", { children: "\u0639\u0638\u0645\u0649 \u0628\u0643\u0631\u0629" }), u.jsx("strong", { children: r ? "".concat(Q(r.tomorrowMax)).concat(x) : "\u2014" })] }), u.jsxs("div", { children: [u.jsx(ma, { size: 19 }), u.jsx("span", { children: "\u0635\u063A\u0631\u0649 \u0628\u0643\u0631\u0629" }), u.jsx("strong", { children: r ? "".concat(Q(r.tomorrowMin)).concat(x) : "\u2014" })] })] }), u.jsxs("p", { className: "weather-status", children: [y, r && u.jsxs("time", { children: [" \xB7 ", new Intl.DateTimeFormat("ar-SA", { hour: "2-digit", minute: "2-digit" }).format(r.updatedAt)] })] }), u.jsxs("div", { className: "segmented weather-units", children: [u.jsx("button", { "data-focusable": true, className: g.weatherUnit === "c" ? "active" : "", onClick: () => M({ weatherUnit: "c" }), children: "\u0645\u0626\u0648\u064A" }), u.jsx("button", { "data-focusable": true, className: g.weatherUnit === "f" ? "active" : "", onClick: () => M({ weatherUnit: "f" }), children: "\u0641\u0647\u0631\u0646\u0647\u0627\u064A\u062A" })] })] }), u.jsxs("section", { className: "family-message-editor reveal-item", children: [u.jsxs("header", { children: [u.jsx(Mh, { size: 22 }), u.jsxs("div", { children: [u.jsx("h2", { children: "\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0628\u064A\u062A" }), u.jsx("p", { children: "\u062A\u0638\u0647\u0631 \u0644\u0644\u062C\u0645\u064A\u0639 \u0641\u064A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" })] })] }), u.jsx("textarea", { "data-focusable": true, value: b, maxLength: 110, onChange: (Y) => v(Y.target.value), "aria-label": "\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0628\u064A\u062A" }), u.jsxs("div", { className: "message-actions", children: [u.jsxs("span", { children: [b.length, "/110"] }), u.jsxs("button", { "data-focusable": true, className: "primary-button", onClick: X, children: [k ? u.jsx(qt, { size: 18 }) : u.jsx(vy, { size: 18 }), k ? "\u062A\u0645 \u0627\u0644\u062D\u0641\u0638" : "\u0639\u0631\u0636 \u0627\u0644\u0631\u0633\u0627\u0644\u0629"] })] })] })] })] }), u.jsxs("div", { className: "weather-credit reveal-item", children: [u.jsx(xy, { size: 16 }), "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0637\u0642\u0633: Open\u2011Meteo \xB7 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062A \u0627\u0644\u0647\u062C\u0631\u064A\u0629 \u062A\u062A\u0628\u0639 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0647\u062C\u0631\u064A \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A."] })] });
  }
  const fv = [{ id: "general", label: "\u0639\u0627\u0645 \u0648\u0627\u0644\u0648\u0627\u062C\u0647\u0629", icon: Ao }, { id: "prayer", label: "\u0627\u0644\u0635\u0644\u0627\u0629 \u0648\u0627\u0644\u062A\u0646\u0628\u064A\u0647", icon: ci }, { id: "screen", label: "\u0627\u0644\u0634\u0627\u0634\u0629 \u0648\u0627\u0644\u0635\u0648\u062A", icon: cy }, { id: "tv", label: "\u0625\u0639\u062F\u0627\u062F\u0627\u062A LG", icon: Zu }, { id: "install", label: "\u0627\u0644\u062D\u0632\u0645\u0629 \u0648\u0627\u0644\u0646\u0633\u062E", icon: mo }];
  const rv = [{ id: "picture", name: "\u0627\u0644\u0635\u0648\u0631\u0629", description: "\u0646\u0645\u0637 \u0627\u0644\u0635\u0648\u0631\u0629\u060C \u0627\u0644\u0648\u0636\u0648\u062D\u060C HDR \u0648\u0627\u0644\u0633\u0637\u0648\u0639", icon: ph }, { id: "sound", name: "\u0627\u0644\u0635\u0648\u062A", description: "\u0645\u062E\u0631\u062C \u0627\u0644\u0635\u0648\u062A\u060C \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0648\u0645\u0648\u0627\u0632\u0646 \u0627\u0644\u0635\u0648\u062A", icon: gy }, { id: "network", name: "\u0627\u0644\u0634\u0628\u0643\u0629", description: "Wi\u2011Fi \u0648\u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u0633\u0644\u0643\u064A \u0648\u062D\u0627\u0644\u0629 \u0627\u0644\u0634\u0628\u0643\u0629", icon: jy }, { id: "channels", name: "\u0627\u0644\u0642\u0646\u0648\u0627\u062A", description: "\u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0648\u0636\u0628\u0637 \u0627\u0644\u0645\u0648\u0627\u0644\u0641", icon: Zu }, { id: "general", name: "\u0639\u0627\u0645", description: "\u0627\u0644\u0644\u063A\u0629\u060C \u0627\u0644\u0648\u0642\u062A\u060C \u0627\u0644\u0645\u0648\u0642\u0639 \u0648\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A", icon: Mo }, { id: "accessibility", name: "\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644", description: "\u0627\u0644\u062A\u0628\u0627\u064A\u0646 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0627\u0644\u0635\u0648\u062A\u064A \u0648\u0627\u0644\u062A\u0631\u062C\u0645\u0629", icon: dy }, { id: "support", name: "\u0627\u0644\u062F\u0639\u0645 \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062A\u0644\u0641\u0627\u0632", description: "\u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0646\u0638\u0627\u0645 \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062C\u0647\u0627\u0632", icon: xh }];
  function dv({ preferences: s, onChange: r, onReplace: y, onNotify: f, onShowMural: g, availableCities: M }) {
    const [A, B] = q.useState("general"), b = q.useRef(null), v = (x) => __async(null, null, function* () {
      try {
        yield Ky(x), f("\u062A\u0645 \u0641\u062A\u062D \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0627\u0644\u0623\u0635\u0644\u064A\u0629");
      } catch (e) {
        f(Bt ? "\u0631\u0641\u0636 webOS \u0641\u062A\u062D \u0647\u0630\u0627 \u0627\u0644\u0642\u0633\u0645. \u0627\u0641\u062A\u062D \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0645\u0646 \u0632\u0631 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0641\u064A \u0627\u0644\u0631\u064A\u0645\u0648\u062A." : "\u0625\u0639\u062F\u0627\u062F\u0627\u062A LG \u0627\u0644\u0623\u0635\u0644\u064A\u0629 \u062A\u0639\u0645\u0644 \u0639\u0646\u062F \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632.");
      }
    }), k = () => {
      const x = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }), Q = URL.createObjectURL(x), w = document.createElement("a");
      w.href = Q, w.download = "sakina-settings.json", w.click(), URL.revokeObjectURL(Q), f("\u062A\u0645 \u062A\u0635\u062F\u064A\u0631 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642");
    }, U = (x) => __async(null, null, function* () {
      if (x) {
        try {
          const Q = JSON.parse(yield x.text());
          if (typeof Q != "object" || !Q || !Q.cityId || !M.some((w) => w.id === Q.cityId)) throw new Error("invalid");
          y(__spreadValues(__spreadValues({}, bo), Q)), f("\u062A\u0645 \u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0648\u062D\u0641\u0638\u0647\u0627");
        } catch (e) {
          f("\u0645\u0644\u0641 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0623\u0648 \u0644\u0627 \u064A\u062E\u0635 \u0633\u0643\u064A\u0646\u0629");
        }
        b.current && (b.current.value = "");
      }
    });
    return u.jsxs("div", { className: "panel-page settings-page scene-enter", children: [u.jsx(dl, { eyebrow: "\u0643\u0644 \u0634\u064A\u0621 \u062A\u062D\u062A \u0633\u064A\u0637\u0631\u062A\u0643", title: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A", description: "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0633\u0643\u064A\u0646\u0629 \u0648\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0629 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F. \u062A\u064F\u062D\u0641\u0638 \u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A\u0643 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632.", action: u.jsxs("span", { className: "saved-indicator", children: [u.jsx(qt, { size: 16 }), "\u062D\u0641\u0638 \u062A\u0644\u0642\u0627\u0626\u064A"] }) }), u.jsxs("div", { className: "settings-layout", children: [u.jsx("nav", { className: "settings-tabs reveal-item", "aria-label": "\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A", children: fv.map((x) => {
      const Q = x.icon;
      return u.jsxs("button", { "data-focusable": true, className: A === x.id ? "active" : "", onClick: () => B(x.id), children: [u.jsx(Q, { size: 20 }), u.jsx("span", { children: x.label })] }, x.id);
    }) }), u.jsxs("div", { className: "settings-content reveal-item", children: [A === "general" && u.jsxs("section", { className: "settings-section", children: [u.jsxs("div", { className: "settings-section-heading", children: [u.jsx(Ao, {}), u.jsxs("div", { children: [u.jsx("h2", { children: "\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0648\u0627\u0644\u062A\u0627\u0631\u064A\u062E" }), u.jsx("p", { children: "\u0627\u0636\u0628\u0637 \u0634\u0643\u0644 \u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0627\u0644\u0645\u0648\u062F \u0648\u0627\u0644\u062D\u0631\u0643\u0629." })] })] }), u.jsx(Ue, { title: "\u0627\u0644\u0645\u0648\u062F \u0627\u0644\u062D\u0627\u0644\u064A", description: "\u064A\u062A\u063A\u064A\u0631 \u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0648\u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A", children: u.jsx("select", { "data-focusable": true, value: s.mode, onChange: (x) => r({ mode: x.target.value }), children: ii.map((x) => u.jsx("option", { value: x.id, children: x.name }, x.id)) }) }), u.jsx(Ue, { title: "\u0646\u0638\u0627\u0645 \u0627\u0644\u0633\u0627\u0639\u0629", description: "\u0627\u062E\u062A\u064A\u0627\u0631 \u0661\u0662 \u0623\u0648 \u0662\u0664 \u0633\u0627\u0639\u0629", children: u.jsxs("div", { className: "segmented", children: [u.jsx("button", { "data-focusable": true, className: s.clock24 ? "" : "active", onClick: () => r({ clock24: false }), children: "\u0661\u0662 \u0633\u0627\u0639\u0629" }), u.jsx("button", { "data-focusable": true, className: s.clock24 ? "active" : "", onClick: () => r({ clock24: true }), children: "\u0662\u0664 \u0633\u0627\u0639\u0629" })] }) }), u.jsx(Ue, { title: "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u062B\u0648\u0627\u0646\u064A", description: "\u0641\u064A \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629 \u0623\u0639\u0644\u0649 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", children: u.jsx(an, { label: "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u062B\u0648\u0627\u0646\u064A", checked: s.showSeconds, onChange: (x) => r({ showSeconds: x }) }) }), u.jsx(Ue, { title: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0647\u062C\u0631\u064A", description: "\u0645\u0646 \u064A\u0648\u0645\u064A\u0646 \u0646\u0642\u0635\u064B\u0627 \u0625\u0644\u0649 \u064A\u0648\u0645\u064A\u0646 \u0632\u064A\u0627\u062F\u0629", children: u.jsxs("div", { className: "stepper", children: [u.jsx("button", { "data-focusable": true, onClick: () => r({ hijriOffset: Math.max(-2, s.hijriOffset - 1) }), children: "\u2212" }), u.jsx("b", { children: s.hijriOffset === 0 ? "\u0628\u0644\u0627 \u062A\u0639\u062F\u064A\u0644" : "".concat(s.hijriOffset > 0 ? "+" : "").concat(s.hijriOffset, " \u064A\u0648\u0645") }), u.jsx("button", { "data-focusable": true, onClick: () => r({ hijriOffset: Math.min(2, s.hijriOffset + 1) }), children: "+" })] }) }), u.jsx(Ue, { title: "\u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u062D\u0631\u0643\u0629", description: "\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u062A\u0642\u0631\u064A\u0628 \u0627\u0644\u0628\u0637\u064A\u0621 \u0648\u0627\u0644\u062A\u062D\u0648\u0644\u0627\u062A \u0627\u0644\u0643\u0628\u064A\u0631\u0629", children: u.jsx(an, { label: "\u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u062D\u0631\u0643\u0629", checked: s.reduceMotion, onChange: (x) => r({ reduceMotion: x }) }) }), u.jsx(Ue, { title: "\u0645\u062F\u0629 \u0643\u0644 \u0644\u0648\u062D\u0629", description: "\u0632\u0645\u0646 \u062A\u0628\u062F\u0644 \u0635\u0648\u0631 \u0627\u0644\u0645\u0634\u0647\u062F \u0641\u064A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", children: u.jsxs("div", { className: "range-control", children: [u.jsx("input", { "data-focusable": true, type: "range", min: "15", max: "90", step: "5", value: s.muralSeconds, onChange: (x) => r({ muralSeconds: Number(x.target.value) }) }), u.jsxs("b", { children: [s.muralSeconds, " \u062B"] })] }) })] }), A === "prayer" && u.jsxs("section", { className: "settings-section", children: [u.jsxs("div", { className: "settings-section-heading", children: [u.jsx(ci, {}), u.jsxs("div", { children: [u.jsx("h2", { children: "\u0627\u0644\u0635\u0644\u0627\u0629 \u0648\u0627\u0644\u062A\u0646\u0628\u064A\u0647" }), u.jsx("p", { children: "\u0627\u0644\u062D\u0633\u0627\u0628 \u064A\u0639\u0645\u0644 \u0645\u062D\u0644\u064A\u064B\u0627 \u062D\u062A\u0649 \u062F\u0648\u0646 \u0627\u062A\u0635\u0627\u0644." })] })] }), u.jsx(Ue, { title: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629", description: "\u0627\u0644\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629 \u062A\u062A\u0628\u0639 \u0627\u0644\u062F\u0648\u0644\u0629", children: u.jsx("select", { "data-focusable": true, value: s.cityId, onChange: (x) => r({ cityId: x.target.value, methodId: "auto" }), children: M.map((x) => u.jsxs("option", { value: x.id, children: [x.name, " \u2014 ", x.country] }, x.id)) }) }), u.jsx(Ue, { title: "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062D\u0633\u0627\u0628", description: "\u0632\u0648\u0627\u064A\u0627 \u0627\u0644\u0641\u062C\u0631 \u0648\u0627\u0644\u0639\u0634\u0627\u0621 \u062D\u0633\u0628 \u0627\u0644\u062C\u0647\u0629", children: u.jsxs("select", { "data-focusable": true, value: s.methodId, onChange: (x) => r({ methodId: x.target.value }), children: [u.jsx("option", { value: "auto", children: "\u062A\u0644\u0642\u0627\u0626\u064A \u062D\u0633\u0628 \u0627\u0644\u062F\u0648\u0644\u0629" }), oi.map((x) => u.jsx("option", { value: x.id, children: x.name }, x.id))] }) }), u.jsx(Ue, { title: "\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u0644\u0635\u0644\u0627\u0629", description: "\u0642\u0628\u0644 \u0627\u0644\u0645\u0648\u0639\u062F \u0648\u0639\u0646\u062F \u062F\u062E\u0648\u0644\u0647", children: u.jsx(an, { label: "\u062A\u0646\u0628\u064A\u0647\u0627\u062A \u0627\u0644\u0635\u0644\u0627\u0629", checked: s.alertsEnabled, onChange: (x) => r({ alertsEnabled: x }) }) }), u.jsx(Ue, { title: "\u062F\u0642\u0627\u0626\u0642 \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0645\u0633\u0628\u0642", children: u.jsxs("div", { className: "range-control", children: [u.jsx("input", { "data-focusable": true, type: "range", min: "5", max: "30", step: "5", value: s.alertMinutes, onChange: (x) => r({ alertMinutes: Number(x.target.value) }) }), u.jsxs("b", { children: [s.alertMinutes, " \u062F"] })] }) }), u.jsx(Ue, { title: "\u0627\u0644\u0646\u063A\u0645\u0629", description: "\u0646\u063A\u0645\u0627\u062A \u0647\u0627\u062F\u0626\u0629 \u0628\u0644\u0627 \u0645\u0644\u0641\u0627\u062A \u0635\u0648\u062A \u062E\u0627\u0631\u062C\u064A\u0629", children: u.jsxs("select", { "data-focusable": true, value: s.prayerTone, onChange: (x) => r({ prayerTone: x.target.value }), children: [u.jsx("option", { value: "soft", children: "\u062B\u0644\u0627\u062B \u0646\u063A\u0645\u0627\u062A \u0647\u0627\u062F\u0626\u0629" }), u.jsx("option", { value: "single", children: "\u0646\u063A\u0645\u0629 \u0648\u0627\u062D\u062F\u0629" }), u.jsx("option", { value: "silent", children: "\u0635\u0627\u0645\u062A \u2014 \u062A\u0646\u0628\u064A\u0647 \u0645\u0631\u0626\u064A \u0641\u0642\u0637" })] }) }), u.jsx(Ue, { title: "\u062D\u0633\u0627\u0628 \u0627\u0644\u0639\u0635\u0631", children: u.jsxs("div", { className: "segmented", children: [u.jsx("button", { "data-focusable": true, className: s.asrFactor === 1 ? "active" : "", onClick: () => r({ asrFactor: 1 }), children: "\u0627\u0644\u062C\u0645\u0647\u0648\u0631" }), u.jsx("button", { "data-focusable": true, className: s.asrFactor === 2 ? "active" : "", onClick: () => r({ asrFactor: 2 }), children: "\u062D\u0646\u0641\u064A" })] }) })] }), A === "screen" && u.jsxs("section", { className: "settings-section", children: [u.jsxs("div", { className: "settings-section-heading", children: [u.jsx(_h, {}), u.jsxs("div", { children: [u.jsx("h2", { children: "\u0627\u0644\u0647\u062F\u0648\u0621 \u0648\u0627\u0644\u0644\u0648\u062D\u0629" }), u.jsx("p", { children: "\u062A\u0639\u062A\u064A\u0645 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0644\u064A\u0644\u064B\u0627 \u0648\u0638\u0647\u0648\u0631\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0639\u0646\u062F \u062A\u0631\u0643 \u0627\u0644\u0631\u064A\u0645\u0648\u062A." })] })] }), u.jsxs("div", { className: "setting-callout", children: [u.jsx(xh, { size: 18 }), u.jsx("p", { children: "\u0647\u0630\u0647 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u062A\u062A\u062D\u0643\u0645 \u0641\u064A \u0633\u0637\u0648\u0639 \u0648\u0627\u062C\u0647\u0629 \u0633\u0643\u064A\u0646\u0629. \u0644\u0644\u0633\u0637\u0648\u0639 \u0627\u0644\u0641\u0639\u0644\u064A \u0644\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0633\u062A\u062E\u062F\u0645 \u0642\u0633\u0645 \xAB\u0627\u0644\u0635\u0648\u0631\u0629\xBB \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A LG." })] }), u.jsx(Ue, { title: "\u0647\u0627\u062F\u0626 \u0628\u0627\u0644\u0644\u064A\u0644", description: "\u062A\u062E\u0641\u062A \u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0628\u0639\u062F \u0627\u0644\u0639\u0634\u0627\u0621 \u062D\u062A\u0649 \u0627\u0644\u0641\u062C\u0631", children: u.jsx(an, { label: "\u0647\u0627\u062F\u0626 \u0628\u0627\u0644\u0644\u064A\u0644", checked: s.nightDim, onChange: (x) => r({ nightDim: x }) }) }), u.jsx(Ue, { title: "\u062A\u0634\u063A\u064A\u0644 \u0645\u0628\u0643\u0631", description: "\u0627\u062C\u0639\u0644 \u0633\u0643\u064A\u0646\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629 \u0644\u064A\u0641\u062A\u062D \u0645\u0639 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0634\u0627\u0634\u0629 (\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0641\u064A \u0642\u0633\u0645 \u062D\u0648\u0644)", children: u.jsx(an, { label: "\u062A\u0634\u063A\u064A\u0644 \u0645\u0628\u0643\u0631", checked: !!s.earlyStart, onChange: (x) => {
      r({ earlyStart: x });
      try {
        localStorage.setItem("sk_early", x ? "1" : "0");
      } catch (e) {
      }
    } }) }), u.jsx(Ue, { title: "\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0633\u0637\u0648\u0639 \u0627\u0644\u0644\u064A\u0644\u064A", description: "".concat(s.nightBrightness, "% \u0645\u0646 \u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0648\u0627\u062C\u0647\u0629"), children: u.jsxs("div", { className: "range-control", children: [u.jsx("input", { "data-focusable": true, type: "range", min: "15", max: "80", step: "5", value: s.nightBrightness, onChange: (x) => r({ nightBrightness: Number(x.target.value) }) }), u.jsxs("b", { children: [s.nightBrightness, "%"] })] }) }), u.jsx(Ue, { title: "\u0627\u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629", description: "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0642\u0648\u0627\u0626\u0645 \u0628\u0639\u062F \u0639\u062F\u0645 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0631\u064A\u0645\u0648\u062A", children: u.jsx(an, { label: "\u0627\u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629", checked: s.idleMural, onChange: (x) => r({ idleMural: x }) }) }), u.jsx(Ue, { title: "\u0632\u0645\u0646 \u0627\u0644\u062E\u0645\u0648\u0644", children: u.jsxs("select", { "data-focusable": true, value: s.idleSeconds, onChange: (x) => r({ idleSeconds: Number(x.target.value) }), children: [u.jsx("option", { value: "30", children: "\u0663\u0660 \u062B\u0627\u0646\u064A\u0629" }), u.jsx("option", { value: "60", children: "\u062F\u0642\u064A\u0642\u0629" }), u.jsx("option", { value: "90", children: "\u062F\u0642\u064A\u0642\u0629 \u0648\u0646\u0635\u0641" }), u.jsx("option", { value: "180", children: "\u0663 \u062F\u0642\u0627\u0626\u0642" }), u.jsx("option", { value: "300", children: "\u0665 \u062F\u0642\u0627\u0626\u0642" })] }) }), u.jsxs("button", { className: "primary-button full-button", "data-focusable": true, onClick: g, children: [u.jsx(ph, { size: 18 }), "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0644\u0648\u062D\u0629 \u0628\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629"] })] }), A === "tv" && u.jsxs("section", { className: "settings-section", children: [u.jsxs("div", { className: "settings-section-heading", children: [u.jsx(Zu, {}), u.jsxs("div", { children: [u.jsx("h2", { children: "\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629" }), u.jsx("p", { children: "\u064A\u0641\u062A\u062D \u0643\u0644 \u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0641\u062D\u062A\u0647 \u0641\u064A \u0646\u0638\u0627\u0645 webOS. \u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u0642\u0644\u064A\u0644\u064B\u0627 \u062D\u0633\u0628 \u0627\u0644\u0645\u0648\u062F\u064A\u0644." })] })] }), u.jsx("div", { className: "native-settings-grid", children: rv.map((x) => {
      const Q = x.icon;
      return u.jsxs("button", { "data-focusable": true, onClick: () => {
        v(x.id);
      }, children: [u.jsx(Q, { size: 25 }), u.jsxs("span", { children: [u.jsx("strong", { children: x.name }), u.jsx("small", { children: x.description })] }), u.jsx(P2, { size: 17 })] }, x.id);
    }) }), u.jsxs("button", { className: "glass-button full-button", "data-focusable": true, onClick: () => {
      v();
    }, children: [u.jsx(Mo, { size: 18 }), "\u0641\u062A\u062D \u062C\u0645\u064A\u0639 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0644\u0641\u0627\u0632"] }), u.jsxs("div", { className: "setting-callout", children: [u.jsx(oy, { size: 18 }), u.jsx("p", { children: Bt ? "\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u064A\u0639\u0645\u0644 \u0639\u0644\u0649 webOS \u0648\u064A\u0645\u0643\u0646\u0647 \u0637\u0644\u0628 \u0641\u062A\u062D \u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0646\u0638\u0627\u0645." : "\u0623\u0646\u062A \u0641\u064A \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u061B \u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0646\u0638\u0627\u0645 \u0633\u062A\u0639\u0645\u0644 \u0628\u0639\u062F \u062A\u062B\u0628\u064A\u062A \u0645\u0644\u0641 APK \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629." })] })] }), A === "install" && u.jsxs("section", { className: "settings-section", children: [u.jsxs("div", { className: "settings-section-heading", children: [u.jsx(mo, {}), u.jsxs("div", { children: [u.jsx("h2", { children: "\u062D\u0632\u0645\u0629 LG \u0648\u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A" }), u.jsx("p", { children: "\u0645\u0644\u0641 \u0648\u0627\u062D\u062F \u0628\u0635\u064A\u063A\u0629 IPK\u060C \u0648\u0645\u0639\u0647 \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0644\u0644\u0645\u0637\u0648\u0631\u064A\u0646." })] })] }), u.jsxs("div", { className: "ipk-download-card", children: [u.jsxs("div", { className: "ipk-file-icon", children: ["IPK", u.jsx("span", { children: "1.0.0" })] }), u.jsxs("div", { children: [u.jsx("h3", { children: "sakina-home_1.0.0_all.ipk" }), u.jsxs("p", { children: ["\u0645\u0639\u0631\u0651\u0641 \u0627\u0644\u062A\u0637\u0628\u064A\u0642: ", u.jsx("bdi", { children: "com.sakina.home" }), u.jsx("br", {}), "\u062D\u0632\u0645\u0629 webOS \u062A\u062D\u062A\u0648\u064A \u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u062E\u0637\u0648\u0637."] })] }), Bt ? u.jsxs("span", { className: "offline-seal", children: [u.jsx(qt, { size: 17 }), "\u0645\u062B\u0628\u062A \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062A\u0644\u0641\u0627\u0632"] }) : u.jsxs("a", { className: "primary-button", "data-focusable": true, href: "sakina-home_1.0.0_all.ipk", download: true, children: [u.jsx(mo, { size: 19 }), "\u062A\u0646\u0632\u064A\u0644 \u0645\u0644\u0641 APK"] })] }), u.jsxs("div", { className: "install-steps", children: [u.jsx("h3", { children: "\u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629" }), u.jsxs("ol", { children: [u.jsxs("li", { children: [u.jsx("b", { children: "\u0641\u0639\u0651\u0644 Developer Mode" }), u.jsx("span", { children: "\u062B\u0628\u0651\u062A \u062A\u0637\u0628\u064A\u0642 Developer Mode \u0645\u0646 LG Content Store \u0648\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0641\u0639\u0651\u0644 \u0648\u0636\u0639 \u0627\u0644\u0645\u0637\u0648\u0631 \u0648Key Server." })] }), u.jsxs("li", { children: [u.jsx("b", { children: "\u062C\u0647\u0651\u0632 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0648\u0627\u0644\u062A\u0644\u0641\u0627\u0632" }), u.jsx("span", { children: "\u0627\u062C\u0639\u0644\u0647\u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0634\u0628\u0643\u0629 \u0646\u0641\u0633\u0647\u0627\u060C \u062B\u0645 \u0627\u0633\u062A\u062E\u062F\u0645 webOS Dev Manager \u0623\u0648 \u0623\u062F\u0648\u0627\u062A LG \u0627\u0644\u0631\u0633\u0645\u064A\u0629." })] }), u.jsxs("li", { children: [u.jsx("b", { children: "\u062B\u0628\u0651\u062A \u0627\u0644\u062D\u0632\u0645\u0629" }), u.jsxs("span", { children: ["\u0627\u062E\u062A\u0631 \u0645\u0644\u0641 APK \u0641\u064A Dev Manager\u060C \u0623\u0648 \u0646\u0641\u0651\u0630 ", u.jsx("code", { dir: "ltr", children: "ares-install --device myTV sakina-home_1.0.0_all.ipk" })] })] })] }), u.jsx("p", { children: "\u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062C\u0627\u0646\u0628\u064A \u064A\u062D\u062A\u0627\u062C \u0648\u0636\u0639 \u0627\u0644\u0645\u0637\u0648\u0631\u061B \u0644\u0627 \u064A\u0633\u062A\u0628\u062F\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0634\u0627\u0634\u0629 webOS \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0644\u0627 \u064A\u062A\u0637\u0644\u0628 \u0635\u0644\u0627\u062D\u064A\u0627\u062A Root." })] }), u.jsxs("div", { className: "backup-actions", children: [u.jsxs("button", { className: "glass-button", "data-focusable": true, onClick: k, children: [u.jsx(ey, { size: 18 }), "\u062A\u0635\u062F\u064A\u0631 \u0625\u0639\u062F\u0627\u062F\u0627\u062A\u064A"] }), u.jsxs("button", { className: "glass-button", "data-focusable": true, onClick: () => {
      var _a;
      return (_a = b.current) == null ? void 0 : _a.click();
    }, children: [u.jsx(ty, { size: 18 }), "\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0646\u0633\u062E\u0629"] }), u.jsx("input", { ref: b, className: "visually-hidden", type: "file", accept: "application/json", onChange: (x) => {
      var _a;
      U((_a = x.target.files) == null ? void 0 : _a[0]);
    } })] }), u.jsxs("button", { className: "danger-button", "data-focusable": true, onClick: () => {
      window.confirm("\u0625\u0639\u0627\u062F\u0629 \u062C\u0645\u064A\u0639 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0633\u0643\u064A\u0646\u0629 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u061F") && (y(bo), f("\u062A\u0645\u062A \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629"));
    }, children: [u.jsx(yo, { size: 17 }), "\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642"] })] })] }, A)] })] });
  }
  function hv() {
    return [...document.querySelectorAll("[data-focusable]:not([disabled])")].filter((s) => {
      const r = s.getBoundingClientRect(), y = getComputedStyle(s);
      return r.width > 0 && r.height > 0 && y.visibility !== "hidden" && y.display !== "none" && !s.closest("[aria-hidden='true']");
    });
  }
  function mv({ onBack: s, onColorKey: r }) {
    q.useEffect(() => {
      const y = (f) => {
        const g = { 403: "red", 404: "green", 405: "yellow", 406: "blue" };
        if (g[f.keyCode]) {
          f.preventDefault(), r == null ? void 0 : r(g[f.keyCode]);
          return;
        }
        if (f.keyCode === 461 || f.key === "Escape" || f.key === "Backspace" && !(f.target instanceof HTMLInputElement) && !(f.target instanceof HTMLTextAreaElement)) {
          f.preventDefault(), s();
          return;
        }
        const A = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[f.key];
        if (!A) return;
        const B = f.target;
        if ((B instanceof HTMLTextAreaElement || B instanceof HTMLSelectElement) && A[0] !== 0) return;
        const b = hv();
        if (!b.length) return;
        const v = document.activeElement;
        if (!v || !b.includes(v)) {
          f.preventDefault(), b[0].focus({ preventScroll: true });
          return;
        }
        const k = v.getBoundingClientRect(), U = k.left + k.width / 2, x = k.top + k.height / 2;
        let Q = null, w = 1 / 0;
        b.forEach((X) => {
          if (X === v) return;
          const Y = X.getBoundingClientRect(), $ = Y.left + Y.width / 2 - U, R = Y.top + Y.height / 2 - x, Z = $ * A[0] + R * A[1];
          if (Z <= 4) return;
          const H = Math.abs($ * A[1] - R * A[0]), le = Z + H * 2.8 + (H > Z * 2 ? 1e4 : 0);
          le < w && (w = le, Q = X);
        }), Q && (f.preventDefault(), Q.focus({ preventScroll: true }), Q.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "auto" }));
      };
      return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
    }, [s, r]);
  }
  let Za = null;
  function jo() {
    try {
      const s = window.AudioContext || window.webkitAudioContext;
      if (!s) return;
      Za || (Za = new s()), Za.state === "suspended" && Za.resume();
    } catch (e) {
    }
  }
  function oo(s) {
    if (s === "silent" || (jo(), !Za)) return;
    const r = Za.currentTime;
    (s === "single" ? [523.25] : [392, 523.25, 659.25]).forEach((f, g) => {
      const M = r + g * 0.48, A = Za.createOscillator(), B = Za.createGain();
      A.type = "sine", A.frequency.setValueAtTime(f, M), B.gain.setValueAtTime(1e-4, M), B.gain.exponentialRampToValueAtTime(0.085, M + 0.06), B.gain.exponentialRampToValueAtTime(1e-4, M + 1.35), A.connect(B), B.connect(Za.destination), A.start(M), A.stop(M + 1.4);
    });
  }
  const yv = [{ id: "home", label: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", icon: iy }, { id: "apps", label: "\u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A", icon: ly }, { id: "inputs", label: "\u0627\u0644\u0645\u062F\u0627\u062E\u0644", icon: ro }, { id: "prayer", label: "\u0627\u0644\u0635\u0644\u0627\u0629", icon: ma }, { id: "athkar", label: "\u0627\u0644\u0623\u0630\u0643\u0627\u0631", icon: J2 }, { id: "events", label: "\u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062A", icon: Ou }, { id: "sports", label: "\u0627\u0644\u0631\u064A\u0627\u0636\u0629", icon: po }, { id: "settings", label: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A", icon: Mo }, { id: "about", label: "\u062D\u0648\u0644", icon: xh }];
  window.__R = q;
  window.__J = u;
  function vv() {
    var _a, _b, _c, _d;
    const [s, r] = ri("sakina-preferences-v1", bo), [y, f] = ri("sakina-custom-cities", []), [g, M] = q.useState("home"), [A, B] = q.useState(() => /* @__PURE__ */ new Date()), [b, v] = q.useState(false), [k, U] = q.useState(null), [x, Q] = q.useState(false), [w, X] = q.useState(""), [Y, $] = q.useState(null), [R, Z] = q.useState([]), [H, le] = q.useState(true), [me, ee] = q.useState("\u062C\u0627\u0631\u064A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A\u2026"), [oe, Ke] = q.useState([]), [mt, tt] = q.useState(true), [V, Te] = q.useState(false), [yt, vt] = q.useState("\u062C\u0627\u0631\u064A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u062F\u0627\u062E\u0644\u2026"), [T, L] = q.useState(null), [ae, xe] = q.useState("\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0637\u0642\u0633\u2026"), [je, m] = q.useState(true), D = q.useRef(/* @__PURE__ */ new Set()), G = q.useRef(Date.now()), K = q.useRef(void 0), ne = q.useMemo(() => [...Y1, ...y], [y]), W = ne.find((O) => O.id === s.cityId) || Y1[2], ie = ii.find((O) => O.id === s.mode) || ii[0], Le = di(A, W.timeZone), _e = "".concat(Le.year, "-").concat(String(Le.month).padStart(2, "0"), "-").concat(String(Le.day).padStart(2, "0")), nt = q.useMemo(() => Ru(A, W, s.methodId, s.asrFactor), [_e, W, s.methodId, s.asrFactor]), hl = q.useMemo(() => Ru(new Date(A.getTime() + 864e5), W, s.methodId, s.asrFactor), [_e, W, s.methodId, s.asrFactor]), Mt = nt.find((O) => O.name !== "sunrise" && O.date.getTime() > A.getTime()) || hl.find((O) => O.name === "fajr") || Ey(A, W, s.methodId, s.asrFactor), ln = q.useMemo(() => iv(A, W.timeZone, s.hijriOffset), [_e, W.timeZone, s.hijriOffset]), Zt = uv(A, W.timeZone, s.hijriOffset), nn = cv(A, W.timeZone), un = A >= (((_a = nt.find((O) => O.name === "fajr")) == null ? void 0 : _a.date) || 0) && A < (((_b = nt.find((O) => O.name === "asr")) == null ? void 0 : _b.date) || 0) ? "morning" : "evening", hi = (_c = nt.find((O) => O.name === "fajr")) == null ? void 0 : _c.date, cn = (_d = nt.find((O) => O.name === "isha")) == null ? void 0 : _d.date, ml = !!(hi && cn && (A >= cn || A < hi)), sn = s.nightDim && ml ? 1 - s.nightBrightness / 100 : 0, on = k ? [k.backdrop, ...ie.images.filter((O) => O !== k.backdrop)] : ie.images, mi = (k == null ? void 0 : k.color) || ie.accent, Qe = q.useCallback((O) => {
      X(O), window.clearTimeout(K.current), K.current = window.setTimeout(() => X(""), 3600);
    }, []), Xe = q.useCallback(() => __async(null, null, function* () {
      le(true);
      const O = yield Xy();
      Z(O.apps), ee(O.note), le(false);
    }), []), fn = q.useCallback(() => __async(null, null, function* () {
      tt(true);
      const O = yield Vy();
      Ke(O.inputs), Te(O.live), vt(O.note), tt(false);
    }), []), Ga = q.useCallback(() => __async(null, null, function* () {
      m(true);
      const O = yield _y(W);
      L(O.weather), xe(O.error || "\u062A\u0645 \u0627\u0644\u062A\u062D\u062F\u064A\u062B \u0645\u0628\u0627\u0634\u0631\u0629 \u0644\u0645\u062F\u064A\u0646\u0629 ".concat(W.name)), m(false);
    }), [W]);
    q.useEffect(() => {
      const O = window.setInterval(() => {
        const n = /* @__PURE__ */ new Date();
        let f2 = n.getSeconds() % 20 === 0;
        try {
          const t = document.querySelector(".main-dock [aria-current=page]"), l = t && t.getAttribute("aria-label");
          f2 = f2 || l === "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" || l === "\u0627\u0644\u0635\u0644\u0627\u0629" || JSON.parse(localStorage.getItem("sakina-preferences-v1") || "{}").showSeconds;
        } catch (e) {
          f2 = true;
        }
        f2 && B(n);
      }, 1e3);
      return () => window.clearInterval(O);
    }, []), q.useEffect(() => {
      Xe(), fn();
    }, [Xe, fn]), q.useEffect(() => {
      Ga();
      const O = window.setInterval(() => {
        Ga();
      }, 1800 * 1e3);
      return () => window.clearInterval(O);
    }, [Ga]), q.useEffect(() => {
      const O = () => {
        G.current = Date.now(), jo(), x && Q(false);
      };
      let ve = 0;
      const qe = () => {
        const Lt = Date.now();
        Lt - ve > 800 && (ve = Lt, O());
      };
      window.addEventListener("keydown", O), window.addEventListener("pointerdown", O), window.addEventListener("mousemove", qe), window.addEventListener("touchstart", O);
      const $t = window.setInterval(() => {
        s.idleMural && !Y && !b && Date.now() - G.current >= s.idleSeconds * 1e3 && Q(true);
      }, 1e3);
      return () => {
        window.removeEventListener("keydown", O), window.removeEventListener("pointerdown", O), window.removeEventListener("mousemove", qe), window.removeEventListener("touchstart", O), window.clearInterval($t);
      };
    }, [x, s.idleMural, s.idleSeconds, Y, b]), q.useEffect(() => {
      if (!s.alertsEnabled) return;
      const O = "before-".concat(Mt.name, "-").concat(Mt.date.toISOString()), ve = Mt.date.getTime() - A.getTime();
      ve > 0 && ve <= s.alertMinutes * 6e4 && !D.current.has(O) && (D.current.add(O), $({ kind: "before", prayer: Mt }), oo(s.prayerTone)), nt.filter((qe) => qe.name !== "sunrise").forEach((qe) => {
        const $t = A.getTime() - qe.date.getTime(), Lt = "now-".concat(qe.name, "-").concat(qe.date.toISOString());
        $t >= 0 && $t < 1400 && !D.current.has(Lt) && (D.current.add(Lt), $({ kind: "now", prayer: qe }), oo(s.prayerTone));
      });
    }, [A, Mt, nt, s.alertsEnabled, s.alertMinutes, s.prayerTone]), q.useEffect(() => {
      if ((Y == null ? void 0 : Y.kind) !== "before") return;
      const O = window.setTimeout(() => $(null), 18e3);
      return () => window.clearTimeout(O);
    }, [Y]);
    const Yt = q.useCallback((O) => {
      O === "sports" && r((ve) => __spreadProps(__spreadValues({}, ve), { mode: "sports" })), U(null), M(O), v(false), G.current = Date.now();
    }, [r]), yl = q.useCallback(() => {
      Y ? $(null) : b ? v(false) : x ? Q(false) : g !== "home" ? Yt("home") : Q(true);
    }, [Y, b, x, g, Yt]), vl = q.useCallback((O) => {
      r((ve) => __spreadProps(__spreadValues({}, ve), { favorites: ve.favorites.includes(O.key) ? ve.favorites.filter((qe) => qe !== O.key) : [...ve.favorites, O.key] })), Qe(s.favorites.includes(O.key) ? "\u062A\u0645\u062A \u0625\u0632\u0627\u0644\u0629 ".concat(O.name, " \u0645\u0646 \u0627\u0644\u0645\u0641\u0636\u0644\u0629") : "\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 ".concat(O.name, " \u0625\u0644\u0649 \u0627\u0644\u0645\u0641\u0636\u0644\u0629"));
    }, [s.favorites, r, Qe]), yi = q.useCallback((O) => {
      O === "red" && k && vl(k), O === "green" && (Xe(), Qe("\u062C\u0627\u0631\u064A \u062A\u062D\u062F\u064A\u062B \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A")), O === "yellow" && v((ve) => !ve), O === "blue" && Q((ve) => !ve);
    }, [k, vl, Xe, Qe]);
    mv({ onBack: yl, onColorKey: yi });
    const Jt = q.useCallback((O) => r((ve) => __spreadValues(__spreadValues({}, ve), O)), [r]), Yu = q.useCallback((O) => {
      f((ve) => [...ve.filter((qe) => qe.id !== O.id), O]), r((ve) => __spreadProps(__spreadValues({}, ve), { cityId: O.id, methodId: "auto" })), Qe("\u062A\u0645 \u062D\u0641\u0638 ".concat(O.name, "\u061B \u0645\u0648\u0627\u0642\u064A\u062A\u0647\u0627 \u062A\u0639\u0645\u0644 \u0627\u0644\u0622\u0646 \u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A"));
    }, [f, r, Qe]), La = q.useCallback((O) => {
      f((ve) => ve.filter((qe) => qe.id !== O)), s.cityId === O && Jt({ cityId: "riyadh" }), Qe("\u062A\u0645 \u062D\u0630\u0641 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629");
    }, [s.cityId, f, Jt, Qe]), at = (O) => __async(null, null, function* () {
      if (jo(), Bt) try {
        yield fi(O.runtimeId), Qe("\u062C\u0627\u0631\u064A \u0641\u062A\u062D ".concat(O.name));
      } catch (e) {
        Qe("\u062A\u0639\u0630\u0631 \u0641\u062A\u062D ".concat(O.name, ". \u062A\u0623\u0643\u062F \u0645\u0646 \u0623\u0646\u0647 \u0645\u062B\u0628\u062A \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632."));
      }
      else O.url ? (xo(O.url), Qe("\u0641\u062A\u062D ".concat(O.name, " \u0641\u064A \u0646\u0627\u0641\u0630\u0629 \u062E\u0627\u0631\u062C\u064A\u0629 \u2014 \u0648\u0636\u0639 \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u062A\u0635\u0641\u062D"))) : Qe("\u0647\u0630\u0627 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u064A\u064F\u0641\u062A\u062D \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629 \u0628\u0639\u062F \u0627\u0644\u062A\u062B\u0628\u064A\u062A");
    }), Gt = (O) => __async(null, null, function* () {
      if (!Bt) {
        Qe("".concat(O.label, ": \u0641\u062A\u062D \u0627\u0644\u0645\u062F\u062E\u0644 \u0645\u062A\u0627\u062D \u0639\u0644\u0649 \u062A\u0644\u0641\u0627\u0632 LG"));
        return;
      }
      try {
        yield fi(O.id), Qe("\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0625\u0644\u0649 ".concat(O.label));
      } catch (e) {
        Qe("\u062A\u0639\u0630\u0631 \u0641\u062A\u062D ".concat(O.label, ". \u062C\u0631\u0651\u0628 \u0632\u0631 \u0627\u0644\u0645\u062F\u0627\u062E\u0644 \u0641\u064A \u0627\u0644\u0631\u064A\u0645\u0648\u062A."));
      }
    }), it = (O) => {
      $({ kind: O, prayer: Mt, preview: true }), oo(s.prayerTone);
    }, Gu = (O) => {
      var _a2;
      Jt({ mode: O }), U(null), v(false), Yt("home"), Qe("\u062A\u0645 \u062A\u0641\u0639\u064A\u0644 \u0645\u0648\u062F ".concat((_a2 = ii.find((ve) => ve.id === O)) == null ? void 0 : _a2.name, " \u0648\u062A\u063A\u064A\u064A\u0631 \u0623\u062C\u0648\u0627\u0621 \u0627\u0644\u0634\u0627\u0634\u0629"));
    };
    return u.jsxs("div", { className: "sakina-app mode-".concat(ie.id, " ").concat(x ? "is-mural" : "", " ").concat(s.reduceMotion ? "reduce-motion" : ""), dir: "rtl", style: { "--accent": mi, "--mode-accent": ie.accent, "--accent-rgb": k ? "255,255,255" : ie.accentRgb, "--mode-secondary": ie.secondary }, children: [u.jsx(Sy, { images: on, seconds: s.muralSeconds, reducedMotion: s.reduceMotion, nightOpacity: sn, accent: mi }, (k == null ? void 0 : k.key) || ie.id), u.jsxs("div", { className: "ui-shell", "aria-hidden": x, children: [u.jsxs("header", { className: "topbar", children: [u.jsxs("button", { className: "brand", "data-focusable": true, onClick: () => Yt("home"), "aria-label": "\u0633\u0643\u064A\u0646\u0629 \u2014 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", children: [u.jsx("span", { className: "brand-symbol", children: u.jsxs("svg", { viewBox: "0 0 40 40", "aria-hidden": "true", children: [u.jsx("path", { d: "M20 3 34 11v18l-14 8L6 29V11Z" }), u.jsx("path", { d: "M13 27V16l7-5 7 5v11M17 27V18h6v9" })] }) }), u.jsxs("span", { children: [u.jsx("strong", { children: "\u0633\u0643\u064A\u0646\u0629" }), u.jsx("small", { children: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0628\u064A\u062A" })] })] }), u.jsxs("button", { className: "mode-trigger", "data-focusable": true, onClick: () => v(true), children: [u.jsx(Xh, { size: 18 }), u.jsx("span", { children: "\u0627\u0644\u0645\u0648\u062F" }), u.jsx("b", { children: ie.name }), u.jsx($2, { size: 17 })] }), u.jsx("div", { className: "topbar-spacer" }), u.jsxs("button", { className: "header-weather", "data-focusable": true, onClick: () => Yt("events"), children: [u.jsx(zo, { size: 23 }), u.jsxs("span", { children: [u.jsxs("strong", { children: [T ? Math.round(s.weatherUnit === "c" ? T.temperature : T.temperature * 9 / 5 + 32) : "\u2014", "\xB0"] }), u.jsx("small", { children: W.name })] })] }), u.jsxs("div", { className: "header-location", children: [u.jsx(si, { size: 15 }), u.jsx("span", { children: W.country })] }), u.jsxs("div", { className: "header-date", children: [u.jsx("span", { children: nn }), u.jsx("strong", { children: Zt })] }), u.jsx("time", { className: "header-clock", children: Ya(A, W.timeZone, s.clock24, s.showSeconds) })] }), u.jsxs("nav", { className: "main-dock", "aria-label": "\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629", children: [yv.map((O) => {
      const ve = O.icon;
      return u.jsxs("button", { "data-focusable": true, className: g === O.id ? "active" : "", onClick: () => Yt(O.id), "aria-label": O.label, "aria-current": g === O.id ? "page" : void 0, children: [u.jsx("span", { className: "dock-icon", children: u.jsx(ve, { size: 23, strokeWidth: 1.7 }) }), u.jsx("span", { className: "dock-label", children: O.label }), u.jsx("i", {})] }, O.id);
    }), u.jsxs("button", { "data-focusable": true, className: "mural-nav-button", onClick: () => Q(true), "aria-label": "\u0641\u062A\u062D \u0627\u0644\u0644\u0648\u062D\u0629", children: [u.jsx("span", { className: "dock-icon", children: u.jsx(uy, { size: 22 }) }), u.jsx("span", { className: "dock-label", children: "\u0627\u0644\u0644\u0648\u062D\u0629" })] })] }), u.jsxs("main", { className: "main-stage", children: [g === "home" && u.jsx(Jy, { now: A, city: W, mode: ie, preferences: s, next: Mt, schedule: nt, hijriDate: Zt, occasions: ln, weather: T, apps: R, onNavigate: Yt, onOpenApp: at, onFavorite: vl, onPreview: U, onReorder: (O) => Jt({ appOrder: O }) }), g === "apps" && u.jsx(Gy, { apps: R, favorites: s.favorites, appOrder: s.appOrder, loading: H, sourceNote: me, onRefresh: () => {
      Xe();
    }, onOpen: at, onFavorite: vl, onPreview: U, onReorder: (O) => Jt({ appOrder: O }) }), g === "inputs" && u.jsx($y, { inputs: oe, loading: mt, live: V, note: yt, onRefresh: () => {
      fn();
    }, onOpen: Gt }), g === "prayer" && u.jsx(Py, { now: A, city: W, schedule: nt, next: Mt, preferences: s, onChange: Jt, onPreviewAlert: it, availableCities: ne, savedCities: y, onAddCity: Yu, onRemoveCity: La }), g === "athkar" && u.jsx(av, { autoPeriod: un, dayKey: _e }), g === "sports" && u.jsx(rm, { now: A, city: W }), g === "events" && u.jsx(ov, { occasions: ln, weather: T, weatherStatus: ae, weatherLoading: je, city: W, preferences: s, onChange: Jt, onRefreshWeather: () => {
      Ga();
    } }), g === "about" && u.jsx(window.__AboutPage, { count: R.length }), g === "settings" && u.jsx(dv, { preferences: s, onChange: Jt, onReplace: r, onNotify: Qe, onShowMural: () => Q(true), availableCities: ne })] }, "".concat(g, "-").concat(ie.id)), u.jsxs("footer", { className: "remote-footer", children: [u.jsxs("span", { children: [u.jsx("kbd", { children: "\u2191" }), u.jsx("kbd", { children: "\u2193" }), u.jsx("kbd", { children: "\u2192" }), u.jsx("kbd", { children: "\u2190" }), " \u0644\u0644\u062A\u0646\u0642\u0644"] }), u.jsxs("span", { children: [u.jsx("kbd", { children: "OK" }), " \u0644\u0644\u0627\u062E\u062A\u064A\u0627\u0631"] }), u.jsxs("span", { children: [u.jsx("kbd", { children: "\u0631\u062C\u0648\u0639" }), " \u0644\u0644\u0648\u062D\u0629"] }), u.jsx("i", {}), ml && s.nightDim && u.jsxs("span", { className: "night-indicator", children: [u.jsx(ma, { size: 14 }), "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0647\u0627\u062F\u0626"] }), u.jsx("span", { className: "platform-indicator", children: Bt ? "Android TV" : "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u062A\u0635\u0641\u062D" })] })] }), u.jsxs("div", { className: "mural-caption", children: [u.jsx("span", { className: "brand-symbol", children: u.jsxs("svg", { viewBox: "0 0 40 40", children: [u.jsx("path", { d: "M20 3 34 11v18l-14 8L6 29V11Z" }), u.jsx("path", { d: "M13 27V16l7-5 7 5v11M17 27V18h6v9" })] }) }), u.jsxs("div", { children: [u.jsx("strong", { children: ie.name }), u.jsx("span", { children: s.message })] }), u.jsx("time", { children: Ya(A, W.timeZone, s.clock24) }), u.jsx("small", { children: "\u062D\u0631\u0651\u0643 \u0627\u0644\u0631\u064A\u0645\u0648\u062A \u0623\u0648 \u0627\u0636\u063A\u0637 \u0623\u064A \u0632\u0631 \u0644\u0644\u0639\u0648\u062F\u0629" })] }), b && u.jsx("div", { className: "mode-overlay", children: u.jsxs("div", { className: "mode-drawer", children: [u.jsxs("header", { children: [u.jsxs("div", { children: [u.jsx("span", { className: "eyebrow", children: "\u063A\u064A\u0651\u0631 \u0627\u0644\u0645\u0634\u0647\u062F \u0628\u0627\u0644\u0643\u0627\u0645\u0644" }), u.jsx("h2", { children: "\u0627\u062E\u062A\u0631 \u0645\u0648\u062F \u0627\u0644\u0628\u064A\u062A" }), u.jsx("p", { children: "\u0627\u0644\u062E\u0644\u0641\u064A\u0629 \u0648\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0648\u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u064A\u062A\u0628\u062F\u0644\u0648\u0646 \u0645\u0639\u0643." })] }), u.jsx("button", { className: "icon-button", "data-focusable": true, onClick: () => v(false), "aria-label": "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0645\u0648\u062F\u0627\u062A", children: u.jsx(ui, {}) })] }), u.jsx("div", { className: "mode-grid", children: ii.map((O, ve) => u.jsxs("button", { "data-focusable": true, className: "mode-card ".concat(O.id === ie.id ? "active" : ""), onClick: () => Gu(O.id), style: { "--mode-image": "url(".concat(O.images[0], ")"), "--card-accent": O.accent, "--delay": "".concat(ve * 60, "ms") }, children: [u.jsx("span", { className: "mode-card-image" }), u.jsxs("span", { className: "mode-card-copy", children: [u.jsx("small", { children: O.eyebrow }), u.jsx("strong", { children: O.name }), u.jsx("p", { children: O.description }), O.id === ie.id && u.jsxs("b", { children: [u.jsx(qt, { size: 16 }), "\u0627\u0644\u0645\u0648\u062F \u0627\u0644\u062D\u0627\u0644\u064A"] })] })] }, O.id)) }), u.jsxs("div", { className: "mode-footer", children: [u.jsx(X2, { size: 17 }), "\u064A\u0645\u0643\u0646\u0643 \u0623\u064A\u0636\u064B\u0627 \u0641\u062A\u062D \u0627\u0644\u0645\u0648\u062F\u0627\u062A \u0628\u0632\u0631 ", u.jsx("kbd", { children: "\u0627\u0644\u0623\u0635\u0641\u0631" }), " \u0641\u064A \u0627\u0644\u0631\u064A\u0645\u0648\u062A"] })] }) }), Y && u.jsx("div", { className: "prayer-alert-overlay alert-".concat(Y.kind), children: Y.kind === "now" ? u.jsxs("div", { className: "prayer-now-card", children: [u.jsx("div", { className: "prayer-radiance" }), u.jsx("span", { className: "prayer-alert-icon", children: u.jsx(ci, { size: 34 }) }), Y.preview && u.jsx("span", { className: "preview-badge", children: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u062A\u0646\u0628\u064A\u0647" }), u.jsx("p", { children: "\u062D\u0627\u0646 \u0627\u0644\u0622\u0646 \u0648\u0642\u062A \u0627\u0644\u0635\u0644\u0627\u0629" }), u.jsx("h2", { children: Y.prayer.label }), u.jsx("time", { children: Ya(Y.prayer.date, W.timeZone, s.clock24) }), u.jsxs("span", { className: "prayer-city", children: [u.jsx(si, { size: 17 }), W.name, " \xB7 ", W.country] }), u.jsxs("button", { className: "primary-button", "data-focusable": true, autoFocus: true, onClick: () => $(null), children: ["\u062A\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647 \u0645\u0646\u0627 \u0648\u0645\u0646\u0643\u0645", u.jsx(qt, { size: 19 })] })] }) : u.jsxs("div", { className: "prayer-before-card", children: [u.jsx("span", { className: "prayer-alert-icon", children: u.jsx(ci, { size: 24 }) }), u.jsxs("div", { children: [u.jsx("small", { children: Y.preview ? "\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0645\u0633\u0628\u0642" : "\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u0635\u0644\u0627\u0629" }), u.jsxs("strong", { children: ["\u0627\u0642\u062A\u0631\u0628 \u0645\u0648\u0639\u062F \u0635\u0644\u0627\u0629 ", Y.prayer.label] }), u.jsxs("span", { children: [Ya(Y.prayer.date, W.timeZone, s.clock24), " \xB7 ", W.name] })] }), u.jsx(ho, { size: 24 }), u.jsx("button", { className: "icon-button", "data-focusable": true, onClick: () => $(null), "aria-label": "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u062A\u0646\u0628\u064A\u0647", children: u.jsx(ui, { size: 19 }) })] }) }), w && u.jsxs("div", { className: "toast", role: "status", children: [u.jsx(qt, { size: 18 }), w, u.jsx("button", { onClick: () => X(""), "aria-label": "\u0625\u063A\u0644\u0627\u0642", children: u.jsx(ui, { size: 15 }) })] })] });
  }
  k2.createRoot(document.getElementById("root")).render(u.jsx(q.StrictMode, { children: u.jsx(vv, {}) }));
})();
