import { j as w } from "./jsx-runtime-u17CrQMm.js";
import { r as J } from "./iframe-dRwiVKRS.js";
var Ge = { exports: {} },
  F = {};
var mt;
function Hr() {
  if (mt) return F;
  mt = 1;
  var e = Symbol.for("react.transitional.element"),
    t = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    n = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    a = Symbol.for("react.consumer"),
    i = Symbol.for("react.context"),
    l = Symbol.for("react.forward_ref"),
    c = Symbol.for("react.suspense"),
    d = Symbol.for("react.memo"),
    f = Symbol.for("react.lazy"),
    b = Symbol.for("react.activity"),
    p = Symbol.iterator;
  function g(o) {
    return o === null || typeof o != "object"
      ? null
      : ((o = (p && o[p]) || o["@@iterator"]),
        typeof o == "function" ? o : null);
  }
  var N = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    A = Object.assign,
    y = {};
  function S(o, u, v) {
    ((this.props = o),
      (this.context = u),
      (this.refs = y),
      (this.updater = v || N));
  }
  ((S.prototype.isReactComponent = {}),
    (S.prototype.setState = function (o, u) {
      if (typeof o != "object" && typeof o != "function" && o != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, o, u, "setState");
    }),
    (S.prototype.forceUpdate = function (o) {
      this.updater.enqueueForceUpdate(this, o, "forceUpdate");
    }));
  function W() {}
  W.prototype = S.prototype;
  function O(o, u, v) {
    ((this.props = o),
      (this.context = u),
      (this.refs = y),
      (this.updater = v || N));
  }
  var j = (O.prototype = new W());
  ((j.constructor = O), A(j, S.prototype), (j.isPureReactComponent = !0));
  var _ = Array.isArray;
  function z() {}
  var C = { H: null, A: null, T: null, S: null },
    T = Object.prototype.hasOwnProperty;
  function $(o, u, v) {
    var x = v.ref;
    return {
      $$typeof: e,
      type: o,
      key: u,
      ref: x !== void 0 ? x : null,
      props: v,
    };
  }
  function X(o, u) {
    return $(o.type, u, o.props);
  }
  function Z(o) {
    return typeof o == "object" && o !== null && o.$$typeof === e;
  }
  function B(o) {
    var u = { "=": "=0", ":": "=2" };
    return (
      "$" +
      o.replace(/[=:]/g, function (v) {
        return u[v];
      })
    );
  }
  var ne = /\/+/g;
  function K(o, u) {
    return typeof o == "object" && o !== null && o.key != null
      ? B("" + o.key)
      : u.toString(36);
  }
  function Q(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (
          (typeof o.status == "string"
            ? o.then(z, z)
            : ((o.status = "pending"),
              o.then(
                function (u) {
                  o.status === "pending" &&
                    ((o.status = "fulfilled"), (o.value = u));
                },
                function (u) {
                  o.status === "pending" &&
                    ((o.status = "rejected"), (o.reason = u));
                }
              )),
          o.status)
        ) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function G(o, u, v, x, k) {
    var E = typeof o;
    (E === "undefined" || E === "boolean") && (o = null);
    var I = !1;
    if (o === null) I = !0;
    else
      switch (E) {
        case "bigint":
        case "string":
        case "number":
          I = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case e:
            case t:
              I = !0;
              break;
            case f:
              return ((I = o._init), G(I(o._payload), u, v, x, k));
          }
      }
    if (I)
      return (
        (k = k(o)),
        (I = x === "" ? "." + K(o, 0) : x),
        _(k)
          ? ((v = ""),
            I != null && (v = I.replace(ne, "$&/") + "/"),
            G(k, u, v, "", function (pe) {
              return pe;
            }))
          : k != null &&
            (Z(k) &&
              (k = X(
                k,
                v +
                  (k.key == null || (o && o.key === k.key)
                    ? ""
                    : ("" + k.key).replace(ne, "$&/") + "/") +
                  I
              )),
            u.push(k)),
        1
      );
    I = 0;
    var Y = x === "" ? "." : x + ":";
    if (_(o))
      for (var D = 0; D < o.length; D++)
        ((x = o[D]), (E = Y + K(x, D)), (I += G(x, u, v, E, k)));
    else if (((D = g(o)), typeof D == "function"))
      for (o = D.call(o), D = 0; !(x = o.next()).done; )
        ((x = x.value), (E = Y + K(x, D++)), (I += G(x, u, v, E, k)));
    else if (E === "object") {
      if (typeof o.then == "function") return G(Q(o), u, v, x, k);
      throw (
        (u = String(o)),
        Error(
          "Objects are not valid as a React child (found: " +
            (u === "[object Object]"
              ? "object with keys {" + Object.keys(o).join(", ") + "}"
              : u) +
            "). If you meant to render a collection of children, use an array instead."
        )
      );
    }
    return I;
  }
  function U(o, u, v) {
    if (o == null) return o;
    var x = [],
      k = 0;
    return (
      G(o, x, "", "", function (E) {
        return u.call(v, E, k++);
      }),
      x
    );
  }
  function ie(o) {
    if (o._status === -1) {
      var u = o._result;
      ((u = u()),
        u.then(
          function (v) {
            (o._status === 0 || o._status === -1) &&
              ((o._status = 1), (o._result = v));
          },
          function (v) {
            (o._status === 0 || o._status === -1) &&
              ((o._status = 2), (o._result = v));
          }
        ),
        o._status === -1 && ((o._status = 0), (o._result = u)));
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var te =
      typeof reportError == "function"
        ? reportError
        : function (o) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var u = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof o == "object" &&
                  o !== null &&
                  typeof o.message == "string"
                    ? String(o.message)
                    : String(o),
                error: o,
              });
              if (!window.dispatchEvent(u)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", o);
              return;
            }
            console.error(o);
          },
    L = {
      map: U,
      forEach: function (o, u, v) {
        U(
          o,
          function () {
            u.apply(this, arguments);
          },
          v
        );
      },
      count: function (o) {
        var u = 0;
        return (
          U(o, function () {
            u++;
          }),
          u
        );
      },
      toArray: function (o) {
        return (
          U(o, function (u) {
            return u;
          }) || []
        );
      },
      only: function (o) {
        if (!Z(o))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return o;
      },
    };
  return (
    (F.Activity = b),
    (F.Children = L),
    (F.Component = S),
    (F.Fragment = r),
    (F.Profiler = s),
    (F.PureComponent = O),
    (F.StrictMode = n),
    (F.Suspense = c),
    (F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C),
    (F.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (o) {
        return C.H.useMemoCache(o);
      },
    }),
    (F.cache = function (o) {
      return function () {
        return o.apply(null, arguments);
      };
    }),
    (F.cacheSignal = function () {
      return null;
    }),
    (F.cloneElement = function (o, u, v) {
      if (o == null)
        throw Error(
          "The argument must be a React element, but you passed " + o + "."
        );
      var x = A({}, o.props),
        k = o.key;
      if (u != null)
        for (E in (u.key !== void 0 && (k = "" + u.key), u))
          !T.call(u, E) ||
            E === "key" ||
            E === "__self" ||
            E === "__source" ||
            (E === "ref" && u.ref === void 0) ||
            (x[E] = u[E]);
      var E = arguments.length - 2;
      if (E === 1) x.children = v;
      else if (1 < E) {
        for (var I = Array(E), Y = 0; Y < E; Y++) I[Y] = arguments[Y + 2];
        x.children = I;
      }
      return $(o.type, k, x);
    }),
    (F.createContext = function (o) {
      return (
        (o = {
          $$typeof: i,
          _currentValue: o,
          _currentValue2: o,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (o.Provider = o),
        (o.Consumer = { $$typeof: a, _context: o }),
        o
      );
    }),
    (F.createElement = function (o, u, v) {
      var x,
        k = {},
        E = null;
      if (u != null)
        for (x in (u.key !== void 0 && (E = "" + u.key), u))
          T.call(u, x) &&
            x !== "key" &&
            x !== "__self" &&
            x !== "__source" &&
            (k[x] = u[x]);
      var I = arguments.length - 2;
      if (I === 1) k.children = v;
      else if (1 < I) {
        for (var Y = Array(I), D = 0; D < I; D++) Y[D] = arguments[D + 2];
        k.children = Y;
      }
      if (o && o.defaultProps)
        for (x in ((I = o.defaultProps), I)) k[x] === void 0 && (k[x] = I[x]);
      return $(o, E, k);
    }),
    (F.createRef = function () {
      return { current: null };
    }),
    (F.forwardRef = function (o) {
      return { $$typeof: l, render: o };
    }),
    (F.isValidElement = Z),
    (F.lazy = function (o) {
      return { $$typeof: f, _payload: { _status: -1, _result: o }, _init: ie };
    }),
    (F.memo = function (o, u) {
      return { $$typeof: d, type: o, compare: u === void 0 ? null : u };
    }),
    (F.startTransition = function (o) {
      var u = C.T,
        v = {};
      C.T = v;
      try {
        var x = o(),
          k = C.S;
        (k !== null && k(v, x),
          typeof x == "object" &&
            x !== null &&
            typeof x.then == "function" &&
            x.then(z, te));
      } catch (E) {
        te(E);
      } finally {
        (u !== null && v.types !== null && (u.types = v.types), (C.T = u));
      }
    }),
    (F.unstable_useCacheRefresh = function () {
      return C.H.useCacheRefresh();
    }),
    (F.use = function (o) {
      return C.H.use(o);
    }),
    (F.useActionState = function (o, u, v) {
      return C.H.useActionState(o, u, v);
    }),
    (F.useCallback = function (o, u) {
      return C.H.useCallback(o, u);
    }),
    (F.useContext = function (o) {
      return C.H.useContext(o);
    }),
    (F.useDebugValue = function () {}),
    (F.useDeferredValue = function (o, u) {
      return C.H.useDeferredValue(o, u);
    }),
    (F.useEffect = function (o, u) {
      return C.H.useEffect(o, u);
    }),
    (F.useEffectEvent = function (o) {
      return C.H.useEffectEvent(o);
    }),
    (F.useId = function () {
      return C.H.useId();
    }),
    (F.useImperativeHandle = function (o, u, v) {
      return C.H.useImperativeHandle(o, u, v);
    }),
    (F.useInsertionEffect = function (o, u) {
      return C.H.useInsertionEffect(o, u);
    }),
    (F.useLayoutEffect = function (o, u) {
      return C.H.useLayoutEffect(o, u);
    }),
    (F.useMemo = function (o, u) {
      return C.H.useMemo(o, u);
    }),
    (F.useOptimistic = function (o, u) {
      return C.H.useOptimistic(o, u);
    }),
    (F.useReducer = function (o, u, v) {
      return C.H.useReducer(o, u, v);
    }),
    (F.useRef = function (o) {
      return C.H.useRef(o);
    }),
    (F.useState = function (o) {
      return C.H.useState(o);
    }),
    (F.useSyncExternalStore = function (o, u, v) {
      return C.H.useSyncExternalStore(o, u, v);
    }),
    (F.useTransition = function () {
      return C.H.useTransition();
    }),
    (F.version = "19.2.4"),
    F
  );
}
var gt;
function Wr() {
  return (gt || ((gt = 1), (Ge.exports = Hr())), Ge.exports);
}
var h = Wr(),
  Ye = { exports: {} },
  we = {};
var ht;
function Vr() {
  if (ht) return we;
  ht = 1;
  var e = Symbol.for("react.transitional.element"),
    t = Symbol.for("react.fragment");
  function r(n, s, a) {
    var i = null;
    if (
      (a !== void 0 && (i = "" + a),
      s.key !== void 0 && (i = "" + s.key),
      "key" in s)
    ) {
      a = {};
      for (var l in s) l !== "key" && (a[l] = s[l]);
    } else a = s;
    return (
      (s = a.ref),
      { $$typeof: e, type: n, key: i, ref: s !== void 0 ? s : null, props: a }
    );
  }
  return ((we.Fragment = t), (we.jsx = r), (we.jsxs = r), we);
}
var bt;
function $r() {
  return (bt || ((bt = 1), (Ye.exports = Vr())), Ye.exports);
}
var m = $r();
function Xe(e, t) {
  return e.rows.find((r) => r.index === t);
}
function Gr(e, t) {
  return e.cells.find((r) => r.key === t);
}
function Yr(e, t) {
  if (!Xe(e, t)) return e;
  let r = e.rows
    .filter((n) => n.index !== t)
    .map((n, s) => ({ ...n, index: s }));
  return { ...e, rows: r };
}
var qe = class {
    entries = new Map();
    register(e, t, r) {
      this.entries.set(e, { fn: t, type: r.type });
    }
    get(e) {
      return this.entries.get(e);
    }
    getByType(e) {
      return [...this.entries.entries()]
        .filter(([, t]) => t.type === e)
        .map(([t, r]) => ({ name: t, entry: r }));
    }
    has(e) {
      return this.entries.has(e);
    }
    clear() {
      this.entries.clear();
    }
  },
  Ue = { exports: {} },
  H = {};
var yt;
function qr() {
  if (yt) return H;
  yt = 1;
  var e = Symbol.for("react.transitional.element"),
    t = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    n = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    a = Symbol.for("react.consumer"),
    i = Symbol.for("react.context"),
    l = Symbol.for("react.forward_ref"),
    c = Symbol.for("react.suspense"),
    d = Symbol.for("react.memo"),
    f = Symbol.for("react.lazy"),
    b = Symbol.for("react.activity"),
    p = Symbol.iterator;
  function g(o) {
    return o === null || typeof o != "object"
      ? null
      : ((o = (p && o[p]) || o["@@iterator"]),
        typeof o == "function" ? o : null);
  }
  var N = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    A = Object.assign,
    y = {};
  function S(o, u, v) {
    ((this.props = o),
      (this.context = u),
      (this.refs = y),
      (this.updater = v || N));
  }
  ((S.prototype.isReactComponent = {}),
    (S.prototype.setState = function (o, u) {
      if (typeof o != "object" && typeof o != "function" && o != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, o, u, "setState");
    }),
    (S.prototype.forceUpdate = function (o) {
      this.updater.enqueueForceUpdate(this, o, "forceUpdate");
    }));
  function W() {}
  W.prototype = S.prototype;
  function O(o, u, v) {
    ((this.props = o),
      (this.context = u),
      (this.refs = y),
      (this.updater = v || N));
  }
  var j = (O.prototype = new W());
  ((j.constructor = O), A(j, S.prototype), (j.isPureReactComponent = !0));
  var _ = Array.isArray;
  function z() {}
  var C = { H: null, A: null, T: null, S: null },
    T = Object.prototype.hasOwnProperty;
  function $(o, u, v) {
    var x = v.ref;
    return {
      $$typeof: e,
      type: o,
      key: u,
      ref: x !== void 0 ? x : null,
      props: v,
    };
  }
  function X(o, u) {
    return $(o.type, u, o.props);
  }
  function Z(o) {
    return typeof o == "object" && o !== null && o.$$typeof === e;
  }
  function B(o) {
    var u = { "=": "=0", ":": "=2" };
    return (
      "$" +
      o.replace(/[=:]/g, function (v) {
        return u[v];
      })
    );
  }
  var ne = /\/+/g;
  function K(o, u) {
    return typeof o == "object" && o !== null && o.key != null
      ? B("" + o.key)
      : u.toString(36);
  }
  function Q(o) {
    switch (o.status) {
      case "fulfilled":
        return o.value;
      case "rejected":
        throw o.reason;
      default:
        switch (
          (typeof o.status == "string"
            ? o.then(z, z)
            : ((o.status = "pending"),
              o.then(
                function (u) {
                  o.status === "pending" &&
                    ((o.status = "fulfilled"), (o.value = u));
                },
                function (u) {
                  o.status === "pending" &&
                    ((o.status = "rejected"), (o.reason = u));
                }
              )),
          o.status)
        ) {
          case "fulfilled":
            return o.value;
          case "rejected":
            throw o.reason;
        }
    }
    throw o;
  }
  function G(o, u, v, x, k) {
    var E = typeof o;
    (E === "undefined" || E === "boolean") && (o = null);
    var I = !1;
    if (o === null) I = !0;
    else
      switch (E) {
        case "bigint":
        case "string":
        case "number":
          I = !0;
          break;
        case "object":
          switch (o.$$typeof) {
            case e:
            case t:
              I = !0;
              break;
            case f:
              return ((I = o._init), G(I(o._payload), u, v, x, k));
          }
      }
    if (I)
      return (
        (k = k(o)),
        (I = x === "" ? "." + K(o, 0) : x),
        _(k)
          ? ((v = ""),
            I != null && (v = I.replace(ne, "$&/") + "/"),
            G(k, u, v, "", function (pe) {
              return pe;
            }))
          : k != null &&
            (Z(k) &&
              (k = X(
                k,
                v +
                  (k.key == null || (o && o.key === k.key)
                    ? ""
                    : ("" + k.key).replace(ne, "$&/") + "/") +
                  I
              )),
            u.push(k)),
        1
      );
    I = 0;
    var Y = x === "" ? "." : x + ":";
    if (_(o))
      for (var D = 0; D < o.length; D++)
        ((x = o[D]), (E = Y + K(x, D)), (I += G(x, u, v, E, k)));
    else if (((D = g(o)), typeof D == "function"))
      for (o = D.call(o), D = 0; !(x = o.next()).done; )
        ((x = x.value), (E = Y + K(x, D++)), (I += G(x, u, v, E, k)));
    else if (E === "object") {
      if (typeof o.then == "function") return G(Q(o), u, v, x, k);
      throw (
        (u = String(o)),
        Error(
          "Objects are not valid as a React child (found: " +
            (u === "[object Object]"
              ? "object with keys {" + Object.keys(o).join(", ") + "}"
              : u) +
            "). If you meant to render a collection of children, use an array instead."
        )
      );
    }
    return I;
  }
  function U(o, u, v) {
    if (o == null) return o;
    var x = [],
      k = 0;
    return (
      G(o, x, "", "", function (E) {
        return u.call(v, E, k++);
      }),
      x
    );
  }
  function ie(o) {
    if (o._status === -1) {
      var u = o._result;
      ((u = u()),
        u.then(
          function (v) {
            (o._status === 0 || o._status === -1) &&
              ((o._status = 1), (o._result = v));
          },
          function (v) {
            (o._status === 0 || o._status === -1) &&
              ((o._status = 2), (o._result = v));
          }
        ),
        o._status === -1 && ((o._status = 0), (o._result = u)));
    }
    if (o._status === 1) return o._result.default;
    throw o._result;
  }
  var te =
      typeof reportError == "function"
        ? reportError
        : function (o) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var u = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof o == "object" &&
                  o !== null &&
                  typeof o.message == "string"
                    ? String(o.message)
                    : String(o),
                error: o,
              });
              if (!window.dispatchEvent(u)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", o);
              return;
            }
            console.error(o);
          },
    L = {
      map: U,
      forEach: function (o, u, v) {
        U(
          o,
          function () {
            u.apply(this, arguments);
          },
          v
        );
      },
      count: function (o) {
        var u = 0;
        return (
          U(o, function () {
            u++;
          }),
          u
        );
      },
      toArray: function (o) {
        return (
          U(o, function (u) {
            return u;
          }) || []
        );
      },
      only: function (o) {
        if (!Z(o))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return o;
      },
    };
  return (
    (H.Activity = b),
    (H.Children = L),
    (H.Component = S),
    (H.Fragment = r),
    (H.Profiler = s),
    (H.PureComponent = O),
    (H.StrictMode = n),
    (H.Suspense = c),
    (H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C),
    (H.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (o) {
        return C.H.useMemoCache(o);
      },
    }),
    (H.cache = function (o) {
      return function () {
        return o.apply(null, arguments);
      };
    }),
    (H.cacheSignal = function () {
      return null;
    }),
    (H.cloneElement = function (o, u, v) {
      if (o == null)
        throw Error(
          "The argument must be a React element, but you passed " + o + "."
        );
      var x = A({}, o.props),
        k = o.key;
      if (u != null)
        for (E in (u.key !== void 0 && (k = "" + u.key), u))
          !T.call(u, E) ||
            E === "key" ||
            E === "__self" ||
            E === "__source" ||
            (E === "ref" && u.ref === void 0) ||
            (x[E] = u[E]);
      var E = arguments.length - 2;
      if (E === 1) x.children = v;
      else if (1 < E) {
        for (var I = Array(E), Y = 0; Y < E; Y++) I[Y] = arguments[Y + 2];
        x.children = I;
      }
      return $(o.type, k, x);
    }),
    (H.createContext = function (o) {
      return (
        (o = {
          $$typeof: i,
          _currentValue: o,
          _currentValue2: o,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (o.Provider = o),
        (o.Consumer = { $$typeof: a, _context: o }),
        o
      );
    }),
    (H.createElement = function (o, u, v) {
      var x,
        k = {},
        E = null;
      if (u != null)
        for (x in (u.key !== void 0 && (E = "" + u.key), u))
          T.call(u, x) &&
            x !== "key" &&
            x !== "__self" &&
            x !== "__source" &&
            (k[x] = u[x]);
      var I = arguments.length - 2;
      if (I === 1) k.children = v;
      else if (1 < I) {
        for (var Y = Array(I), D = 0; D < I; D++) Y[D] = arguments[D + 2];
        k.children = Y;
      }
      if (o && o.defaultProps)
        for (x in ((I = o.defaultProps), I)) k[x] === void 0 && (k[x] = I[x]);
      return $(o, E, k);
    }),
    (H.createRef = function () {
      return { current: null };
    }),
    (H.forwardRef = function (o) {
      return { $$typeof: l, render: o };
    }),
    (H.isValidElement = Z),
    (H.lazy = function (o) {
      return { $$typeof: f, _payload: { _status: -1, _result: o }, _init: ie };
    }),
    (H.memo = function (o, u) {
      return { $$typeof: d, type: o, compare: u === void 0 ? null : u };
    }),
    (H.startTransition = function (o) {
      var u = C.T,
        v = {};
      C.T = v;
      try {
        var x = o(),
          k = C.S;
        (k !== null && k(v, x),
          typeof x == "object" &&
            x !== null &&
            typeof x.then == "function" &&
            x.then(z, te));
      } catch (E) {
        te(E);
      } finally {
        (u !== null && v.types !== null && (u.types = v.types), (C.T = u));
      }
    }),
    (H.unstable_useCacheRefresh = function () {
      return C.H.useCacheRefresh();
    }),
    (H.use = function (o) {
      return C.H.use(o);
    }),
    (H.useActionState = function (o, u, v) {
      return C.H.useActionState(o, u, v);
    }),
    (H.useCallback = function (o, u) {
      return C.H.useCallback(o, u);
    }),
    (H.useContext = function (o) {
      return C.H.useContext(o);
    }),
    (H.useDebugValue = function () {}),
    (H.useDeferredValue = function (o, u) {
      return C.H.useDeferredValue(o, u);
    }),
    (H.useEffect = function (o, u) {
      return C.H.useEffect(o, u);
    }),
    (H.useEffectEvent = function (o) {
      return C.H.useEffectEvent(o);
    }),
    (H.useId = function () {
      return C.H.useId();
    }),
    (H.useImperativeHandle = function (o, u, v) {
      return C.H.useImperativeHandle(o, u, v);
    }),
    (H.useInsertionEffect = function (o, u) {
      return C.H.useInsertionEffect(o, u);
    }),
    (H.useLayoutEffect = function (o, u) {
      return C.H.useLayoutEffect(o, u);
    }),
    (H.useMemo = function (o, u) {
      return C.H.useMemo(o, u);
    }),
    (H.useOptimistic = function (o, u) {
      return C.H.useOptimistic(o, u);
    }),
    (H.useReducer = function (o, u, v) {
      return C.H.useReducer(o, u, v);
    }),
    (H.useRef = function (o) {
      return C.H.useRef(o);
    }),
    (H.useState = function (o) {
      return C.H.useState(o);
    }),
    (H.useSyncExternalStore = function (o, u, v) {
      return C.H.useSyncExternalStore(o, u, v);
    }),
    (H.useTransition = function () {
      return C.H.useTransition();
    }),
    (H.version = "19.2.4"),
    H
  );
}
var wt;
function Ur() {
  return (wt || ((wt = 1), (Ue.exports = qr())), Ue.exports);
}
var R = Ur(),
  Ze = { exports: {} },
  xe = {};
var xt;
function Zr() {
  if (xt) return xe;
  xt = 1;
  var e = Symbol.for("react.transitional.element"),
    t = Symbol.for("react.fragment");
  function r(n, s, a) {
    var i = null;
    if (
      (a !== void 0 && (i = "" + a),
      s.key !== void 0 && (i = "" + s.key),
      "key" in s)
    ) {
      a = {};
      for (var l in s) l !== "key" && (a[l] = s[l]);
    } else a = s;
    return (
      (s = a.ref),
      { $$typeof: e, type: n, key: i, ref: s !== void 0 ? s : null, props: a }
    );
  }
  return ((xe.Fragment = t), (xe.jsx = r), (xe.jsxs = r), xe);
}
var vt;
function Br() {
  return (vt || ((vt = 1), (Ze.exports = Zr())), Ze.exports);
}
var Jr = Br();
const zt = Symbol("Comlink.proxy"),
  Xr = Symbol("Comlink.endpoint"),
  Kr = Symbol("Comlink.releaseProxy"),
  Be = Symbol("Comlink.finalizer"),
  Ie = Symbol("Comlink.thrown"),
  Dt = (e) => (typeof e == "object" && e !== null) || typeof e == "function",
  Qr = {
    canHandle: (e) => Dt(e) && e[zt],
    serialize(e) {
      const { port1: t, port2: r } = new MessageChannel();
      return (Ht(e, t), [r, [r]]);
    },
    deserialize(e) {
      return (e.start(), Vt(e));
    },
  },
  en = {
    canHandle: (e) => Dt(e) && Ie in e,
    serialize({ value: e }) {
      let t;
      return (
        e instanceof Error
          ? (t = {
              isError: !0,
              value: { message: e.message, name: e.name, stack: e.stack },
            })
          : (t = { isError: !1, value: e }),
        [t, []]
      );
    },
    deserialize(e) {
      throw e.isError
        ? Object.assign(new Error(e.value.message), e.value)
        : e.value;
    },
  },
  Ft = new Map([
    ["proxy", Qr],
    ["throw", en],
  ]);
function tn(e, t) {
  for (const r of e)
    if (t === r || r === "*" || (r instanceof RegExp && r.test(t))) return !0;
  return !1;
}
function Ht(e, t = globalThis, r = ["*"]) {
  (t.addEventListener("message", function n(s) {
    if (!s || !s.data) return;
    if (!tn(r, s.origin)) {
      console.warn(`Invalid origin '${s.origin}' for comlink proxy`);
      return;
    }
    const { id: a, type: i, path: l } = Object.assign({ path: [] }, s.data),
      c = (s.data.argumentList || []).map(ce);
    let d;
    try {
      const f = l.slice(0, -1).reduce((p, g) => p[g], e),
        b = l.reduce((p, g) => p[g], e);
      switch (i) {
        case "GET":
          d = b;
          break;
        case "SET":
          ((f[l.slice(-1)[0]] = ce(s.data.value)), (d = !0));
          break;
        case "APPLY":
          d = b.apply(f, c);
          break;
        case "CONSTRUCT":
          {
            const p = new b(...c);
            d = ln(p);
          }
          break;
        case "ENDPOINT":
          {
            const { port1: p, port2: g } = new MessageChannel();
            (Ht(e, g), (d = an(p, [p])));
          }
          break;
        case "RELEASE":
          d = void 0;
          break;
        default:
          return;
      }
    } catch (f) {
      d = { value: f, [Ie]: 0 };
    }
    Promise.resolve(d)
      .catch((f) => ({ value: f, [Ie]: 0 }))
      .then((f) => {
        const [b, p] = ze(f);
        (t.postMessage(Object.assign(Object.assign({}, b), { id: a }), p),
          i === "RELEASE" &&
            (t.removeEventListener("message", n),
            Wt(t),
            Be in e && typeof e[Be] == "function" && e[Be]()));
      })
      .catch((f) => {
        const [b, p] = ze({
          value: new TypeError("Unserializable return value"),
          [Ie]: 0,
        });
        t.postMessage(Object.assign(Object.assign({}, b), { id: a }), p);
      });
  }),
    t.start && t.start());
}
function rn(e) {
  return e.constructor.name === "MessagePort";
}
function Wt(e) {
  rn(e) && e.close();
}
function Vt(e, t) {
  const r = new Map();
  return (
    e.addEventListener("message", function (s) {
      const { data: a } = s;
      if (!a || !a.id) return;
      const i = r.get(a.id);
      if (i)
        try {
          i(a);
        } finally {
          r.delete(a.id);
        }
    }),
    Ke(e, r, [], t)
  );
}
function _e(e) {
  if (e) throw new Error("Proxy has been released and is not useable");
}
function $t(e) {
  return fe(e, new Map(), { type: "RELEASE" }).then(() => {
    Wt(e);
  });
}
const Oe = new WeakMap(),
  Le =
    "FinalizationRegistry" in globalThis &&
    new FinalizationRegistry((e) => {
      const t = (Oe.get(e) || 0) - 1;
      (Oe.set(e, t), t === 0 && $t(e));
    });
function nn(e, t) {
  const r = (Oe.get(t) || 0) + 1;
  (Oe.set(t, r), Le && Le.register(e, t, e));
}
function on(e) {
  Le && Le.unregister(e);
}
function Ke(e, t, r = [], n = function () {}) {
  let s = !1;
  const a = new Proxy(n, {
    get(i, l) {
      if ((_e(s), l === Kr))
        return () => {
          (on(a), $t(e), t.clear(), (s = !0));
        };
      if (l === "then") {
        if (r.length === 0) return { then: () => a };
        const c = fe(e, t, {
          type: "GET",
          path: r.map((d) => d.toString()),
        }).then(ce);
        return c.then.bind(c);
      }
      return Ke(e, t, [...r, l]);
    },
    set(i, l, c) {
      _e(s);
      const [d, f] = ze(c);
      return fe(
        e,
        t,
        { type: "SET", path: [...r, l].map((b) => b.toString()), value: d },
        f
      ).then(ce);
    },
    apply(i, l, c) {
      _e(s);
      const d = r[r.length - 1];
      if (d === Xr) return fe(e, t, { type: "ENDPOINT" }).then(ce);
      if (d === "bind") return Ke(e, t, r.slice(0, -1));
      const [f, b] = Rt(c);
      return fe(
        e,
        t,
        { type: "APPLY", path: r.map((p) => p.toString()), argumentList: f },
        b
      ).then(ce);
    },
    construct(i, l) {
      _e(s);
      const [c, d] = Rt(l);
      return fe(
        e,
        t,
        {
          type: "CONSTRUCT",
          path: r.map((f) => f.toString()),
          argumentList: c,
        },
        d
      ).then(ce);
    },
  });
  return (nn(a, e), a);
}
function sn(e) {
  return Array.prototype.concat.apply([], e);
}
function Rt(e) {
  const t = e.map(ze);
  return [t.map((r) => r[0]), sn(t.map((r) => r[1]))];
}
const Gt = new WeakMap();
function an(e, t) {
  return (Gt.set(e, t), e);
}
function ln(e) {
  return Object.assign(e, { [zt]: !0 });
}
function ze(e) {
  for (const [t, r] of Ft)
    if (r.canHandle(e)) {
      const [n, s] = r.serialize(e);
      return [{ type: "HANDLER", name: t, value: n }, s];
    }
  return [{ type: "RAW", value: e }, Gt.get(e) || []];
}
function ce(e) {
  switch (e.type) {
    case "HANDLER":
      return Ft.get(e.name).deserialize(e.value);
    case "RAW":
      return e.value;
  }
}
function fe(e, t, r, n) {
  return new Promise((s) => {
    const a = cn();
    (t.set(a, s),
      e.start && e.start(),
      e.postMessage(Object.assign({ id: a }, r), n));
  });
}
function cn() {
  return new Array(4)
    .fill(0)
    .map(() => Math.floor(Math.random() * Number.MAX_SAFE_INTEGER).toString(16))
    .join("-");
}
var ue = "react-import-sheet-persist",
  un = "react-import-sheet-session",
  Yt = R.createContext(null),
  dn = {
    file: null,
    rawData: null,
    documentHash: null,
    status: "idle",
    result: null,
    convertedSheet: null,
    sanitizedSheet: null,
    convertResultData: null,
    metrics: null,
    changeLog: [],
    submitDone: !1,
  };
function ve(e) {
  return e < 0.01 && e >= 0
    ? "0.00ms"
    : e < 1
      ? `${(e * 1e3).toFixed(2)}μs`
      : `${e.toFixed(2)}ms`;
}
function pn(e, t, r) {
  let n = e.parse + e.sanitize + e.validate + e.transform,
    s = n > 2e3,
    a = `${(t > 0 ? n / t : 0).toFixed(4)}ms/row`,
    i;
  if (n > 0) {
    let l = 0,
      c = n + l;
    i = {
      parse: (e.parse / c) * 100,
      sanitize: (e.sanitize / c) * 100,
      validate: (e.validate / c) * 100,
      transform: (e.transform / c) * 100,
      overhead: c > 0 ? (l / c) * 100 : 0,
    };
  }
  return {
    timings: { ...e },
    percentages: i,
    totalMs: n,
    isSlow: s,
    parseTime: ve(e.parse),
    sanitizeTime: ve(e.sanitize),
    validateTime: ve(e.validate),
    transformTime: ve(e.transform),
    totalTime: ve(n),
    efficiency: a,
    rowCount: t,
  };
}
function fn(e) {
  let t = [];
  for (let r of e)
    if (r.type === "cell_edit") {
      let n =
        r.previousValue !== void 0
          ? ` (previous: ${String(r.previousValue)})`
          : "";
      t.push(
        `Row ${r.rowIndex + 1}, cell "${r.cellKey}": set to ${JSON.stringify(r.value)}${n}`
      );
    } else t.push(`Row ${r.rowIndex + 1}: removed`);
  return t.join(`
`);
}
var Qe = "importer-progress",
  et = "importer-aborted";
function qt(e) {
  let { setState: t, setLayoutState: r, setEngineState: n } = e,
    s = R.useCallback(
      (y) => {
        t((S) => ({ ...S, file: y }));
      },
      [t]
    ),
    a = R.useCallback(
      (y) => {
        t((S) => ({ ...S, rawData: y }));
      },
      [t]
    ),
    i = R.useCallback(
      (y) => {
        t((S) => ({ ...S, documentHash: y }));
      },
      [t]
    ),
    l = R.useCallback(
      (y) => {
        t((S) => ({ ...S, status: y }));
      },
      [t]
    ),
    c = R.useCallback(
      (y) => {
        t((S) => ({ ...S, result: y }));
      },
      [t]
    ),
    d = R.useCallback(
      (y) => {
        t((S) => ({ ...S, convertedSheet: y, convertResultData: null }));
      },
      [t]
    ),
    f = R.useCallback(
      (y) => {
        t((S) => ({ ...S, sanitizedSheet: y }));
      },
      [t]
    ),
    b = R.useCallback(
      (y) => {
        t((S) => ({
          ...S,
          convertResultData:
            typeof y == "function" ? y(S.convertResultData) : y,
          convertedSheet: typeof y == "function" ? S.convertedSheet : null,
        }));
      },
      [t]
    ),
    p = R.useCallback(
      (y) => {
        t((S) => ({ ...S, metrics: y }));
      },
      [t]
    ),
    g = R.useCallback(
      (y) => {
        t((S) => ({ ...S, submitDone: y }));
      },
      [t]
    ),
    N = R.useCallback(
      (y) => {
        r(y);
      },
      [r]
    ),
    A = R.useCallback(
      (y) => {
        n(y);
      },
      [n]
    );
  return {
    setLayout: N,
    setEngine: A,
    setFile: s,
    setRawData: a,
    setDocumentHash: i,
    setStatus: l,
    setResult: c,
    setConvertedSheet: d,
    setSanitizedSheet: f,
    setConvertResultData: b,
    setMetrics: p,
    setSubmitDone: g,
  };
}
var mn = { parse: 0, sanitize: 0, validate: 0, transform: 0 };
function gn(e) {
  let {
      setState: t,
      setLayoutState: r,
      setEngineState: n,
      progressEventTarget: s,
      validatorRegistry: a,
      sanitizerRegistry: i,
      transformRegistry: l,
      activeWorkerRef: c,
      phaseTimingsRef: d,
    } = e,
    f = qt({ setState: t, setLayoutState: r, setEngineState: n }),
    b = R.useCallback(
      (_) => {
        s.dispatchEvent(new CustomEvent(Qe, { detail: _ }));
      },
      [s]
    ),
    p = R.useCallback(
      (_) => {
        c.current = _;
      },
      [c]
    ),
    g = R.useCallback(() => {
      let _ = c.current;
      (_ && (_.terminate(), (c.current = null)),
        t((z) => ({ ...z, status: "cancelled" })),
        s.dispatchEvent(new CustomEvent(et)));
    }, [c, s, t]),
    N = R.useCallback(
      (_, z) => {
        d.current = { ...d.current, [_]: z };
      },
      [d]
    ),
    A = R.useCallback(
      (_) => {
        let z = { ...d.current },
          C = pn(z, _);
        f.setMetrics(C);
      },
      [d, f]
    ),
    y = R.useCallback(
      (_) => {
        t((z) => ({ ...z, changeLog: [...z.changeLog, _] }));
      },
      [t]
    ),
    S = R.useCallback(
      (_) => {
        ((d.current = { ...mn }),
          t((z) => ({
            ...z,
            file: _,
            status: "loading",
            rawData: null,
            documentHash: null,
            result: null,
            convertedSheet: null,
            sanitizedSheet: null,
            convertResultData: null,
            metrics: null,
            changeLog: [],
            submitDone: !1,
          })));
      },
      [d, t]
    ),
    W = R.useCallback(
      (_, z, C) => {
        a.register(_, z, C);
      },
      [a]
    ),
    O = R.useCallback(
      (_, z, C) => {
        i.register(_, z, C);
      },
      [i]
    ),
    j = R.useCallback(
      (_, z, C) => {
        l.register(_, z, C);
      },
      [l]
    );
  return R.useMemo(
    () => ({
      ...f,
      addChangeLogEntry: y,
      setPhaseTiming: N,
      finalizeMetrics: A,
      processFile: S,
      registerValidator: W,
      registerSanitizer: O,
      registerTransform: j,
      abort: g,
      dispatchProgress: b,
      setActiveWorker: p,
    }),
    [f, y, N, A, S, W, O, j, g, b, p]
  );
}
function st() {
  return new Promise((e, t) => {
    let r = indexedDB.open("react-import-sheet-db", 1);
    ((r.onerror = () => t(r.error)),
      (r.onsuccess = () => e(r.result)),
      (r.onupgradeneeded = () => {
        r.result.createObjectStore(ue, { keyPath: "key" });
      }));
  });
}
async function hn(e, t) {
  let r = await st();
  return new Promise((n, s) => {
    let a = r.transaction(ue, "readwrite"),
      i = a.objectStore(ue),
      l = { key: e, ...t },
      c = i.put(l);
    ((c.onsuccess = () => n()),
      (c.onerror = () => s(c.error)),
      (a.oncomplete = () => r.close()));
  });
}
async function bn(e) {
  let t = await st();
  return new Promise((r, n) => {
    let s = t.transaction(ue, "readonly").objectStore(ue).get(e);
    ((s.onsuccess = () => {
      t.close();
      let a = s.result;
      if (a == null) {
        r(null);
        return;
      }
      let i = a.savedAt;
      if (Date.now() - i > 6048e5) {
        r(null);
        return;
      }
      let { key: l, ...c } = a;
      r(c);
    }),
      (s.onerror = () => n(s.error)));
  });
}
async function yn(e) {
  let t = await st();
  return new Promise((r, n) => {
    let s = t.transaction(ue, "readwrite"),
      a = s.objectStore(ue).delete(e);
    ((a.onsuccess = () => r()),
      (a.onerror = () => n(a.error)),
      (s.oncomplete = () => t.close()));
  });
}
var wn = 2500;
function xn(e, t, r, n, s, a, i) {
  let [l, c] = R.useState(null),
    d = R.useRef(null);
  (R.useEffect(() => {
    e &&
      bn(t).then((p) => {
        p &&
          ((p.layoutVersion != null &&
            i != null &&
            String(p.layoutVersion) !== String(i)) ||
            c(p));
      });
  }, [e, t, i]),
    R.useEffect(() => {
      if (!(!e || !r || !n))
        return (
          d.current && clearTimeout(d.current),
          (d.current = setTimeout(() => {
            d.current = null;
            let p = {
              rawData: r,
              sheet: n,
              savedAt: Date.now(),
              layoutVersion: i ?? void 0,
              stateSchemaVersion: 1,
            };
            hn(t, p).catch(() => {});
          }, wn)),
          () => {
            d.current && clearTimeout(d.current);
          }
        );
    }, [e, t, r, n, i]));
  let f = R.useCallback(async () => {
      if (!e) return;
      let p = l;
      p && (s(p.rawData), a(p.sheet), c(null));
    }, [e, l, s, a]),
    b = R.useCallback(async () => {
      e && (await yn(t), c(null));
    }, [e, t]);
  return {
    hasRecoverableSession: e && l != null,
    recoverSession: f,
    clearPersistedState: b,
  };
}
function vn({
  children: e,
  layout: t,
  engine: r,
  persist: n = !1,
  persistKey: s = un,
  onSubmit: a = null,
  submitKeyMap: i = null,
}) {
  let [l, c] = R.useState(dn),
    [d, f] = R.useState(t ?? null),
    [b, p] = R.useState(r ?? null),
    g = R.useMemo(() => new EventTarget(), []),
    N = R.useMemo(() => new qe(), []),
    A = R.useMemo(() => new qe(), []),
    y = R.useMemo(() => new qe(), []),
    S = R.useRef(null),
    W = R.useRef({ parse: 0, sanitize: 0, validate: 0, transform: 0 }),
    O = qt({ setState: c, setLayoutState: f, setEngineState: p }),
    j = xn(
      n,
      s,
      l.rawData,
      l.result,
      O.setRawData,
      O.setResult,
      d?.version ?? null
    ),
    _ = gn({
      setState: c,
      setLayoutState: f,
      setEngineState: p,
      progressEventTarget: g,
      validatorRegistry: N,
      sanitizerRegistry: A,
      transformRegistry: y,
      activeWorkerRef: S,
      phaseTimingsRef: W,
    });
  R.useEffect(
    () => () => {
      let C = S.current;
      C && (C.terminate(), (S.current = null));
    },
    []
  );
  let z = R.useMemo(
    () => ({
      ...l,
      layout: d,
      engine: b,
      progressEventTarget: g,
      ..._,
      onSubmit: a ?? null,
      submitKeyMap: i ?? null,
      persist: n,
      persistKey: s,
      hasRecoverableSession: j.hasRecoverableSession,
      recoverSession: j.recoverSession,
      clearPersistedState: j.clearPersistedState,
    }),
    [
      l,
      d,
      b,
      g,
      a,
      i,
      _,
      n,
      s,
      j.hasRecoverableSession,
      j.recoverSession,
      j.clearPersistedState,
    ]
  );
  return Jr.jsx(Yt.Provider, { value: z, children: e });
}
function me() {
  let e = R.useContext(Yt);
  if (e === null)
    throw new Error("useImporter must be used within an ImporterProvider");
  return e;
}
function Ut(e) {
  return e.rows.filter((t) => t.errors.length > 0);
}
function St(e) {
  return e ? Zt(e).totalErrors > 0 : !1;
}
function Zt(e) {
  let t = e.rows.length,
    r = Ut(e),
    n =
      e.errors.length +
      e.rows.reduce(
        (s, a) =>
          s +
          a.errors.length +
          a.cells.reduce((i, l) => i + l.errors.length, 0),
        0
      );
  return { totalRows: t, rowsWithErrors: r.length, totalErrors: n };
}
function Rn(e, t) {
  return e.cells.find((r) => r.key === t)?.value;
}
function Sn(e, t) {
  return e.map(t);
}
function Bt(e, t) {
  return e
    ? e.rows.map((r) => {
        let n = {};
        for (let [s, a] of Object.entries(t)) n[a] = Rn(r, s);
        return n;
      })
    : [];
}
function Cn(e) {
  return e.rows.map((t) =>
    t.cells.reduce((r, n) => ({ ...r, [n.key]: n.value }), {})
  );
}
function at(e = {}) {
  let t = me(),
    { layout: r, engine: n } = e;
  (R.useEffect(() => {
    r !== void 0 && t.setLayout(r);
  }, [t, r]),
    R.useEffect(() => {
      n !== void 0 && t.setEngine(n);
    }, [t, n]));
  let s = R.useMemo(
      () =>
        !!(
          t.result &&
          t.status === "success" &&
          !t.submitDone &&
          !St(t.result)
        ),
      [t.result, t.status, t.submitDone]
    ),
    a = R.useCallback(() => {
      if (!t.result || t.submitDone || St(t.result) || !t.onSubmit) return;
      let i = t.submitKeyMap ? Bt(t.result, t.submitKeyMap) : Cn(t.result);
      (t.onSubmit(i), t.setSubmitDone(!0));
    }, [t]);
  return R.useMemo(
    () => ({
      processFile: t.processFile,
      registerValidator: t.registerValidator,
      registerSanitizer: t.registerSanitizer,
      registerTransform: t.registerTransform,
      abort: t.abort,
      metrics: t.metrics,
      submit: a,
      canSubmit: s,
      submitDone: t.submitDone,
    }),
    [
      t.processFile,
      t.registerValidator,
      t.registerSanitizer,
      t.registerTransform,
      t.abort,
      t.metrics,
      a,
      s,
      t.submitDone,
    ]
  );
}
function kn(e, t, r, n) {
  let s = [...r],
    a = new Map();
  e.headers.forEach((l, c) => a.set(l, c));
  let i = e.rows.map((l) => {
    let c = r.map((d) => {
      let f = n[d],
        b =
          f != null
            ? (() => {
                let p = a.get(f);
                return p == null ? null : (l.cells[p]?.value ?? null);
              })()
            : null;
      return { key: d, value: b ?? null };
    });
    return { index: l.index, cells: c };
  });
  return {
    name: e.name,
    filesize: e.filesize,
    documentHash: e.documentHash,
    rowsCount: e.rowsCount,
    headersCount: e.headersCount,
    headers: s,
    rows: i,
  };
}
function Ct(e) {
  return e
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(new RegExp("\\p{Diacritic}", "gu"), "");
}
function En(e, t) {
  if (e.length === 0) return t.length;
  if (t.length === 0) return e.length;
  let r = Array.from({ length: t.length + 1 }, (n, s) => s);
  for (let n = 1; n <= e.length; n++) {
    let s = [n];
    for (let a = 1; a <= t.length; a++) {
      let i = e[n - 1] === t[a - 1] ? 0 : 1;
      s[a] = Math.min(s[a - 1] + 1, r[a] + 1, r[a - 1] + i);
    }
    r = s;
  }
  return r[t.length];
}
function Tn(e, t) {
  let r = Ct(e),
    n = Ct(t),
    s = r.length >= n.length ? r : n,
    a = r.length < n.length ? r : n;
  if (s.length === 0) return 1;
  let i = En(s, a);
  return (s.length - i) / s.length;
}
var jn = 0.8;
function Mn(e, t, r = {}) {
  let n = r.threshold ?? jn,
    s = [];
  for (let c of t)
    for (let d of e) {
      let f = Tn(c, d);
      f >= n && s.push({ key: c, header: d, score: f });
    }
  s.sort((c, d) => d.score - c.score);
  let a = new Set(),
    i = new Set(),
    l = {};
  for (let c of t) l[c] = null;
  for (let { key: c, header: d, score: f } of s)
    a.has(c) || i.has(d) || ((l[c] = d), a.add(c), i.add(d));
  return t.map((c) => ({ key: c, matchedHeader: l[c] ?? null }));
}
function Pn(e, t) {
  let r = e.trim();
  return t ? r : r.toLowerCase();
}
function _n(e, t, r = {}, n = {}) {
  let s = n.caseSensitive ?? !1,
    a = n.normalizer ?? ((p) => Pn(p, s)),
    i = Object.keys(t.fields),
    l = e.headers,
    c = new Map();
  for (let p of l) c.set(a(p), p);
  let d = {},
    f = new Set();
  for (let [p, g] of Object.entries(r))
    i.includes(g) && ((d[g] = l.includes(p) ? p : null), d[g] && f.add(p));
  for (let p of i) {
    if (d[p] != null) continue;
    let g = a(p),
      N = c.get(g);
    N != null && !f.has(N) ? ((d[p] = N), f.add(N)) : (d[p] = null);
  }
  if (n.fuzzyHeaders === !0) {
    let p = i.filter((y) => d[y] == null),
      g = l.filter((y) => !f.has(y)),
      N = n.fuzzyThreshold ?? 0.8,
      A = Mn(g, p, { threshold: N });
    for (let { key: y, matchedHeader: S } of A)
      S != null && !f.has(S) && ((d[y] = S), f.add(S));
  }
  let b = [];
  for (let p of i)
    if (d[p] == null) {
      let g = t.fields[p]?.required !== !1;
      b.push({
        expected: p,
        found: null,
        message: `Column '${p}' not found in file`,
        required: g,
      });
    }
  return { fieldToHeader: d, mismatches: b };
}
function kt(e, t, r = {}, n) {
  let s = Object.keys(t.fields),
    a = n?.columnOrder?.length ? n.columnOrder : s,
    i = n?.headerToFieldMap ?? {},
    { fieldToHeader: l, mismatches: c } = _n(e, t, i, r),
    d = s
      .filter((b) => t.fields[b]?.required !== !1)
      .every((b) => l[b] != null);
  if (c.length === 0 || d) return { kind: "success", sheet: kn(e, t, a, l) };
  let f = c.some((b) => b.required === !0);
  return {
    kind: "mismatch",
    headersFound: [...e.headers],
    mismatches: c,
    columnOrder: [...a],
    headerToFieldMap: { ...i },
    layoutError: f,
  };
}
function Se() {
  let e = me(),
    {
      rawData: t,
      layout: r,
      convertedSheet: n,
      convertResultData: s,
      setConvertedSheet: a,
      setConvertResultData: i,
    } = e,
    l = R.useCallback(
      (p) => {
        if (!t || !r) return;
        let g = kt(t, r, p, s ?? void 0);
        g.kind === "success"
          ? a(g.sheet)
          : i({
              headersFound: g.headersFound,
              mismatches: g.mismatches,
              columnOrder: g.columnOrder,
              headerToFieldMap: g.headerToFieldMap,
            });
      },
      [t, r, s, a, i]
    ),
    c = R.useCallback(() => {
      if (!t || !r || !s) return;
      let p = kt(
        t,
        r,
        {},
        { columnOrder: s.columnOrder, headerToFieldMap: s.headerToFieldMap }
      );
      return p.kind === "success"
        ? (a(p.sheet), { kind: "success", sheet: p.sheet })
        : (i({
            headersFound: p.headersFound,
            mismatches: p.mismatches,
            columnOrder: p.columnOrder,
            headerToFieldMap: p.headerToFieldMap,
          }),
          { kind: "mismatch", result: p });
    }, [t, r, s, a, i]),
    d = R.useCallback(
      (p) => {
        i((g) => g && { ...g, columnOrder: p });
      },
      [i]
    ),
    f = R.useCallback(
      (p, g) => {
        i(
          (N) =>
            N && { ...N, headerToFieldMap: { ...N.headerToFieldMap, [p]: g } }
        );
      },
      [i]
    ),
    b = R.useMemo(
      () =>
        s
          ? {
              kind: "mismatch",
              headersFound: s.headersFound,
              mismatches: s.mismatches,
              columnOrder: [...s.columnOrder],
              headerToFieldMap: { ...s.headerToFieldMap },
              reorderColumns: d,
              renameColumn: f,
              applyMapping: () =>
                c() ?? { kind: "mismatch", result: { ...s, kind: "mismatch" } },
            }
          : null,
      [s, d, f, c]
    );
  return R.useMemo(
    () => ({ convert: l, convertedSheet: n, convertResult: b }),
    [l, n, b]
  );
}
function Fe() {
  let e = me();
  return R.useMemo(
    () => ({ status: e.status, progressEventTarget: e.progressEventTarget }),
    [e.status, e.progressEventTarget]
  );
}
function Ce() {
  let e = me().result,
    t = R.useMemo(() => (e ? [...e.errors] : []), [e]),
    r = R.useCallback((s) => (e ? Sn(e.rows, s) : []), [e]),
    n = R.useCallback((s) => Bt(e, s), [e]);
  return R.useMemo(
    () => ({ sheet: e, errors: t, toObjects: r, toObjectsWithKeyMap: n }),
    [e, t, r, n]
  );
}
function An() {
  return new URL(
    "data:text/javascript;base64,aW1wb3J0e2EgYXMgQyxiIGFzIFIsZCBhcyBUfWZyb20iLi9jaHVuay1VQ0JCREY2WC5qcyI7aW1wb3J0e2EgYXMgZyxiIGFzIEcsYyBhcyB4LGQgYXMgan1mcm9tIi4vY2h1bmstWFRTQUNBQ0ouanMiO2ltcG9ydHthIGFzIGIsYiBhcyB2LGMgYXMgeixkIGFzIGssZSBhcyBJfWZyb20iLi9jaHVuay1XTE5CM1gyUi5qcyI7aW1wb3J0Ii4vY2h1bmstWUVUUExZWUMuanMiO2ltcG9ydCphcyBPIGZyb20iY29tbGluayI7ZnVuY3Rpb24gRChpKXtyZXR1cm4hKCJyb3dJbmRleCJpbiBpKSYmISgiY2VsbEtleSJpbiBpKX1hc3luYyBmdW5jdGlvbiBQKGksbyxuLGEscCxlLGQpe2xldCB0PVQoaSxuLGEscCksbD1DKHQsbik7aWYoIWwpcmV0dXJuIHQ7bGV0IHU9UihsLGEpO2lmKCF1KXJldHVybiB0O2xldCB3PW8uZmllbGRzW2FdO2lmKCF3KXJldHVybiB0O2xldCBXPWcodSxsLHcsZS52YWxpZGF0b3IuZ2V0Q2VsbFZhbGlkYXRvcikscz17Li4udSxlcnJvcnM6V30sRT17Li4ubCxjZWxsczpsLmNlbGxzLm1hcChyPT5yLmtleT09PWE/czpyKSxlcnJvcnM6W119LEE9RyhFLG8sZS52YWxpZGF0b3IuZ2V0Um93VmFsaWRhdG9yKSxtPXsuLi5FLGVycm9yczpBfSxCPXQucm93cy5tYXAocj0+ci5pbmRleD09PW4/bTpyKSxWPXsuLi50LHJvd3M6Qn0sSz0oYXdhaXQgeChWLG8sZS52YWxpZGF0b3IuZ2V0VGFibGVWYWxpZGF0b3IsZCkpLmZpbHRlcihEKS5tYXAocj0+ci5lcnJvciksZj17Li4uVixlcnJvcnM6Wy4uLlYuZXJyb3JzLC4uLktdfTtpZihmLmVycm9ycy5sZW5ndGg+MClyZXR1cm4gZjtsZXQgcT1zLmVycm9ycy5sZW5ndGg9PT0wP2IocyxtLHcsZS50cmFuc2Zvcm0uZ2V0Q2VsbFRyYW5zZm9ybSk6cy52YWx1ZSxGPXsuLi5zLHZhbHVlOnF9LHk9ey4uLm0sY2VsbHM6bS5jZWxscy5tYXAocj0+ci5rZXk9PT1hP0Y6cil9LEg9bS5lcnJvcnMubGVuZ3RoPT09MD92KHksbyxlLnRyYW5zZm9ybS5nZXRSb3dUcmFuc2Zvcm0pOnksUz17Li4uZixyb3dzOmYucm93cy5tYXAocj0+ci5pbmRleD09PW4/SDpyKX0saD1hd2FpdCB6KFMsbyxlLnRyYW5zZm9ybS5nZXRTaGVldFRyYW5zZm9ybSxkKSxjPWsoUyx7ZGVsdGFzOmguZGVsdGFzfSk7cmV0dXJuIGguZXJyb3JzLmxlbmd0aD4wP3suLi5jLGVycm9yczpbLi4uYy5lcnJvcnMsLi4uaC5lcnJvcnNdfTpjfXZhciBKPXthc3luYyBydW5FZGl0KGksbyxuLGEscCxlKXtsZXQgZD1qKCksdD1JKCk7cmV0dXJuIFAoaSxvLG4sYSxwLHt2YWxpZGF0b3I6ZCx0cmFuc2Zvcm06dH0sZT8uc2lnbmFsKX19O08uZXhwb3NlKEopOwovLyMgc291cmNlTWFwcGluZ1VSTD1lZGl0Lndvcmtlci5qcy5tYXA=",
    import.meta.url
  ).href;
}
function Nn() {
  let [e, t] = R.useState(null),
    r = R.useRef(null);
  return (
    R.useEffect(() => {
      let n = new Worker(An(), { type: "module" });
      r.current = n;
      let s = Vt(n);
      return (
        queueMicrotask(() => t(s)),
        () => {
          (n.terminate(), (r.current = null));
        }
      );
    }, []),
    {
      runEdit: R.useCallback(
        async (n, s, a, i, l, c) => {
          if (!e) throw new Error("Edit worker not ready");
          return e.runEdit(n, s, a, i, l, c ?? {});
        },
        [e]
      ),
      isReady: !!e,
    }
  );
}
function In(e, t, r) {
  return Jt(e.rows, t, r);
}
function Jt(e, t, r) {
  let n = e.length,
    s = r <= 0 ? 0 : Math.max(1, Math.ceil(n / r)),
    a = Math.max(1, Math.min(t, s)),
    i = (a - 1) * r,
    l = Math.min(i + r, n),
    c = e.slice(i, l);
  return { page: a, pageSize: r, totalCount: n, totalPages: s, rows: c };
}
function ke(e = {}) {
  let {
      result: t,
      setResult: r,
      layout: n,
      changeLog: s,
      addChangeLogEntry: a,
      submitDone: i,
    } = me(),
    { runEdit: l, isReady: c } = Nn(),
    d = !i,
    { page: f = 1, pageSize: b = 25, debounceMs: p } = e,
    g = R.useRef(null),
    N = R.useMemo(
      () =>
        t
          ? In(t, f, b)
          : { page: 1, pageSize: b, totalCount: 0, totalPages: 0, rows: [] },
      [t, f, b]
    ),
    A = N.totalPages,
    y = R.useCallback(
      (j) => {
        if (!t || !n || i) return Promise.resolve();
        let _ = Xe(t, j.rowIndex) && Gr(Xe(t, j.rowIndex), j.cellKey)?.value;
        return l(t, n, j.rowIndex, j.cellKey, j.value).then((z) => {
          (r(z),
            queueMicrotask(() => {
              let C = {
                type: "cell_edit",
                rowIndex: j.rowIndex,
                cellKey: j.cellKey,
                value: j.value,
                previousValue: _,
                timestamp: Date.now(),
              };
              a(C);
            }));
        });
      },
      [t, n, i, l, r, a]
    ),
    S = R.useCallback(
      (j) => {
        if (p != null && p > 0) {
          (g.current && clearTimeout(g.current),
            (g.current = setTimeout(() => {
              ((g.current = null), y(j));
            }, p)));
          return;
        }
        return y(j);
      },
      [p, y]
    ),
    W = R.useCallback(
      (j) => {
        if (!t || i) return;
        let _ = Yr(t, j);
        (r(_),
          queueMicrotask(() => {
            let z = { type: "row_remove", rowIndex: j, timestamp: Date.now() };
            a(z);
          }));
      },
      [t, i, r, a]
    ),
    O = R.useMemo(() => fn(s), [s]);
  return R.useMemo(
    () => ({
      sheet: t,
      editCell: S,
      removeRow: W,
      pageData: N,
      totalPages: A,
      isReady: c,
      canEdit: d,
      changeLog: s,
      changeLogAsText: O,
    }),
    [t, S, W, N, A, c, d, s, O]
  );
}
function Et(e, t) {
  return e.includes(t) ||
    e.includes('"') ||
    e.includes(`
`) ||
    e.includes("\r")
    ? '"' + e.replace(/"/g, '""') + '"'
    : e;
}
function On(e, t) {
  return e == null
    ? ""
    : e instanceof Date
      ? t
        ? e.toLocaleString()
        : e.toISOString()
      : String(e);
}
function Ln(e, t, r = {}) {
  let {
      includeHeaders: n = !0,
      csvSeparator: s = ",",
      formatDatesForExport: a = !1,
    } = r,
    i = t != null ? Object.keys(t.fields) : [],
    l =
      i.length > 0
        ? i
        : (e.rows[0]?.cells.map((d) => d.key) ?? e.headers.slice()),
    c = [];
  n && l.length > 0 && c.push(l.map((d) => Et(d, s)).join(s));
  for (let d of e.rows) {
    let f = l.map((b) => {
      let p = d.cells.find((g) => g.key === b)?.value ?? "";
      return Et(On(p, a), s);
    });
    c.push(f.join(s));
  }
  return (
    "\uFEFF" +
    c.join(`\r
`)
  );
}
function zn(e, t) {
  return e == null
    ? null
    : e instanceof Date
      ? t
        ? e.toLocaleString()
        : e.toISOString()
      : e;
}
function Dn(e, t, r = {}) {
  let { formatDatesForExport: n = !1 } = r,
    s = e.rows.map((a) => {
      let i = {};
      for (let l of a.cells) i[l.key] = zn(l.value, n);
      return i;
    });
  return JSON.stringify(s, null, 0);
}
function Fn(e = {}) {
  let { page: t = 1, defaultPageSize: r = 25, filterMode: n = "all" } = e,
    [s, a] = R.useState(t),
    i = r,
    {
      sheet: l,
      editCell: c,
      removeRow: d,
      changeLog: f,
      changeLogAsText: b,
    } = ke({}),
    p = me(),
    g = R.useMemo(() => (l ? Ut(l) : []), [l]),
    N = R.useMemo(() => (n === "errors-only" ? g : (l?.rows ?? [])), [n, g, l]),
    A = N.length,
    y = R.useCallback((T, $) => Jt(N, T ?? s, $ ?? i), [s, i, N]),
    S = R.useMemo(() => y(s, i).rows, [y, s, i]),
    W = R.useCallback(
      (T, $) => {
        let X = (T - 1) * $;
        return N.slice(X, X + $);
      },
      [N]
    ),
    O = R.useMemo(
      () => (l ? Zt(l) : { totalRows: 0, rowsWithErrors: 0, totalErrors: 0 }),
      [l]
    ),
    j = R.useCallback(
      (T) => (!l || !p.layout ? "" : Ln(l, p.layout, T ?? {})),
      [l, p.layout]
    ),
    _ = R.useCallback(
      (T) => (l ? Dn(l, p.layout ?? null, T ?? {}) : "[]"),
      [l, p.layout]
    ),
    z = R.useCallback(
      async (T) => {
        let $ = j(T);
        if (!$) return;
        let X = new Blob([$], { type: "text/csv;charset=utf-8" }),
          Z = URL.createObjectURL(X),
          B = document.createElement("a");
        ((B.href = Z),
          (B.download = (T?.filename ?? "export") + ".csv"),
          B.click(),
          URL.revokeObjectURL(Z));
      },
      [j]
    ),
    C = R.useCallback(
      async (T) => {
        let $ = _(T),
          X = new Blob([$], { type: "application/json" }),
          Z = URL.createObjectURL(X),
          B = document.createElement("a");
        ((B.href = Z),
          (B.download = (T?.filename ?? "export") + ".json"),
          B.click(),
          URL.revokeObjectURL(Z));
      },
      [_]
    );
  return R.useMemo(
    () => ({
      sheet: l,
      getPaginatedResult: y,
      paginatedRows: S,
      page: s,
      setPage: a,
      pageSize: i,
      totalRows: A,
      getRows: W,
      rowsWithErrors: g,
      counts: O,
      editCell: c,
      removeRow: d,
      changeLog: f,
      changeLogAsText: b,
      exportToCSV: j,
      exportToJSON: _,
      downloadCSV: z,
      downloadJSON: C,
      hasRecoverableSession: p.hasRecoverableSession,
      recoverSession: p.recoverSession,
      clearPersistedState: p.clearPersistedState,
    }),
    [
      l,
      y,
      S,
      s,
      i,
      A,
      W,
      g,
      O,
      c,
      d,
      f,
      b,
      j,
      _,
      z,
      C,
      p.hasRecoverableSession,
      p.recoverSession,
      p.clearPersistedState,
    ]
  );
}
var Tt = {};
function Hn(e = {}) {
  const {
      layout: t,
      engine: r,
      persist: n,
      persistKey: s,
      fuzzyMatch: a = !0,
      editingEnabled: i = !0,
      stages: l = Tt,
      autoApplyMappingWhenMismatchesAtMost: c = "never",
      showErrorWhenMismatchesAbove: d,
      onSubmit: f,
      submitKeyMap: b,
    } = e,
    p = h.useMemo(
      () => ({
        layout: t,
        engine: r,
        persist: n,
        persistKey: s,
        onSubmit: f,
        submitKeyMap: b,
      }),
      [t, r, n, s, f, b]
    ),
    g = h.useMemo(
      () => ({
        fuzzyMatch: a,
        editingEnabled: i,
        stages: { ...Tt, ...l },
        autoApplyMappingWhenMismatchesAtMost: c,
        showErrorWhenMismatchesAbove: d,
      }),
      [a, i, l, c, d]
    );
  return { providerProps: p, rootConfig: g };
}
var Wn = {
    fuzzyMatch: !0,
    editingEnabled: !0,
    stages: {},
    autoApplyMappingWhenMismatchesAtMost: "never",
    showErrorWhenMismatchesAbove: void 0,
  },
  Ee = h.createContext(Wn),
  ge = h.createContext(null);
function Vn({ rootConfig: e, children: t }) {
  return m.jsx(Ee.Provider, { value: e, children: t });
}
function $n({ layout: e, children: t }) {
  return m.jsx(ge.Provider, { value: e, children: t });
}
function Gn(e, t) {
  if (t != null) return "mapping";
  switch (e) {
    case "idle":
    case "loading":
    case "parsing":
      return "idle";
    case "validating":
    case "transforming":
      return "process";
    case "success":
      return "result";
    case "error":
    case "cancelled":
      return "error";
    default:
      return "idle";
  }
}
function Yn(e, t) {
  return (e === "mapping" && t.mapping === !1) ||
    (e === "process" && t.process === !1) ||
    (e === "result" && t.result === !1)
    ? "idle"
    : e;
}
function qn(e, t, r, n) {
  return e !== "mapping"
    ? { view: e, mappingErrorDetail: null }
    : n != null && t > n
      ? {
          view: "error",
          mappingErrorDetail: {
            code: "TOO_MANY_MISMATCHES",
            mismatchCount: t,
            maxAllowed: n,
          },
        }
      : r !== "never" && typeof r == "number" && t <= r
        ? { view: "process", mappingErrorDetail: null }
        : { view: "mapping", mappingErrorDetail: null };
}
function it() {
  const e = h.useContext(Ee),
    { status: t, progressEventTarget: r } = Fe(),
    { convertResult: n } = Se(),
    s = h.useMemo(() => n?.mismatches?.length ?? 0, [n]),
    { view: a, mappingErrorDetail: i } = h.useMemo(() => {
      const c = Gn(t, n),
        d = Yn(c, e.stages);
      return qn(
        d,
        s,
        e.autoApplyMappingWhenMismatchesAtMost,
        e.showErrorWhenMismatchesAbove
      );
    }, [
      t,
      n,
      e.stages,
      s,
      e.autoApplyMappingWhenMismatchesAtMost,
      e.showErrorWhenMismatchesAbove,
    ]),
    l = h.useRef(null);
  return (
    h.useEffect(() => {
      const c = e.autoApplyMappingWhenMismatchesAtMost;
      (n != null &&
        c !== "never" &&
        typeof c == "number" &&
        s <= c &&
        l.current !== n &&
        ((l.current = n), n.applyMapping()),
        n == null && (l.current = null));
    }, [n, s, e.autoApplyMappingWhenMismatchesAtMost]),
    h.useMemo(
      () => ({
        view: a,
        status: t,
        progressEventTarget: r,
        convertResult: n,
        mappingErrorDetail: i,
      }),
      [a, t, r, n, i]
    )
  );
}
function Un(e = {}) {
  const { accept: t } = e,
    { processFile: r } = at(),
    [n, s] = h.useState(!1),
    a = h.useRef(null),
    i = h.useRef(null),
    l = h.useCallback((y) => {
      a.current = y;
    }, []),
    c = h.useCallback((y) => {
      i.current = y;
    }, []),
    d = h.useCallback(
      (y) => {
        (y.preventDefault(), y.stopPropagation(), s(!1));
        const S = y.dataTransfer?.files?.[0];
        S && r(S);
      },
      [r]
    ),
    f = h.useCallback((y) => {
      (y.preventDefault(),
        y.stopPropagation(),
        (y.dataTransfer.dropEffect = "copy"),
        s(!0));
    }, []),
    b = h.useCallback((y) => {
      (y.preventDefault(),
        y.stopPropagation(),
        a.current?.contains(y.relatedTarget) || s(!1));
    }, []),
    p = h.useCallback(
      (y) => {
        const S = y.target.files?.[0];
        (S && r(S), (y.target.value = ""));
      },
      [r]
    ),
    g = h.useCallback((y) => {
      y.target !== i.current && i.current?.click();
    }, []),
    N = h.useCallback(
      (y) => ({
        ref: l,
        onClick: g,
        onDragOver: f,
        onDragLeave: b,
        onDrop: d,
        role: "button",
        "aria-label": "Drop zone for file import",
        "data-dropzone": "true",
        className: y?.className,
        style: y?.style,
      }),
      [g, f, b, d, l]
    ),
    A = h.useCallback(
      () => ({
        ref: c,
        type: "file",
        onChange: p,
        accept: t ?? ".xlsx,.xls,.csv",
        tabIndex: -1,
        "aria-label": "Select file to import",
      }),
      [p, c, t]
    );
  return { isDragging: n, getRootProps: N, getInputProps: A };
}
function Zn() {
  const { convertResult: e } = Se(),
    t = h.useMemo(
      () =>
        e?.headersFound?.length
          ? e.headersFound.map((n, s) => ({
              headerOriginal: n,
              columnIndex: s,
            }))
          : [],
      [e]
    ),
    r = e != null && t.length > 0;
  return h.useMemo(() => ({ rows: t, hasMappingData: r }), [t, r]);
}
function Te(e) {
  return e?.fields
    ? Object.entries(e.fields).map(([t, r]) => ({ id: t, label: r.name ?? t }))
    : [];
}
function Bn(e) {
  const { rowContext: t } = e,
    { headerOriginal: r, columnIndex: n } = t,
    s = h.useContext(ge),
    { convertResult: a } = Se(),
    i = h.useMemo(() => Te(s), [s]),
    l = h.useMemo(
      () =>
        a?.headerToFieldMap
          ? new Set(
              Object.entries(a.headerToFieldMap)
                .filter(([p]) => p !== r)
                .map(([, p]) => p)
                .filter(Boolean)
            )
          : new Set(),
      [a?.headerToFieldMap, r]
    ),
    c = h.useMemo(
      () => i.map((p) => ({ ...p, disabled: l.has(p.id) })),
      [i, l]
    ),
    d = h.useMemo(
      () => (a?.headerToFieldMap ? (a.headerToFieldMap[r] ?? null) : null),
      [a, r]
    ),
    f = h.useCallback(
      (p) => {
        a?.renameColumn(r, p);
      },
      [a, r]
    ),
    b = h.useMemo(
      () =>
        d == null || d === ""
          ? "unmapped"
          : (a?.mismatches ?? []).some((N) => N.expected === d)
            ? "invalid"
            : "valid",
      [d, a?.mismatches]
    );
  return h.useMemo(
    () => ({
      headerOriginal: r,
      columnIndex: n,
      options: c,
      value: d,
      onChange: f,
      mappingStatus: b,
    }),
    [r, n, c, d, f, b]
  );
}
function jt(e) {
  return e
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(new RegExp("\\p{Diacritic}", "gu"), "");
}
function Jn(e, t) {
  if (e.length === 0) return t.length;
  if (t.length === 0) return e.length;
  let r = Array.from({ length: t.length + 1 }, (n, s) => s);
  for (let n = 1; n <= e.length; n++) {
    const s = [n];
    for (let a = 1; a <= t.length; a++) {
      const i = e[n - 1] === t[a - 1] ? 0 : 1;
      s[a] = Math.min(s[a - 1] + 1, r[a] + 1, r[a - 1] + i);
    }
    r = s;
  }
  return r[t.length];
}
function Xn(e, t) {
  const r = jt(e),
    n = jt(t);
  if (r.length === 0 && n.length === 0) return 1;
  const s = r.length >= n.length ? r : n,
    a = r.length < n.length ? r : n;
  if (s.length === 0) return 1;
  const i = Jn(s, a);
  return (s.length - i) / s.length;
}
var Kn = 0.8;
function Qn(e) {
  const { columnContext: t } = e,
    { fileHeader: r } = t,
    n = h.useContext(Ee),
    s = h.useContext(ge);
  return h.useMemo(() => {
    if (n.fuzzyMatch === !1)
      return {
        matchScore: 0,
        suggestedFieldId: null,
        suggestedFieldLabel: null,
      };
    const a = Te(s);
    let i = 0,
      l = null,
      c = null;
    for (const f of a) {
      const b = Xn(r, f.label);
      b >= Kn && b > i && ((i = b), (l = f.id), (c = f.label));
    }
    const d = Math.round(i * 100);
    return {
      matchScore: l != null ? d : 0,
      suggestedFieldId: l,
      suggestedFieldLabel: c,
    };
  }, [n.fuzzyMatch, s, r]);
}
function eo() {
  const { convertResult: e } = Se(),
    { status: t } = Fe(),
    r =
      t === "loading" ||
      t === "parsing" ||
      t === "validating" ||
      t === "transforming",
    n = h.useMemo(
      () =>
        r || !e
          ? !0
          : typeof e.layoutError == "boolean"
            ? e.layoutError === !0
            : e.mismatches.length > 0,
      [r, e]
    ),
    s = h.useCallback(() => {
      e && !n && e.applyMapping();
    }, [e, n]);
  return h.useMemo(() => ({ disabled: n, runImport: s }), [n, s]);
}
function to(e = {}) {
  const { onProgress: t } = e,
    { progressEventTarget: r } = Fe(),
    n = h.useRef(null);
  return (
    h.useEffect(() => {
      const s = r,
        a = (l) => {
          const c = l.detail;
          ((n.current = c ?? null), t?.(c));
        },
        i = () => {
          n.current = null;
        };
      return (
        s.addEventListener(Qe, a),
        s.addEventListener(et, i),
        () => {
          (s.removeEventListener(Qe, a), s.removeEventListener(et, i));
        }
      );
    }, [r, t]),
    { progressRef: n, ...(t ? { onProgress: t } : {}) }
  );
}
function Xt() {
  const { status: e } = Fe();
  return h.useMemo(() => ({ status: e, errorDetail: void 0 }), [e]);
}
function lt() {
  const { abort: e } = at();
  return { abort: e };
}
function ro(e = {}) {
  const { onNavigateToIndex: t } = e,
    r = h.useContext(ge),
    n = h.useContext(Ee),
    { sheet: s } = Ce(),
    [a, i] = h.useState(null),
    [l, c] = h.useState(null),
    [d, f] = h.useState(null),
    b = h.useMemo(() => (r?.fields ? Object.keys(r.fields) : []), [r?.fields]),
    p = s?.rows?.length ?? 0,
    g = n.editingEnabled ?? !0,
    N = h.useMemo(() => Te(r).map((W) => ({ id: W.id, label: W.label })), [r]),
    A = h.useCallback((W, O) => {
      (i(W), c(O));
    }, []),
    y = h.useCallback(
      (W, O) => (j) => {
        const _ = j.key;
        if (
          _ !== "ArrowLeft" &&
          _ !== "ArrowRight" &&
          _ !== "ArrowUp" &&
          _ !== "ArrowDown"
        )
          return;
        j.preventDefault();
        const z = b.indexOf(O);
        if (z !== -1) {
          if (_ === "ArrowLeft" && z > 0) {
            A(W, b[z - 1] ?? null);
            return;
          }
          if (_ === "ArrowRight" && z < b.length - 1) {
            A(W, b[z + 1] ?? null);
            return;
          }
          if (_ === "ArrowUp" && W > 0) {
            const C = W - 1;
            (A(C, O), t?.(C));
            return;
          }
          if (_ === "ArrowDown" && W < p - 1) {
            const C = W + 1;
            (A(C, O), t?.(C));
            return;
          }
        }
      },
      [b, p, A, t]
    ),
    S = h.useMemo(
      () => ({
        editingEnabled: g,
        headerIds: b,
        totalRowCount: p,
        focusedRowIndex: a,
        focusedCellKey: l,
        setFocused: A,
        pendingCell: d,
        setPendingCell: f,
        getKeyDownHandler: y,
        onNavigateToIndex: t,
      }),
      [g, b, p, a, l, A, d, y, t]
    );
  return h.useMemo(() => ({ ...S, headers: N }), [S, N]);
}
var no = {
    editingEnabled: !0,
    headerIds: [],
    totalRowCount: 0,
    focusedRowIndex: null,
    focusedCellKey: null,
    setFocused: () => {},
    pendingCell: null,
    setPendingCell: () => {},
    getKeyDownHandler: () => () => {},
  },
  Kt = h.createContext(no);
function Qt({ children: e, onNavigateToIndex: t }) {
  const r = ke(),
    n = ro({ onNavigateToIndex: t }),
    s = r.canEdit !== !1,
    a = n.editingEnabled && s,
    i = h.useMemo(() => ({ ...n, editingEnabled: a }), [n, a]);
  return m.jsx(Kt.Provider, { value: i, children: e });
}
function er() {
  const e = h.useContext(ge),
    t = h.useMemo(() => Te(e).map((r) => ({ id: r.id, label: r.label })), [e]);
  return h.useMemo(() => ({ headers: t }), [t]);
}
function oo() {
  const { sheet: e } = Ce(),
    t = e?.rows?.length ?? 0,
    r = h.useCallback((s) => s < 0 || s >= t, [t]),
    n = h.useCallback(
      (s) => {
        const { index: a, style: i } = s,
          c = (e?.rows?.[a]?.errors?.length ?? 0) > 0,
          d = r(a);
        return {
          "data-row-index": a,
          "data-has-errors": c || void 0,
          "data-placeholder": d || void 0,
          style: i,
          role: "row",
          "aria-rowindex": a + 1,
        };
      },
      [e?.rows, r]
    );
  return h.useMemo(
    () => ({ totalRowCount: t, getRowProps: n, isPlaceholder: r }),
    [t, n, r]
  );
}
function tr(e) {
  const { index: t, style: r } = e,
    { sheet: n } = Ce(),
    { getRowProps: s, isPlaceholder: a } = oo(),
    i = h.useMemo(
      () =>
        e.row !== void 0
          ? e.row
          : !n?.rows || a(t)
            ? null
            : (n.rows[t] ?? null),
      [e.row, n?.rows, t, a]
    ),
    l = h.useCallback(
      (d) => {
        const f = s({ index: t, style: r });
        return {
          ...f,
          ...(d?.className != null && { className: d.className }),
          ...(d?.style != null && { style: { ...f.style, ...d.style } }),
        };
      },
      [s, t, r]
    ),
    c = i?.errors ?? [];
  return h.useMemo(
    () => ({ getRowProps: l, row: i ?? void 0, rowErrors: c }),
    [l, i, c]
  );
}
function rr(e) {
  const { rowIndex: t, fieldId: r } = e,
    { sheet: n } = Ce(),
    { editCell: s } = ke(),
    a = h.useContext(Kt),
    i = n?.rows?.[t],
    l = h.useMemo(() => i?.cells?.find((O) => O.key === r), [i?.cells, r]),
    c = l?.value,
    d = l?.errors ?? [],
    f = a.pendingCell?.rowIndex === t && a.pendingCell?.fieldId === r,
    b = a.focusedRowIndex === t && a.focusedCellKey === r,
    p = (a.editingEnabled ?? !0) && b,
    g = h.useCallback(
      (O) => {
        if (!(a.editingEnabled ?? !0)) return;
        a.setPendingCell({ rowIndex: t, fieldId: r });
        const j = s({ rowIndex: t, cellKey: r, value: O });
        j && typeof j.then == "function"
          ? j.then(
              () => a.setPendingCell(null),
              () => a.setPendingCell(null)
            )
          : a.setPendingCell(null);
      },
      [a.editingEnabled, a.setPendingCell, s, t, r]
    ),
    N = h.useRef(c),
    A = f ? N.current : c;
  f || (N.current = c);
  const y = h.useCallback(
      (O) => ({
        role: "gridcell",
        tabIndex: b ? 0 : -1,
        "data-pending": f ? "true" : "false",
        "data-has-error": d.length > 0 ? "true" : void 0,
        "aria-invalid": d.length > 0 ? "true" : void 0,
        "data-cell-key": r,
        "data-row-index": t,
        onKeyDown: a.getKeyDownHandler(t, r),
        onFocus: () => a.setFocused(t, r),
        ...(O?.className != null && { className: O.className }),
        ...(O?.style != null && { style: O.style }),
      }),
      [b, f, d.length, r, t, a.getKeyDownHandler, a.setFocused]
    ),
    S = h.useCallback(
      () => ({
        value: A ?? "",
        onChange: (O) => {
          const j = O.target.value;
          ((N.current = j), g(j));
        },
        onBlur: () => {},
        "aria-label": r,
      }),
      [A, r, g]
    ),
    W = h.useCallback(
      () => ({
        role: "alert",
        "aria-live": "polite",
        "aria-atomic": !0,
        "data-ris-ui": "raw-cell-error-message",
      }),
      []
    );
  return h.useMemo(
    () => ({
      value: A,
      errors: d,
      isPending: f,
      isEditing: p,
      getCellProps: y,
      getEditInputProps: S,
      getErrorProps: W,
      editCell: g,
    }),
    [A, d, f, p, y, S, W, g]
  );
}
function nr(e) {
  const { error: t, translateError: r } = e,
    n = h.useMemo(
      () => (t ? (r ? r(t.code, t.params) : (t.message ?? t.code)) : ""),
      [t, r]
    );
  return h.useMemo(
    () => ({ error: t, message: n, translateError: r }),
    [t, n, r]
  );
}
var he = h.createContext(null),
  so =
    "useRawPagination must be used within RawViewPhaseProvider (e.g. in RESULT view).";
function He() {
  const e = h.useContext(he);
  if (!e) throw new Error(so);
  return {
    page: e.page,
    pageSize: e.pageSize,
    totalRows: e.totalRows,
    visibleSheetIndices: e.visibleSheetIndices,
    setPage: e.setPage,
    setPageSize: e.setPageSize,
  };
}
var ao =
  "useRawSubmitStatus must be used within RawViewPhaseProvider (e.g. in RESULT view).";
function We() {
  const e = h.useContext(he);
  if (!e) throw new Error(ao);
  return {
    isSubmitted: e.isSubmitted,
    markSubmitted: e.markSubmitted,
    canSubmit: e.canSubmit,
  };
}
function io(e) {
  return e
    ? (e.errors?.length ?? 0) > 0
      ? !0
      : (e.cells?.some((t) => (t?.errors?.length ?? 0) > 0) ?? !1)
    : !1;
}
function Mt(e) {
  const t = e == null ? "" : String(e);
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
function lo(e, t) {
  const r = e
      .map((s) => s.label)
      .map(Mt)
      .join(","),
    n = t.map((s) =>
      e
        .map((a) => s.cells?.find((i) => i.key === a.id))
        .map((a) => Mt(a?.value))
        .join(",")
    );
  return [r, ...n].join(`\r
`);
}
function co(e) {
  const t = e.map((r) => {
    const n = {};
    return (
      (r.cells ?? []).forEach((s) => {
        n[s.key] = s.value;
      }),
      n
    );
  });
  return JSON.stringify(t, null, 2);
}
function Pt(e, t) {
  const r = URL.createObjectURL(e),
    n = document.createElement("a");
  ((n.href = r), (n.download = t), n.click(), URL.revokeObjectURL(r));
}
function or({
  children: e,
  initialPage: t = 1,
  defaultPageSize: r = 25,
  defaultFilterMode: n = "all",
}) {
  const [s, a] = h.useState(n),
    [i, l] = h.useState(r),
    c = h.useContext(ge),
    { sheet: d } = Ce(),
    { submitDone: f, submit: b, canSubmit: p } = at(),
    g = Fn({ page: t, defaultPageSize: i, filterMode: s }),
    N = h.useMemo(() => Te(c), [c]),
    A = h.useMemo(() => (d?.rows ?? []).filter((j) => io(j)), [d?.rows]),
    y = h.useCallback(
      (j) => {
        if (A.length === 0) return;
        const _ = lo(N, A),
          z = new Blob([_], { type: "text/csv;charset=utf-8" });
        Pt(z, j?.filename ?? "errors-only.csv");
      },
      [N, A]
    ),
    S = h.useCallback(
      (j) => {
        if (A.length === 0) return;
        const _ = co(A),
          z = new Blob([_], { type: "application/json;charset=utf-8" });
        Pt(z, j?.filename ?? "errors-only.json");
      },
      [A]
    ),
    W = h.useMemo(() => {
      const j = d?.rows ?? [];
      return g.paginatedRows.map((_) => j.indexOf(_)).filter((_) => _ >= 0);
    }, [d?.rows, g.paginatedRows]),
    O = h.useMemo(
      () => ({
        page: g.page,
        setPage: g.setPage,
        pageSize: g.pageSize,
        setPageSize: l,
        totalRows: g.totalRows,
        visibleSheetIndices: W,
        filterMode: s,
        setFilterMode: a,
        downloadCSV: g.downloadCSV,
        downloadJSON: g.downloadJSON,
        downloadCSVErrorsOnly: y,
        downloadJSONErrorsOnly: S,
        hasRowsWithErrors: A.length > 0,
        hasRecoverableSession: g.hasRecoverableSession,
        recoverSession: g.recoverSession,
        clearSession: g.clearPersistedState,
        isSubmitted: f ?? !1,
        markSubmitted: b ?? (() => {}),
        canSubmit: p ?? !1,
      }),
      [
        g.page,
        g.setPage,
        g.pageSize,
        g.totalRows,
        W,
        g.downloadCSV,
        g.downloadJSON,
        g.hasRecoverableSession,
        g.recoverSession,
        g.clearPersistedState,
        s,
        i,
        y,
        S,
        A.length,
        f,
        b,
        p,
      ]
    );
  return m.jsx(he.Provider, { value: O, children: e });
}
function Ve() {
  const t = ke().removeRow,
    r = typeof t == "function";
  return {
    removeRow: h.useCallback(
      (s) => {
        typeof t == "function" && t(s);
      },
      [t]
    ),
    canRemoveRow: r,
  };
}
function uo() {
  const e = ke(),
    t = e.changeLog ?? [],
    r = e.changeLogAsText ?? "";
  return { entries: t, changeLogAsText: r, clearLog: () => {} };
}
h.createContext(null);
var po =
  "useRawFilterToggle must be used within RawViewPhaseProvider (e.g. in RESULT view).";
function sr() {
  const e = h.useContext(he);
  if (!e) throw new Error(po);
  return { filterMode: e.filterMode, setFilterMode: e.setFilterMode };
}
var fo =
  "useRawExport must be used within RawViewPhaseProvider (e.g. in RESULT view).";
function ar() {
  const e = h.useContext(he);
  if (!e) throw new Error(fo);
  return {
    downloadCSV: e.downloadCSV,
    downloadJSON: e.downloadJSON,
    downloadCSVErrorsOnly: e.downloadCSVErrorsOnly,
    downloadJSONErrorsOnly: e.downloadJSONErrorsOnly,
    hasRowsWithErrors: e.hasRowsWithErrors,
  };
}
var mo =
  "useRawPersistence must be used within RawViewPhaseProvider (e.g. in RESULT view).";
function ir() {
  const e = h.useContext(he);
  if (!e) throw new Error(mo);
  return {
    hasRecoverableSession: e.hasRecoverableSession,
    recoverSession: e.recoverSession,
    clearSession: e.clearSession,
  };
}
var go = h.forwardRef(function (
  { children: t, className: r, style: n, ...s },
  a
) {
  const { providerProps: i, rootConfig: l } = Hn(s);
  return m.jsx(vn, {
    ...i,
    children: m.jsx($n, {
      layout: i.layout ?? null,
      children: m.jsx(Vn, {
        rootConfig: l,
        children: m.jsx("div", {
          ref: a,
          className: r,
          style: n,
          "data-ris-ui": "raw-importer-root",
          children: t,
        }),
      }),
    }),
  });
});
h.forwardRef(function (
  {
    renderIdle: t,
    renderMapping: r,
    renderProcess: n,
    renderResult: s,
    renderError: a,
    className: i,
    style: l,
  },
  c
) {
  const d = it(),
    { view: f } = d;
  let b = null;
  return (
    f === "idle" && t
      ? (b = t(d))
      : f === "mapping" && r
        ? (b = r(d))
        : f === "process" && n
          ? (b = n(d))
          : f === "result" && s
            ? (b = s(d))
            : f === "error" && a && (b = a(d)),
    m.jsx("div", {
      ref: c,
      className: i,
      style: l,
      "data-ris-ui": "raw-status-guard",
      children: b,
    })
  );
});
var lr = h.forwardRef(function ({ children: t, className: r, style: n }, s) {
    const a = Un(),
      i = a.getRootProps({ className: r, style: n }),
      { ref: l, ...c } = i,
      d = h.useCallback(
        (f) => {
          (l(f), typeof s == "function" ? s(f) : s && (s.current = f));
        },
        [l, s]
      );
    return m.jsxs("div", {
      ref: d,
      ...c,
      "data-ris-ui": "raw-file-picker",
      children: [m.jsx("input", { ...a.getInputProps() }), t(a)],
    });
  }),
  cr = h.forwardRef(function ({ children: t, className: r, style: n }, s) {
    const a = Zn();
    return m.jsx("div", {
      ref: s,
      className: r,
      style: n,
      "data-ris-ui": "raw-mapping-table",
      children: t(a),
    });
  }),
  ur = h.forwardRef(function (
    { rowContext: t, children: r, className: n, style: s },
    a
  ) {
    const i = Bn({ rowContext: t });
    return m.jsx("div", {
      ref: a,
      className: n,
      style: s,
      "data-ris-ui": "raw-mapping-row",
      children: r(i),
    });
  }),
  dr = h.forwardRef(function (
    { columnContext: t, children: r, className: n, style: s },
    a
  ) {
    const i = Qn({ columnContext: t });
    return m.jsx("div", {
      ref: a,
      className: n,
      style: s,
      "data-ris-ui": "raw-mapping-suggest",
      children: r(i),
    });
  }),
  pr = h.forwardRef(function ({ children: t, className: r, style: n }, s) {
    const a = eo();
    return m.jsx("div", {
      ref: s,
      className: r,
      style: n,
      "data-ris-ui": "raw-import-action",
      children: t(a),
    });
  }),
  fr = h.forwardRef(function (
    { children: t, className: r, style: n, onProgress: s },
    a
  ) {
    const i = to({ onProgress: s });
    return m.jsx("div", {
      ref: a,
      className: r,
      style: n,
      "data-ris-ui": "raw-progress-display",
      children: t(i),
    });
  }),
  mr = h.forwardRef(function ({ children: t, className: r, style: n }, s) {
    const a = Xt();
    return m.jsx("div", {
      ref: s,
      className: r,
      style: n,
      "data-ris-ui": "raw-status-indicator",
      children: t(a),
    });
  }),
  ho = ["loading", "parsing", "validating", "transforming"],
  gr = h.forwardRef(function (
    { children: t, className: r, style: n, disabled: s, "aria-label": a },
    i
  ) {
    const { abort: l } = lt(),
      { status: c } = Xt(),
      d = ho.includes(c),
      f = s ?? !d,
      b = h.useMemo(
        () => ({
          type: "button",
          onClick: l,
          disabled: f,
          className: r,
          style: n,
          "aria-label": a ?? "Cancel import",
        }),
        [l, f, r, n, a]
      );
    return m.jsx("button", {
      ref: i,
      ...b,
      "data-ris-ui": "raw-abort-button",
      children: t ?? "Cancel",
    });
  }),
  bo = h.forwardRef(function ({ className: t, style: r, children: n }, s) {
    const { entries: a, changeLogAsText: i } = uo();
    return n
      ? m.jsx("div", {
          ref: s,
          className: t,
          style: r,
          "data-ris-ui": "raw-edit-log-panel",
          role: "log",
          "aria-label": "Edit log",
          children: n({ entries: a, changeLogAsText: i, clearLog: () => {} }),
        })
      : m.jsxs("div", {
          ref: s,
          className: t,
          style: r,
          "data-ris-ui": "raw-edit-log-panel",
          role: "log",
          "aria-label": "Edit log",
          children: [
            m.jsx("div", {
              "data-ris-ui": "raw-edit-log-header",
              children: m.jsxs("span", {
                children: ["Edit log (", a.length, " changes)"],
              }),
            }),
            i
              ? m.jsx("pre", {
                  "data-ris-ui": "raw-edit-log-list",
                  children: i,
                })
              : m.jsx("ul", {
                  "data-ris-ui": "raw-edit-log-list",
                  children:
                    a.length === 0
                      ? m.jsx("li", {
                          "data-ris-ui": "raw-edit-log-entry",
                          children: "No changes yet.",
                        })
                      : null,
                }),
          ],
        });
  });
function ct({
  children: e = "Choose another file",
  "aria-label": t = "Cancel and choose another file",
}) {
  const { abort: r } = lt();
  return m.jsx("button", {
    type: "button",
    onClick: r,
    "aria-label": t,
    "data-ris-ui": "raw-workflow-back-button",
    children: e,
  });
}
function tt() {
  return m.jsx(lr, {
    children: (e) =>
      m.jsx("span", {
        "data-ris-ui": "raw-file-picker-prompt",
        children: e.isDragging ? "Drop file here" : "Click or drop file here",
      }),
  });
}
function yo() {
  return m.jsx(cr, {
    children: (e) =>
      e.rows.map((t) =>
        m.jsx(
          ur,
          {
            rowContext: t,
            children: (r) =>
              m.jsxs(m.Fragment, {
                children: [
                  m.jsx("span", { children: r.headerOriginal }),
                  m.jsx(dr, {
                    columnContext: {
                      fileHeader: t.headerOriginal,
                      columnIndex: t.columnIndex,
                    },
                    children: (n) =>
                      n.suggestedFieldId != null
                        ? m.jsxs("span", {
                            "data-ris-ui": "raw-mapping-suggest-badge",
                            children: [
                              n.suggestedFieldLabel,
                              " (",
                              n.matchScore,
                              "%)",
                            ],
                          })
                        : null,
                  }),
                  m.jsxs("select", {
                    value: r.value ?? "",
                    onChange: (n) => r.onChange(n.target.value),
                    "aria-label": `Map ${r.headerOriginal}`,
                    children: [
                      m.jsx("option", { value: "", children: "—" }),
                      r.options.map((n) =>
                        m.jsx(
                          "option",
                          {
                            value: n.id,
                            disabled: n.disabled,
                            children: n.label,
                          },
                          n.id
                        )
                      ),
                    ],
                  }),
                ],
              }),
          },
          t.columnIndex
        )
      ),
  });
}
function wo() {
  return m.jsxs(m.Fragment, {
    children: [
      m.jsx(yo, {}),
      m.jsxs("div", {
        "data-ris-ui": "raw-workflow-mapping-actions",
        role: "group",
        children: [
          m.jsx(pr, {
            children: (e) =>
              m.jsx("button", {
                type: "button",
                disabled: e.disabled,
                onClick: e.runImport,
                "aria-label": "Run import",
                children: "Import",
              }),
          }),
          m.jsx(ct, { children: "Choose another file" }),
        ],
      }),
    ],
  });
}
function xo() {
  return m.jsxs(m.Fragment, {
    children: [
      m.jsx(fr, {
        children: (e) =>
          m.jsx("div", {
            "data-ris-ui": "raw-progress",
            children: String(e.progressRef?.current ?? 0),
          }),
      }),
      m.jsx(mr, {
        children: (e) =>
          m.jsx("div", { "data-ris-ui": "raw-status", children: e.status }),
      }),
      m.jsx(gr, {}),
    ],
  });
}
function vo({ submitLabel: e = "Submit" } = {}) {
  const t = sr(),
    r = ar(),
    { isSubmitted: n, markSubmitted: s, canSubmit: a } = We();
  return m.jsxs("div", {
    "data-ris-ui": "raw-workflow-toolbar",
    role: "toolbar",
    children: [
      n
        ? m.jsx("span", {
            "data-ris-ui": "raw-workflow-submitted-message",
            role: "status",
            children: "Submitted. You can download the file below.",
          })
        : null,
      m.jsx(ct, { "aria-label": "Import another file", children: "New file" }),
      m.jsx("button", {
        type: "button",
        onClick: () =>
          t.setFilterMode(t.filterMode === "all" ? "errors-only" : "all"),
        "aria-pressed": t.filterMode === "errors-only",
        children: t.filterMode === "all" ? "All" : "Errors only",
      }),
      m.jsx("button", {
        type: "button",
        onClick: () => r.downloadCSV?.(),
        children: "Export CSV",
      }),
      m.jsx("button", {
        type: "button",
        onClick: () => r.downloadJSON?.(),
        children: "Export JSON",
      }),
      r.downloadCSVErrorsOnly != null
        ? m.jsx("button", {
            type: "button",
            disabled: !r.hasRowsWithErrors || n,
            onClick: () => r.downloadCSVErrorsOnly?.(),
            title: r.hasRowsWithErrors ? void 0 : "No hay filas con errores",
            children: "Export CSV (errors only)",
          })
        : null,
      r.downloadJSONErrorsOnly != null
        ? m.jsx("button", {
            type: "button",
            disabled: !r.hasRowsWithErrors || n,
            onClick: () => r.downloadJSONErrorsOnly?.(),
            title: r.hasRowsWithErrors ? void 0 : "No hay filas con errores",
            children: "Export JSON (errors only)",
          })
        : null,
      n
        ? null
        : m.jsx("button", {
            type: "button",
            disabled: !a,
            onClick: () => s(),
            "data-ris-ui": "raw-workflow-submit",
            "aria-label": typeof e == "string" ? e : "Submit",
            children: e,
          }),
    ],
  });
}
function Ro({ cellErrorPlacement: e = "inline" }) {
  const { headers: t } = er(),
    { visibleSheetIndices: r } = He(),
    { canRemoveRow: n } = Ve();
  return m.jsxs("table", {
    "data-ris-ui": "raw-workflow-grid",
    role: "grid",
    children: [
      m.jsx("thead", {
        children: m.jsxs("tr", {
          role: "row",
          children: [
            t.map((s) =>
              m.jsx(
                "th",
                { scope: "col", role: "columnheader", children: s.label },
                s.id
              )
            ),
            n
              ? m.jsx("th", {
                  scope: "col",
                  role: "columnheader",
                  "data-ris-ui": "raw-workflow-row-actions-header",
                  children: "Actions",
                })
              : null,
          ],
        }),
      }),
      m.jsx("tbody", {
        children: r.map((s) =>
          m.jsx(
            So,
            {
              index: s,
              headerIds: t.map((a) => a.id),
              showRemoveAction: n,
              cellErrorPlacement: e,
            },
            s
          )
        ),
      }),
    ],
  });
}
function So({
  index: e,
  headerIds: t,
  showRemoveAction: r,
  cellErrorPlacement: n = "inline",
}) {
  const s = tr({ index: e }),
    { removeRow: a, canRemoveRow: i } = Ve(),
    { isSubmitted: l } = We(),
    c = r && i && !l;
  return m.jsxs(
    "tr",
    {
      ...s.getRowProps(),
      children: [
        t.map((d) =>
          m.jsx(Co, { rowIndex: e, fieldId: d, cellErrorPlacement: n }, d)
        ),
        c
          ? m.jsx("td", {
              role: "gridcell",
              "data-ris-ui": "raw-workflow-row-remove-cell",
              children: m.jsx("button", {
                type: "button",
                onClick: () => a(e),
                "aria-label": `Remove row ${e + 1}`,
                "data-ris-ui": "raw-workflow-remove-row",
                children: "Remove row",
              }),
            })
          : null,
      ],
    },
    e
  );
}
function Co({ rowIndex: e, fieldId: t, cellErrorPlacement: r = "inline" }) {
  const n = rr({ rowIndex: e, fieldId: t }),
    s = n.errors?.[0],
    a = nr({ error: s ?? null, translateError: void 0 }),
    i = r !== "none" && a.message,
    l = i && m.jsx("span", { ...n.getErrorProps(), children: a.message });
  return m.jsx("td", {
    ...n.getCellProps(),
    children:
      r === "below"
        ? m.jsxs(m.Fragment, {
            children: [
              m.jsx("div", {
                "data-ris-ui": "raw-cell-value-line",
                children: n.isEditing
                  ? m.jsx("input", { ...n.getEditInputProps() })
                  : m.jsx("span", { children: String(n.value ?? "") }),
              }),
              i
                ? m.jsx("div", {
                    "data-ris-ui": "raw-cell-error-line",
                    children: l,
                  })
                : null,
            ],
          })
        : m.jsxs(m.Fragment, {
            children: [
              n.isEditing
                ? m.jsx("input", { ...n.getEditInputProps() })
                : m.jsx("span", { children: String(n.value ?? "") }),
              r === "inline" && l,
            ],
          }),
  });
}
function ko() {
  const e = He(),
    t = ir();
  return m.jsxs("div", {
    "data-ris-ui": "raw-workflow-footer",
    role: "contentinfo",
    children: [
      m.jsxs("div", {
        "data-ris-ui": "raw-workflow-pagination",
        children: [
          m.jsx("button", {
            type: "button",
            disabled: e.page <= 1,
            onClick: () => e.setPage(e.page - 1),
            "aria-label": "Previous page",
            children: "Previous",
          }),
          m.jsxs("span", {
            children: [
              "Page ",
              e.page,
              " of",
              " ",
              Math.max(1, Math.ceil(e.totalRows / e.pageSize)),
            ],
          }),
          m.jsx("button", {
            type: "button",
            disabled: e.page >= Math.ceil(e.totalRows / e.pageSize),
            onClick: () => e.setPage(e.page + 1),
            "aria-label": "Next page",
            children: "Next",
          }),
        ],
      }),
      t.hasRecoverableSession
        ? m.jsxs("div", {
            "data-ris-ui": "raw-workflow-persistence",
            children: [
              m.jsx("button", {
                type: "button",
                onClick: t.recoverSession,
                children: "Recover session",
              }),
              m.jsx("button", {
                type: "button",
                onClick: t.clearSession,
                children: "Clear",
              }),
            ],
          })
        : null,
    ],
  });
}
function Eo({ submitLabel: e, cellErrorPlacement: t = "inline" } = {}) {
  return m.jsxs(or, {
    children: [
      m.jsx(vo, { submitLabel: e }),
      m.jsx(bo, {}),
      m.jsx(Qt, { children: m.jsx(Ro, { cellErrorPlacement: t }) }),
      m.jsx(ko, {}),
    ],
  });
}
function To({ mappingErrorDetail: e }) {
  return e?.code === "TOO_MANY_MISMATCHES"
    ? m.jsxs("div", {
        "data-ris-ui": "raw-workflow-mapping-error",
        role: "alert",
        children: [
          m.jsxs("p", {
            children: [
              "Too many column mismatches (",
              e.mismatchCount,
              "). Maximum allowed:",
              " ",
              e.maxAllowed,
              ".",
            ],
          }),
          m.jsx(ct, { children: "Choose another file" }),
        ],
      })
    : m.jsx(tt, {});
}
h.forwardRef(function (
  {
    className: t,
    style: r,
    renderIdle: n,
    renderMapping: s,
    renderProcess: a,
    renderResult: i,
    renderError: l,
    submitLabel: c,
    cellErrorPlacement: d = "inline",
  },
  f
) {
  const { view: b, mappingErrorDetail: p } = it();
  let g;
  switch (b) {
    case "idle":
      g = n ? n() : m.jsx(tt, {});
      break;
    case "mapping":
      g = s ? s() : m.jsx(wo, {});
      break;
    case "process":
      g = a ? a() : m.jsx(xo, {});
      break;
    case "result":
      g = i ? i() : m.jsx(Eo, { submitLabel: c, cellErrorPlacement: d });
      break;
    case "error":
      g = l
        ? l({ mappingErrorDetail: p })
        : m.jsx(To, { mappingErrorDetail: p });
      break;
    default:
      g = n ? n() : m.jsx(tt, {});
  }
  return m.jsx("div", {
    ref: f,
    className: t,
    style: r,
    "data-ris-ui": "raw-importer-workflow",
    children: g,
  });
});
const jo = "lg",
  be = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    full: "rounded-full",
  },
  Mo = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    tertiary: "bg-gray-100 text-gray-600",
    red: "bg-red-100 text-red-800 border-red-200",
    green: "bg-green-100 text-green-800 border-green-200",
    warning: "bg-amber-100 text-amber-800 border-amber-200",
  },
  rt = { rounded: jo, colors: Mo },
  hr = J.createContext(rt);
function ut({ theme: e, children: t }) {
  const r = {
    rounded: e?.rounded ?? rt.rounded,
    colors: { ...rt.colors, ...e?.colors },
  };
  return w.jsx(hr.Provider, { value: r, children: t });
}
function ye() {
  return J.useContext(hr);
}
ut.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "ImporterThemeProvider",
  props: {
    theme: {
      required: !1,
      tsType: {
        name: "Partial",
        elements: [{ name: "ImporterTheme" }],
        raw: "Partial<ImporterTheme>",
      },
      description: "",
    },
    children: { required: !0, tsType: { name: "ReactNode" }, description: "" },
  },
};
const Po = J.forwardRef(function (
  { children: t, theme: r, className: n, style: s, ...a },
  i
) {
  return w.jsx(go, {
    ref: i,
    className: n,
    style: s,
    ...a,
    children: w.jsx(ut, { theme: r, children: t }),
  });
});
Po.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindImporterRoot",
  props: {
    children: { required: !0, tsType: { name: "ReactNode" }, description: "" },
    theme: {
      required: !1,
      tsType: {
        name: "Partial",
        elements: [{ name: "ImporterTheme" }],
        raw: "Partial<ImporterTheme>",
      },
      description: "Theme (rounded, colors) propagated to Tailwind children",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
  },
  composes: ["Omit"],
};
function br(e) {
  var t,
    r,
    n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var s = e.length;
      for (t = 0; t < s; t++)
        e[t] && (r = br(e[t])) && (n && (n += " "), (n += r));
    } else for (r in e) e[r] && (n && (n += " "), (n += r));
  return n;
}
function _o() {
  for (var e, t, r = 0, n = "", s = arguments.length; r < s; r++)
    (e = arguments[r]) && (t = br(e)) && (n && (n += " "), (n += t));
  return n;
}
const Ao = (e, t) => {
    const r = new Array(e.length + t.length);
    for (let n = 0; n < e.length; n++) r[n] = e[n];
    for (let n = 0; n < t.length; n++) r[e.length + n] = t[n];
    return r;
  },
  No = (e, t) => ({ classGroupId: e, validator: t }),
  yr = (e = new Map(), t = null, r) => ({
    nextPart: e,
    validators: t,
    classGroupId: r,
  }),
  De = "-",
  _t = [],
  Io = "arbitrary..",
  Oo = (e) => {
    const t = zo(e),
      { conflictingClassGroups: r, conflictingClassGroupModifiers: n } = e;
    return {
      getClassGroupId: (i) => {
        if (i.startsWith("[") && i.endsWith("]")) return Lo(i);
        const l = i.split(De),
          c = l[0] === "" && l.length > 1 ? 1 : 0;
        return wr(l, c, t);
      },
      getConflictingClassGroupIds: (i, l) => {
        if (l) {
          const c = n[i],
            d = r[i];
          return c ? (d ? Ao(d, c) : c) : d || _t;
        }
        return r[i] || _t;
      },
    };
  },
  wr = (e, t, r) => {
    if (e.length - t === 0) return r.classGroupId;
    const s = e[t],
      a = r.nextPart.get(s);
    if (a) {
      const d = wr(e, t + 1, a);
      if (d) return d;
    }
    const i = r.validators;
    if (i === null) return;
    const l = t === 0 ? e.join(De) : e.slice(t).join(De),
      c = i.length;
    for (let d = 0; d < c; d++) {
      const f = i[d];
      if (f.validator(l)) return f.classGroupId;
    }
  },
  Lo = (e) =>
    e.slice(1, -1).indexOf(":") === -1
      ? void 0
      : (() => {
          const t = e.slice(1, -1),
            r = t.indexOf(":"),
            n = t.slice(0, r);
          return n ? Io + n : void 0;
        })(),
  zo = (e) => {
    const { theme: t, classGroups: r } = e;
    return Do(r, t);
  },
  Do = (e, t) => {
    const r = yr();
    for (const n in e) {
      const s = e[n];
      dt(s, r, n, t);
    }
    return r;
  },
  dt = (e, t, r, n) => {
    const s = e.length;
    for (let a = 0; a < s; a++) {
      const i = e[a];
      Fo(i, t, r, n);
    }
  },
  Fo = (e, t, r, n) => {
    if (typeof e == "string") {
      Ho(e, t, r);
      return;
    }
    if (typeof e == "function") {
      Wo(e, t, r, n);
      return;
    }
    Vo(e, t, r, n);
  },
  Ho = (e, t, r) => {
    const n = e === "" ? t : xr(t, e);
    n.classGroupId = r;
  },
  Wo = (e, t, r, n) => {
    if ($o(e)) {
      dt(e(n), t, r, n);
      return;
    }
    (t.validators === null && (t.validators = []), t.validators.push(No(r, e)));
  },
  Vo = (e, t, r, n) => {
    const s = Object.entries(e),
      a = s.length;
    for (let i = 0; i < a; i++) {
      const [l, c] = s[i];
      dt(c, xr(t, l), r, n);
    }
  },
  xr = (e, t) => {
    let r = e;
    const n = t.split(De),
      s = n.length;
    for (let a = 0; a < s; a++) {
      const i = n[a];
      let l = r.nextPart.get(i);
      (l || ((l = yr()), r.nextPart.set(i, l)), (r = l));
    }
    return r;
  },
  $o = (e) => "isThemeGetter" in e && e.isThemeGetter === !0,
  Go = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let t = 0,
      r = Object.create(null),
      n = Object.create(null);
    const s = (a, i) => {
      ((r[a] = i), t++, t > e && ((t = 0), (n = r), (r = Object.create(null))));
    };
    return {
      get(a) {
        let i = r[a];
        if (i !== void 0) return i;
        if ((i = n[a]) !== void 0) return (s(a, i), i);
      },
      set(a, i) {
        a in r ? (r[a] = i) : s(a, i);
      },
    };
  },
  nt = "!",
  At = ":",
  Yo = [],
  Nt = (e, t, r, n, s) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: r,
    maybePostfixModifierPosition: n,
    isExternal: s,
  }),
  qo = (e) => {
    const { prefix: t, experimentalParseClassName: r } = e;
    let n = (s) => {
      const a = [];
      let i = 0,
        l = 0,
        c = 0,
        d;
      const f = s.length;
      for (let A = 0; A < f; A++) {
        const y = s[A];
        if (i === 0 && l === 0) {
          if (y === At) {
            (a.push(s.slice(c, A)), (c = A + 1));
            continue;
          }
          if (y === "/") {
            d = A;
            continue;
          }
        }
        y === "[" ? i++ : y === "]" ? i-- : y === "(" ? l++ : y === ")" && l--;
      }
      const b = a.length === 0 ? s : s.slice(c);
      let p = b,
        g = !1;
      b.endsWith(nt)
        ? ((p = b.slice(0, -1)), (g = !0))
        : b.startsWith(nt) && ((p = b.slice(1)), (g = !0));
      const N = d && d > c ? d - c : void 0;
      return Nt(a, g, p, N);
    };
    if (t) {
      const s = t + At,
        a = n;
      n = (i) =>
        i.startsWith(s) ? a(i.slice(s.length)) : Nt(Yo, !1, i, void 0, !0);
    }
    if (r) {
      const s = n;
      n = (a) => r({ className: a, parseClassName: s });
    }
    return n;
  },
  Uo = (e) => {
    const t = new Map();
    return (
      e.orderSensitiveModifiers.forEach((r, n) => {
        t.set(r, 1e6 + n);
      }),
      (r) => {
        const n = [];
        let s = [];
        for (let a = 0; a < r.length; a++) {
          const i = r[a],
            l = i[0] === "[",
            c = t.has(i);
          l || c
            ? (s.length > 0 && (s.sort(), n.push(...s), (s = [])), n.push(i))
            : s.push(i);
        }
        return (s.length > 0 && (s.sort(), n.push(...s)), n);
      }
    );
  },
  Zo = (e) => ({
    cache: Go(e.cacheSize),
    parseClassName: qo(e),
    sortModifiers: Uo(e),
    ...Oo(e),
  }),
  Bo = /\s+/,
  Jo = (e, t) => {
    const {
        parseClassName: r,
        getClassGroupId: n,
        getConflictingClassGroupIds: s,
        sortModifiers: a,
      } = t,
      i = [],
      l = e.trim().split(Bo);
    let c = "";
    for (let d = l.length - 1; d >= 0; d -= 1) {
      const f = l[d],
        {
          isExternal: b,
          modifiers: p,
          hasImportantModifier: g,
          baseClassName: N,
          maybePostfixModifierPosition: A,
        } = r(f);
      if (b) {
        c = f + (c.length > 0 ? " " + c : c);
        continue;
      }
      let y = !!A,
        S = n(y ? N.substring(0, A) : N);
      if (!S) {
        if (!y) {
          c = f + (c.length > 0 ? " " + c : c);
          continue;
        }
        if (((S = n(N)), !S)) {
          c = f + (c.length > 0 ? " " + c : c);
          continue;
        }
        y = !1;
      }
      const W = p.length === 0 ? "" : p.length === 1 ? p[0] : a(p).join(":"),
        O = g ? W + nt : W,
        j = O + S;
      if (i.indexOf(j) > -1) continue;
      i.push(j);
      const _ = s(S, y);
      for (let z = 0; z < _.length; ++z) {
        const C = _[z];
        i.push(O + C);
      }
      c = f + (c.length > 0 ? " " + c : c);
    }
    return c;
  },
  Xo = (...e) => {
    let t = 0,
      r,
      n,
      s = "";
    for (; t < e.length; )
      (r = e[t++]) && (n = vr(r)) && (s && (s += " "), (s += n));
    return s;
  },
  vr = (e) => {
    if (typeof e == "string") return e;
    let t,
      r = "";
    for (let n = 0; n < e.length; n++)
      e[n] && (t = vr(e[n])) && (r && (r += " "), (r += t));
    return r;
  },
  Ko = (e, ...t) => {
    let r, n, s, a;
    const i = (c) => {
        const d = t.reduce((f, b) => b(f), e());
        return (
          (r = Zo(d)),
          (n = r.cache.get),
          (s = r.cache.set),
          (a = l),
          l(c)
        );
      },
      l = (c) => {
        const d = n(c);
        if (d) return d;
        const f = Jo(c, r);
        return (s(c, f), f);
      };
    return ((a = i), (...c) => a(Xo(...c)));
  },
  Qo = [],
  q = (e) => {
    const t = (r) => r[e] || Qo;
    return ((t.isThemeGetter = !0), t);
  },
  Rr = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  Sr = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  es = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
  ts = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  rs =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  ns = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  os = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  ss =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  oe = (e) => es.test(e),
  V = (e) => !!e && !Number.isNaN(Number(e)),
  se = (e) => !!e && Number.isInteger(Number(e)),
  Je = (e) => e.endsWith("%") && V(e.slice(0, -1)),
  re = (e) => ts.test(e),
  Cr = () => !0,
  as = (e) => rs.test(e) && !ns.test(e),
  pt = () => !1,
  is = (e) => os.test(e),
  ls = (e) => ss.test(e),
  cs = (e) => !M(e) && !P(e),
  us = (e) => ae(e, Tr, pt),
  M = (e) => Rr.test(e),
  le = (e) => ae(e, jr, as),
  It = (e) => ae(e, ys, V),
  ds = (e) => ae(e, Pr, Cr),
  ps = (e) => ae(e, Mr, pt),
  Ot = (e) => ae(e, kr, pt),
  fs = (e) => ae(e, Er, ls),
  Ae = (e) => ae(e, _r, is),
  P = (e) => Sr.test(e),
  Re = (e) => de(e, jr),
  ms = (e) => de(e, Mr),
  Lt = (e) => de(e, kr),
  gs = (e) => de(e, Tr),
  hs = (e) => de(e, Er),
  Ne = (e) => de(e, _r, !0),
  bs = (e) => de(e, Pr, !0),
  ae = (e, t, r) => {
    const n = Rr.exec(e);
    return n ? (n[1] ? t(n[1]) : r(n[2])) : !1;
  },
  de = (e, t, r = !1) => {
    const n = Sr.exec(e);
    return n ? (n[1] ? t(n[1]) : r) : !1;
  },
  kr = (e) => e === "position" || e === "percentage",
  Er = (e) => e === "image" || e === "url",
  Tr = (e) => e === "length" || e === "size" || e === "bg-size",
  jr = (e) => e === "length",
  ys = (e) => e === "number",
  Mr = (e) => e === "family-name",
  Pr = (e) => e === "number" || e === "weight",
  _r = (e) => e === "shadow",
  ws = () => {
    const e = q("color"),
      t = q("font"),
      r = q("text"),
      n = q("font-weight"),
      s = q("tracking"),
      a = q("leading"),
      i = q("breakpoint"),
      l = q("container"),
      c = q("spacing"),
      d = q("radius"),
      f = q("shadow"),
      b = q("inset-shadow"),
      p = q("text-shadow"),
      g = q("drop-shadow"),
      N = q("blur"),
      A = q("perspective"),
      y = q("aspect"),
      S = q("ease"),
      W = q("animate"),
      O = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      j = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      _ = () => [...j(), P, M],
      z = () => ["auto", "hidden", "clip", "visible", "scroll"],
      C = () => ["auto", "contain", "none"],
      T = () => [P, M, c],
      $ = () => [oe, "full", "auto", ...T()],
      X = () => [se, "none", "subgrid", P, M],
      Z = () => ["auto", { span: ["full", se, P, M] }, se, P, M],
      B = () => [se, "auto", P, M],
      ne = () => ["auto", "min", "max", "fr", P, M],
      K = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      Q = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      G = () => ["auto", ...T()],
      U = () => [
        oe,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...T(),
      ],
      ie = () => [
        oe,
        "screen",
        "full",
        "dvw",
        "lvw",
        "svw",
        "min",
        "max",
        "fit",
        ...T(),
      ],
      te = () => [
        oe,
        "screen",
        "full",
        "lh",
        "dvh",
        "lvh",
        "svh",
        "min",
        "max",
        "fit",
        ...T(),
      ],
      L = () => [e, P, M],
      o = () => [...j(), Lt, Ot, { position: [P, M] }],
      u = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      v = () => ["auto", "cover", "contain", gs, us, { size: [P, M] }],
      x = () => [Je, Re, le],
      k = () => ["", "none", "full", d, P, M],
      E = () => ["", V, Re, le],
      I = () => ["solid", "dashed", "dotted", "double"],
      Y = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      D = () => [V, Je, Lt, Ot],
      pe = () => ["", "none", N, P, M],
      je = () => ["none", V, P, M],
      Me = () => ["none", V, P, M],
      $e = () => [V, P, M],
      Pe = () => [oe, "full", ...T()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [re],
        breakpoint: [re],
        color: [Cr],
        container: [re],
        "drop-shadow": [re],
        ease: ["in", "out", "in-out"],
        font: [cs],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [re],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [re],
        shadow: [re],
        spacing: ["px", V],
        text: [re],
        "text-shadow": [re],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", oe, M, P, y] }],
        container: ["container"],
        columns: [{ columns: [V, M, P, l] }],
        "break-after": [{ "break-after": O() }],
        "break-before": [{ "break-before": O() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: _() }],
        overflow: [{ overflow: z() }],
        "overflow-x": [{ "overflow-x": z() }],
        "overflow-y": [{ "overflow-y": z() }],
        overscroll: [{ overscroll: C() }],
        "overscroll-x": [{ "overscroll-x": C() }],
        "overscroll-y": [{ "overscroll-y": C() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: $() }],
        "inset-x": [{ "inset-x": $() }],
        "inset-y": [{ "inset-y": $() }],
        start: [{ "inset-s": $(), start: $() }],
        end: [{ "inset-e": $(), end: $() }],
        "inset-bs": [{ "inset-bs": $() }],
        "inset-be": [{ "inset-be": $() }],
        top: [{ top: $() }],
        right: [{ right: $() }],
        bottom: [{ bottom: $() }],
        left: [{ left: $() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [se, "auto", P, M] }],
        basis: [{ basis: [oe, "full", "auto", l, ...T()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [V, oe, "auto", "initial", "none", M] }],
        grow: [{ grow: ["", V, P, M] }],
        shrink: [{ shrink: ["", V, P, M] }],
        order: [{ order: [se, "first", "last", "none", P, M] }],
        "grid-cols": [{ "grid-cols": X() }],
        "col-start-end": [{ col: Z() }],
        "col-start": [{ "col-start": B() }],
        "col-end": [{ "col-end": B() }],
        "grid-rows": [{ "grid-rows": X() }],
        "row-start-end": [{ row: Z() }],
        "row-start": [{ "row-start": B() }],
        "row-end": [{ "row-end": B() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ne() }],
        "auto-rows": [{ "auto-rows": ne() }],
        gap: [{ gap: T() }],
        "gap-x": [{ "gap-x": T() }],
        "gap-y": [{ "gap-y": T() }],
        "justify-content": [{ justify: [...K(), "normal"] }],
        "justify-items": [{ "justify-items": [...Q(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...Q()] }],
        "align-content": [{ content: ["normal", ...K()] }],
        "align-items": [{ items: [...Q(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...Q(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": K() }],
        "place-items": [{ "place-items": [...Q(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...Q()] }],
        p: [{ p: T() }],
        px: [{ px: T() }],
        py: [{ py: T() }],
        ps: [{ ps: T() }],
        pe: [{ pe: T() }],
        pbs: [{ pbs: T() }],
        pbe: [{ pbe: T() }],
        pt: [{ pt: T() }],
        pr: [{ pr: T() }],
        pb: [{ pb: T() }],
        pl: [{ pl: T() }],
        m: [{ m: G() }],
        mx: [{ mx: G() }],
        my: [{ my: G() }],
        ms: [{ ms: G() }],
        me: [{ me: G() }],
        mbs: [{ mbs: G() }],
        mbe: [{ mbe: G() }],
        mt: [{ mt: G() }],
        mr: [{ mr: G() }],
        mb: [{ mb: G() }],
        ml: [{ ml: G() }],
        "space-x": [{ "space-x": T() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": T() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: U() }],
        "inline-size": [{ inline: ["auto", ...ie()] }],
        "min-inline-size": [{ "min-inline": ["auto", ...ie()] }],
        "max-inline-size": [{ "max-inline": ["none", ...ie()] }],
        "block-size": [{ block: ["auto", ...te()] }],
        "min-block-size": [{ "min-block": ["auto", ...te()] }],
        "max-block-size": [{ "max-block": ["none", ...te()] }],
        w: [{ w: [l, "screen", ...U()] }],
        "min-w": [{ "min-w": [l, "screen", "none", ...U()] }],
        "max-w": [
          { "max-w": [l, "screen", "none", "prose", { screen: [i] }, ...U()] },
        ],
        h: [{ h: ["screen", "lh", ...U()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...U()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...U()] }],
        "font-size": [{ text: ["base", r, Re, le] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [n, bs, ds] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              Je,
              M,
            ],
          },
        ],
        "font-family": [{ font: [ms, ps, t] }],
        "font-features": [{ "font-features": [M] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [s, P, M] }],
        "line-clamp": [{ "line-clamp": [V, "none", P, It] }],
        leading: [{ leading: [a, ...T()] }],
        "list-image": [{ "list-image": ["none", P, M] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", P, M] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: L() }],
        "text-color": [{ text: L() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...I(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [V, "from-font", "auto", P, le] },
        ],
        "text-decoration-color": [{ decoration: L() }],
        "underline-offset": [{ "underline-offset": [V, "auto", P, M] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: T() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              P,
              M,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", P, M] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: o() }],
        "bg-repeat": [{ bg: u() }],
        "bg-size": [{ bg: v() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  se,
                  P,
                  M,
                ],
                radial: ["", P, M],
                conic: [se, P, M],
              },
              hs,
              fs,
            ],
          },
        ],
        "bg-color": [{ bg: L() }],
        "gradient-from-pos": [{ from: x() }],
        "gradient-via-pos": [{ via: x() }],
        "gradient-to-pos": [{ to: x() }],
        "gradient-from": [{ from: L() }],
        "gradient-via": [{ via: L() }],
        "gradient-to": [{ to: L() }],
        rounded: [{ rounded: k() }],
        "rounded-s": [{ "rounded-s": k() }],
        "rounded-e": [{ "rounded-e": k() }],
        "rounded-t": [{ "rounded-t": k() }],
        "rounded-r": [{ "rounded-r": k() }],
        "rounded-b": [{ "rounded-b": k() }],
        "rounded-l": [{ "rounded-l": k() }],
        "rounded-ss": [{ "rounded-ss": k() }],
        "rounded-se": [{ "rounded-se": k() }],
        "rounded-ee": [{ "rounded-ee": k() }],
        "rounded-es": [{ "rounded-es": k() }],
        "rounded-tl": [{ "rounded-tl": k() }],
        "rounded-tr": [{ "rounded-tr": k() }],
        "rounded-br": [{ "rounded-br": k() }],
        "rounded-bl": [{ "rounded-bl": k() }],
        "border-w": [{ border: E() }],
        "border-w-x": [{ "border-x": E() }],
        "border-w-y": [{ "border-y": E() }],
        "border-w-s": [{ "border-s": E() }],
        "border-w-e": [{ "border-e": E() }],
        "border-w-bs": [{ "border-bs": E() }],
        "border-w-be": [{ "border-be": E() }],
        "border-w-t": [{ "border-t": E() }],
        "border-w-r": [{ "border-r": E() }],
        "border-w-b": [{ "border-b": E() }],
        "border-w-l": [{ "border-l": E() }],
        "divide-x": [{ "divide-x": E() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": E() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...I(), "hidden", "none"] }],
        "divide-style": [{ divide: [...I(), "hidden", "none"] }],
        "border-color": [{ border: L() }],
        "border-color-x": [{ "border-x": L() }],
        "border-color-y": [{ "border-y": L() }],
        "border-color-s": [{ "border-s": L() }],
        "border-color-e": [{ "border-e": L() }],
        "border-color-bs": [{ "border-bs": L() }],
        "border-color-be": [{ "border-be": L() }],
        "border-color-t": [{ "border-t": L() }],
        "border-color-r": [{ "border-r": L() }],
        "border-color-b": [{ "border-b": L() }],
        "border-color-l": [{ "border-l": L() }],
        "divide-color": [{ divide: L() }],
        "outline-style": [{ outline: [...I(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [V, P, M] }],
        "outline-w": [{ outline: ["", V, Re, le] }],
        "outline-color": [{ outline: L() }],
        shadow: [{ shadow: ["", "none", f, Ne, Ae] }],
        "shadow-color": [{ shadow: L() }],
        "inset-shadow": [{ "inset-shadow": ["none", b, Ne, Ae] }],
        "inset-shadow-color": [{ "inset-shadow": L() }],
        "ring-w": [{ ring: E() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: L() }],
        "ring-offset-w": [{ "ring-offset": [V, le] }],
        "ring-offset-color": [{ "ring-offset": L() }],
        "inset-ring-w": [{ "inset-ring": E() }],
        "inset-ring-color": [{ "inset-ring": L() }],
        "text-shadow": [{ "text-shadow": ["none", p, Ne, Ae] }],
        "text-shadow-color": [{ "text-shadow": L() }],
        opacity: [{ opacity: [V, P, M] }],
        "mix-blend": [{ "mix-blend": [...Y(), "plus-darker", "plus-lighter"] }],
        "bg-blend": [{ "bg-blend": Y() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [V] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": D() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": D() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": L() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": L() }],
        "mask-image-t-from-pos": [{ "mask-t-from": D() }],
        "mask-image-t-to-pos": [{ "mask-t-to": D() }],
        "mask-image-t-from-color": [{ "mask-t-from": L() }],
        "mask-image-t-to-color": [{ "mask-t-to": L() }],
        "mask-image-r-from-pos": [{ "mask-r-from": D() }],
        "mask-image-r-to-pos": [{ "mask-r-to": D() }],
        "mask-image-r-from-color": [{ "mask-r-from": L() }],
        "mask-image-r-to-color": [{ "mask-r-to": L() }],
        "mask-image-b-from-pos": [{ "mask-b-from": D() }],
        "mask-image-b-to-pos": [{ "mask-b-to": D() }],
        "mask-image-b-from-color": [{ "mask-b-from": L() }],
        "mask-image-b-to-color": [{ "mask-b-to": L() }],
        "mask-image-l-from-pos": [{ "mask-l-from": D() }],
        "mask-image-l-to-pos": [{ "mask-l-to": D() }],
        "mask-image-l-from-color": [{ "mask-l-from": L() }],
        "mask-image-l-to-color": [{ "mask-l-to": L() }],
        "mask-image-x-from-pos": [{ "mask-x-from": D() }],
        "mask-image-x-to-pos": [{ "mask-x-to": D() }],
        "mask-image-x-from-color": [{ "mask-x-from": L() }],
        "mask-image-x-to-color": [{ "mask-x-to": L() }],
        "mask-image-y-from-pos": [{ "mask-y-from": D() }],
        "mask-image-y-to-pos": [{ "mask-y-to": D() }],
        "mask-image-y-from-color": [{ "mask-y-from": L() }],
        "mask-image-y-to-color": [{ "mask-y-to": L() }],
        "mask-image-radial": [{ "mask-radial": [P, M] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": D() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": D() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": L() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": L() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": j() }],
        "mask-image-conic-pos": [{ "mask-conic": [V] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": D() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": D() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": L() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": L() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: o() }],
        "mask-repeat": [{ mask: u() }],
        "mask-size": [{ mask: v() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", P, M] }],
        filter: [{ filter: ["", "none", P, M] }],
        blur: [{ blur: pe() }],
        brightness: [{ brightness: [V, P, M] }],
        contrast: [{ contrast: [V, P, M] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", g, Ne, Ae] }],
        "drop-shadow-color": [{ "drop-shadow": L() }],
        grayscale: [{ grayscale: ["", V, P, M] }],
        "hue-rotate": [{ "hue-rotate": [V, P, M] }],
        invert: [{ invert: ["", V, P, M] }],
        saturate: [{ saturate: [V, P, M] }],
        sepia: [{ sepia: ["", V, P, M] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", P, M] }],
        "backdrop-blur": [{ "backdrop-blur": pe() }],
        "backdrop-brightness": [{ "backdrop-brightness": [V, P, M] }],
        "backdrop-contrast": [{ "backdrop-contrast": [V, P, M] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", V, P, M] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [V, P, M] }],
        "backdrop-invert": [{ "backdrop-invert": ["", V, P, M] }],
        "backdrop-opacity": [{ "backdrop-opacity": [V, P, M] }],
        "backdrop-saturate": [{ "backdrop-saturate": [V, P, M] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", V, P, M] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": T() }],
        "border-spacing-x": [{ "border-spacing-x": T() }],
        "border-spacing-y": [{ "border-spacing-y": T() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              P,
              M,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [V, "initial", P, M] }],
        ease: [{ ease: ["linear", "initial", S, P, M] }],
        delay: [{ delay: [V, P, M] }],
        animate: [{ animate: ["none", W, P, M] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [A, P, M] }],
        "perspective-origin": [{ "perspective-origin": _() }],
        rotate: [{ rotate: je() }],
        "rotate-x": [{ "rotate-x": je() }],
        "rotate-y": [{ "rotate-y": je() }],
        "rotate-z": [{ "rotate-z": je() }],
        scale: [{ scale: Me() }],
        "scale-x": [{ "scale-x": Me() }],
        "scale-y": [{ "scale-y": Me() }],
        "scale-z": [{ "scale-z": Me() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: $e() }],
        "skew-x": [{ "skew-x": $e() }],
        "skew-y": [{ "skew-y": $e() }],
        transform: [{ transform: [P, M, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: _() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: Pe() }],
        "translate-x": [{ "translate-x": Pe() }],
        "translate-y": [{ "translate-y": Pe() }],
        "translate-z": [{ "translate-z": Pe() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: L() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: L() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              P,
              M,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": T() }],
        "scroll-mx": [{ "scroll-mx": T() }],
        "scroll-my": [{ "scroll-my": T() }],
        "scroll-ms": [{ "scroll-ms": T() }],
        "scroll-me": [{ "scroll-me": T() }],
        "scroll-mbs": [{ "scroll-mbs": T() }],
        "scroll-mbe": [{ "scroll-mbe": T() }],
        "scroll-mt": [{ "scroll-mt": T() }],
        "scroll-mr": [{ "scroll-mr": T() }],
        "scroll-mb": [{ "scroll-mb": T() }],
        "scroll-ml": [{ "scroll-ml": T() }],
        "scroll-p": [{ "scroll-p": T() }],
        "scroll-px": [{ "scroll-px": T() }],
        "scroll-py": [{ "scroll-py": T() }],
        "scroll-ps": [{ "scroll-ps": T() }],
        "scroll-pe": [{ "scroll-pe": T() }],
        "scroll-pbs": [{ "scroll-pbs": T() }],
        "scroll-pbe": [{ "scroll-pbe": T() }],
        "scroll-pt": [{ "scroll-pt": T() }],
        "scroll-pr": [{ "scroll-pr": T() }],
        "scroll-pb": [{ "scroll-pb": T() }],
        "scroll-pl": [{ "scroll-pl": T() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", P, M] },
        ],
        fill: [{ fill: ["none", ...L()] }],
        "stroke-w": [{ stroke: [V, Re, le, It] }],
        stroke: [{ stroke: ["none", ...L()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "inset-bs",
          "inset-be",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-bs",
          "border-w-be",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-bs",
          "border-color-be",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mbs",
          "scroll-mbe",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pbs",
          "scroll-pbe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  xs = Ko(ws);
function ee(...e) {
  return xs(_o(e));
}
const Ar = J.forwardRef(function ({ children: t, className: r, style: n }, s) {
  const a = ye(),
    i = be[a.rounded ?? "lg"],
    l = ee(
      "border-2 border-dashed border-gray-300 p-8 text-center transition-colors",
      "hover:border-gray-400 hover:bg-gray-50",
      "focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200",
      i,
      r
    );
  return w.jsx(lr, { ref: s, className: l, style: n, children: t });
});
Ar.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindFilePicker",
  props: {
    children: {
      required: !0,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(state: UseRawFilePickerReturn) => ReactNode",
        signature: {
          arguments: [
            { type: { name: "UseRawFilePickerReturn" }, name: "state" },
          ],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
  },
};
const Nr = J.forwardRef(function ({ children: t, className: r, style: n }, s) {
  const a = ye(),
    i = be[a.rounded ?? "lg"],
    l = ee(
      "border border-gray-200 rounded-t-lg overflow-hidden",
      "divide-y divide-gray-200",
      i,
      r
    );
  return w.jsx(cr, { ref: s, className: l, style: n, children: t });
});
Nr.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindMappingTable",
  props: {
    children: {
      required: !0,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(state: UseRawMappingTableReturn) => ReactNode",
        signature: {
          arguments: [
            { type: { name: "UseRawMappingTableReturn" }, name: "state" },
          ],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
  },
};
const Ir = J.forwardRef(function (
  { rowContext: t, children: r, className: n, style: s },
  a
) {
  const i = ee(
    "flex items-center gap-4 px-4 py-3 bg-white hover:bg-gray-50",
    "min-w-0",
    n
  );
  return w.jsx(ur, {
    ref: a,
    rowContext: t,
    className: i,
    style: s,
    children: r,
  });
});
Ir.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindMappingRow",
  props: {
    rowContext: {
      required: !0,
      tsType: { name: "RawMappingRowContext" },
      description: "",
    },
    children: {
      required: !0,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(state: UseRawMappingRowReturn) => ReactNode",
        signature: {
          arguments: [
            { type: { name: "UseRawMappingRowReturn" }, name: "state" },
          ],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
  },
};
const Or = J.forwardRef(function (
  { columnContext: t, children: r, className: n, style: s },
  a
) {
  const i = ye(),
    l = be[i.rounded ?? "lg"],
    c = ee(
      "inline-flex items-center px-2 py-0.5 text-xs font-medium",
      "bg-blue-100 text-blue-800",
      l,
      n
    );
  return w.jsx(dr, {
    ref: a,
    columnContext: t,
    className: c,
    style: s,
    children: r,
  });
});
Or.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindMappingSuggest",
  props: {
    columnContext: {
      required: !0,
      tsType: { name: "RawMappingSuggestContext" },
      description: "",
    },
    children: {
      required: !0,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(state: UseRawMappingSuggestReturn) => ReactNode",
        signature: {
          arguments: [
            { type: { name: "UseRawMappingSuggestReturn" }, name: "state" },
          ],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
  },
};
const Lr = J.forwardRef(function ({ children: t, className: r, style: n }, s) {
  const a = ee("inline-flex", r);
  return w.jsx(pr, { ref: s, className: a, style: n, children: t });
});
Lr.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindImportAction",
  props: {
    children: {
      required: !0,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(state: UseRawImportActionReturn) => ReactNode",
        signature: {
          arguments: [
            { type: { name: "UseRawImportActionReturn" }, name: "state" },
          ],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
  },
};
const zr = J.forwardRef(function (
  { children: t, className: r, style: n, onProgress: s },
  a
) {
  const i = ye(),
    l = be[i.rounded ?? "lg"],
    c = ee("w-full bg-gray-200 overflow-hidden", l, r);
  return w.jsx(fr, {
    ref: a,
    className: c,
    style: n,
    onProgress: s,
    children: t,
  });
});
zr.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindProgressDisplay",
  props: {
    children: {
      required: !0,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(state: UseRawProgressReturn) => ReactNode",
        signature: {
          arguments: [
            { type: { name: "UseRawProgressReturn" }, name: "state" },
          ],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
    onProgress: {
      required: !1,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(detail: { globalPercent?: number }) => void",
        signature: {
          arguments: [
            {
              type: {
                name: "signature",
                type: "object",
                raw: "{ globalPercent?: number }",
                signature: {
                  properties: [
                    {
                      key: "globalPercent",
                      value: { name: "number", required: !1 },
                    },
                  ],
                },
              },
              name: "detail",
            },
          ],
          return: { name: "void" },
        },
      },
      description: "",
    },
  },
};
const Dr = J.forwardRef(function ({ children: t, className: r, style: n }, s) {
  const a = ee("text-sm text-gray-600", r);
  return w.jsx(mr, { ref: s, className: a, style: n, children: t });
});
Dr.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindStatusIndicator",
  props: {
    children: {
      required: !0,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(state: UseRawStatusReturn) => ReactNode",
        signature: {
          arguments: [{ type: { name: "UseRawStatusReturn" }, name: "state" }],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
  },
};
const Fr = J.forwardRef(function (
  { children: t, className: r, style: n, disabled: s, "aria-label": a },
  i
) {
  const l = ye(),
    c = be[l.rounded ?? "lg"],
    d = l.colors?.secondary ?? "bg-gray-200 text-gray-800 hover:bg-gray-300",
    f = ee(
      "px-4 py-2 font-medium transition-colors",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      d,
      c,
      r
    );
  return w.jsx(gr, {
    ref: i,
    className: f,
    style: n,
    disabled: s,
    "aria-label": a,
    children: t,
  });
});
Fr.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindAbortButton",
  props: {
    children: { required: !1, tsType: { name: "ReactNode" }, description: "" },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
    disabled: { required: !1, tsType: { name: "boolean" }, description: "" },
    "aria-label": { required: !1, tsType: { name: "string" }, description: "" },
  },
};
function ft({
  children: e = "Choose another file",
  "aria-label": t = "Cancel and choose another file",
}) {
  const { abort: r } = lt();
  return w.jsx("button", {
    type: "button",
    onClick: r,
    "aria-label": t,
    className:
      "px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300",
    children: e,
  });
}
function ot() {
  return w.jsx(Ar, {
    children: (e) =>
      w.jsx("span", {
        className: "text-gray-600",
        children: e.isDragging ? "Drop file here" : "Click or drop file here",
      }),
  });
}
function vs() {
  return w.jsx(Nr, {
    children: (e) =>
      e.rows.map((t) =>
        w.jsx(
          Ir,
          {
            rowContext: t,
            children: (r) =>
              w.jsxs(w.Fragment, {
                children: [
                  w.jsx("span", {
                    className:
                      "flex-1 min-w-0 truncate font-medium text-gray-900",
                    children: r.headerOriginal,
                  }),
                  w.jsx(Or, {
                    columnContext: {
                      fileHeader: t.headerOriginal,
                      columnIndex: t.columnIndex,
                    },
                    children: (n) =>
                      n.suggestedFieldId != null
                        ? w.jsxs("span", {
                            children: [
                              n.suggestedFieldLabel,
                              " (",
                              n.matchScore,
                              "%)",
                            ],
                          })
                        : null,
                  }),
                  w.jsxs("select", {
                    value: r.value ?? "",
                    onChange: (n) => r.onChange(n.target.value),
                    "aria-label": `Map ${r.headerOriginal}`,
                    className:
                      "min-w-[140px] px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                    children: [
                      w.jsx("option", { value: "", children: "—" }),
                      r.options.map((n) =>
                        w.jsx(
                          "option",
                          {
                            value: n.id,
                            disabled: n.disabled,
                            children: n.label,
                          },
                          n.id
                        )
                      ),
                    ],
                  }),
                ],
              }),
          },
          t.columnIndex
        )
      ),
  });
}
function Rs() {
  const e = ye(),
    t = e.colors?.primary ?? "bg-blue-600 text-white hover:bg-blue-700",
    r = be[e.rounded ?? "lg"];
  return w.jsxs("div", {
    className: "space-y-4",
    children: [
      w.jsx(vs, {}),
      w.jsxs("div", {
        className: "flex items-center gap-3",
        role: "group",
        children: [
          w.jsx(Lr, {
            children: (n) =>
              w.jsx("button", {
                type: "button",
                disabled: n.disabled,
                onClick: n.runImport,
                "aria-label": "Run import",
                className: ee(
                  "px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                  t,
                  r
                ),
                children: "Import",
              }),
          }),
          w.jsx(ft, { children: "Choose another file" }),
        ],
      }),
    ],
  });
}
function Ss() {
  return w.jsxs("div", {
    className: "space-y-4",
    children: [
      w.jsx(zr, {
        children: (e) => {
          const t = e.progressRef?.current?.globalPercent ?? 0;
          return w.jsx("div", {
            className: "h-2 bg-gray-200 rounded-full overflow-hidden",
            children: w.jsx("div", {
              className: "h-full bg-blue-600 transition-all duration-300",
              style: { width: `${t}%` },
            }),
          });
        },
      }),
      w.jsx(Dr, { children: (e) => w.jsx("span", { children: e.status }) }),
      w.jsx(Fr, {}),
    ],
  });
}
function Cs({ mappingErrorDetail: e }) {
  return e?.code === "TOO_MANY_MISMATCHES"
    ? w.jsxs("div", {
        className:
          "p-4 rounded-lg bg-red-50 border border-red-200 text-red-800",
        role: "alert",
        children: [
          w.jsxs("p", {
            children: [
              "Too many column mismatches (",
              e.mismatchCount,
              "). Maximum allowed:",
              " ",
              e.maxAllowed,
              ".",
            ],
          }),
          w.jsx(ft, { children: "Choose another file" }),
        ],
      })
    : w.jsx(ot, {});
}
const ks = J.forwardRef(function (
  {
    theme: t,
    className: r,
    style: n,
    renderIdle: s,
    renderMapping: a,
    renderProcess: i,
    renderResult: l,
    renderError: c,
    submitLabel: d,
    cellErrorPlacement: f = "inline",
  },
  b
) {
  const p = J.useContext(Ee),
    { convert: g, convertResult: N, convertedSheet: A } = Se(),
    { view: y, mappingErrorDetail: S, status: W } = it();
  J.useEffect(() => {
    A == null && N == null && g({ fuzzyHeaders: p?.fuzzyMatch ?? !0 });
  }, [g, A, N, p?.fuzzyMatch, W]);
  let O;
  switch (y) {
    case "idle":
      O = s ? s() : w.jsx(ot, {});
      break;
    case "mapping":
      O = a ? a() : w.jsx(Rs, {});
      break;
    case "process":
      O = i ? i() : w.jsx(Ss, {});
      break;
    case "result":
      O = l ? l() : w.jsx(Es, { submitLabel: d, cellErrorPlacement: f });
      break;
    case "error":
      O = c
        ? c({ mappingErrorDetail: S })
        : w.jsx(Cs, { mappingErrorDetail: S });
      break;
    default:
      O = s ? s() : w.jsx(ot, {});
  }
  const j = t ? w.jsx(ut, { theme: t, children: O }) : O;
  return w.jsx("div", {
    ref: b,
    className: ee("space-y-4", r),
    style: n,
    "data-ris-ui": "tailwind-importer-workflow",
    children: j,
  });
});
function Es({ submitLabel: e, cellErrorPlacement: t }) {
  return w.jsxs(or, {
    children: [
      w.jsx(Ts, { submitLabel: e }),
      w.jsx(Qt, { children: w.jsx(js, { cellErrorPlacement: t }) }),
      w.jsx(_s, {}),
    ],
  });
}
function Ts({ submitLabel: e } = {}) {
  const t = sr(),
    r = ar(),
    { isSubmitted: n, markSubmitted: s, canSubmit: a } = We();
  return w.jsxs("div", {
    className: "flex flex-wrap items-center gap-2 py-2",
    role: "toolbar",
    children: [
      n
        ? w.jsx("span", {
            className: "text-sm text-green-600",
            role: "status",
            children: "Submitted. You can download the file below.",
          })
        : null,
      w.jsx(ft, { "aria-label": "Import another file", children: "New file" }),
      w.jsx("button", {
        type: "button",
        onClick: () =>
          t.setFilterMode(t.filterMode === "all" ? "errors-only" : "all"),
        "aria-pressed": t.filterMode === "errors-only",
        className:
          "px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300",
        children: t.filterMode === "all" ? "All" : "Errors only",
      }),
      w.jsx("button", {
        type: "button",
        onClick: () => r.downloadCSV?.(),
        className:
          "px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300",
        children: "Export CSV",
      }),
      w.jsx("button", {
        type: "button",
        onClick: () => r.downloadJSON?.(),
        className:
          "px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300",
        children: "Export JSON",
      }),
      n
        ? null
        : w.jsx("button", {
            type: "button",
            disabled: !a,
            onClick: () => s(),
            className:
              "px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50",
            "aria-label": typeof e == "string" ? e : "Submit",
            children: e ?? "Submit",
          }),
    ],
  });
}
function js({ cellErrorPlacement: e }) {
  const { headers: t } = er(),
    { visibleSheetIndices: r } = He(),
    { canRemoveRow: n } = Ve();
  return w.jsxs("table", {
    className: "min-w-full border-collapse border border-gray-200",
    role: "grid",
    children: [
      w.jsx("thead", {
        children: w.jsxs("tr", {
          className: "bg-gray-100",
          children: [
            t.map((s) =>
              w.jsx(
                "th",
                {
                  scope: "col",
                  role: "columnheader",
                  className:
                    "px-4 py-2 text-left text-sm font-medium text-gray-900 border-b border-gray-200",
                  children: s.label,
                },
                s.id
              )
            ),
            n
              ? w.jsx("th", {
                  scope: "col",
                  role: "columnheader",
                  className:
                    "px-4 py-2 text-left text-sm font-medium text-gray-900 border-b border-gray-200",
                  children: "Actions",
                })
              : null,
          ],
        }),
      }),
      w.jsx("tbody", {
        children: r.map((s) =>
          w.jsx(
            Ms,
            {
              index: s,
              headerIds: t.map((a) => a.id),
              showRemoveAction: n,
              cellErrorPlacement: e,
            },
            s
          )
        ),
      }),
    ],
  });
}
function Ms({
  index: e,
  headerIds: t,
  showRemoveAction: r,
  cellErrorPlacement: n = "inline",
}) {
  const s = tr({ index: e }),
    { removeRow: a, canRemoveRow: i } = Ve(),
    { isSubmitted: l } = We(),
    c = r && i && !l;
  return w.jsxs(
    "tr",
    {
      ...s.getRowProps(),
      className: "border-b border-gray-200 hover:bg-gray-50",
      children: [
        t.map((d) =>
          w.jsx(Ps, { rowIndex: e, fieldId: d, cellErrorPlacement: n }, d)
        ),
        c
          ? w.jsx("td", {
              role: "gridcell",
              className: "px-4 py-2",
              children: w.jsx("button", {
                type: "button",
                onClick: () => a(e),
                "aria-label": `Remove row ${e + 1}`,
                className: "text-sm text-red-600 hover:text-red-800",
                children: "Remove row",
              }),
            })
          : null,
      ],
    },
    e
  );
}
function Ps({ rowIndex: e, fieldId: t, cellErrorPlacement: r = "inline" }) {
  const n = rr({ rowIndex: e, fieldId: t }),
    s = n.errors?.[0],
    a = nr({ error: s ?? null, translateError: void 0 }),
    i = r !== "none" && a.message,
    l =
      i &&
      w.jsx("span", {
        ...n.getErrorProps(),
        className: "text-xs text-red-600",
        children: a.message,
      });
  return w.jsx("td", {
    ...n.getCellProps(),
    className: "px-4 py-2 text-sm",
    children:
      r === "below"
        ? w.jsxs(w.Fragment, {
            children: [
              w.jsx("div", {
                children: n.isEditing
                  ? w.jsx("input", {
                      ...n.getEditInputProps(),
                      className:
                        "w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500",
                    })
                  : w.jsx("span", { children: String(n.value ?? "") }),
              }),
              i ? w.jsx("div", { children: l }) : null,
            ],
          })
        : w.jsxs(w.Fragment, {
            children: [
              n.isEditing
                ? w.jsx("input", {
                    ...n.getEditInputProps(),
                    className:
                      "w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500",
                  })
                : w.jsx("span", { children: String(n.value ?? "") }),
              r === "inline" && l,
            ],
          }),
  });
}
function _s() {
  const e = He(),
    t = ir();
  return w.jsxs("div", {
    className: "flex flex-wrap items-center justify-between gap-2 py-4",
    role: "contentinfo",
    children: [
      w.jsxs("div", {
        className: "flex items-center gap-2",
        children: [
          w.jsx("button", {
            type: "button",
            disabled: e.page <= 1,
            onClick: () => e.setPage(e.page - 1),
            "aria-label": "Previous page",
            className:
              "px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50",
            children: "Previous",
          }),
          w.jsxs("span", {
            className: "text-sm text-gray-600",
            children: [
              "Page ",
              e.page,
              " of ",
              Math.max(1, Math.ceil(e.totalRows / e.pageSize)),
            ],
          }),
          w.jsx("button", {
            type: "button",
            disabled: e.page >= Math.ceil(e.totalRows / e.pageSize),
            onClick: () => e.setPage(e.page + 1),
            "aria-label": "Next page",
            className:
              "px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50",
            children: "Next",
          }),
        ],
      }),
      t.hasRecoverableSession
        ? w.jsxs("div", {
            className: "flex gap-2",
            children: [
              w.jsx("button", {
                type: "button",
                onClick: t.recoverSession,
                className:
                  "px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-800",
                children: "Recover session",
              }),
              w.jsx("button", {
                type: "button",
                onClick: t.clearSession,
                className:
                  "px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800",
                children: "Clear",
              }),
            ],
          })
        : null,
    ],
  });
}
ks.__docgenInfo = {
  description: "",
  methods: [],
  displayName: "TailwindImporterWorkflow",
  props: {
    theme: {
      required: !1,
      tsType: {
        name: "Partial",
        elements: [{ name: "ImporterTheme" }],
        raw: "Partial<ImporterTheme>",
      },
      description:
        "Theme (rounded, colors) propagated to all Tailwind children",
    },
    className: { required: !1, tsType: { name: "string" }, description: "" },
    style: {
      required: !1,
      tsType: { name: "ReactCSSProperties", raw: "React.CSSProperties" },
      description: "",
    },
    renderIdle: {
      required: !1,
      tsType: {
        name: "signature",
        type: "function",
        raw: "() => ReactNode",
        signature: { arguments: [], return: { name: "ReactNode" } },
      },
      description: "",
    },
    renderMapping: {
      required: !1,
      tsType: {
        name: "signature",
        type: "function",
        raw: "() => ReactNode",
        signature: { arguments: [], return: { name: "ReactNode" } },
      },
      description: "",
    },
    renderProcess: {
      required: !1,
      tsType: {
        name: "signature",
        type: "function",
        raw: "() => ReactNode",
        signature: { arguments: [], return: { name: "ReactNode" } },
      },
      description: "",
    },
    renderResult: {
      required: !1,
      tsType: {
        name: "signature",
        type: "function",
        raw: "() => ReactNode",
        signature: { arguments: [], return: { name: "ReactNode" } },
      },
      description: "",
    },
    renderError: {
      required: !1,
      tsType: {
        name: "signature",
        type: "function",
        raw: "(options: TailwindImporterWorkflowErrorOptions) => ReactNode",
        signature: {
          arguments: [
            {
              type: { name: "TailwindImporterWorkflowErrorOptions" },
              name: "options",
            },
          ],
          return: { name: "ReactNode" },
        },
      },
      description: "",
    },
    submitLabel: {
      required: !1,
      tsType: { name: "ReactNode" },
      description: "",
    },
    cellErrorPlacement: {
      required: !1,
      tsType: {
        name: "union",
        raw: '"inline" | "below" | "none"',
        elements: [
          { name: "literal", value: '"inline"' },
          { name: "literal", value: '"below"' },
          { name: "literal", value: '"none"' },
        ],
      },
      description: "",
      defaultValue: { value: '"inline"', computed: !1 },
    },
  },
};
export {
  be as R,
  Fr as T,
  Po as a,
  zr as b,
  Dr as c,
  Ar as d,
  Lr as e,
  Nr as f,
  Ir as g,
  Or as h,
  ks as i,
  it as j,
  at as k,
  ye as u,
};
