var BKYCode = (() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => {
    __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    return value;
  };
  var __accessCheck = (obj, member, msg) => {
    if (!member.has(obj))
      throw TypeError("Cannot " + msg);
  };
  var __privateGet = (obj, member, getter) => {
    __accessCheck(obj, member, "read from private field");
    return getter ? getter.call(obj) : member.get(obj);
  };
  var __privateAdd = (obj, member, value) => {
    if (member.has(obj))
      throw TypeError("Cannot add the same private member more than once");
    member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  };
  var __privateSet = (obj, member, value, setter) => {
    __accessCheck(obj, member, "write to private field");
    setter ? setter.call(obj, value) : member.set(obj, value);
    return value;
  };
  var __privateMethod = (obj, member, method) => {
    __accessCheck(obj, member, "access private method");
    return method;
  };

  // <stdin>
  (() => {
    var _J2, _Q2, Q_fn, _Z2, _J3, _J4, _Q3, _Z3, _K2, _H2, _$2, _W2, _L, L_fn, _U2, U_fn, _Y, Y_fn, _X2, X_fn, _R, R_fn, _G2, G_fn, _q2, q_fn, _B2, B_fn, _N, N_fn, _j, j_fn, _F, F_fn, _z, z_fn, _J5, _Q4, Q_fn2, _Z4, Z_set, _K3, K_set, _H3, H_set, _$3, $_set, _J6, _Q5, _Z5, _K4, _J7, _Q6, _Z6, _K5, K_fn;
    var _B = Object.create;
    var {
      getPrototypeOf: vB,
      defineProperty: cZ,
      getOwnPropertyNames: IH,
      getOwnPropertyDescriptor: uB
    } = Object, PH = Object.prototype.hasOwnProperty;
    var gB = (Q, J, Z) => {
      Z = Q != null ? _B(vB(Q)) : {};
      let K = J || !Q || !Q.__esModule ? cZ(Z, "default", { value: Q, enumerable: true }) : Z;
      for (let $ of IH(Q))
        if (!PH.call(K, $))
          cZ(K, $, { get: () => Q[$], enumerable: true });
      return K;
    }, kH = /* @__PURE__ */ new WeakMap(), dB = (Q) => {
      var J = kH.get(Q), Z;
      if (J)
        return J;
      if (J = cZ({}, "__esModule", { value: true }), Q && typeof Q === "object" || typeof Q === "function")
        IH(Q).map(
          (K) => !PH.call(J, K) && cZ(J, K, {
            get: () => Q[K],
            enumerable: !(Z = uB(Q, K)) || Z.enumerable
          })
        );
      return kH.set(Q, J), J;
    }, wH = (Q, J) => () => (J || Q((J = { exports: {} }).exports, J), J.exports);
    var W0 = (Q, J) => {
      for (var Z in J)
        cZ(Q, Z, {
          get: J[Z],
          enumerable: true,
          configurable: true,
          set: (K) => J[Z] = () => K
        });
    };
    var g9 = (Q, J) => () => (Q && (J = Q(Q = 0)), J);
    function TJ(Q) {
      if (Q === void 0)
        throw ReferenceError(
          "this hasn't been initialised - super() hasn't been called"
        );
      return Q;
    }
    function mH(Q, J) {
      Q.prototype = Object.create(J.prototype), Q.prototype.constructor = Q, Q.__proto__ = J;
    }
    var f9, $Z, uQ, B9, b0, r9 = 1e8, I0, PQ, rB, aB = 0, pH, tB, eB, t0 = function(J) {
      return typeof J === "string";
    }, v0 = function(J) {
      return typeof J === "function";
    }, bJ = function(J) {
      return typeof J === "number";
    }, GK = function(J) {
      return typeof J > "u";
    }, VJ = function(J) {
      return typeof J === "object";
    }, x9 = function(J) {
      return J !== false;
    }, gQ = function() {
      return typeof window < "u";
    }, a1 = function(J) {
      return v0(J) || t0(J);
    }, cH, R9, wQ, dQ, C8, MQ, mQ, lH, JW, f0, jJ, TQ, pQ, m9, ZK, oH, iH = function(J) {
      return (ZK = HZ(J, m9)) && N9;
    }, qK = function(J, Z) {
      return console.warn(
        "Invalid property",
        J,
        "set to",
        Z,
        "Missing plugin? gsap.registerPlugin()"
      );
    }, rZ = function(J, Z) {
      return !Z && console.warn(J);
    }, sH = function(J, Z) {
      return J && (m9[J] = Z) && ZK && (ZK[J] = Z) || m9;
    }, aZ = function() {
      return 0;
    }, ZW, t1, KW, cQ, Z8, SQ, nH, S9, OQ, hH = 30, e1, lQ = "", oQ = function(J) {
      var Z = J[0], K, $;
      if (VJ(Z) || v0(Z) || (J = [J]), !(K = (Z._gsap || {}).harness)) {
        $ = e1.length;
        while ($-- && !e1[$].targetTest(Z))
          ;
        K = e1[$];
      }
      $ = J.length;
      while ($--)
        J[$] && (J[$]._gsap || (J[$]._gsap = new rQ(J[$], K))) || J.splice($, 1);
      return J;
    }, K8 = function(J) {
      return J._gsap || oQ(a9(J))[0]._gsap;
    }, iQ = function(J, Z, K) {
      return (K = J[Z]) && v0(K) ? J[Z]() : GK(K) && J.getAttribute && J.getAttribute(Z) || K;
    }, O9 = function(J, Z) {
      return (J = J.split(",")).forEach(Z) || J;
    }, u0 = function(J) {
      return Math.round(J * 1e5) / 1e5 || 0;
    }, s0 = function(J) {
      return Math.round(J * 1e7) / 1e7 || 0;
    }, k8 = function(J, Z) {
      var K = Z.charAt(0), $ = parseFloat(Z.substr(2));
      return J = parseFloat(J), K === "+" ? J + $ : K === "-" ? J - $ : K === "*" ? J * $ : J / $;
    }, QW = function(J, Z) {
      var K = Z.length, $ = 0;
      for (; J.indexOf(Z[$]) < 0 && ++$ < K; )
        ;
      return $ < K;
    }, KK = function() {
      var J = Z8.length, Z = Z8.slice(0), K, $;
      SQ = {}, Z8.length = 0;
      for (K = 0; K < J; K++)
        $ = Z[K], $ && $._lazy && ($.render($._lazy[0], $._lazy[1], true)._lazy = 0);
    }, sQ = function(J) {
      return !!(J._initted || J._startAt || J.add);
    }, rH = function(J, Z, K, $) {
      Z8.length && !B9 && KK(), J.render(Z, K, $ || !!(B9 && Z < 0 && sQ(J))), Z8.length && !B9 && KK();
    }, aH = function(J) {
      var Z = parseFloat(J);
      return (Z || Z === 0) && (J + "").match(lH).length < 2 ? Z : t0(J) ? J.trim() : J;
    }, tH = function(J) {
      return J;
    }, h9 = function(J, Z) {
      for (var K in Z)
        K in J || (J[K] = Z[K]);
      return J;
    }, $W = function(J) {
      return function(Z, K) {
        for (var $ in K)
          $ in Z || $ === "duration" && J || $ === "ease" || (Z[$] = K[$]);
      };
    }, HZ = function(J, Z) {
      for (var K in Z)
        J[K] = Z[K];
      return J;
    }, yH = function Q(J, Z) {
      for (var K in Z)
        K !== "__proto__" && K !== "constructor" && K !== "prototype" && (J[K] = VJ(Z[K]) ? Q(J[K] || (J[K] = {}), Z[K]) : Z[K]);
      return J;
    }, QK = function(J, Z) {
      var K = {}, $;
      for ($ in J)
        $ in Z || (K[$] = J[$]);
      return K;
    }, iZ = function(J) {
      var Z = J.parent || f0, K = J.keyframes ? $W(R9(J.keyframes)) : h9;
      if (x9(J.inherit))
        while (Z)
          K(J, Z.vars.defaults), Z = Z.parent || Z._dp;
      return J;
    }, HW = function(J, Z) {
      var K = J.length, $ = K === Z.length;
      while ($ && K-- && J[K] === Z[K])
        ;
      return K < 0;
    }, eH = function(J, Z, K, $, H) {
      if (K === void 0)
        K = "_first";
      if ($ === void 0)
        $ = "_last";
      var G = J[$], q;
      if (H) {
        q = Z[H];
        while (G && G[H] > q)
          G = G._prev;
      }
      if (G)
        Z._next = G._next, G._next = Z;
      else
        Z._next = J[K], J[K] = Z;
      if (Z._next)
        Z._next._prev = Z;
      else
        J[$] = Z;
      return Z._prev = G, Z.parent = Z._dp = J, Z;
    }, J1 = function(J, Z, K, $) {
      if (K === void 0)
        K = "_first";
      if ($ === void 0)
        $ = "_last";
      var { _prev: H, _next: G } = Z;
      if (H)
        H._next = G;
      else if (J[K] === Z)
        J[K] = G;
      if (G)
        G._prev = H;
      else if (J[$] === Z)
        J[$] = H;
      Z._next = Z._prev = Z.parent = null;
    }, Q8 = function(J, Z) {
      J.parent && (!Z || J.parent.autoRemoveChildren) && J.parent.remove && J.parent.remove(J), J._act = 0;
    }, O8 = function(J, Z) {
      if (J && (!Z || Z._end > J._dur || Z._start < 0)) {
        var K = J;
        while (K)
          K._dirty = 1, K = K.parent;
      }
      return J;
    }, GW = function(J) {
      var Z = J.parent;
      while (Z && Z.parent)
        Z._dirty = 1, Z.totalDuration(), Z = Z.parent;
      return J;
    }, bQ = function(J, Z, K, $) {
      return J._startAt && (B9 ? J._startAt.revert(t1) : J.vars.immediateRender && !J.vars.autoRevert || J._startAt.render(Z, true, $));
    }, qW = function Q(J) {
      return !J || J._ts && Q(J.parent);
    }, _H = function(J) {
      return J._repeat ? GZ(J._tTime, J = J.duration() + J._rDelay) * J : 0;
    }, GZ = function(J, Z) {
      var K = Math.floor(J = s0(J / Z));
      return J && K === J ? K - 1 : K;
    }, $K = function(J, Z) {
      return (J - Z._start) * Z._ts + (Z._ts >= 0 ? 0 : Z._dirty ? Z.totalDuration() : Z._tDur);
    }, BK = function(J) {
      return J._end = s0(
        J._start + (J._tDur / Math.abs(J._ts || J._rts || I0) || 0)
      );
    }, WK = function(J, Z) {
      var K = J._dp;
      if (K && K.smoothChildTiming && J._ts)
        J._start = s0(
          K._time - (J._ts > 0 ? Z / J._ts : ((J._dirty ? J.totalDuration() : J._tDur) - Z) / -J._ts)
        ), BK(J), K._dirty || O8(K, J);
      return J;
    }, JG = function(J, Z) {
      var K;
      if (Z._time || !Z._dur && Z._initted || Z._start < J._time && (Z._dur || !Z.add)) {
        if (K = $K(J.rawTime(), Z), !Z._dur || Z1(0, Z.totalDuration(), K) - Z._tTime > I0)
          Z.render(K, true);
      }
      if (O8(J, Z)._dp && J._initted && J._time >= J._dur && J._ts) {
        if (J._dur < J.duration()) {
          K = J;
          while (K._dp)
            K.rawTime() >= 0 && K.totalTime(K._tTime), K = K._dp;
        }
        J._zTime = -I0;
      }
    }, FJ = function(J, Z, K, $) {
      return Z.parent && Q8(Z), Z._start = s0(
        (bJ(K) ? K : K || J !== f0 ? n9(J, K, Z) : J._time) + Z._delay
      ), Z._end = s0(
        Z._start + (Z.totalDuration() / Math.abs(Z.timeScale()) || 0)
      ), eH(J, Z, "_first", "_last", J._sort ? "_start" : 0), xQ(Z) || (J._recent = Z), $ || JG(J, Z), J._ts < 0 && WK(J, J._tTime), J;
    }, ZG = function(J, Z) {
      return (m9.ScrollTrigger || qK("scrollTrigger", Z)) && m9.ScrollTrigger.create(Z, J);
    }, KG = function(J, Z, K, $, H) {
      if (eQ(J, Z, H), !J._initted)
        return 1;
      if (!K && J._pt && !B9 && (J._dur && J.vars.lazy !== false || !J._dur && J.vars.lazy) && nH !== b9.frame)
        return Z8.push(J), J._lazy = [H, $], 1;
    }, BW = function Q(J) {
      var Z = J.parent;
      return Z && Z._ts && Z._initted && !Z._lock && (Z.rawTime() < 0 || Q(Z));
    }, xQ = function(J) {
      var Z = J.data;
      return Z === "isFromStart" || Z === "isStart";
    }, WW = function(J, Z, K, $) {
      var H = J.ratio, G = Z < 0 || !Z && (!J._start && BW(J) && !(!J._initted && xQ(J)) || (J._ts < 0 || J._dp._ts < 0) && !xQ(J)) ? 0 : 1, q = J._rDelay, B = 0, W, U, X;
      if (q && J._repeat) {
        if (B = Z1(0, J._tDur, Z), U = GZ(B, q), J._yoyo && U & 1 && (G = 1 - G), U !== GZ(J._tTime, q))
          H = 1 - G, J.vars.repeatRefresh && J._initted && J.invalidate();
      }
      if (G !== H || B9 || $ || J._zTime === I0 || !Z && J._zTime) {
        if (!J._initted && KG(J, Z, $, K, B))
          return;
        X = J._zTime, J._zTime = Z || (K ? I0 : 0), K || (K = Z && !X), J.ratio = G, J._from && (G = 1 - G), J._time = 0, J._tTime = B, W = J._pt;
        while (W)
          W.r(G, W.d), W = W._next;
        if (Z < 0 && bQ(J, Z, K, true), J._onUpdate && !K && d9(J, "onUpdate"), B && J._repeat && !K && J.parent && d9(J, "onRepeat"), (Z >= J._tDur || Z < 0) && J.ratio === G) {
          if (G && Q8(J, 1), !K && !B9)
            d9(J, G ? "onComplete" : "onReverseComplete", true), J._prom && J._prom();
        }
      } else if (!J._zTime)
        J._zTime = Z;
    }, UW = function(J, Z, K) {
      var $;
      if (K > Z) {
        $ = J._first;
        while ($ && $._start <= K) {
          if ($.data === "isPause" && $._start > Z)
            return $;
          $ = $._next;
        }
      } else {
        $ = J._last;
        while ($ && $._start >= K) {
          if ($.data === "isPause" && $._start < Z)
            return $;
          $ = $._prev;
        }
      }
    }, qZ = function(J, Z, K, $) {
      var H = J._repeat, G = s0(Z) || 0, q = J._tTime / J._tDur;
      return q && !$ && (J._time *= G / J._dur), J._dur = G, J._tDur = !H ? G : H < 0 ? 1e10 : s0(G * (H + 1) + J._rDelay * H), q > 0 && !$ && WK(J, J._tTime = J._tDur * q), J.parent && BK(J), K || O8(J.parent, J), J;
    }, vH = function(J) {
      return J instanceof q9 ? O8(J) : qZ(J, J._dur);
    }, XW, n9 = function Q(J, Z, K) {
      var $ = J.labels, H = J._recent || XW, G = J.duration() >= r9 ? H.endTime(false) : J._dur, q, B, W;
      if (t0(Z) && (isNaN(Z) || Z in $)) {
        if (B = Z.charAt(0), W = Z.substr(-1) === "%", q = Z.indexOf("="), B === "<" || B === ">")
          return q >= 0 && (Z = Z.replace(/=/, "")), (B === "<" ? H._start : H.endTime(H._repeat >= 0)) + (parseFloat(Z.substr(1)) || 0) * (W ? (q < 0 ? H : K).totalDuration() / 100 : 1);
        if (q < 0)
          return Z in $ || ($[Z] = G), $[Z];
        if (B = parseFloat(Z.charAt(q - 1) + Z.substr(q + 1)), W && K)
          B = B / 100 * (R9(K) ? K[0] : K).totalDuration();
        return q > 1 ? Q(J, Z.substr(0, q - 1), K) + B : G + B;
      }
      return Z == null ? G : +Z;
    }, sZ = function(J, Z, K) {
      var $ = bJ(Z[1]), H = ($ ? 2 : 1) + (J < 2 ? 0 : 1), G = Z[H], q, B;
      if ($ && (G.duration = Z[1]), G.parent = K, J) {
        q = G, B = K;
        while (B && !("immediateRender" in q))
          q = B.vars.defaults || {}, B = x9(B.vars.inherit) && B.parent;
        G.immediateRender = x9(q.immediateRender), J < 2 ? G.runBackwards = 1 : G.startAt = Z[H - 1];
      }
      return new p0(Z[0], G, Z[H + 1]);
    }, $8 = function(J, Z) {
      return J || J === 0 ? Z(J) : Z;
    }, Z1 = function(J, Z, K) {
      return K < J ? J : K > Z ? Z : K;
    }, W9 = function(J, Z) {
      return !t0(J) || !(Z = JW.exec(J)) ? "" : Z[1];
    }, zW = function(J, Z, K) {
      return $8(K, function($) {
        return Z1(J, Z, $);
      });
    }, fQ, QG = function(J, Z) {
      return J && VJ(J) && "length" in J && (!Z && !J.length || J.length - 1 in J && VJ(J[0])) && !J.nodeType && J !== jJ;
    }, LW = function(J, Z, K) {
      if (K === void 0)
        K = [];
      return J.forEach(function($) {
        var H;
        return t0($) && !Z || QG($, 1) ? (H = K).push.apply(H, a9($)) : K.push($);
      }) || K;
    }, a9 = function(J, Z, K) {
      return b0 && !Z && b0.selector ? b0.selector(J) : t0(J) && !K && (TQ || !BZ()) ? fQ.call((Z || pQ).querySelectorAll(J), 0) : R9(J) ? LW(J, K) : QG(J) ? fQ.call(J, 0) : J ? [J] : [];
    }, hQ = function(J) {
      return J = a9(J)[0] || rZ("Invalid scope") || {}, function(Z) {
        var K = J.current || J.nativeElement || J;
        return a9(
          Z,
          K.querySelectorAll ? K : K === J ? rZ("Invalid scope") || pQ.createElement("div") : J
        );
      };
    }, $G = function(J) {
      return J.sort(function() {
        return 0.5 - Math.random();
      });
    }, HG = function(J) {
      if (v0(J))
        return J;
      var Z = VJ(J) ? J : { each: J }, K = E8(Z.ease), $ = Z.from || 0, H = parseFloat(Z.base) || 0, G = {}, q = $ > 0 && $ < 1, B = isNaN($) || q, W = Z.axis, U = $, X = $;
      if (t0($))
        U = X = { center: 0.5, edges: 0.5, end: 1 }[$] || 0;
      else if (!q && B)
        U = $[0], X = $[1];
      return function(z, L, R) {
        var Y = (R || Z).length, N = G[Y], V, F, j, D, M, O, A, k, w;
        if (!N) {
          if (w = Z.grid === "auto" ? 0 : (Z.grid || [1, r9])[1], !w) {
            A = -r9;
            while (A < (A = R[w++].getBoundingClientRect().left) && w < Y)
              ;
            w < Y && w--;
          }
          N = G[Y] = [], V = B ? Math.min(w, Y) * U - 0.5 : $ % w, F = w === r9 ? 0 : B ? Y * X / w - 0.5 : $ / w | 0, A = 0, k = r9;
          for (O = 0; O < Y; O++)
            j = O % w - V, D = F - (O / w | 0), N[O] = M = !W ? pH(j * j + D * D) : Math.abs(W === "y" ? D : j), M > A && (A = M), M < k && (k = M);
          $ === "random" && $G(N), N.max = A - k, N.min = k, N.v = Y = (parseFloat(Z.amount) || parseFloat(Z.each) * (w > Y ? Y - 1 : !W ? Math.max(w, Y / w) : W === "y" ? Y / w : w) || 0) * ($ === "edges" ? -1 : 1), N.b = Y < 0 ? H - Y : H, N.u = W9(Z.amount || Z.each) || 0, K = K && Y < 0 ? YG(K) : K;
        }
        return Y = (N[z] - N.min) / N.max || 0, s0(N.b + (K ? K(Y) : Y) * N.v) + N.u;
      };
    }, yQ = function(J) {
      var Z = Math.pow(10, ((J + "").split(".")[1] || "").length);
      return function(K) {
        var $ = s0(Math.round(parseFloat(K) / J) * J * Z);
        return ($ - $ % 1) / Z + (bJ(K) ? 0 : W9(K));
      };
    }, GG = function(J, Z) {
      var K = R9(J), $, H;
      if (!K && VJ(J))
        if ($ = K = J.radius || r9, J.values) {
          if (J = a9(J.values), H = !bJ(J[0]))
            $ *= $;
        } else
          J = yQ(J.increment);
      return $8(
        Z,
        !K ? yQ(J) : v0(J) ? function(G) {
          return H = J(G), Math.abs(H - G) <= $ ? H : G;
        } : function(G) {
          var q = parseFloat(H ? G.x : G), B = parseFloat(H ? G.y : 0), W = r9, U = 0, X = J.length, z, L;
          while (X--) {
            if (H)
              z = J[X].x - q, L = J[X].y - B, z = z * z + L * L;
            else
              z = Math.abs(J[X] - q);
            if (z < W)
              W = z, U = X;
          }
          return U = !$ || W <= $ ? J[U] : G, H || U === G || bJ(G) ? U : U + W9(G);
        }
      );
    }, qG = function(J, Z, K, $) {
      return $8(R9(J) ? !Z : K === true ? !!(K = 0) : !$, function() {
        return R9(J) ? J[~~(Math.random() * J.length)] : (K = K || 1e-5) && ($ = K < 1 ? Math.pow(10, (K + "").length - 2) : 1) && Math.floor(
          Math.round(
            (J - K / 2 + Math.random() * (Z - J + K * 0.99)) / K
          ) * K * $
        ) / $;
      });
    }, YW = function() {
      for (var J = arguments.length, Z = Array(J), K = 0; K < J; K++)
        Z[K] = arguments[K];
      return function($) {
        return Z.reduce(function(H, G) {
          return G(H);
        }, $);
      };
    }, RW = function(J, Z) {
      return function(K) {
        return J(parseFloat(K)) + (Z || W9(K));
      };
    }, NW = function(J, Z, K) {
      return WG(J, Z, 0, 1, K);
    }, BG = function(J, Z, K) {
      return $8(K, function($) {
        return J[~~Z($)];
      });
    }, jW = function Q(J, Z, K) {
      var $ = Z - J;
      return R9(J) ? BG(J, Q(0, J.length), Z) : $8(K, function(H) {
        return ($ + (H - J) % $) % $ + J;
      });
    }, FW = function Q(J, Z, K) {
      var $ = Z - J, H = $ * 2;
      return R9(J) ? BG(J, Q(0, J.length - 1), Z) : $8(K, function(G) {
        return G = (H + (G - J) % H) % H || 0, J + (G > $ ? H - G : G);
      });
    }, WZ = function(J) {
      var Z = 0, K = "", $, H, G, q;
      while (~($ = J.indexOf("random(", Z)))
        G = J.indexOf(")", $), q = J.charAt($ + 7) === "[", H = J.substr($ + 7, G - $ - 7).match(q ? lH : wQ), K += J.substr(Z, $ - Z) + qG(q ? H : +H[0], q ? 0 : +H[1], +H[2] || 1e-5), Z = G + 1;
      return K + J.substr(Z, J.length - Z);
    }, WG = function(J, Z, K, $, H) {
      var G = Z - J, q = $ - K;
      return $8(H, function(B) {
        return K + ((B - J) / G * q || 0);
      });
    }, VW = function Q(J, Z, K, $) {
      var H = isNaN(J + Z) ? 0 : function(L) {
        return (1 - L) * J + L * Z;
      };
      if (!H) {
        var G = t0(J), q = {}, B, W, U, X, z;
        if (K === true && ($ = 1) && (K = null), G)
          J = { p: J }, Z = { p: Z };
        else if (R9(J) && !R9(Z)) {
          U = [], X = J.length, z = X - 2;
          for (W = 1; W < X; W++)
            U.push(Q(J[W - 1], J[W]));
          X--, H = function(R) {
            R *= X;
            var Y = Math.min(z, ~~R);
            return U[Y](R - Y);
          }, K = Z;
        } else if (!$)
          J = HZ(R9(J) ? [] : {}, J);
        if (!U) {
          for (B in Z)
            aQ.call(q, J, B, "get", Z[B]);
          H = function(R) {
            return K$(R, q) || (G ? J.p : J);
          };
        }
      }
      return $8(K, H);
    }, uH = function(J, Z, K) {
      var $ = J.labels, H = r9, G, q, B;
      for (G in $)
        if (q = $[G] - Z, q < 0 === !!K && q && H > (q = Math.abs(q)))
          B = G, H = q;
      return B;
    }, d9 = function(J, Z, K) {
      var $ = J.vars, H = $[Z], G = b0, q = J._ctx, B, W, U;
      if (!H)
        return;
      return B = $[Z + "Params"], W = $.callbackScope || J, K && Z8.length && KK(), q && (b0 = q), U = B ? H.apply(W, B) : H.call(W), b0 = G, U;
    }, lZ = function(J) {
      return Q8(J), J.scrollTrigger && J.scrollTrigger.kill(!!B9), J.progress() < 1 && d9(J, "onInterrupt"), J;
    }, QZ, UG, XG = function(J) {
      if (!J)
        return;
      if (J = !J.name && J.default || J, gQ() || J.headless) {
        var Z = J.name, K = v0(J), $ = Z && !K && J.init ? function() {
          this._props = [];
        } : J, H = {
          init: aZ,
          render: K$,
          add: aQ,
          kill: hW,
          modifier: fW,
          rawVars: 0
        }, G = {
          targetTest: 0,
          get: 0,
          getSetter: UK,
          aliases: {},
          register: 0
        };
        if (BZ(), J !== $) {
          if (S9[Z])
            return;
          if (h9($, h9(QK(J, H), G)), HZ($.prototype, HZ(H, QK(J, G))), S9[$.prop = Z] = $, J.targetTest)
            e1.push($), cQ[Z] = 1;
          Z = (Z === "css" ? "CSS" : Z.charAt(0).toUpperCase() + Z.substr(1)) + "Plugin";
        }
        sH(Z, $), J.register && J.register(N9, $, E9);
      } else
        UG.push(J);
    }, k0 = 255, oZ, EQ = function(J, Z, K) {
      return J += J < 0 ? 1 : J > 1 ? -1 : 0, (J * 6 < 1 ? Z + (K - Z) * J * 6 : J < 0.5 ? K : J * 3 < 2 ? Z + (K - Z) * (0.6666666666666666 - J) * 6 : Z) * k0 + 0.5 | 0;
    }, zG = function(J, Z, K) {
      var $ = !J ? oZ.black : bJ(J) ? [J >> 16, J >> 8 & k0, J & k0] : 0, H, G, q, B, W, U, X, z, L, R;
      if (!$) {
        if (J.substr(-1) === ",")
          J = J.substr(0, J.length - 1);
        if (oZ[J])
          $ = oZ[J];
        else if (J.charAt(0) === "#") {
          if (J.length < 6)
            H = J.charAt(1), G = J.charAt(2), q = J.charAt(3), J = "#" + H + H + G + G + q + q + (J.length === 5 ? J.charAt(4) + J.charAt(4) : "");
          if (J.length === 9)
            return $ = parseInt(J.substr(1, 6), 16), [$ >> 16, $ >> 8 & k0, $ & k0, parseInt(J.substr(7), 16) / 255];
          J = parseInt(J.substr(1), 16), $ = [J >> 16, J >> 8 & k0, J & k0];
        } else if (J.substr(0, 3) === "hsl") {
          if ($ = R = J.match(wQ), !Z)
            B = +$[0] % 360 / 360, W = +$[1] / 100, U = +$[2] / 100, G = U <= 0.5 ? U * (W + 1) : U + W - U * W, H = U * 2 - G, $.length > 3 && ($[3] *= 1), $[0] = EQ(B + 0.3333333333333333, H, G), $[1] = EQ(B, H, G), $[2] = EQ(B - 0.3333333333333333, H, G);
          else if (~J.indexOf("="))
            return $ = J.match(dQ), K && $.length < 4 && ($[3] = 1), $;
        } else
          $ = J.match(wQ) || oZ.transparent;
        $ = $.map(Number);
      }
      if (Z && !R) {
        if (H = $[0] / k0, G = $[1] / k0, q = $[2] / k0, X = Math.max(H, G, q), z = Math.min(H, G, q), U = (X + z) / 2, X === z)
          B = W = 0;
        else
          L = X - z, W = U > 0.5 ? L / (2 - X - z) : L / (X + z), B = X === H ? (G - q) / L + (G < q ? 6 : 0) : X === G ? (q - H) / L + 2 : (H - G) / L + 4, B *= 60;
        $[0] = ~~(B + 0.5), $[1] = ~~(W * 100 + 0.5), $[2] = ~~(U * 100 + 0.5);
      }
      return K && $.length < 4 && ($[3] = 1), $;
    }, LG = function(J) {
      var Z = [], K = [], $ = -1;
      return J.split(SJ).forEach(function(H) {
        var G = H.match(C8) || [];
        Z.push.apply(Z, G), K.push($ += G.length + 1);
      }), Z.c = K, Z;
    }, gH = function(J, Z, K) {
      var $ = "", H = (J + $).match(SJ), G = Z ? "hsla(" : "rgba(", q = 0, B, W, U, X;
      if (!H)
        return J;
      if (H = H.map(function(z) {
        return (z = zG(z, Z, 1)) && G + (Z ? z[0] + "," + z[1] + "%," + z[2] + "%," + z[3] : z.join(",")) + ")";
      }), K) {
        if (U = LG(J), B = K.c, B.join($) !== U.c.join($)) {
          W = J.replace(SJ, "1").split(C8), X = W.length - 1;
          for (; q < X; q++)
            $ += W[q] + (~B.indexOf(q) ? H.shift() || G + "0,0,0,0)" : (U.length ? U : H.length ? H : K).shift());
        }
      }
      if (!W) {
        W = J.split(SJ), X = W.length - 1;
        for (; q < X; q++)
          $ += W[q] + H[q];
      }
      return $ + W[X];
    }, SJ, DW, nQ = function(J) {
      var Z = J.join(" "), K;
      if (SJ.lastIndex = 0, SJ.test(Z))
        return K = DW.test(Z), J[1] = gH(J[1], K), J[0] = gH(J[0], K, LG(J[1])), true;
    }, tZ, b9, BZ = function() {
      return !tZ && b9.wake();
    }, V0, MW, OW, EW = function(J) {
      var Z = {}, K = J.substr(1, J.length - 3).split(":"), $ = K[0], H = 1, G = K.length, q, B, W;
      for (; H < G; H++)
        B = K[H], q = H !== G - 1 ? B.lastIndexOf(",") : B.length, W = B.substr(0, q), Z[$] = isNaN(W) ? W.replace(OW, "").trim() : +W, $ = B.substr(q + 1).trim();
      return Z;
    }, AW = function(J) {
      var Z = J.indexOf("(") + 1, K = J.indexOf(")"), $ = J.indexOf("(", Z);
      return J.substring(Z, ~$ && $ < K ? J.indexOf(")", K + 1) : K);
    }, CW = function(J) {
      var Z = (J + "").split("("), K = V0[Z[0]];
      return K && Z.length > 1 && K.config ? K.config.apply(
        null,
        ~J.indexOf("{") ? [EW(Z[1])] : AW(J).split(",").map(aH)
      ) : V0._CE && MW.test(J) ? V0._CE("", J) : K;
    }, YG = function(J) {
      return function(Z) {
        return 1 - J(1 - Z);
      };
    }, RG = function Q(J, Z) {
      var K = J._first, $;
      while (K) {
        if (K instanceof q9)
          Q(K, Z);
        else if (K.vars.yoyoEase && (!K._yoyo || !K._repeat) && K._yoyo !== Z)
          if (K.timeline)
            Q(K.timeline, Z);
          else
            $ = K._ease, K._ease = K._yEase, K._yEase = $, K._yoyo = Z;
        K = K._next;
      }
    }, E8 = function(J, Z) {
      return !J ? Z : (v0(J) ? J : V0[J] || CW(J)) || Z;
    }, I8 = function(J, Z, K, $) {
      if (K === void 0)
        K = function(B) {
          return 1 - Z(1 - B);
        };
      if ($ === void 0)
        $ = function(B) {
          return B < 0.5 ? Z(B * 2) / 2 : 1 - Z((1 - B) * 2) / 2;
        };
      var H = { easeIn: Z, easeOut: K, easeInOut: $ }, G;
      return O9(J, function(q) {
        V0[q] = m9[q] = H, V0[G = q.toLowerCase()] = K;
        for (var B in H)
          V0[G + (B === "easeIn" ? ".in" : B === "easeOut" ? ".out" : ".inOut")] = V0[q + "." + B] = H[B];
      }), H;
    }, NG = function(J) {
      return function(Z) {
        return Z < 0.5 ? (1 - J(1 - Z * 2)) / 2 : 0.5 + J((Z - 0.5) * 2) / 2;
      };
    }, AQ = function Q(J, Z, K) {
      var $ = Z >= 1 ? Z : 1, H = (K || (J ? 0.3 : 0.45)) / (Z < 1 ? Z : 1), G = H / PQ * (Math.asin(1 / $) || 0), q = function(U) {
        return U === 1 ? 1 : $ * Math.pow(2, -10 * U) * eB((U - G) * H) + 1;
      }, B = J === "out" ? q : J === "in" ? function(W) {
        return 1 - q(1 - W);
      } : NG(q);
      return H = PQ / H, B.config = function(W, U) {
        return Q(J, W, U);
      }, B;
    }, CQ = function Q(J, Z) {
      if (Z === void 0)
        Z = 1.70158;
      var K = function(G) {
        return G ? --G * G * ((Z + 1) * G + Z) + 1 : 0;
      }, $ = J === "out" ? K : J === "in" ? function(H) {
        return 1 - K(1 - H);
      } : NG(K);
      return $.config = function(H) {
        return Q(J, H);
      }, $;
    }, rQ = function(J, Z) {
      this.id = aB++, J._gsap = this, this.target = J, this.harness = Z, this.get = Z ? Z.get : iQ, this.set = Z ? Z.getSetter : UK;
    }, eZ, q9, kW = function(J, Z, K, $, H, G, q) {
      var B = new E9(this._pt, J, Z, 0, 1, Z$, null, H), W = 0, U = 0, X, z, L, R, Y, N, V, F;
      if (B.b = K, B.e = $, K += "", $ += "", V = ~$.indexOf("random("))
        $ = WZ($);
      if (G)
        F = [K, $], G(F, J, Z), K = F[0], $ = F[1];
      z = K.match(MQ) || [];
      while (X = MQ.exec($)) {
        if (R = X[0], Y = $.substring(W, X.index), L)
          L = (L + 1) % 5;
        else if (Y.substr(-5) === "rgba(")
          L = 1;
        if (R !== z[U++])
          N = parseFloat(z[U - 1]) || 0, B._pt = {
            _next: B._pt,
            p: Y || U === 1 ? Y : ",",
            s: N,
            c: R.charAt(1) === "=" ? k8(N, R) - N : parseFloat(R) - N,
            m: L && L < 4 ? Math.round : 0
          }, W = MQ.lastIndex;
      }
      if (B.c = W < $.length ? $.substring(W, $.length) : "", B.fp = q, mQ.test($) || V)
        B.e = 0;
      return this._pt = B, B;
    }, aQ = function(J, Z, K, $, H, G, q, B, W, U) {
      v0($) && ($ = $(H || 0, J, G));
      var X = J[Z], z = K !== "get" ? K : !v0(X) ? X : W ? J[Z.indexOf("set") || !v0(J["get" + Z.substr(3)]) ? Z : "get" + Z.substr(3)](W) : J[Z](), L = !v0(X) ? J$ : W ? SW : VG, R;
      if (t0($)) {
        if (~$.indexOf("random("))
          $ = WZ($);
        if ($.charAt(1) === "=") {
          if (R = k8(z, $) + (W9(z) || 0), R || R === 0)
            $ = R;
        }
      }
      if (!U || z !== $ || _Q) {
        if (!isNaN(z * $) && $ !== "")
          return R = new E9(
            this._pt,
            J,
            Z,
            +z || 0,
            $ - (z || 0),
            typeof X === "boolean" ? xW : DG,
            0,
            L
          ), W && (R.fp = W), q && R.modifier(q, this, J), this._pt = R;
        return !X && !(Z in J) && qK(Z, $), kW.call(this, J, Z, z, $, L, B || f9.stringFilter, W);
      }
    }, IW = function(J, Z, K, $, H) {
      if (v0(J) && (J = nZ(J, H, Z, K, $)), !VJ(J) || J.style && J.nodeType || R9(J) || cH(J))
        return t0(J) ? nZ(J, H, Z, K, $) : J;
      var G = {}, q;
      for (q in J)
        G[q] = nZ(J[q], H, Z, K, $);
      return G;
    }, tQ = function(J, Z, K, $, H, G) {
      var q, B, W, U;
      if (S9[J] && (q = new S9[J]()).init(
        H,
        q.rawVars ? Z[J] : IW(Z[J], $, H, G, K),
        K,
        $,
        G
      ) !== false) {
        if (K._pt = B = new E9(K._pt, H, J, 0, 1, q.render, q, 0, q.priority), K !== QZ) {
          W = K._ptLookup[K._targets.indexOf(H)], U = q._props.length;
          while (U--)
            W[q._props[U]] = B;
        }
      }
      return q;
    }, J8, _Q, eQ = function Q(J, Z, K) {
      var $ = J.vars, H = $.ease, G = $.startAt, q = $.immediateRender, B = $.lazy, W = $.onUpdate, U = $.runBackwards, X = $.yoyoEase, z = $.keyframes, L = $.autoRevert, R = J._dur, Y = J._startAt, N = J._targets, V = J.parent, F = V && V.data === "nested" ? V.vars.targets : N, j = J._overwrite === "auto" && !uQ, D = J.timeline, M, O, A, k, w, S, h, I, T, f, P, E, x;
      if (D && (!z || !H) && (H = "none"), J._ease = E8(H, $Z.ease), J._yEase = X ? YG(E8(X === true ? H : X, $Z.ease)) : 0, X && J._yoyo && !J._repeat)
        X = J._yEase, J._yEase = J._ease, J._ease = X;
      if (J._from = !D && !!$.runBackwards, !D || z && !$.stagger) {
        if (I = N[0] ? K8(N[0]).harness : 0, E = I && $[I.prop], M = QK($, cQ), Y)
          Y._zTime < 0 && Y.progress(1), Z < 0 && U && q && !L ? Y.render(-1, true) : Y.revert(U && R ? t1 : ZW), Y._lazy = 0;
        if (G) {
          if (Q8(
            J._startAt = p0.set(
              N,
              h9(
                {
                  data: "isStart",
                  overwrite: false,
                  parent: V,
                  immediateRender: true,
                  lazy: !Y && x9(B),
                  startAt: null,
                  delay: 0,
                  onUpdate: W && function() {
                    return d9(J, "onUpdate");
                  },
                  stagger: 0
                },
                G
              )
            )
          ), J._startAt._dp = 0, J._startAt._sat = J, Z < 0 && (B9 || !q && !L) && J._startAt.revert(t1), q) {
            if (R && Z <= 0 && K <= 0) {
              Z && (J._zTime = Z);
              return;
            }
          }
        } else if (U && R) {
          if (!Y) {
            if (Z && (q = false), A = h9(
              {
                overwrite: false,
                data: "isFromStart",
                lazy: q && !Y && x9(B),
                immediateRender: q,
                stagger: 0,
                parent: V
              },
              M
            ), E && (A[I.prop] = E), Q8(J._startAt = p0.set(N, A)), J._startAt._dp = 0, J._startAt._sat = J, Z < 0 && (B9 ? J._startAt.revert(t1) : J._startAt.render(-1, true)), J._zTime = Z, !q)
              Q(J._startAt, I0, I0);
            else if (!Z)
              return;
          }
        }
        J._pt = J._ptCache = 0, B = R && x9(B) || B && !R;
        for (O = 0; O < N.length; O++) {
          if (w = N[O], h = w._gsap || oQ(N)[O]._gsap, J._ptLookup[O] = f = {}, SQ[h.id] && Z8.length && KK(), P = F === N ? O : F.indexOf(w), I && (T = new I()).init(w, E || M, J, P, F) !== false)
            J._pt = k = new E9(J._pt, w, T.name, 0, 1, T.render, T, 0, T.priority), T._props.forEach(function(_) {
              f[_] = k;
            }), T.priority && (S = 1);
          if (!I || E)
            for (A in M)
              if (S9[A] && (T = tQ(A, M, J, P, w, F)))
                T.priority && (S = 1);
              else
                f[A] = k = aQ.call(
                  J,
                  w,
                  A,
                  "get",
                  M[A],
                  P,
                  F,
                  0,
                  $.stringFilter
                );
          if (J._op && J._op[O] && J.kill(w, J._op[O]), j && J._pt)
            J8 = J, f0.killTweensOf(w, f, J.globalTime(Z)), x = !J.parent, J8 = 0;
          J._pt && B && (SQ[h.id] = 1);
        }
        S && Q$(J), J._onInit && J._onInit(J);
      }
      J._onUpdate = W, J._initted = (!J._op || J._pt) && !x, z && Z <= 0 && D.render(r9, true, true);
    }, PW = function(J, Z, K, $, H, G, q, B) {
      var W = (J._pt && J._ptCache || (J._ptCache = {}))[Z], U, X, z, L;
      if (!W) {
        W = J._ptCache[Z] = [], z = J._ptLookup, L = J._targets.length;
        while (L--) {
          if (U = z[L][Z], U && U.d && U.d._pt) {
            U = U.d._pt;
            while (U && U.p !== Z && U.fp !== Z)
              U = U._next;
          }
          if (!U)
            return _Q = 1, J.vars[Z] = "+=0", eQ(J, q), _Q = 0, B ? rZ(Z + " not eligible for reset") : 1;
          W.push(U);
        }
      }
      L = W.length;
      while (L--)
        X = W[L], U = X._pt || X, U.s = ($ || $ === 0) && !H ? $ : U.s + ($ || 0) + G * U.c, U.c = K - U.s, X.e && (X.e = u0(K) + W9(X.e)), X.b && (X.b = U.s + W9(X.b));
    }, wW = function(J, Z) {
      var K = J[0] ? K8(J[0]).harness : 0, $ = K && K.aliases, H, G, q, B;
      if (!$)
        return Z;
      H = HZ({}, Z);
      for (G in $)
        if (G in H) {
          B = $[G].split(","), q = B.length;
          while (q--)
            H[B[q]] = H[G];
        }
      return H;
    }, TW = function(J, Z, K, $) {
      var H = Z.ease || $ || "power1.inOut", G, q;
      if (R9(Z))
        q = K[J] || (K[J] = []), Z.forEach(function(B, W) {
          return q.push({ t: W / (Z.length - 1) * 100, v: B, e: H });
        });
      else
        for (G in Z)
          q = K[G] || (K[G] = []), G === "ease" || q.push({ t: parseFloat(J), v: Z[G], e: H });
    }, nZ = function(J, Z, K, $, H) {
      return v0(J) ? J.call(Z, K, $, H) : t0(J) && ~J.indexOf("random(") ? WZ(J) : J;
    }, jG, FG, p0, J$ = function(J, Z, K) {
      return J[Z] = K;
    }, VG = function(J, Z, K) {
      return J[Z](K);
    }, SW = function(J, Z, K, $) {
      return J[Z]($.fp, K);
    }, bW = function(J, Z, K) {
      return J.setAttribute(Z, K);
    }, UK = function(J, Z) {
      return v0(J[Z]) ? VG : GK(J[Z]) && J.setAttribute ? bW : J$;
    }, DG = function(J, Z) {
      return Z.set(Z.t, Z.p, Math.round((Z.s + Z.c * J) * 1e6) / 1e6, Z);
    }, xW = function(J, Z) {
      return Z.set(Z.t, Z.p, !!(Z.s + Z.c * J), Z);
    }, Z$ = function(J, Z) {
      var K = Z._pt, $ = "";
      if (!J && Z.b)
        $ = Z.b;
      else if (J === 1 && Z.e)
        $ = Z.e;
      else {
        while (K)
          $ = K.p + (K.m ? K.m(K.s + K.c * J) : Math.round((K.s + K.c * J) * 1e4) / 1e4) + $, K = K._next;
        $ += Z.c;
      }
      Z.set(Z.t, Z.p, $, Z);
    }, K$ = function(J, Z) {
      var K = Z._pt;
      while (K)
        K.r(J, K.d), K = K._next;
    }, fW = function(J, Z, K, $) {
      var H = this._pt, G;
      while (H)
        G = H._next, H.p === $ && H.modifier(J, Z, K), H = G;
    }, hW = function(J) {
      var Z = this._pt, K, $;
      while (Z) {
        if ($ = Z._next, Z.p === J && !Z.op || Z.op === J)
          J1(this, Z, "_pt");
        else if (!Z.dep)
          K = 1;
        Z = $;
      }
      return !K;
    }, yW = function(J, Z, K, $) {
      $.mSet(J, Z, $.m.call($.tween, K, $.mt), $);
    }, Q$ = function(J) {
      var Z = J._pt, K, $, H, G;
      while (Z) {
        K = Z._next, $ = H;
        while ($ && $.pr > Z.pr)
          $ = $._next;
        if (Z._prev = $ ? $._prev : G)
          Z._prev._next = Z;
        else
          H = Z;
        if (Z._next = $)
          $._prev = Z;
        else
          G = Z;
        Z = K;
      }
      J._pt = H;
    }, E9, A8, JK, _W, dH = 0, vW = 0, kQ = function(J) {
      return (JK[J] || _W).map(function(Z) {
        return Z();
      });
    }, vQ = function() {
      var J = Date.now(), Z = [];
      if (J - dH > 2)
        kQ("matchMediaInit"), A8.forEach(function(K) {
          var { queries: $, conditions: H } = K, G, q, B, W;
          for (q in $)
            if (G = jJ.matchMedia($[q]).matches, G && (B = 1), G !== H[q])
              H[q] = G, W = 1;
          if (W)
            K.revert(), B && Z.push(K);
        }), kQ("matchMediaRevert"), Z.forEach(function(K) {
          return K.onMatch(K, function($) {
            return K.add(null, $);
          });
        }), dH = J, kQ("matchMedia");
    }, MG, uW, HK, gW = function(J, Z) {
      var K = J._pt;
      while (K && K.p !== Z && K.op !== Z && K.fp !== Z)
        K = K._next;
      return K;
    }, dW = function(J, Z) {
      var K = J._targets, $, H, G;
      for ($ in Z) {
        H = K.length;
        while (H--)
          if (G = J._ptLookup[H][$], G && (G = G.d)) {
            if (G._pt)
              G = gW(G, $);
            G && G.modifier && G.modifier(Z[$], J, K[H], $);
          }
      }
    }, IQ = function(J, Z) {
      return {
        name: J,
        headless: 1,
        rawVars: 1,
        init: function($, H, G) {
          G._onInit = function(q) {
            var B, W;
            if (t0(H))
              B = {}, O9(H, function(U) {
                return B[U] = 1;
              }), H = B;
            if (Z) {
              B = {};
              for (W in H)
                B[W] = Z(H[W]);
              H = B;
            }
            dW(q, H);
          };
        }
      };
    }, N9, mW, pW, cW, lW, oW, iW, sW, nW, rW, aW, tW, eW, JU, ZU, KU, QU, $U, HU;
    var $$ = g9(() => {
      f9 = {
        autoSleep: 120,
        force3D: "auto",
        nullTargetWarn: 1,
        units: { lineHeight: "" }
      }, $Z = { duration: 0.5, overwrite: false, delay: 0 }, I0 = 1 / r9, PQ = Math.PI * 2, rB = PQ / 4, pH = Math.sqrt, tB = Math.cos, eB = Math.sin, cH = typeof ArrayBuffer === "function" && ArrayBuffer.isView || function() {
      }, R9 = Array.isArray, wQ = /(?:-?\.?\d|\.)+/gi, dQ = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, C8 = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, MQ = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, mQ = /[+-]=-?[.\d]+/, lH = /[^,'"\[\]\s]+/gi, JW = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, m9 = {}, ZK = {}, ZW = { suppressEvents: true, isStart: true, kill: false }, t1 = { suppressEvents: true, kill: false }, KW = { suppressEvents: true }, cQ = {}, Z8 = [], SQ = {}, S9 = {}, OQ = {}, e1 = [], XW = { _start: 0, endTime: aZ, totalDuration: aZ }, fQ = [].slice, UG = [], oZ = {
        aqua: [0, k0, k0],
        lime: [0, k0, 0],
        silver: [192, 192, 192],
        black: [0, 0, 0],
        maroon: [128, 0, 0],
        teal: [0, 128, 128],
        blue: [0, 0, k0],
        navy: [0, 0, 128],
        white: [k0, k0, k0],
        olive: [128, 128, 0],
        yellow: [k0, k0, 0],
        orange: [k0, 165, 0],
        gray: [128, 128, 128],
        purple: [128, 0, 128],
        green: [0, 128, 0],
        red: [k0, 0, 0],
        pink: [k0, 192, 203],
        cyan: [0, k0, k0],
        transparent: [k0, k0, k0, 0]
      }, SJ = function() {
        var Q = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", J;
        for (J in oZ)
          Q += "|" + J + "\\b";
        return new RegExp(Q + ")", "gi");
      }(), DW = /hsl[a]?\(/, b9 = function() {
        var Q = Date.now, J = 500, Z = 33, K = Q(), $ = K, H = 4.166666666666667, G = H, q = [], B, W, U, X, z, L, R = function Y(N) {
          var V = Q() - $, F = N === true, j, D, M, O;
          if ((V > J || V < 0) && (K += V - Z), $ += V, M = $ - K, j = M - G, j > 0 || F)
            O = ++X.frame, z = M - X.time * 1e3, X.time = M = M / 1e3, G += j + (j >= H ? 4 : H - j), D = 1;
          if (F || (B = W(Y)), D)
            for (L = 0; L < q.length; L++)
              q[L](M, z, O, N);
        };
        return X = {
          time: 0,
          frame: 0,
          tick: function() {
            R(true);
          },
          deltaRatio: function(N) {
            return z / (1e3 / (N || 60));
          },
          wake: function() {
            if (oH) {
              if (!TQ && gQ())
                jJ = TQ = window, pQ = jJ.document || {}, m9.gsap = N9, (jJ.gsapVersions || (jJ.gsapVersions = [])).push(
                  N9.version
                ), iH(ZK || jJ.GreenSockGlobals || !jJ.gsap && jJ || {}), UG.forEach(XG);
              U = typeof requestAnimationFrame < "u" && requestAnimationFrame, B && X.sleep(), W = U || function(N) {
                return setTimeout(N, G - X.time * 1e3 + 1 | 0);
              }, tZ = 1, R(2);
            }
          },
          sleep: function() {
            (U ? cancelAnimationFrame : clearTimeout)(B), tZ = 0, W = aZ;
          },
          lagSmoothing: function(N, V) {
            J = N || 1 / 0, Z = Math.min(V || 33, J);
          },
          fps: function(N) {
            H = 1e3 / (N || 240), G = X.time * 1e3 + H;
          },
          add: function(N, V, F) {
            var j = V ? function(D, M, O, A) {
              N(D, M, O, A), X.remove(j);
            } : N;
            return X.remove(N), q[F ? "unshift" : "push"](j), BZ(), j;
          },
          remove: function(N, V) {
            ~(V = q.indexOf(N)) && q.splice(V, 1) && L >= V && L--;
          },
          _listeners: q
        }, X;
      }(), V0 = {}, MW = /^[\d.\-M][\d.\-,\s]/, OW = /["']/g;
      O9("Linear,Quad,Cubic,Quart,Quint,Strong", function(Q, J) {
        var Z = J < 5 ? J + 1 : J;
        I8(
          Q + ",Power" + (Z - 1),
          J ? function(K) {
            return Math.pow(K, Z);
          } : function(K) {
            return K;
          },
          function(K) {
            return 1 - Math.pow(1 - K, Z);
          },
          function(K) {
            return K < 0.5 ? Math.pow(K * 2, Z) / 2 : 1 - Math.pow((1 - K) * 2, Z) / 2;
          }
        );
      });
      V0.Linear.easeNone = V0.none = V0.Linear.easeIn;
      I8("Elastic", AQ("in"), AQ("out"), AQ());
      (function(Q, J) {
        var Z = 1 / J, K = 2 * Z, $ = 2.5 * Z, H = function(q) {
          return q < Z ? Q * q * q : q < K ? Q * Math.pow(q - 1.5 / J, 2) + 0.75 : q < $ ? Q * (q -= 2.25 / J) * q + 0.9375 : Q * Math.pow(q - 2.625 / J, 2) + 0.984375;
        };
        I8(
          "Bounce",
          function(G) {
            return 1 - H(1 - G);
          },
          H
        );
      })(7.5625, 2.75);
      I8("Expo", function(Q) {
        return Math.pow(2, 10 * (Q - 1)) * Q + Q * Q * Q * Q * Q * Q * (1 - Q);
      });
      I8("Circ", function(Q) {
        return -(pH(1 - Q * Q) - 1);
      });
      I8("Sine", function(Q) {
        return Q === 1 ? 1 : -tB(Q * rB) + 1;
      });
      I8("Back", CQ("in"), CQ("out"), CQ());
      V0.SteppedEase = V0.steps = m9.SteppedEase = {
        config: function(J, Z) {
          if (J === void 0)
            J = 1;
          var K = 1 / J, $ = J + (Z ? 0 : 1), H = Z ? 1 : 0, G = 1 - I0;
          return function(q) {
            return (($ * Z1(0, G, q) | 0) + H) * K;
          };
        }
      };
      $Z.ease = V0["quad.out"];
      O9(
        "onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",
        function(Q) {
          return lQ += Q + "," + Q + "Params,";
        }
      );
      eZ = function() {
        function Q(Z) {
          if (this.vars = Z, this._delay = +Z.delay || 0, this._repeat = Z.repeat === 1 / 0 ? -2 : Z.repeat || 0)
            this._rDelay = Z.repeatDelay || 0, this._yoyo = !!Z.yoyo || !!Z.yoyoEase;
          if (this._ts = 1, qZ(this, +Z.duration, 1, 1), this.data = Z.data, b0)
            this._ctx = b0, b0.data.push(this);
          tZ || b9.wake();
        }
        var J = Q.prototype;
        return J.delay = function(K) {
          if (K || K === 0)
            return this.parent && this.parent.smoothChildTiming && this.startTime(this._start + K - this._delay), this._delay = K, this;
          return this._delay;
        }, J.duration = function(K) {
          return arguments.length ? this.totalDuration(
            this._repeat > 0 ? K + (K + this._rDelay) * this._repeat : K
          ) : this.totalDuration() && this._dur;
        }, J.totalDuration = function(K) {
          if (!arguments.length)
            return this._tDur;
          return this._dirty = 0, qZ(
            this,
            this._repeat < 0 ? K : (K - this._repeat * this._rDelay) / (this._repeat + 1)
          );
        }, J.totalTime = function(K, $) {
          if (BZ(), !arguments.length)
            return this._tTime;
          var H = this._dp;
          if (H && H.smoothChildTiming && this._ts) {
            WK(this, K), !H._dp || H.parent || JG(H, this);
            while (H && H.parent) {
              if (H.parent._time !== H._start + (H._ts >= 0 ? H._tTime / H._ts : (H.totalDuration() - H._tTime) / -H._ts))
                H.totalTime(H._tTime, true);
              H = H.parent;
            }
            if (!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && K < this._tDur || this._ts < 0 && K > 0 || !this._tDur && !K))
              FJ(this._dp, this, this._start - this._delay);
          }
          if (this._tTime !== K || !this._dur && !$ || this._initted && Math.abs(this._zTime) === I0 || !K && !this._initted && (this.add || this._ptLookup))
            this._ts || (this._pTime = K), rH(this, K, $);
          return this;
        }, J.time = function(K, $) {
          return arguments.length ? this.totalTime(
            Math.min(this.totalDuration(), K + _H(this)) % (this._dur + this._rDelay) || (K ? this._dur : 0),
            $
          ) : this._time;
        }, J.totalProgress = function(K, $) {
          return arguments.length ? this.totalTime(this.totalDuration() * K, $) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
        }, J.progress = function(K, $) {
          return arguments.length ? this.totalTime(
            this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - K : K) + _H(this),
            $
          ) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
        }, J.iteration = function(K, $) {
          var H = this.duration() + this._rDelay;
          return arguments.length ? this.totalTime(this._time + (K - 1) * H, $) : this._repeat ? GZ(this._tTime, H) + 1 : 1;
        }, J.timeScale = function(K, $) {
          if (!arguments.length)
            return this._rts === -I0 ? 0 : this._rts;
          if (this._rts === K)
            return this;
          var H = this.parent && this._ts ? $K(this.parent._time, this) : this._tTime;
          return this._rts = +K || 0, this._ts = this._ps || K === -I0 ? 0 : this._rts, this.totalTime(
            Z1(-Math.abs(this._delay), this.totalDuration(), H),
            $ !== false
          ), BK(this), GW(this);
        }, J.paused = function(K) {
          if (!arguments.length)
            return this._ps;
          if (this._ps !== K)
            if (this._ps = K, K)
              this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
            else
              BZ(), this._ts = this._rts, this.totalTime(
                this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime,
                this.progress() === 1 && Math.abs(this._zTime) !== I0 && (this._tTime -= I0)
              );
          return this;
        }, J.startTime = function(K) {
          if (arguments.length) {
            this._start = K;
            var $ = this.parent || this._dp;
            return $ && ($._sort || !this.parent) && FJ($, this, K - this._delay), this;
          }
          return this._start;
        }, J.endTime = function(K) {
          return this._start + (x9(K) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
        }, J.rawTime = function(K) {
          var $ = this.parent || this._dp;
          return !$ ? this._tTime : K && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : !this._ts ? this._tTime : $K($.rawTime(K), this);
        }, J.revert = function(K) {
          if (K === void 0)
            K = KW;
          var $ = B9;
          if (B9 = K, sQ(this))
            this.timeline && this.timeline.revert(K), this.totalTime(-0.01, K.suppressEvents);
          return this.data !== "nested" && K.kill !== false && this.kill(), B9 = $, this;
        }, J.globalTime = function(K) {
          var $ = this, H = arguments.length ? K : $.rawTime();
          while ($)
            H = $._start + H / (Math.abs($._ts) || 1), $ = $._dp;
          return !this.parent && this._sat ? this._sat.globalTime(K) : H;
        }, J.repeat = function(K) {
          if (arguments.length)
            return this._repeat = K === 1 / 0 ? -2 : K, vH(this);
          return this._repeat === -2 ? 1 / 0 : this._repeat;
        }, J.repeatDelay = function(K) {
          if (arguments.length) {
            var $ = this._time;
            return this._rDelay = K, vH(this), $ ? this.time($) : this;
          }
          return this._rDelay;
        }, J.yoyo = function(K) {
          if (arguments.length)
            return this._yoyo = K, this;
          return this._yoyo;
        }, J.seek = function(K, $) {
          return this.totalTime(n9(this, K), x9($));
        }, J.restart = function(K, $) {
          return this.play().totalTime(K ? -this._delay : 0, x9($)), this._dur || (this._zTime = -I0), this;
        }, J.play = function(K, $) {
          return K != null && this.seek(K, $), this.reversed(false).paused(false);
        }, J.reverse = function(K, $) {
          return K != null && this.seek(K || this.totalDuration(), $), this.reversed(true).paused(false);
        }, J.pause = function(K, $) {
          return K != null && this.seek(K, $), this.paused(true);
        }, J.resume = function() {
          return this.paused(false);
        }, J.reversed = function(K) {
          if (arguments.length)
            return !!K !== this.reversed() && this.timeScale(-this._rts || (K ? -I0 : 0)), this;
          return this._rts < 0;
        }, J.invalidate = function() {
          return this._initted = this._act = 0, this._zTime = -I0, this;
        }, J.isActive = function() {
          var K = this.parent || this._dp, $ = this._start, H;
          return !!(!K || this._ts && this._initted && K.isActive() && (H = K.rawTime(true)) >= $ && H < this.endTime(true) - I0);
        }, J.eventCallback = function(K, $, H) {
          var G = this.vars;
          if (arguments.length > 1) {
            if (!$)
              delete G[K];
            else
              G[K] = $, H && (G[K + "Params"] = H), K === "onUpdate" && (this._onUpdate = $);
            return this;
          }
          return G[K];
        }, J.then = function(K) {
          var $ = this;
          return new Promise(function(H) {
            var G = v0(K) ? K : tH, q = function() {
              var W = $.then;
              $.then = null, v0(G) && (G = G($)) && (G.then || G === $) && ($.then = W), H(G), $.then = W;
            };
            if ($._initted && $.totalProgress() === 1 && $._ts >= 0 || !$._tTime && $._ts < 0)
              q();
            else
              $._prom = q;
          });
        }, J.kill = function() {
          lZ(this);
        }, Q;
      }();
      h9(eZ.prototype, {
        _time: 0,
        _start: 0,
        _end: 0,
        _tTime: 0,
        _tDur: 0,
        _dirty: 0,
        _repeat: 0,
        _yoyo: false,
        parent: null,
        _initted: false,
        _rDelay: 0,
        _ts: 1,
        _dp: 0,
        ratio: 0,
        _zTime: -I0,
        _prom: 0,
        _ps: false,
        _rts: 1
      });
      q9 = function(Q) {
        mH(J, Q);
        function J(K, $) {
          var H;
          if (K === void 0)
            K = {};
          return H = Q.call(this, K) || this, H.labels = {}, H.smoothChildTiming = !!K.smoothChildTiming, H.autoRemoveChildren = !!K.autoRemoveChildren, H._sort = x9(K.sortChildren), f0 && FJ(K.parent || f0, TJ(H), $), K.reversed && H.reverse(), K.paused && H.paused(true), K.scrollTrigger && ZG(TJ(H), K.scrollTrigger), H;
        }
        var Z = J.prototype;
        return Z.to = function($, H, G) {
          return sZ(0, arguments, this), this;
        }, Z.from = function($, H, G) {
          return sZ(1, arguments, this), this;
        }, Z.fromTo = function($, H, G, q) {
          return sZ(2, arguments, this), this;
        }, Z.set = function($, H, G) {
          return H.duration = 0, H.parent = this, iZ(H).repeatDelay || (H.repeat = 0), H.immediateRender = !!H.immediateRender, new p0($, H, n9(this, G), 1), this;
        }, Z.call = function($, H, G) {
          return FJ(this, p0.delayedCall(0, $, H), G);
        }, Z.staggerTo = function($, H, G, q, B, W, U) {
          return G.duration = H, G.stagger = G.stagger || q, G.onComplete = W, G.onCompleteParams = U, G.parent = this, new p0($, G, n9(this, B)), this;
        }, Z.staggerFrom = function($, H, G, q, B, W, U) {
          return G.runBackwards = 1, iZ(G).immediateRender = x9(G.immediateRender), this.staggerTo($, H, G, q, B, W, U);
        }, Z.staggerFromTo = function($, H, G, q, B, W, U, X) {
          return q.startAt = G, iZ(q).immediateRender = x9(q.immediateRender), this.staggerTo($, H, q, B, W, U, X);
        }, Z.render = function($, H, G) {
          var q = this._time, B = this._dirty ? this.totalDuration() : this._tDur, W = this._dur, U = $ <= 0 ? 0 : s0($), X = this._zTime < 0 !== $ < 0 && (this._initted || !W), z, L, R, Y, N, V, F, j, D, M, O, A;
          if (this !== f0 && U > B && $ >= 0 && (U = B), U !== this._tTime || G || X) {
            if (q !== this._time && W)
              U += this._time - q, $ += this._time - q;
            if (z = U, D = this._start, j = this._ts, V = !j, X)
              W || (q = this._zTime), ($ || !H) && (this._zTime = $);
            if (this._repeat) {
              if (O = this._yoyo, N = W + this._rDelay, this._repeat < -1 && $ < 0)
                return this.totalTime(N * 100 + $, H, G);
              if (z = s0(U % N), U === B)
                Y = this._repeat, z = W;
              else {
                if (M = s0(U / N), Y = ~~M, Y && Y === M)
                  z = W, Y--;
                z > W && (z = W);
              }
              if (M = GZ(this._tTime, N), !q && this._tTime && M !== Y && this._tTime - M * N - this._dur <= 0 && (M = Y), O && Y & 1)
                z = W - z, A = 1;
              if (Y !== M && !this._lock) {
                var k = O && M & 1, w = k === (O && Y & 1);
                if (Y < M && (k = !k), q = k ? 0 : U % W ? W : U, this._lock = 1, this.render(q || (A ? 0 : s0(Y * N)), H, !W)._lock = 0, this._tTime = U, !H && this.parent && d9(this, "onRepeat"), this.vars.repeatRefresh && !A && (this.invalidate()._lock = 1), q && q !== this._time || V !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
                  return this;
                if (W = this._dur, B = this._tDur, w)
                  this._lock = 2, q = k ? W : -1e-4, this.render(q, true), this.vars.repeatRefresh && !A && this.invalidate();
                if (this._lock = 0, !this._ts && !V)
                  return this;
                RG(this, A);
              }
            }
            if (this._hasPause && !this._forcing && this._lock < 2) {
              if (F = UW(this, s0(q), s0(z)), F)
                U -= z - (z = F._start);
            }
            if (this._tTime = U, this._time = z, this._act = !j, !this._initted)
              this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = $, q = 0;
            if (!q && U && !H && !M) {
              if (d9(this, "onStart"), this._tTime !== U)
                return this;
            }
            if (z >= q && $ >= 0) {
              L = this._first;
              while (L) {
                if (R = L._next, (L._act || z >= L._start) && L._ts && F !== L) {
                  if (L.parent !== this)
                    return this.render($, H, G);
                  if (L.render(
                    L._ts > 0 ? (z - L._start) * L._ts : (L._dirty ? L.totalDuration() : L._tDur) + (z - L._start) * L._ts,
                    H,
                    G
                  ), z !== this._time || !this._ts && !V) {
                    F = 0, R && (U += this._zTime = -I0);
                    break;
                  }
                }
                L = R;
              }
            } else {
              L = this._last;
              var S = $ < 0 ? $ : z;
              while (L) {
                if (R = L._prev, (L._act || S <= L._end) && L._ts && F !== L) {
                  if (L.parent !== this)
                    return this.render($, H, G);
                  if (L.render(
                    L._ts > 0 ? (S - L._start) * L._ts : (L._dirty ? L.totalDuration() : L._tDur) + (S - L._start) * L._ts,
                    H,
                    G || B9 && sQ(L)
                  ), z !== this._time || !this._ts && !V) {
                    F = 0, R && (U += this._zTime = S ? -I0 : I0);
                    break;
                  }
                }
                L = R;
              }
            }
            if (F && !H) {
              if (this.pause(), F.render(z >= q ? 0 : -I0)._zTime = z >= q ? 1 : -1, this._ts)
                return this._start = D, BK(this), this.render($, H, G);
            }
            if (this._onUpdate && !H && d9(this, "onUpdate", true), U === B && this._tTime >= this.totalDuration() || !U && q) {
              if (D === this._start || Math.abs(j) !== Math.abs(this._ts)) {
                if (!this._lock) {
                  if (($ || !W) && (U === B && this._ts > 0 || !U && this._ts < 0) && Q8(this, 1), !H && !($ < 0 && !q) && (U || q || !B))
                    d9(
                      this,
                      U === B && $ >= 0 ? "onComplete" : "onReverseComplete",
                      true
                    ), this._prom && !(U < B && this.timeScale() > 0) && this._prom();
                }
              }
            }
          }
          return this;
        }, Z.add = function($, H) {
          var G = this;
          if (bJ(H) || (H = n9(this, H, $)), !($ instanceof eZ)) {
            if (R9($))
              return $.forEach(function(q) {
                return G.add(q, H);
              }), this;
            if (t0($))
              return this.addLabel($, H);
            if (v0($))
              $ = p0.delayedCall(0, $);
            else
              return this;
          }
          return this !== $ ? FJ(this, $, H) : this;
        }, Z.getChildren = function($, H, G, q) {
          if ($ === void 0)
            $ = true;
          if (H === void 0)
            H = true;
          if (G === void 0)
            G = true;
          if (q === void 0)
            q = -r9;
          var B = [], W = this._first;
          while (W) {
            if (W._start >= q)
              if (W instanceof p0)
                H && B.push(W);
              else
                G && B.push(W), $ && B.push.apply(B, W.getChildren(true, H, G));
            W = W._next;
          }
          return B;
        }, Z.getById = function($) {
          var H = this.getChildren(1, 1, 1), G = H.length;
          while (G--)
            if (H[G].vars.id === $)
              return H[G];
        }, Z.remove = function($) {
          if (t0($))
            return this.removeLabel($);
          if (v0($))
            return this.killTweensOf($);
          if ($.parent === this && J1(this, $), $ === this._recent)
            this._recent = this._last;
          return O8(this);
        }, Z.totalTime = function($, H) {
          if (!arguments.length)
            return this._tTime;
          if (this._forcing = 1, !this._dp && this._ts)
            this._start = s0(
              b9.time - (this._ts > 0 ? $ / this._ts : (this.totalDuration() - $) / -this._ts)
            );
          return Q.prototype.totalTime.call(this, $, H), this._forcing = 0, this;
        }, Z.addLabel = function($, H) {
          return this.labels[$] = n9(this, H), this;
        }, Z.removeLabel = function($) {
          return delete this.labels[$], this;
        }, Z.addPause = function($, H, G) {
          var q = p0.delayedCall(0, H || aZ, G);
          return q.data = "isPause", this._hasPause = 1, FJ(this, q, n9(this, $));
        }, Z.removePause = function($) {
          var H = this._first;
          $ = n9(this, $);
          while (H) {
            if (H._start === $ && H.data === "isPause")
              Q8(H);
            H = H._next;
          }
        }, Z.killTweensOf = function($, H, G) {
          var q = this.getTweensOf($, G), B = q.length;
          while (B--)
            J8 !== q[B] && q[B].kill($, H);
          return this;
        }, Z.getTweensOf = function($, H) {
          var G = [], q = a9($), B = this._first, W = bJ(H), U;
          while (B) {
            if (B instanceof p0) {
              if (QW(B._targets, q) && (W ? (!J8 || B._initted && B._ts) && B.globalTime(0) <= H && B.globalTime(B.totalDuration()) > H : !H || B.isActive()))
                G.push(B);
            } else if ((U = B.getTweensOf(q, H)).length)
              G.push.apply(G, U);
            B = B._next;
          }
          return G;
        }, Z.tweenTo = function($, H) {
          H = H || {};
          var G = this, q = n9(G, $), B = H, W = B.startAt, U = B.onStart, X = B.onStartParams, z = B.immediateRender, L, R = p0.to(
            G,
            h9(
              {
                ease: H.ease || "none",
                lazy: false,
                immediateRender: false,
                time: q,
                overwrite: "auto",
                duration: H.duration || Math.abs(
                  (q - (W && "time" in W ? W.time : G._time)) / G.timeScale()
                ) || I0,
                onStart: function() {
                  if (G.pause(), !L) {
                    var N = H.duration || Math.abs(
                      (q - (W && "time" in W ? W.time : G._time)) / G.timeScale()
                    );
                    R._dur !== N && qZ(R, N, 0, 1).render(R._time, true, true), L = 1;
                  }
                  U && U.apply(R, X || []);
                }
              },
              H
            )
          );
          return z ? R.render(0) : R;
        }, Z.tweenFromTo = function($, H, G) {
          return this.tweenTo(H, h9({ startAt: { time: n9(this, $) } }, G));
        }, Z.recent = function() {
          return this._recent;
        }, Z.nextLabel = function($) {
          if ($ === void 0)
            $ = this._time;
          return uH(this, n9(this, $));
        }, Z.previousLabel = function($) {
          if ($ === void 0)
            $ = this._time;
          return uH(this, n9(this, $), 1);
        }, Z.currentLabel = function($) {
          return arguments.length ? this.seek($, true) : this.previousLabel(this._time + I0);
        }, Z.shiftChildren = function($, H, G) {
          if (G === void 0)
            G = 0;
          var q = this._first, B = this.labels, W;
          while (q) {
            if (q._start >= G)
              q._start += $, q._end += $;
            q = q._next;
          }
          if (H) {
            for (W in B)
              if (B[W] >= G)
                B[W] += $;
          }
          return O8(this);
        }, Z.invalidate = function($) {
          var H = this._first;
          this._lock = 0;
          while (H)
            H.invalidate($), H = H._next;
          return Q.prototype.invalidate.call(this, $);
        }, Z.clear = function($) {
          if ($ === void 0)
            $ = true;
          var H = this._first, G;
          while (H)
            G = H._next, this.remove(H), H = G;
          return this._dp && (this._time = this._tTime = this._pTime = 0), $ && (this.labels = {}), O8(this);
        }, Z.totalDuration = function($) {
          var H = 0, G = this, q = G._last, B = r9, W, U, X;
          if (arguments.length)
            return G.timeScale(
              (G._repeat < 0 ? G.duration() : G.totalDuration()) / (G.reversed() ? -$ : $)
            );
          if (G._dirty) {
            X = G.parent;
            while (q) {
              if (W = q._prev, q._dirty && q.totalDuration(), U = q._start, U > B && G._sort && q._ts && !G._lock)
                G._lock = 1, FJ(G, q, U - q._delay, 1)._lock = 0;
              else
                B = U;
              if (U < 0 && q._ts) {
                if (H -= U, !X && !G._dp || X && X.smoothChildTiming)
                  G._start += U / G._ts, G._time -= U, G._tTime -= U;
                G.shiftChildren(-U, false, -1 / 0), B = 0;
              }
              q._end > H && q._ts && (H = q._end), q = W;
            }
            qZ(G, G === f0 && G._time > H ? G._time : H, 1, 1), G._dirty = 0;
          }
          return G._tDur;
        }, J.updateRoot = function($) {
          if (f0._ts)
            rH(f0, $K($, f0)), nH = b9.frame;
          if (b9.frame >= hH) {
            hH += f9.autoSleep || 120;
            var H = f0._first;
            if (!H || !H._ts) {
              if (f9.autoSleep && b9._listeners.length < 2) {
                while (H && !H._ts)
                  H = H._next;
                H || b9.sleep();
              }
            }
          }
        }, J;
      }(eZ);
      h9(q9.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
      jG = lQ + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert", FG = {};
      O9(jG + ",id,stagger,delay,duration,paused,scrollTrigger", function(Q) {
        return FG[Q] = 1;
      });
      p0 = function(Q) {
        mH(J, Q);
        function J(K, $, H, G) {
          var q;
          if (typeof $ === "number")
            H.duration = $, $ = H, H = null;
          q = Q.call(this, G ? $ : iZ($)) || this;
          var B = q.vars, W = B.duration, U = B.delay, X = B.immediateRender, z = B.stagger, L = B.overwrite, R = B.keyframes, Y = B.defaults, N = B.scrollTrigger, V = B.yoyoEase, F = $.parent || f0, j = (R9(K) || cH(K) ? bJ(K[0]) : "length" in $) ? [K] : a9(K), D, M, O, A, k, w, S, h;
          if (q._targets = j.length ? oQ(j) : rZ(
            "GSAP target " + K + " not found. https://gsap.com",
            !f9.nullTargetWarn
          ) || [], q._ptLookup = [], q._overwrite = L, R || z || a1(W) || a1(U)) {
            if ($ = q.vars, D = q.timeline = new q9({
              data: "nested",
              defaults: Y || {},
              targets: F && F.data === "nested" ? F.vars.targets : j
            }), D.kill(), D.parent = D._dp = TJ(q), D._start = 0, z || a1(W) || a1(U)) {
              if (A = j.length, S = z && HG(z), VJ(z)) {
                for (k in z)
                  if (~jG.indexOf(k))
                    h || (h = {}), h[k] = z[k];
              }
              for (M = 0; M < A; M++) {
                if (O = QK($, FG), O.stagger = 0, V && (O.yoyoEase = V), h && HZ(O, h), w = j[M], O.duration = +nZ(W, TJ(q), M, w, j), O.delay = (+nZ(U, TJ(q), M, w, j) || 0) - q._delay, !z && A === 1 && O.delay)
                  q._delay = U = O.delay, q._start += U, O.delay = 0;
                D.to(w, O, S ? S(M, w, j) : 0), D._ease = V0.none;
              }
              D.duration() ? W = U = 0 : q.timeline = 0;
            } else if (R) {
              iZ(h9(D.vars.defaults, { ease: "none" })), D._ease = E8(R.ease || $.ease || "none");
              var I = 0, T, f, P;
              if (R9(R))
                R.forEach(function(E) {
                  return D.to(j, E, ">");
                }), D.duration();
              else {
                O = {};
                for (k in R)
                  k === "ease" || k === "easeEach" || TW(k, R[k], O, R.easeEach);
                for (k in O) {
                  T = O[k].sort(function(E, x) {
                    return E.t - x.t;
                  }), I = 0;
                  for (M = 0; M < T.length; M++)
                    f = T[M], P = {
                      ease: f.e,
                      duration: (f.t - (M ? T[M - 1].t : 0)) / 100 * W
                    }, P[k] = f.v, D.to(j, P, I), I += P.duration;
                }
                D.duration() < W && D.to({}, { duration: W - D.duration() });
              }
            }
            W || q.duration(W = D.duration());
          } else
            q.timeline = 0;
          if (L === true && !uQ)
            J8 = TJ(q), f0.killTweensOf(j), J8 = 0;
          if (FJ(F, TJ(q), H), $.reversed && q.reverse(), $.paused && q.paused(true), X || !W && !R && q._start === s0(F._time) && x9(X) && qW(TJ(q)) && F.data !== "nested")
            q._tTime = -I0, q.render(Math.max(0, -U) || 0);
          return N && ZG(TJ(q), N), q;
        }
        var Z = J.prototype;
        return Z.render = function($, H, G) {
          var q = this._time, B = this._tDur, W = this._dur, U = $ < 0, X = $ > B - I0 && !U ? B : $ < I0 ? 0 : $, z, L, R, Y, N, V, F, j, D;
          if (!W)
            WW(this, $, H, G);
          else if (X !== this._tTime || !$ || G || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== U || this._lazy) {
            if (z = X, j = this.timeline, this._repeat) {
              if (Y = W + this._rDelay, this._repeat < -1 && U)
                return this.totalTime(Y * 100 + $, H, G);
              if (z = s0(X % Y), X === B)
                R = this._repeat, z = W;
              else if (N = s0(X / Y), R = ~~N, R && R === N)
                z = W, R--;
              else if (z > W)
                z = W;
              if (V = this._yoyo && R & 1, V)
                D = this._yEase, z = W - z;
              if (N = GZ(this._tTime, Y), z === q && !G && this._initted && R === N)
                return this._tTime = X, this;
              if (R !== N) {
                if (j && this._yEase && RG(j, V), this.vars.repeatRefresh && !V && !this._lock && z !== Y && this._initted)
                  this._lock = G = 1, this.render(s0(Y * R), true).invalidate()._lock = 0;
              }
            }
            if (!this._initted) {
              if (KG(this, U ? $ : z, G, H, X))
                return this._tTime = 0, this;
              if (q !== this._time && !(G && this.vars.repeatRefresh && R !== N))
                return this;
              if (W !== this._dur)
                return this.render($, H, G);
            }
            if (this._tTime = X, this._time = z, !this._act && this._ts)
              this._act = 1, this._lazy = 0;
            if (this.ratio = F = (D || this._ease)(z / W), this._from)
              this.ratio = F = 1 - F;
            if (!q && X && !H && !N) {
              if (d9(this, "onStart"), this._tTime !== X)
                return this;
            }
            L = this._pt;
            while (L)
              L.r(F, L.d), L = L._next;
            if (j && j.render($ < 0 ? $ : j._dur * j._ease(z / this._dur), H, G) || this._startAt && (this._zTime = $), this._onUpdate && !H)
              U && bQ(this, $, H, G), d9(this, "onUpdate");
            if (this._repeat && R !== N && this.vars.onRepeat && !H && this.parent && d9(this, "onRepeat"), (X === this._tDur || !X) && this._tTime === X) {
              if (U && !this._onUpdate && bQ(this, $, true, true), ($ || !W) && (X === this._tDur && this._ts > 0 || !X && this._ts < 0) && Q8(this, 1), !H && !(U && !q) && (X || q || V))
                d9(this, X === B ? "onComplete" : "onReverseComplete", true), this._prom && !(X < B && this.timeScale() > 0) && this._prom();
            }
          }
          return this;
        }, Z.targets = function() {
          return this._targets;
        }, Z.invalidate = function($) {
          return (!$ || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate($), Q.prototype.invalidate.call(this, $);
        }, Z.resetTo = function($, H, G, q, B) {
          tZ || b9.wake(), this._ts || this.play();
          var W = Math.min(
            this._dur,
            (this._dp._time - this._start) * this._ts
          ), U;
          if (this._initted || eQ(this, W), U = this._ease(W / this._dur), PW(this, $, H, G, q, U, W, B))
            return this.resetTo($, H, G, q, 1);
          return WK(this, 0), this.parent || eH(
            this._dp,
            this,
            "_first",
            "_last",
            this._dp._sort ? "_start" : 0
          ), this.render(0);
        }, Z.kill = function($, H) {
          if (H === void 0)
            H = "all";
          if (!$ && (!H || H === "all"))
            return this._lazy = this._pt = 0, this.parent ? lZ(this) : this.scrollTrigger && this.scrollTrigger.kill(!!B9), this;
          if (this.timeline) {
            var G = this.timeline.totalDuration();
            return this.timeline.killTweensOf($, H, J8 && J8.vars.overwrite !== true)._first || lZ(this), this.parent && G !== this.timeline.totalDuration() && qZ(this, this._dur * this.timeline._tDur / G, 0, 1), this;
          }
          var q = this._targets, B = $ ? a9($) : q, W = this._ptLookup, U = this._pt, X, z, L, R, Y, N, V;
          if ((!H || H === "all") && HW(q, B))
            return H === "all" && (this._pt = 0), lZ(this);
          if (X = this._op = this._op || [], H !== "all") {
            if (t0(H))
              Y = {}, O9(H, function(F) {
                return Y[F] = 1;
              }), H = Y;
            H = wW(q, H);
          }
          V = q.length;
          while (V--)
            if (~B.indexOf(q[V])) {
              if (z = W[V], H === "all")
                X[V] = H, R = z, L = {};
              else
                L = X[V] = X[V] || {}, R = H;
              for (Y in R) {
                if (N = z && z[Y], N) {
                  if (!("kill" in N.d) || N.d.kill(Y) === true)
                    J1(this, N, "_pt");
                  delete z[Y];
                }
                if (L !== "all")
                  L[Y] = 1;
              }
            }
          return this._initted && !this._pt && U && lZ(this), this;
        }, J.to = function($, H) {
          return new J($, H, arguments[2]);
        }, J.from = function($, H) {
          return sZ(1, arguments);
        }, J.delayedCall = function($, H, G, q) {
          return new J(H, 0, {
            immediateRender: false,
            lazy: false,
            overwrite: false,
            delay: $,
            onComplete: H,
            onReverseComplete: H,
            onCompleteParams: G,
            onReverseCompleteParams: G,
            callbackScope: q
          });
        }, J.fromTo = function($, H, G) {
          return sZ(2, arguments);
        }, J.set = function($, H) {
          return H.duration = 0, H.repeatDelay || (H.repeat = 0), new J($, H);
        }, J.killTweensOf = function($, H, G) {
          return f0.killTweensOf($, H, G);
        }, J;
      }(eZ);
      h9(p0.prototype, {
        _targets: [],
        _lazy: 0,
        _startAt: 0,
        _op: 0,
        _onInit: 0
      });
      O9("staggerTo,staggerFrom,staggerFromTo", function(Q) {
        p0[Q] = function() {
          var J = new q9(), Z = fQ.call(arguments, 0);
          return Z.splice(Q === "staggerFromTo" ? 5 : 4, 0, 0), J[Q].apply(J, Z);
        };
      });
      E9 = function() {
        function Q(Z, K, $, H, G, q, B, W, U) {
          if (this.t = K, this.s = H, this.c = G, this.p = $, this.r = q || DG, this.d = B || this, this.set = W || J$, this.pr = U || 0, this._next = Z, Z)
            Z._prev = this;
        }
        var J = Q.prototype;
        return J.modifier = function(K, $, H) {
          this.mSet = this.mSet || this.set, this.set = yW, this.m = K, this.mt = H, this.tween = $;
        }, Q;
      }();
      O9(
        lQ + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",
        function(Q) {
          return cQ[Q] = 1;
        }
      );
      m9.TweenMax = m9.TweenLite = p0;
      m9.TimelineLite = m9.TimelineMax = q9;
      f0 = new q9({
        sortChildren: false,
        defaults: $Z,
        autoRemoveChildren: true,
        id: "root",
        smoothChildTiming: true
      });
      f9.stringFilter = nQ;
      A8 = [], JK = {}, _W = [], MG = function() {
        function Q(Z, K) {
          this.selector = K && hQ(K), this.data = [], this._r = [], this.isReverted = false, this.id = vW++, Z && this.add(Z);
        }
        var J = Q.prototype;
        return J.add = function(K, $, H) {
          if (v0(K))
            H = $, $ = K, K = v0;
          var G = this, q = function() {
            var W = b0, U = G.selector, X;
            return W && W !== G && W.data.push(G), H && (G.selector = hQ(H)), b0 = G, X = $.apply(G, arguments), v0(X) && G._r.push(X), b0 = W, G.selector = U, G.isReverted = false, X;
          };
          return G.last = q, K === v0 ? q(G, function(B) {
            return G.add(null, B);
          }) : K ? G[K] = q : q;
        }, J.ignore = function(K) {
          var $ = b0;
          b0 = null, K(this), b0 = $;
        }, J.getTweens = function() {
          var K = [];
          return this.data.forEach(function($) {
            return $ instanceof Q ? K.push.apply(K, $.getTweens()) : $ instanceof p0 && !($.parent && $.parent.data === "nested") && K.push($);
          }), K;
        }, J.clear = function() {
          this._r.length = this.data.length = 0;
        }, J.kill = function(K, $) {
          var H = this;
          if (K)
            (function() {
              var q = H.getTweens(), B = H.data.length, W;
              while (B--)
                if (W = H.data[B], W.data === "isFlip")
                  W.revert(), W.getChildren(true, true, false).forEach(function(U) {
                    return q.splice(q.indexOf(U), 1);
                  });
              q.map(function(U) {
                return {
                  g: U._dur || U._delay || U._sat && !U._sat.vars.immediateRender ? U.globalTime(0) : -1 / 0,
                  t: U
                };
              }).sort(function(U, X) {
                return X.g - U.g || -1 / 0;
              }).forEach(function(U) {
                return U.t.revert(K);
              }), B = H.data.length;
              while (B--)
                if (W = H.data[B], W instanceof q9) {
                  if (W.data !== "nested")
                    W.scrollTrigger && W.scrollTrigger.revert(), W.kill();
                } else
                  !(W instanceof p0) && W.revert && W.revert(K);
              H._r.forEach(function(U) {
                return U(K, H);
              }), H.isReverted = true;
            })();
          else
            this.data.forEach(function(q) {
              return q.kill && q.kill();
            });
          if (this.clear(), $) {
            var G = A8.length;
            while (G--)
              A8[G].id === this.id && A8.splice(G, 1);
          }
        }, J.revert = function(K) {
          this.kill(K || {});
        }, Q;
      }(), uW = function() {
        function Q(Z) {
          this.contexts = [], this.scope = Z, b0 && b0.data.push(this);
        }
        var J = Q.prototype;
        return J.add = function(K, $, H) {
          VJ(K) || (K = { matches: K });
          var G = new MG(0, H || this.scope), q = G.conditions = {}, B, W, U;
          b0 && !G.selector && (G.selector = b0.selector), this.contexts.push(G), $ = G.add("onMatch", $), G.queries = K;
          for (W in K)
            if (W === "all")
              U = 1;
            else if (B = jJ.matchMedia(K[W]), B)
              A8.indexOf(G) < 0 && A8.push(G), (q[W] = B.matches) && (U = 1), B.addListener ? B.addListener(vQ) : B.addEventListener("change", vQ);
          return U && $(G, function(X) {
            return G.add(null, X);
          }), this;
        }, J.revert = function(K) {
          this.kill(K || {});
        }, J.kill = function(K) {
          this.contexts.forEach(function($) {
            return $.kill(K, true);
          });
        }, Q;
      }(), HK = {
        registerPlugin: function() {
          for (var J = arguments.length, Z = Array(J), K = 0; K < J; K++)
            Z[K] = arguments[K];
          Z.forEach(function($) {
            return XG($);
          });
        },
        timeline: function(J) {
          return new q9(J);
        },
        getTweensOf: function(J, Z) {
          return f0.getTweensOf(J, Z);
        },
        getProperty: function(J, Z, K, $) {
          t0(J) && (J = a9(J)[0]);
          var H = K8(J || {}).get, G = K ? tH : aH;
          return K === "native" && (K = ""), !J ? J : !Z ? function(q, B, W) {
            return G((S9[q] && S9[q].get || H)(J, q, B, W));
          } : G((S9[Z] && S9[Z].get || H)(J, Z, K, $));
        },
        quickSetter: function(J, Z, K) {
          if (J = a9(J), J.length > 1) {
            var $ = J.map(function(U) {
              return N9.quickSetter(U, Z, K);
            }), H = $.length;
            return function(U) {
              var X = H;
              while (X--)
                $[X](U);
            };
          }
          J = J[0] || {};
          var G = S9[Z], q = K8(J), B = q.harness && (q.harness.aliases || {})[Z] || Z, W = G ? function(U) {
            var X = new G();
            QZ._pt = 0, X.init(J, K ? U + K : U, QZ, 0, [J]), X.render(1, X), QZ._pt && K$(1, QZ);
          } : q.set(J, B);
          return G ? W : function(U) {
            return W(J, B, K ? U + K : U, q, 1);
          };
        },
        quickTo: function(J, Z, K) {
          var $, H = N9.to(
            J,
            h9(
              ($ = {}, $[Z] = "+=0.1", $.paused = true, $.stagger = 0, $),
              K || {}
            )
          ), G = function(B, W, U) {
            return H.resetTo(Z, B, W, U);
          };
          return G.tween = H, G;
        },
        isTweening: function(J) {
          return f0.getTweensOf(J, true).length > 0;
        },
        defaults: function(J) {
          return J && J.ease && (J.ease = E8(J.ease, $Z.ease)), yH($Z, J || {});
        },
        config: function(J) {
          return yH(f9, J || {});
        },
        registerEffect: function(J) {
          var {
            name: Z,
            effect: K,
            plugins: $,
            defaults: H,
            extendTimeline: G
          } = J;
          if (($ || "").split(",").forEach(function(q) {
            return q && !S9[q] && !m9[q] && rZ(Z + " effect requires " + q + " plugin.");
          }), OQ[Z] = function(q, B, W) {
            return K(a9(q), h9(B || {}, H), W);
          }, G)
            q9.prototype[Z] = function(q, B, W) {
              return this.add(OQ[Z](q, VJ(B) ? B : (W = B) && {}, this), W);
            };
        },
        registerEase: function(J, Z) {
          V0[J] = E8(Z);
        },
        parseEase: function(J, Z) {
          return arguments.length ? E8(J, Z) : V0;
        },
        getById: function(J) {
          return f0.getById(J);
        },
        exportRoot: function(J, Z) {
          if (J === void 0)
            J = {};
          var K = new q9(J), $, H;
          K.smoothChildTiming = x9(J.smoothChildTiming), f0.remove(K), K._dp = 0, K._time = K._tTime = f0._time, $ = f0._first;
          while ($) {
            if (H = $._next, Z || !(!$._dur && $ instanceof p0 && $.vars.onComplete === $._targets[0]))
              FJ(K, $, $._start - $._delay);
            $ = H;
          }
          return FJ(f0, K, 0), K;
        },
        context: function(J, Z) {
          return J ? new MG(J, Z) : b0;
        },
        matchMedia: function(J) {
          return new uW(J);
        },
        matchMediaRefresh: function() {
          return A8.forEach(function(J) {
            var Z = J.conditions, K, $;
            for ($ in Z)
              if (Z[$])
                Z[$] = false, K = 1;
            K && J.revert();
          }) || vQ();
        },
        addEventListener: function(J, Z) {
          var K = JK[J] || (JK[J] = []);
          ~K.indexOf(Z) || K.push(Z);
        },
        removeEventListener: function(J, Z) {
          var K = JK[J], $ = K && K.indexOf(Z);
          $ >= 0 && K.splice($, 1);
        },
        utils: {
          wrap: jW,
          wrapYoyo: FW,
          distribute: HG,
          random: qG,
          snap: GG,
          normalize: NW,
          getUnit: W9,
          clamp: zW,
          splitColor: zG,
          toArray: a9,
          selector: hQ,
          mapRange: WG,
          pipe: YW,
          unitize: RW,
          interpolate: VW,
          shuffle: $G
        },
        install: iH,
        effects: OQ,
        ticker: b9,
        updateRoot: q9.updateRoot,
        plugins: S9,
        globalTimeline: f0,
        core: {
          PropTween: E9,
          globals: sH,
          Tween: p0,
          Timeline: q9,
          Animation: eZ,
          getCache: K8,
          _removeLinkedListItem: J1,
          reverting: function() {
            return B9;
          },
          context: function(J) {
            if (J && b0)
              b0.data.push(J), J._ctx = b0;
            return b0;
          },
          suppressOverwrites: function(J) {
            return uQ = J;
          }
        }
      };
      O9("to,from,fromTo,delayedCall,set,killTweensOf", function(Q) {
        return HK[Q] = p0[Q];
      });
      b9.add(q9.updateRoot);
      QZ = HK.to({}, { duration: 0 });
      N9 = HK.registerPlugin(
        {
          name: "attr",
          init: function(J, Z, K, $, H) {
            var G, q, B;
            this.tween = K;
            for (G in Z)
              B = J.getAttribute(G) || "", q = this.add(
                J,
                "setAttribute",
                (B || 0) + "",
                Z[G],
                $,
                H,
                0,
                0,
                G
              ), q.op = G, q.b = B, this._props.push(G);
          },
          render: function(J, Z) {
            var K = Z._pt;
            while (K)
              B9 ? K.set(K.t, K.p, K.b, K) : K.r(J, K.d), K = K._next;
          }
        },
        {
          name: "endArray",
          headless: 1,
          init: function(J, Z) {
            var K = Z.length;
            while (K--)
              this.add(J, K, J[K] || 0, Z[K], 0, 0, 0, 0, 0, 1);
          }
        },
        IQ("roundProps", yQ),
        IQ("modifiers"),
        IQ("snap", GG)
      ) || HK;
      p0.version = q9.version = N9.version = "3.13.0";
      oH = 1;
      gQ() && BZ();
      mW = V0.Power0, pW = V0.Power1, cW = V0.Power2, lW = V0.Power3, oW = V0.Power4, iW = V0.Linear, sW = V0.Quad, nW = V0.Cubic, rW = V0.Quart, aW = V0.Quint, tW = V0.Strong, eW = V0.Elastic, JU = V0.Back, ZU = V0.SteppedEase, KU = V0.Bounce, QU = V0.Sine, $U = V0.Expo, HU = V0.Circ;
    });
    var OG, H8, XZ, U$, S8, GU, EG, X$, qU = function() {
      return typeof window < "u";
    }, fJ, T8, zZ, UZ, AG = 1e8, z$, BU, WU, DJ, G$ = function(J, Z) {
      return Z.set(Z.t, Z.p, Math.round((Z.s + Z.c * J) * 1e4) / 1e4 + Z.u, Z);
    }, UU = function(J, Z) {
      return Z.set(
        Z.t,
        Z.p,
        J === 1 ? Z.e : Math.round((Z.s + Z.c * J) * 1e4) / 1e4 + Z.u,
        Z
      );
    }, XU = function(J, Z) {
      return Z.set(
        Z.t,
        Z.p,
        J ? Math.round((Z.s + Z.c * J) * 1e4) / 1e4 + Z.u : Z.b,
        Z
      );
    }, zU = function(J, Z) {
      var K = Z.s + Z.c * J;
      Z.set(Z.t, Z.p, ~~(K + (K < 0 ? -0.5 : 0.5)) + Z.u, Z);
    }, bG = function(J, Z) {
      return Z.set(Z.t, Z.p, J ? Z.e : Z.b, Z);
    }, xG = function(J, Z) {
      return Z.set(Z.t, Z.p, J !== 1 ? Z.b : Z.e, Z);
    }, LU = function(J, Z, K) {
      return J.style[Z] = K;
    }, YU = function(J, Z, K) {
      return J.style.setProperty(Z, K);
    }, RU = function(J, Z, K) {
      return J._gsap[Z] = K;
    }, NU = function(J, Z, K) {
      return J._gsap.scaleX = J._gsap.scaleY = K;
    }, jU = function(J, Z, K, $, H) {
      var G = J._gsap;
      G.scaleX = G.scaleY = K, G.renderTransform(H, G);
    }, FU = function(J, Z, K, $, H) {
      var G = J._gsap;
      G[Z] = K, G.renderTransform(H, G);
    }, h0 = "transform", y9, VU = function Q(J, Z) {
      var K = this, $ = this.target, H = $.style, G = $._gsap;
      if (J in fJ && H) {
        if (this.tfm = this.tfm || {}, J !== "transform")
          J = DJ[J] || J, ~J.indexOf(",") ? J.split(",").forEach(function(q) {
            return K.tfm[q] = xJ($, q);
          }) : this.tfm[J] = G.x ? G[J] : xJ($, J), J === y9 && (this.tfm.zOrigin = G.zOrigin);
        else
          return DJ.transform.split(",").forEach(function(q) {
            return Q.call(K, q, Z);
          });
        if (this.props.indexOf(h0) >= 0)
          return;
        if (G.svg)
          this.svgo = $.getAttribute("data-svg-origin"), this.props.push(y9, Z, "");
        J = h0;
      }
      (H || Z) && this.props.push(J, Z, H[J]);
    }, fG = function(J) {
      if (J.translate)
        J.removeProperty("translate"), J.removeProperty("scale"), J.removeProperty("rotate");
    }, DU = function() {
      var J = this.props, Z = this.target, K = Z.style, $ = Z._gsap, H, G;
      for (H = 0; H < J.length; H += 3)
        if (!J[H + 1])
          J[H + 2] ? K[J[H]] = J[H + 2] : K.removeProperty(
            J[H].substr(0, 2) === "--" ? J[H] : J[H].replace(z$, "-$1").toLowerCase()
          );
        else if (J[H + 1] === 2)
          Z[J[H]](J[H + 2]);
        else
          Z[J[H]] = J[H + 2];
      if (this.tfm) {
        for (G in this.tfm)
          $[G] = this.tfm[G];
        if ($.svg)
          $.renderTransform(), Z.setAttribute("data-svg-origin", this.svgo || "");
        if (H = X$(), (!H || !H.isStart) && !K[h0]) {
          if (fG(K), $.zOrigin && K[y9])
            K[y9] += " " + $.zOrigin + "px", $.zOrigin = 0, $.renderTransform();
          $.uncache = 1;
        }
      }
    }, hG = function(J, Z) {
      var K = { target: J, props: [], revert: DU, save: VU };
      return J._gsap || N9.core.getCache(J), Z && J.style && J.nodeType && Z.split(",").forEach(function($) {
        return K.save($);
      }), K;
    }, yG, q$ = function(J, Z) {
      var K = H8.createElementNS ? H8.createElementNS(
        (Z || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"),
        J
      ) : H8.createElement(J);
      return K && K.style ? K : H8.createElement(J);
    }, t9 = function Q(J, Z, K) {
      var $ = getComputedStyle(J);
      return $[Z] || $.getPropertyValue(Z.replace(z$, "-$1").toLowerCase()) || $.getPropertyValue(Z) || !K && Q(J, LZ(Z) || Z, 1) || "";
    }, CG, LZ = function(J, Z, K) {
      var $ = Z || S8, H = $.style, G = 5;
      if (J in H && !K)
        return J;
      J = J.charAt(0).toUpperCase() + J.substr(1);
      while (G-- && !(CG[G] + J in H))
        ;
      return G < 0 ? null : (G === 3 ? "ms" : G >= 0 ? CG[G] : "") + J;
    }, B$ = function() {
      if (qU() && window.document)
        OG = window, H8 = OG.document, XZ = H8.documentElement, S8 = q$("div") || { style: {} }, GU = q$("div"), h0 = LZ(h0), y9 = h0 + "Origin", S8.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", yG = !!LZ("perspective"), X$ = N9.core.reverting, U$ = 1;
    }, kG = function(J) {
      var Z = J.ownerSVGElement, K = q$(
        "svg",
        Z && Z.getAttribute("xmlns") || "http://www.w3.org/2000/svg"
      ), $ = J.cloneNode(true), H;
      $.style.display = "block", K.appendChild($), XZ.appendChild(K);
      try {
        H = $.getBBox();
      } catch (G) {
      }
      return K.removeChild($), XZ.removeChild(K), H;
    }, IG = function(J, Z) {
      var K = Z.length;
      while (K--)
        if (J.hasAttribute(Z[K]))
          return J.getAttribute(Z[K]);
    }, _G = function(J) {
      var Z, K;
      try {
        Z = J.getBBox();
      } catch ($) {
        Z = kG(J), K = 1;
      }
      return Z && (Z.width || Z.height) || K || (Z = kG(J)), Z && !Z.width && !Z.x && !Z.y ? {
        x: +IG(J, ["x", "cx", "x1"]) || 0,
        y: +IG(J, ["y", "cy", "y1"]) || 0,
        width: 0,
        height: 0
      } : Z;
    }, vG = function(J) {
      return !!(J.getCTM && (!J.parentNode || J.ownerSVGElement) && _G(J));
    }, b8 = function(J, Z) {
      if (Z) {
        var K = J.style, $;
        if (Z in fJ && Z !== y9)
          Z = h0;
        if (K.removeProperty) {
          if ($ = Z.substr(0, 2), $ === "ms" || Z.substr(0, 6) === "webkit")
            Z = "-" + Z;
          K.removeProperty($ === "--" ? Z : Z.replace(z$, "-$1").toLowerCase());
        } else
          K.removeAttribute(Z);
      }
    }, G8 = function(J, Z, K, $, H, G) {
      var q = new E9(J._pt, Z, K, 0, 1, G ? xG : bG);
      return J._pt = q, q.b = $, q.e = H, J._props.push(K), q;
    }, PG, MU, q8 = function Q(J, Z, K, $) {
      var H = parseFloat(K) || 0, G = (K + "").trim().substr((H + "").length) || "px", q = S8.style, B = BU.test(Z), W = J.tagName.toLowerCase() === "svg", U = (W ? "client" : "offset") + (B ? "Width" : "Height"), X = 100, z = $ === "px", L = $ === "%", R, Y, N, V;
      if ($ === G || !H || PG[$] || PG[G])
        return H;
      if (G !== "px" && !z && (H = Q(J, Z, K, "px")), V = J.getCTM && vG(J), (L || G === "%") && (fJ[Z] || ~Z.indexOf("adius")))
        return R = V ? J.getBBox()[B ? "width" : "height"] : J[U], u0(L ? H / R * X : H / 100 * R);
      if (q[B ? "width" : "height"] = X + (z ? G : $), Y = $ !== "rem" && ~Z.indexOf("adius") || $ === "em" && J.appendChild && !W ? J : J.parentNode, V)
        Y = (J.ownerSVGElement || {}).parentNode;
      if (!Y || Y === H8 || !Y.appendChild)
        Y = H8.body;
      if (N = Y._gsap, N && L && N.width && B && N.time === b9.time && !N.uncache)
        return u0(H / N.width * X);
      else {
        if (L && (Z === "height" || Z === "width")) {
          var F = J.style[Z];
          J.style[Z] = X + $, R = J[U], F ? J.style[Z] = F : b8(J, Z);
        } else
          (L || G === "%") && !MU[t9(Y, "display")] && (q.position = t9(J, "position")), Y === J && (q.position = "static"), Y.appendChild(S8), R = S8[U], Y.removeChild(S8), q.position = "absolute";
        if (B && L)
          N = K8(Y), N.time = b9.time, N.width = Y[U];
      }
      return u0(z ? R * H / X : R && H ? X / R * H : 0);
    }, xJ = function(J, Z, K, $) {
      var H;
      if (U$ || B$(), Z in DJ && Z !== "transform") {
        if (Z = DJ[Z], ~Z.indexOf(","))
          Z = Z.split(",")[0];
      }
      if (fJ[Z] && Z !== "transform")
        H = $1(J, $), H = Z !== "transformOrigin" ? H[Z] : H.svg ? H.origin : zK(t9(J, y9)) + " " + H.zOrigin + "px";
      else if (H = J.style[Z], !H || H === "auto" || $ || ~(H + "").indexOf("calc("))
        H = XK[Z] && XK[Z](J, Z, K) || t9(J, Z) || iQ(J, Z) || (Z === "opacity" ? 1 : 0);
      return K && !~(H + "").trim().indexOf(" ") ? q8(J, Z, H, K) + K : H;
    }, OU = function(J, Z, K, $) {
      if (!K || K === "none") {
        var H = LZ(Z, J, 1), G = H && t9(J, H, 1);
        if (G && G !== K)
          Z = H, K = G;
        else if (Z === "borderColor")
          K = t9(J, "borderTopColor");
      }
      var q = new E9(this._pt, J.style, Z, 0, 1, Z$), B = 0, W = 0, U, X, z, L, R, Y, N, V, F, j, D, M;
      if (q.b = K, q.e = $, K += "", $ += "", $.substring(0, 6) === "var(--")
        $ = t9(J, $.substring(4, $.indexOf(")")));
      if ($ === "auto")
        Y = J.style[Z], J.style[Z] = $, $ = t9(J, Z) || $, Y ? J.style[Z] = Y : b8(J, Z);
      if (U = [K, $], nQ(U), K = U[0], $ = U[1], z = K.match(C8) || [], M = $.match(C8) || [], M.length) {
        while (X = C8.exec($)) {
          if (N = X[0], F = $.substring(B, X.index), R)
            R = (R + 1) % 5;
          else if (F.substr(-5) === "rgba(" || F.substr(-5) === "hsla(")
            R = 1;
          if (N !== (Y = z[W++] || "")) {
            if (L = parseFloat(Y) || 0, D = Y.substr((L + "").length), N.charAt(1) === "=" && (N = k8(L, N) + D), V = parseFloat(N), j = N.substr((V + "").length), B = C8.lastIndex - j.length, !j) {
              if (j = j || f9.units[Z] || D, B === $.length)
                $ += j, q.e += j;
            }
            if (D !== j)
              L = q8(J, Z, Y, j) || 0;
            q._pt = {
              _next: q._pt,
              p: F || W === 1 ? F : ",",
              s: L,
              c: V - L,
              m: R && R < 4 || Z === "zIndex" ? Math.round : 0
            };
          }
        }
        q.c = B < $.length ? $.substring(B, $.length) : "";
      } else
        q.r = Z === "display" && $ === "none" ? xG : bG;
      return mQ.test($) && (q.e = 0), this._pt = q, q;
    }, wG, EU = function(J) {
      var Z = J.split(" "), K = Z[0], $ = Z[1] || "50%";
      if (K === "top" || K === "bottom" || $ === "left" || $ === "right")
        J = K, K = $, $ = J;
      return Z[0] = wG[K] || K, Z[1] = wG[$] || $, Z.join(" ");
    }, AU = function(J, Z) {
      if (Z.tween && Z.tween._time === Z.tween._dur) {
        var K = Z.t, $ = K.style, H = Z.u, G = K._gsap, q, B, W;
        if (H === "all" || H === true)
          $.cssText = "", B = 1;
        else {
          H = H.split(","), W = H.length;
          while (--W > -1) {
            if (q = H[W], fJ[q])
              B = 1, q = q === "transformOrigin" ? y9 : h0;
            b8(K, q);
          }
        }
        if (B) {
          if (b8(K, h0), G)
            G.svg && K.removeAttribute("transform"), $.scale = $.rotate = $.translate = "none", $1(K, 1), G.uncache = 1, fG($);
        }
      }
    }, XK, Q1, uG, gG = function(J) {
      return J === "matrix(1, 0, 0, 1, 0, 0)" || J === "none" || !J;
    }, TG = function(J) {
      var Z = t9(J, h0);
      return gG(Z) ? Q1 : Z.substr(7).match(dQ).map(u0);
    }, L$ = function(J, Z) {
      var K = J._gsap || K8(J), $ = J.style, H = TG(J), G, q, B, W;
      if (K.svg && J.getAttribute("transform"))
        return B = J.transform.baseVal.consolidate().matrix, H = [B.a, B.b, B.c, B.d, B.e, B.f], H.join(",") === "1,0,0,1,0,0" ? Q1 : H;
      else if (H === Q1 && !J.offsetParent && J !== XZ && !K.svg) {
        if (B = $.display, $.display = "block", G = J.parentNode, !G || !J.offsetParent && !J.getBoundingClientRect().width)
          W = 1, q = J.nextElementSibling, XZ.appendChild(J);
        if (H = TG(J), B ? $.display = B : b8(J, "display"), W)
          q ? G.insertBefore(J, q) : G ? G.appendChild(J) : XZ.removeChild(J);
      }
      return Z && H.length > 6 ? [H[0], H[1], H[4], H[5], H[12], H[13]] : H;
    }, W$ = function(J, Z, K, $, H, G) {
      var q = J._gsap, B = H || L$(J, true), W = q.xOrigin || 0, U = q.yOrigin || 0, X = q.xOffset || 0, z = q.yOffset || 0, L = B[0], R = B[1], Y = B[2], N = B[3], V = B[4], F = B[5], j = Z.split(" "), D = parseFloat(j[0]) || 0, M = parseFloat(j[1]) || 0, O, A, k, w;
      if (!K)
        O = _G(J), D = O.x + (~j[0].indexOf("%") ? D / 100 * O.width : D), M = O.y + (~(j[1] || j[0]).indexOf("%") ? M / 100 * O.height : M);
      else if (B !== Q1 && (A = L * N - R * Y))
        k = D * (N / A) + M * (-Y / A) + (Y * F - N * V) / A, w = D * (-R / A) + M * (L / A) - (L * F - R * V) / A, D = k, M = w;
      if ($ || $ !== false && q.smooth)
        V = D - W, F = M - U, q.xOffset = X + (V * L + F * Y) - V, q.yOffset = z + (V * R + F * N) - F;
      else
        q.xOffset = q.yOffset = 0;
      if (q.xOrigin = D, q.yOrigin = M, q.smooth = !!$, q.origin = Z, q.originIsAbsolute = !!K, J.style[y9] = "0px 0px", G)
        G8(G, q, "xOrigin", W, D), G8(G, q, "yOrigin", U, M), G8(G, q, "xOffset", X, q.xOffset), G8(G, q, "yOffset", z, q.yOffset);
      J.setAttribute("data-svg-origin", D + " " + M);
    }, $1 = function(J, Z) {
      var K = J._gsap || new rQ(J);
      if ("x" in K && !Z && !K.uncache)
        return K;
      var $ = J.style, H = K.scaleX < 0, G = "px", q = "deg", B = getComputedStyle(J), W = t9(J, y9) || "0", U, X, z, L, R, Y, N, V, F, j, D, M, O, A, k, w, S, h, I, T, f, P, E, x, _, g, C, m, l, e, s, a;
      if (U = X = z = Y = N = V = F = j = D = 0, L = R = 1, K.svg = !!(J.getCTM && vG(J)), B.translate) {
        if (B.translate !== "none" || B.scale !== "none" || B.rotate !== "none")
          $[h0] = (B.translate !== "none" ? "translate3d(" + (B.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (B.rotate !== "none" ? "rotate(" + B.rotate + ") " : "") + (B.scale !== "none" ? "scale(" + B.scale.split(" ").join(",") + ") " : "") + (B[h0] !== "none" ? B[h0] : "");
        $.scale = $.rotate = $.translate = "none";
      }
      if (A = L$(J, K.svg), K.svg) {
        if (K.uncache)
          _ = J.getBBox(), W = K.xOrigin - _.x + "px " + (K.yOrigin - _.y) + "px", x = "";
        else
          x = !Z && J.getAttribute("data-svg-origin");
        W$(J, x || W, !!x || K.originIsAbsolute, K.smooth !== false, A);
      }
      if (M = K.xOrigin || 0, O = K.yOrigin || 0, A !== Q1) {
        if (h = A[0], I = A[1], T = A[2], f = A[3], U = P = A[4], X = E = A[5], A.length === 6) {
          if (L = Math.sqrt(h * h + I * I), R = Math.sqrt(f * f + T * T), Y = h || I ? UZ(I, h) * T8 : 0, F = T || f ? UZ(T, f) * T8 + Y : 0, F && (R *= Math.abs(Math.cos(F * zZ))), K.svg)
            U -= M - (M * h + O * T), X -= O - (M * I + O * f);
        } else {
          if (a = A[6], e = A[7], C = A[8], m = A[9], l = A[10], s = A[11], U = A[12], X = A[13], z = A[14], k = UZ(a, l), N = k * T8, k)
            w = Math.cos(-k), S = Math.sin(-k), x = P * w + C * S, _ = E * w + m * S, g = a * w + l * S, C = P * -S + C * w, m = E * -S + m * w, l = a * -S + l * w, s = e * -S + s * w, P = x, E = _, a = g;
          if (k = UZ(-T, l), V = k * T8, k)
            w = Math.cos(-k), S = Math.sin(-k), x = h * w - C * S, _ = I * w - m * S, g = T * w - l * S, s = f * S + s * w, h = x, I = _, T = g;
          if (k = UZ(I, h), Y = k * T8, k)
            w = Math.cos(k), S = Math.sin(k), x = h * w + I * S, _ = P * w + E * S, I = I * w - h * S, E = E * w - P * S, h = x, P = _;
          if (N && Math.abs(N) + Math.abs(Y) > 359.9)
            N = Y = 0, V = 180 - V;
          L = u0(Math.sqrt(h * h + I * I + T * T)), R = u0(Math.sqrt(E * E + a * a)), k = UZ(P, E), F = Math.abs(k) > 2e-4 ? k * T8 : 0, D = s ? 1 / (s < 0 ? -s : s) : 0;
        }
        if (K.svg)
          x = J.getAttribute("transform"), K.forceCSS = J.setAttribute("transform", "") || !gG(t9(J, h0)), x && J.setAttribute("transform", x);
      }
      if (Math.abs(F) > 90 && Math.abs(F) < 270)
        if (H)
          L *= -1, F += Y <= 0 ? 180 : -180, Y += Y <= 0 ? 180 : -180;
        else
          R *= -1, F += F <= 0 ? 180 : -180;
      if (Z = Z || K.uncache, K.x = U - ((K.xPercent = U && (!Z && K.xPercent || (Math.round(J.offsetWidth / 2) === Math.round(-U) ? -50 : 0))) ? J.offsetWidth * K.xPercent / 100 : 0) + G, K.y = X - ((K.yPercent = X && (!Z && K.yPercent || (Math.round(J.offsetHeight / 2) === Math.round(-X) ? -50 : 0))) ? J.offsetHeight * K.yPercent / 100 : 0) + G, K.z = z + G, K.scaleX = u0(L), K.scaleY = u0(R), K.rotation = u0(Y) + q, K.rotationX = u0(N) + q, K.rotationY = u0(V) + q, K.skewX = F + q, K.skewY = j + q, K.transformPerspective = D + G, K.zOrigin = parseFloat(W.split(" ")[2]) || !Z && K.zOrigin || 0)
        $[y9] = zK(W);
      return K.xOffset = K.yOffset = 0, K.force3D = f9.force3D, K.renderTransform = K.svg ? kU : yG ? dG : CU, K.uncache = 0, K;
    }, zK = function(J) {
      return (J = J.split(" "))[0] + " " + J[1];
    }, H$ = function(J, Z, K) {
      var $ = W9(Z);
      return u0(parseFloat(Z) + parseFloat(q8(J, "x", K + "px", $))) + $;
    }, CU = function(J, Z) {
      Z.z = "0px", Z.rotationY = Z.rotationX = "0deg", Z.force3D = 0, dG(J, Z);
    }, P8 = "0deg", K1 = "0px", w8 = ") ", dG = function(J, Z) {
      var K = Z || this, $ = K.xPercent, H = K.yPercent, G = K.x, q = K.y, B = K.z, W = K.rotation, U = K.rotationY, X = K.rotationX, z = K.skewX, L = K.skewY, R = K.scaleX, Y = K.scaleY, N = K.transformPerspective, V = K.force3D, F = K.target, j = K.zOrigin, D = "", M = V === "auto" && J && J !== 1 || V === true;
      if (j && (X !== P8 || U !== P8)) {
        var O = parseFloat(U) * zZ, A = Math.sin(O), k = Math.cos(O), w;
        O = parseFloat(X) * zZ, w = Math.cos(O), G = H$(F, G, A * w * -j), q = H$(F, q, -Math.sin(O) * -j), B = H$(F, B, k * w * -j + j);
      }
      if (N !== K1)
        D += "perspective(" + N + w8;
      if ($ || H)
        D += "translate(" + $ + "%, " + H + "%) ";
      if (M || G !== K1 || q !== K1 || B !== K1)
        D += B !== K1 || M ? "translate3d(" + G + ", " + q + ", " + B + ") " : "translate(" + G + ", " + q + w8;
      if (W !== P8)
        D += "rotate(" + W + w8;
      if (U !== P8)
        D += "rotateY(" + U + w8;
      if (X !== P8)
        D += "rotateX(" + X + w8;
      if (z !== P8 || L !== P8)
        D += "skew(" + z + ", " + L + w8;
      if (R !== 1 || Y !== 1)
        D += "scale(" + R + ", " + Y + w8;
      F.style[h0] = D || "translate(0, 0)";
    }, kU = function(J, Z) {
      var K = Z || this, $ = K.xPercent, H = K.yPercent, G = K.x, q = K.y, B = K.rotation, W = K.skewX, U = K.skewY, X = K.scaleX, z = K.scaleY, L = K.target, R = K.xOrigin, Y = K.yOrigin, N = K.xOffset, V = K.yOffset, F = K.forceCSS, j = parseFloat(G), D = parseFloat(q), M, O, A, k, w;
      if (B = parseFloat(B), W = parseFloat(W), U = parseFloat(U), U)
        U = parseFloat(U), W += U, B += U;
      if (B || W) {
        if (B *= zZ, W *= zZ, M = Math.cos(B) * X, O = Math.sin(B) * X, A = Math.sin(B - W) * -z, k = Math.cos(B - W) * z, W) {
          if (U *= zZ, w = Math.tan(W - U), w = Math.sqrt(1 + w * w), A *= w, k *= w, U)
            w = Math.tan(U), w = Math.sqrt(1 + w * w), M *= w, O *= w;
        }
        M = u0(M), O = u0(O), A = u0(A), k = u0(k);
      } else
        M = X, k = z, O = A = 0;
      if (j && !~(G + "").indexOf("px") || D && !~(q + "").indexOf("px"))
        j = q8(L, "x", G, "px"), D = q8(L, "y", q, "px");
      if (R || Y || N || V)
        j = u0(j + R - (R * M + Y * A) + N), D = u0(D + Y - (R * O + Y * k) + V);
      if ($ || H)
        w = L.getBBox(), j = u0(j + $ / 100 * w.width), D = u0(D + H / 100 * w.height);
      w = "matrix(" + M + "," + O + "," + A + "," + k + "," + j + "," + D + ")", L.setAttribute("transform", w), F && (L.style[h0] = w);
    }, IU = function(J, Z, K, $, H) {
      var G = 360, q = t0(H), B = parseFloat(H) * (q && ~H.indexOf("rad") ? T8 : 1), W = B - $, U = $ + W + "deg", X, z;
      if (q) {
        if (X = H.split("_")[1], X === "short") {
          if (W %= G, W !== W % (G / 2))
            W += W < 0 ? G : -G;
        }
        if (X === "cw" && W < 0)
          W = (W + G * AG) % G - ~~(W / G) * G;
        else if (X === "ccw" && W > 0)
          W = (W - G * AG) % G - ~~(W / G) * G;
      }
      return J._pt = z = new E9(J._pt, Z, K, $, W, UU), z.e = U, z.u = "deg", J._props.push(K), z;
    }, SG = function(J, Z) {
      for (var K in Z)
        J[K] = Z[K];
      return J;
    }, PU = function(J, Z, K) {
      var $ = SG({}, K._gsap), H = "perspective,force3D,transformOrigin,svgOrigin", G = K.style, q, B, W, U, X, z, L, R;
      if ($.svg)
        W = K.getAttribute("transform"), K.setAttribute("transform", ""), G[h0] = Z, q = $1(K, 1), b8(K, h0), K.setAttribute("transform", W);
      else
        W = getComputedStyle(K)[h0], G[h0] = Z, q = $1(K, 1), G[h0] = W;
      for (B in fJ)
        if (W = $[B], U = q[B], W !== U && H.indexOf(B) < 0)
          L = W9(W), R = W9(U), X = L !== R ? q8(K, B, W, R) : parseFloat(W), z = parseFloat(U), J._pt = new E9(J._pt, q, B, X, z - X, G$), J._pt.u = R || 0, J._props.push(B);
      SG(q, $);
    }, Y$;
    var mG = g9(() => {
      $$();
      fJ = {}, T8 = 180 / Math.PI, zZ = Math.PI / 180, UZ = Math.atan2, z$ = /([A-Z])/g, BU = /(left|right|width|margin|padding|x)/i, WU = /[\s,\(]\S/, DJ = {
        autoAlpha: "opacity,visibility",
        scale: "scaleX,scaleY",
        alpha: "opacity"
      }, y9 = h0 + "Origin", CG = "O,Moz,ms,Ms,Webkit".split(","), PG = { deg: 1, rad: 1, turn: 1 }, MU = { grid: 1, flex: 1 }, wG = {
        top: "0%",
        bottom: "100%",
        left: "0%",
        right: "100%",
        center: "50%"
      }, XK = {
        clearProps: function(J, Z, K, $, H) {
          if (H.data !== "isFromStart") {
            var G = J._pt = new E9(J._pt, Z, K, 0, 0, AU);
            return G.u = $, G.pr = -10, G.tween = H, J._props.push(K), 1;
          }
        }
      }, Q1 = [1, 0, 0, 1, 0, 0], uG = {};
      O9("padding,margin,Width,Radius", function(Q, J) {
        var Z = "Top", K = "Right", $ = "Bottom", H = "Left", G = (J < 3 ? [Z, K, $, H] : [Z + H, Z + K, $ + K, $ + H]).map(
          function(q) {
            return J < 2 ? Q + q : "border" + q + Q;
          }
        );
        XK[J > 1 ? "border" + Q : Q] = function(q, B, W, U, X) {
          var z, L;
          if (arguments.length < 4)
            return z = G.map(function(R) {
              return xJ(q, R, W);
            }), L = z.join(" "), L.split(z[0]).length === 5 ? z[0] : L;
          z = (U + "").split(" "), L = {}, G.forEach(function(R, Y) {
            return L[R] = z[Y] = z[Y] || z[(Y - 1) / 2 | 0];
          }), q.init(B, L, X);
        };
      });
      Y$ = {
        name: "css",
        register: B$,
        targetTest: function(J) {
          return J.style && J.nodeType;
        },
        init: function(J, Z, K, $, H) {
          var G = this._props, q = J.style, B = K.vars.startAt, W, U, X, z, L, R, Y, N, V, F, j, D, M, O, A, k;
          U$ || B$(), this.styles = this.styles || hG(J), k = this.styles.props, this.tween = K;
          for (Y in Z) {
            if (Y === "autoRound")
              continue;
            if (U = Z[Y], S9[Y] && tQ(Y, Z, K, $, J, H))
              continue;
            if (L = typeof U, R = XK[Y], L === "function")
              U = U.call(K, $, J, H), L = typeof U;
            if (L === "string" && ~U.indexOf("random("))
              U = WZ(U);
            if (R)
              R(this, J, Y, U, K) && (A = 1);
            else if (Y.substr(0, 2) === "--") {
              if (W = (getComputedStyle(J).getPropertyValue(Y) + "").trim(), U += "", SJ.lastIndex = 0, !SJ.test(W))
                N = W9(W), V = W9(U);
              V ? N !== V && (W = q8(J, Y, W, V) + V) : N && (U += N), this.add(q, "setProperty", W, U, $, H, 0, 0, Y), G.push(Y), k.push(Y, 0, q[Y]);
            } else if (L !== "undefined") {
              if (B && Y in B)
                W = typeof B[Y] === "function" ? B[Y].call(K, $, J, H) : B[Y], t0(W) && ~W.indexOf("random(") && (W = WZ(W)), W9(W + "") || W === "auto" || (W += f9.units[Y] || W9(xJ(J, Y)) || ""), (W + "").charAt(1) === "=" && (W = xJ(J, Y));
              else
                W = xJ(J, Y);
              if (z = parseFloat(W), F = L === "string" && U.charAt(1) === "=" && U.substr(0, 2), F && (U = U.substr(2)), X = parseFloat(U), Y in DJ) {
                if (Y === "autoAlpha") {
                  if (z === 1 && xJ(J, "visibility") === "hidden" && X)
                    z = 0;
                  k.push("visibility", 0, q.visibility), G8(
                    this,
                    q,
                    "visibility",
                    z ? "inherit" : "hidden",
                    X ? "inherit" : "hidden",
                    !X
                  );
                }
                if (Y !== "scale" && Y !== "transform")
                  Y = DJ[Y], ~Y.indexOf(",") && (Y = Y.split(",")[0]);
              }
              if (j = Y in fJ, j) {
                if (this.styles.save(Y), L === "string" && U.substring(0, 6) === "var(--")
                  U = t9(J, U.substring(4, U.indexOf(")"))), X = parseFloat(U);
                if (!D)
                  M = J._gsap, M.renderTransform && !Z.parseTransform || $1(J, Z.parseTransform), O = Z.smoothOrigin !== false && M.smooth, D = this._pt = new E9(this._pt, q, h0, 0, 1, M.renderTransform, M, 0, -1), D.dep = 1;
                if (Y === "scale")
                  this._pt = new E9(
                    this._pt,
                    M,
                    "scaleY",
                    M.scaleY,
                    (F ? k8(M.scaleY, F + X) : X) - M.scaleY || 0,
                    G$
                  ), this._pt.u = 0, G.push("scaleY", Y), Y += "X";
                else if (Y === "transformOrigin") {
                  if (k.push(y9, 0, q[y9]), U = EU(U), M.svg)
                    W$(J, U, 0, O, 0, this);
                  else
                    V = parseFloat(U.split(" ")[2]) || 0, V !== M.zOrigin && G8(this, M, "zOrigin", M.zOrigin, V), G8(this, q, Y, zK(W), zK(U));
                  continue;
                } else if (Y === "svgOrigin") {
                  W$(J, U, 1, O, 0, this);
                  continue;
                } else if (Y in uG) {
                  IU(this, M, Y, z, F ? k8(z, F + U) : U);
                  continue;
                } else if (Y === "smoothOrigin") {
                  G8(this, M, "smooth", M.smooth, U);
                  continue;
                } else if (Y === "force3D") {
                  M[Y] = U;
                  continue;
                } else if (Y === "transform") {
                  PU(this, U, J);
                  continue;
                }
              } else if (!(Y in q))
                Y = LZ(Y) || Y;
              if (j || (X || X === 0) && (z || z === 0) && !WU.test(U) && Y in q) {
                if (N = (W + "").substr((z + "").length), X || (X = 0), V = W9(U) || (Y in f9.units ? f9.units[Y] : N), N !== V && (z = q8(J, Y, W, V)), this._pt = new E9(
                  this._pt,
                  j ? M : q,
                  Y,
                  z,
                  (F ? k8(z, F + X) : X) - z,
                  !j && (V === "px" || Y === "zIndex") && Z.autoRound !== false ? zU : G$
                ), this._pt.u = V || 0, N !== V && V !== "%")
                  this._pt.b = W, this._pt.r = XU;
              } else if (!(Y in q)) {
                if (Y in J)
                  this.add(J, Y, W || J[Y], F ? F + U : U, $, H);
                else if (Y !== "parseTransform") {
                  qK(Y, U);
                  continue;
                }
              } else
                OU.call(this, J, Y, W, F ? F + U : U);
              j || (Y in q ? k.push(Y, 0, q[Y]) : typeof J[Y] === "function" ? k.push(Y, 2, J[Y]()) : k.push(Y, 1, W || J[Y])), G.push(Y);
            }
          }
          A && Q$(this);
        },
        render: function(J, Z) {
          if (Z.tween._time || !X$()) {
            var K = Z._pt;
            while (K)
              K.r(J, K.d), K = K._next;
          } else
            Z.styles.revert();
        },
        get: xJ,
        aliases: DJ,
        getSetter: function(J, Z, K) {
          var $ = DJ[Z];
          return $ && $.indexOf(",") < 0 && (Z = $), Z in fJ && Z !== y9 && (J._gsap.x || xJ(J, "x")) ? K && EG === K ? Z === "scale" ? NU : RU : (EG = K || {}) && (Z === "scale" ? jU : FU) : J.style && !GK(J.style[Z]) ? LU : ~Z.indexOf("-") ? YU : UK(J, Z);
        },
        core: { _removeProperty: b8, _getMatrix: L$ }
      };
      N9.utils.checkPrefix = LZ;
      N9.core.getStyleSaver = hG;
      (function(Q, J, Z, K) {
        var $ = O9(Q + "," + J + "," + Z, function(H) {
          fJ[H] = 1;
        });
        O9(J, function(H) {
          f9.units[H] = "deg", uG[H] = 1;
        }), DJ[$[13]] = Q + "," + J, O9(K, function(H) {
          var G = H.split(":");
          DJ[G[1]] = $[G[0]];
        });
      })(
        "x,y,z,scale,scaleX,scaleY,xPercent,yPercent",
        "rotation,rotationX,rotationY,skewX,skewY",
        "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
        "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"
      );
      O9(
        "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
        function(Q) {
          f9.units[Q] = "px";
        }
      );
      N9.registerPlugin(Y$);
    });
    var H1, Fz;
    var pG = g9(() => {
      $$();
      mG();
      H1 = N9.registerPlugin(Y$) || N9, Fz = H1.core.Tween;
    });
    function cG(Q, J) {
      for (var Z = 0; Z < J.length; Z++) {
        var K = J[Z];
        if (K.enumerable = K.enumerable || false, K.configurable = true, "value" in K)
          K.writable = true;
        Object.defineProperty(Q, K.key, K);
      }
    }
    function wU(Q, J, Z) {
      if (J)
        cG(Q.prototype, J);
      if (Z)
        cG(Q, Z);
      return Q;
    }
    var U9, RK, TU, p9, B8, W8, RZ, oG, x8, q1, iG, hJ, BJ, sG, nG = function() {
      return U9 || typeof window < "u" && (U9 = window.gsap) && U9.registerPlugin && U9;
    }, rG = 1, YZ, U0, WJ, B1, R$ = function(J, Z) {
      return Z;
    }, SU = function() {
      var J = q1.core, Z = J.bridge || {}, K = J._scrollers, $ = J._proxies;
      K.push.apply(K, U0), $.push.apply($, WJ), U0 = K, WJ = $, R$ = function(G, q) {
        return Z[G](q);
      };
    }, _J = function(J, Z) {
      return ~WJ.indexOf(J) && WJ[WJ.indexOf(J) + 1][Z];
    }, W1 = function(J) {
      return !!~iG.indexOf(J);
    }, C9 = function(J, Z, K, $, H) {
      return J.addEventListener(Z, K, { passive: $ !== false, capture: !!H });
    }, A9 = function(J, Z, K, $) {
      return J.removeEventListener(Z, K, !!$);
    }, LK = "scrollLeft", YK = "scrollTop", N$ = function() {
      return hJ && hJ.isPressed || U0.cache++;
    }, NK = function(J, Z) {
      var K = function $(H) {
        if (H || H === 0) {
          rG && (p9.history.scrollRestoration = "manual");
          var G = hJ && hJ.isPressed;
          H = $.v = Math.round(H) || (hJ && hJ.iOS ? 1 : 0), J(H), $.cacheID = U0.cache, G && R$("ss", H);
        } else if (Z || U0.cache !== $.cacheID || R$("ref"))
          $.cacheID = U0.cache, $.v = J();
        return $.v + $.offset;
      };
      return K.offset = 0, J && K;
    }, j9, n0, k9 = function(J, Z) {
      return (Z && Z._ctx && Z._ctx.selector || U9.utils.toArray)(J)[0] || (typeof J === "string" && U9.config().nullTargetWarn !== false ? console.warn("Element not found:", J) : null);
    }, bU = function(J, Z) {
      var K = Z.length;
      while (K--)
        if (Z[K] === J || Z[K].contains(J))
          return true;
      return false;
    }, yJ = function(J, Z) {
      var { s: K, sc: $ } = Z;
      W1(J) && (J = B8.scrollingElement || W8);
      var H = U0.indexOf(J), G = $ === n0.sc ? 1 : 2;
      !~H && (H = U0.push(J) - 1), U0[H + G] || C9(J, "scroll", N$);
      var q = U0[H + G], B = q || (U0[H + G] = NK(_J(J, K), true) || (W1(J) ? $ : NK(function(W) {
        return arguments.length ? J[K] = W : J[K];
      })));
      return B.target = J, q || (B.smooth = U9.getProperty(J, "scrollBehavior") === "smooth"), B;
    }, jK = function(J, Z, K) {
      var $ = J, H = J, G = B1(), q = G, B = Z || 50, W = Math.max(500, B * 3), U = function(R, Y) {
        var N = B1();
        if (Y || N - G > B)
          H = $, $ = R, q = G, G = N;
        else if (K)
          $ += R;
        else
          $ = H + (R - H) / (N - q) * (G - q);
      }, X = function() {
        H = $ = K ? 0 : $, q = G = 0;
      }, z = function(R) {
        var Y = q, N = H, V = B1();
        return (R || R === 0) && R !== $ && U(R), G === q || V - q > W ? 0 : ($ + (K ? N : -N)) / ((K ? V : G) - Y) * 1e3;
      };
      return { update: U, reset: X, getVelocity: z };
    }, G1 = function(J, Z) {
      return Z && !J._gsapAllow && J.preventDefault(), J.changedTouches ? J.changedTouches[0] : J;
    }, lG = function(J) {
      var Z = Math.max.apply(Math, J), K = Math.min.apply(Math, J);
      return Math.abs(Z) >= Math.abs(K) ? Z : K;
    }, aG = function() {
      q1 = U9.core.globals().ScrollTrigger, q1 && q1.core && SU();
    }, tG = function(J) {
      if (U9 = J || nG(), !RK && U9 && typeof document < "u" && document.body)
        p9 = window, B8 = document, W8 = B8.documentElement, RZ = B8.body, iG = [p9, B8, W8, RZ], TU = U9.utils.clamp, sG = U9.core.context || function() {
        }, x8 = "onpointerenter" in RZ ? "pointer" : "mouse", oG = g0.isTouch = p9.matchMedia && p9.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in p9 || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, BJ = g0.eventTypes = ("ontouchstart" in W8 ? "touchstart,touchmove,touchcancel,touchend" : !("onpointerdown" in W8) ? "mousedown,mousemove,mouseup,mouseup" : "pointerdown,pointermove,pointercancel,pointerup").split(","), setTimeout(function() {
          return rG = 0;
        }, 500), aG(), RK = 1;
      return RK;
    }, g0;
    var eG = g9(() => {
      YZ = [], U0 = [], WJ = [], B1 = Date.now, j9 = {
        s: LK,
        p: "left",
        p2: "Left",
        os: "right",
        os2: "Right",
        d: "width",
        d2: "Width",
        a: "x",
        sc: NK(function(Q) {
          return arguments.length ? p9.scrollTo(Q, n0.sc()) : p9.pageXOffset || B8[LK] || W8[LK] || RZ[LK] || 0;
        })
      }, n0 = {
        s: YK,
        p: "top",
        p2: "Top",
        os: "bottom",
        os2: "Bottom",
        d: "height",
        d2: "Height",
        a: "y",
        op: j9,
        sc: NK(function(Q) {
          return arguments.length ? p9.scrollTo(j9.sc(), Q) : p9.pageYOffset || B8[YK] || W8[YK] || RZ[YK] || 0;
        })
      };
      j9.op = n0;
      U0.cache = 0;
      g0 = function() {
        function Q(Z) {
          this.init(Z);
        }
        var J = Q.prototype;
        return J.init = function(K) {
          RK || tG(U9) || console.warn("Please gsap.registerPlugin(Observer)"), q1 || aG();
          var {
            tolerance: $,
            dragMinimum: H,
            type: G,
            target: q,
            lineHeight: B,
            debounce: W,
            preventDefault: U,
            onStop: X,
            onStopDelay: z,
            ignore: L,
            wheelSpeed: R,
            event: Y,
            onDragStart: N,
            onDragEnd: V,
            onDrag: F,
            onPress: j,
            onRelease: D,
            onRight: M,
            onLeft: O,
            onUp: A,
            onDown: k,
            onChangeX: w,
            onChangeY: S,
            onChange: h,
            onToggleX: I,
            onToggleY: T,
            onHover: f,
            onHoverEnd: P,
            onMove: E,
            ignoreCheck: x,
            isNormalizer: _,
            onGestureStart: g,
            onGestureEnd: C,
            onWheel: m,
            onEnable: l,
            onDisable: e,
            onClick: s,
            scrollSpeed: a,
            capture: J0,
            allowClicks: N0,
            lockAxis: D0,
            onLockAxis: i
          } = K;
          this.target = q = k9(q) || W8, this.vars = K, L && (L = U9.utils.toArray(L)), $ = $ || 1e-9, H = H || 0, R = R || 1, a = a || 1, G = G || "wheel,touch,pointer", W = W !== false, B || (B = parseFloat(p9.getComputedStyle(RZ).lineHeight) || 22);
          var v, o, Y0, c, t, o0, y0, b = this, Q0 = 0, j0 = 0, M0 = K.passive || !U && K.passive !== false, u = yJ(q, j9), i9 = yJ(q, n0), nJ = u(), j8 = i9(), Z9 = ~G.indexOf("touch") && !~G.indexOf("pointer") && BJ[0] === "pointerdown", rJ = W1(q), d0 = q.ownerDocument || B8, QJ = [0, 0, 0], s9 = [0, 0, 0], IJ = 0, gZ = function() {
            return IJ = B1();
          }, i0 = function(r, E0) {
            return (b.event = r) && L && bU(r.target, L) || E0 && Z9 && r.pointerType !== "touch" || x && x(r, E0);
          }, s1 = function() {
            b._vx.reset(), b._vy.reset(), o.pause(), X && X(b);
          }, PJ = function() {
            var r = b.deltaX = lG(QJ), E0 = b.deltaY = lG(s9), d = Math.abs(r) >= $, $0 = Math.abs(E0) >= $;
            if (h && (d || $0) && h(b, r, E0, QJ, s9), d)
              M && b.deltaX > 0 && M(b), O && b.deltaX < 0 && O(b), w && w(b), I && b.deltaX < 0 !== Q0 < 0 && I(b), Q0 = b.deltaX, QJ[0] = QJ[1] = QJ[2] = 0;
            if ($0)
              k && b.deltaY > 0 && k(b), A && b.deltaY < 0 && A(b), S && S(b), T && b.deltaY < 0 !== j0 < 0 && T(b), j0 = b.deltaY, s9[0] = s9[1] = s9[2] = 0;
            if (c || Y0) {
              if (E && E(b), Y0)
                N && Y0 === 1 && N(b), F && F(b), Y0 = 0;
              c = false;
            }
            if (o0 && !(o0 = false) && i && i(b), t)
              m(b), t = false;
            v = 0;
          }, JZ = function(r, E0, d) {
            QJ[d] += r, s9[d] += E0, b._vx.update(r), b._vy.update(E0), W ? v || (v = requestAnimationFrame(PJ)) : PJ();
          }, ZZ = function(r, E0) {
            if (D0 && !y0)
              b.axis = y0 = Math.abs(r) > Math.abs(E0) ? "x" : "y", o0 = true;
            if (y0 !== "y")
              QJ[2] += r, b._vx.update(r, true);
            if (y0 !== "x")
              s9[2] += E0, b._vy.update(E0, true);
            W ? v || (v = requestAnimationFrame(PJ)) : PJ();
          }, aJ = function(r) {
            if (i0(r, 1))
              return;
            r = G1(r, U);
            var { clientX: E0, clientY: d } = r, $0 = E0 - b.x, n = d - b.y, H0 = b.isDragging;
            if (b.x = E0, b.y = d, H0 || ($0 || n) && (Math.abs(b.startX - E0) >= H || Math.abs(b.startY - d) >= H))
              Y0 = H0 ? 2 : 1, H0 || (b.isDragging = true), ZZ($0, n);
          }, F8 = b.onPress = function(q0) {
            if (i0(q0, 1) || q0 && q0.button)
              return;
            b.axis = y0 = null, o.pause(), b.isPressed = true, q0 = G1(q0), Q0 = j0 = 0, b.startX = b.x = q0.clientX, b.startY = b.y = q0.clientY, b._vx.reset(), b._vy.reset(), C9(_ ? q : d0, BJ[1], aJ, M0, true), b.deltaX = b.deltaY = 0, j && j(b);
          }, R0 = b.onRelease = function(q0) {
            if (i0(q0, 1))
              return;
            A9(_ ? q : d0, BJ[1], aJ, true);
            var r = !isNaN(b.y - b.startY), E0 = b.isDragging, d = E0 && (Math.abs(b.x - b.startX) > 3 || Math.abs(b.y - b.startY) > 3), $0 = G1(q0);
            if (!d && r) {
              if (b._vx.reset(), b._vy.reset(), U && N0)
                U9.delayedCall(0.08, function() {
                  if (B1() - IJ > 300 && !q0.defaultPrevented) {
                    if (q0.target.click)
                      q0.target.click();
                    else if (d0.createEvent) {
                      var n = d0.createEvent("MouseEvents");
                      n.initMouseEvent(
                        "click",
                        true,
                        true,
                        p9,
                        1,
                        $0.screenX,
                        $0.screenY,
                        $0.clientX,
                        $0.clientY,
                        false,
                        false,
                        false,
                        false,
                        0,
                        null
                      ), q0.target.dispatchEvent(n);
                    }
                  }
                });
            }
            b.isDragging = b.isGesturing = b.isPressed = false, X && E0 && !_ && o.restart(true), Y0 && PJ(), V && E0 && V(b), D && D(b, d);
          }, V8 = function(r) {
            return r.touches && r.touches.length > 1 && (b.isGesturing = true) && g(r, b.isDragging);
          }, $J = function() {
            return (b.isGesturing = false) || C(b);
          }, HJ = function(r) {
            if (i0(r))
              return;
            var E0 = u(), d = i9();
            JZ((E0 - nJ) * a, (d - j8) * a, 1), nJ = E0, j8 = d, X && o.restart(true);
          }, GJ = function(r) {
            if (i0(r))
              return;
            r = G1(r, U), m && (t = true);
            var E0 = (r.deltaMode === 1 ? B : r.deltaMode === 2 ? p9.innerHeight : 1) * R;
            JZ(r.deltaX * E0, r.deltaY * E0, 0), X && !_ && o.restart(true);
          }, D8 = function(r) {
            if (i0(r))
              return;
            var { clientX: E0, clientY: d } = r, $0 = E0 - b.x, n = d - b.y;
            b.x = E0, b.y = d, c = true, X && o.restart(true), ($0 || n) && ZZ($0, n);
          }, KZ = function(r) {
            b.event = r, f(b);
          }, wJ = function(r) {
            b.event = r, P(b);
          }, dZ = function(r) {
            return i0(r) || G1(r, U) && s(b);
          };
          o = b._dc = U9.delayedCall(z || 0.25, s1).pause(), b.deltaX = b.deltaY = 0, b._vx = jK(0, 50, true), b._vy = jK(0, 50, true), b.scrollX = u, b.scrollY = i9, b.isDragging = b.isGesturing = b.isPressed = false, sG(this), b.enable = function(q0) {
            if (!b.isEnabled) {
              if (C9(rJ ? d0 : q, "scroll", N$), G.indexOf("scroll") >= 0 && C9(rJ ? d0 : q, "scroll", HJ, M0, J0), G.indexOf("wheel") >= 0 && C9(q, "wheel", GJ, M0, J0), G.indexOf("touch") >= 0 && oG || G.indexOf("pointer") >= 0)
                C9(q, BJ[0], F8, M0, J0), C9(d0, BJ[2], R0), C9(d0, BJ[3], R0), N0 && C9(q, "click", gZ, true, true), s && C9(q, "click", dZ), g && C9(d0, "gesturestart", V8), C && C9(d0, "gestureend", $J), f && C9(q, x8 + "enter", KZ), P && C9(q, x8 + "leave", wJ), E && C9(q, x8 + "move", D8);
              b.isEnabled = true, b.isDragging = b.isGesturing = b.isPressed = c = Y0 = false, b._vx.reset(), b._vy.reset(), nJ = u(), j8 = i9(), q0 && q0.type && F8(q0), l && l(b);
            }
            return b;
          }, b.disable = function() {
            if (b.isEnabled) {
              if (YZ.filter(function(q0) {
                return q0 !== b && W1(q0.target);
              }).length || A9(rJ ? d0 : q, "scroll", N$), b.isPressed)
                b._vx.reset(), b._vy.reset(), A9(_ ? q : d0, BJ[1], aJ, true);
              A9(rJ ? d0 : q, "scroll", HJ, J0), A9(q, "wheel", GJ, J0), A9(q, BJ[0], F8, J0), A9(d0, BJ[2], R0), A9(d0, BJ[3], R0), A9(q, "click", gZ, true), A9(q, "click", dZ), A9(d0, "gesturestart", V8), A9(d0, "gestureend", $J), A9(q, x8 + "enter", KZ), A9(q, x8 + "leave", wJ), A9(q, x8 + "move", D8), b.isEnabled = b.isPressed = b.isDragging = false, e && e(b);
            }
          }, b.kill = b.revert = function() {
            b.disable();
            var q0 = YZ.indexOf(b);
            q0 >= 0 && YZ.splice(q0, 1), hJ === b && (hJ = 0);
          }, YZ.push(b), _ && W1(q) && (hJ = b), b.enable(Y);
        }, wU(Q, [
          {
            key: "velocityX",
            get: function() {
              return this._vx.getVelocity();
            }
          },
          {
            key: "velocityY",
            get: function() {
              return this._vy.getVelocity();
            }
          }
        ]), Q;
      }();
      g0.version = "3.13.0";
      g0.create = function(Q) {
        return new g0(Q);
      };
      g0.register = tG;
      g0.getAll = function() {
        return YZ.slice();
      };
      g0.getById = function(Q) {
        return YZ.filter(function(J) {
          return J.vars.id === Q;
        })[0];
      };
      nG() && U9.registerPlugin(g0);
    });
    var p, FZ, L0, P0, o9, A0, S$, xK, O1, N1, X1, FK, F9, _K, A$, P9, Jq, Zq, VZ, jq, j$, Fq, I9, C$, Vq, Dq, U8, k$, b$, DZ, x$, fK, I$, F$, VK = 1, V9, V$, ZJ = 0, z1 = 0, Kq = function(J, Z, K) {
      var $ = l9(J) && (J.substr(0, 6) === "clamp(" || J.indexOf("max") > -1);
      return K["_" + Z + "Clamp"] = $, $ ? J.substr(6, J.length - 7) : J;
    }, Qq = function(J, Z) {
      return Z && (!l9(J) || J.substr(0, 6) !== "clamp(") ? "clamp(" + J + ")" : J;
    }, xU = function Q() {
      return z1 && requestAnimationFrame(Q);
    }, $q = function() {
      return _K = 1;
    }, Hq = function() {
      return _K = 0;
    }, MJ = function(J) {
      return J;
    }, L1 = function(J) {
      return Math.round(J * 1e5) / 1e5 || 0;
    }, Mq = function() {
      return typeof window < "u";
    }, Oq = function() {
      return p || Mq() && (p = window.gsap) && p.registerPlugin && p;
    }, u8 = function(J) {
      return !!~S$.indexOf(J);
    }, Eq = function(J) {
      return (J === "Height" ? x$ : L0["inner" + J]) || o9["client" + J] || A0["client" + J];
    }, Aq = function(J) {
      return _J(J, "getBoundingClientRect") || (u8(J) ? function() {
        return bK.width = L0.innerWidth, bK.height = x$, bK;
      } : function() {
        return vJ(J);
      });
    }, fU = function(J, Z, K) {
      var { d: $, d2: H, a: G } = K;
      return (G = _J(J, "getBoundingClientRect")) ? function() {
        return G()[$];
      } : function() {
        return (Z ? Eq(H) : J["client" + H]) || 0;
      };
    }, hU = function(J, Z) {
      return !Z || ~WJ.indexOf(J) ? Aq(J) : function() {
        return bK;
      };
    }, OJ = function(J, Z) {
      var { s: K, d2: $, d: H, a: G } = Z;
      return Math.max(
        0,
        (K = "scroll" + $) && (G = _J(J, K)) ? G() - Aq(J)()[H] : u8(J) ? (o9[K] || A0[K]) - Eq($) : J[K] - J["offset" + $]
      );
    }, DK = function(J, Z) {
      for (var K = 0; K < VZ.length; K += 3)
        (!Z || ~Z.indexOf(VZ[K + 1])) && J(VZ[K], VZ[K + 1], VZ[K + 2]);
    }, l9 = function(J) {
      return typeof J === "string";
    }, D9 = function(J) {
      return typeof J === "function";
    }, Y1 = function(J) {
      return typeof J === "number";
    }, f8 = function(J) {
      return typeof J === "object";
    }, U1 = function(J, Z, K) {
      return J && J.progress(Z ? 0 : 1) && K && J.pause();
    }, D$ = function(J, Z) {
      if (J.enabled) {
        var K = J._ctx ? J._ctx.add(function() {
          return Z(J);
        }) : Z(J);
        K && K.totalTime && (J.callbackAnimation = K);
      }
    }, NZ, Cq = "left", kq = "top", f$ = "right", h$ = "bottom", y8 = "width", _8 = "height", j1 = "Right", F1 = "Left", V1 = "Top", D1 = "Bottom", r0 = "padding", e9 = "margin", OZ = "Width", y$ = "Height", e0 = "px", JJ = function(J) {
      return L0.getComputedStyle(J);
    }, yU = function(J) {
      var Z = JJ(J).position;
      J.style.position = Z === "absolute" || Z === "fixed" ? Z : "relative";
    }, Gq = function(J, Z) {
      for (var K in Z)
        K in J || (J[K] = Z[K]);
      return J;
    }, vJ = function(J, Z) {
      var K = Z && JJ(J)[A$] !== "matrix(1, 0, 0, 1, 0, 0)" && p.to(J, {
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0
      }).progress(1), $ = J.getBoundingClientRect();
      return K && K.progress(0).kill(), $;
    }, hK = function(J, Z) {
      var K = Z.d2;
      return J["offset" + K] || J["client" + K] || 0;
    }, Iq = function(J) {
      var Z = [], K = J.labels, $ = J.duration(), H;
      for (H in K)
        Z.push(K[H] / $);
      return Z;
    }, _U = function(J) {
      return function(Z) {
        return p.utils.snap(Iq(J), Z);
      };
    }, _$ = function(J) {
      var Z = p.utils.snap(J), K = Array.isArray(J) && J.slice(0).sort(function($, H) {
        return $ - H;
      });
      return K ? function($, H, G) {
        if (G === void 0)
          G = 1e-3;
        var q;
        if (!H)
          return Z($);
        if (H > 0) {
          $ -= G;
          for (q = 0; q < K.length; q++)
            if (K[q] >= $)
              return K[q];
          return K[q - 1];
        } else {
          q = K.length, $ += G;
          while (q--)
            if (K[q] <= $)
              return K[q];
        }
        return K[0];
      } : function($, H, G) {
        if (G === void 0)
          G = 1e-3;
        var q = Z($);
        return !H || Math.abs(q - $) < G || q - $ < 0 === H < 0 ? q : Z(H < 0 ? $ - J : $ + J);
      };
    }, vU = function(J) {
      return function(Z, K) {
        return _$(Iq(J))(Z, K.direction);
      };
    }, MK = function(J, Z, K, $) {
      return K.split(",").forEach(function(H) {
        return J(Z, H, $);
      });
    }, $9 = function(J, Z, K, $, H) {
      return J.addEventListener(Z, K, { passive: !$, capture: !!H });
    }, Q9 = function(J, Z, K, $) {
      return J.removeEventListener(Z, K, !!$);
    }, OK = function(J, Z, K) {
      if (K = K && K.wheelHandler, K)
        J(Z, "wheel", K), J(Z, "touchmove", K);
    }, qq, EK, yK, PK = function(J, Z) {
      if (l9(J)) {
        var K = J.indexOf("="), $ = ~K ? +(J.charAt(K - 1) + 1) * parseFloat(J.substr(K + 1)) : 0;
        if (~K)
          J.indexOf("%") > K && ($ *= Z / 100), J = J.substr(0, K - 1);
        J = $ + (J in yK ? yK[J] * Z : ~J.indexOf("%") ? parseFloat(J) * Z / 100 : parseFloat(J) || 0);
      }
      return J;
    }, AK = function(J, Z, K, $, H, G, q, B) {
      var {
        startColor: W,
        endColor: U,
        fontSize: X,
        indent: z,
        fontWeight: L
      } = H, R = P0.createElement("div"), Y = u8(K) || _J(K, "pinType") === "fixed", N = J.indexOf("scroller") !== -1, V = Y ? A0 : K, F = J.indexOf("start") !== -1, j = F ? W : U, D = "border-color:" + j + ";font-size:" + X + ";color:" + j + ";font-weight:" + L + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
      return D += "position:" + ((N || B) && Y ? "fixed;" : "absolute;"), (N || B || !Y) && (D += ($ === n0 ? f$ : h$) + ":" + (G + parseFloat(z)) + "px;"), q && (D += "box-sizing:border-box;text-align:left;width:" + q.offsetWidth + "px;"), R._isStart = F, R.setAttribute("class", "gsap-marker-" + J + (Z ? " marker-" + Z : "")), R.style.cssText = D, R.innerText = Z || Z === 0 ? J + "-" + Z : J, V.children[0] ? V.insertBefore(R, V.children[0]) : V.appendChild(R), R._offset = R["offset" + $.op.d2], wK(R, 0, $, F), R;
    }, wK = function(J, Z, K, $) {
      var H = { display: "block" }, G = K[$ ? "os2" : "p2"], q = K[$ ? "p2" : "os2"];
      J._isFlipped = $, H[K.a + "Percent"] = $ ? -100 : 0, H[K.a] = $ ? "1px" : 0, H["border" + G + OZ] = 1, H["border" + q + OZ] = 0, H[K.p] = Z + "px", p.set(J, H);
    }, X0, P$, E1, Bq = function() {
      return V9() - ZJ > 34 && (E1 || (E1 = requestAnimationFrame(uJ)));
    }, jZ = function() {
      if (!I9 || !I9.isPressed || I9.startX > A0.clientWidth) {
        if (U0.cache++, I9)
          E1 || (E1 = requestAnimationFrame(uJ));
        else
          uJ();
        ZJ || d8("scrollStart"), ZJ = V9();
      }
    }, M$ = function() {
      Dq = L0.innerWidth, Vq = L0.innerHeight;
    }, R1 = function(J) {
      U0.cache++, (J === true || !F9 && !Fq && !P0.fullscreenElement && !P0.webkitFullscreenElement && (!C$ || Dq !== L0.innerWidth || Math.abs(L0.innerHeight - Vq) > L0.innerHeight * 0.25)) && xK.restart(true);
    }, g8, uU, Pq = function Q() {
      return Q9(B0, "scrollEnd", Q) || h8(true);
    }, d8 = function(J) {
      return g8[J] && g8[J].map(function(Z) {
        return Z();
      }) || uU;
    }, c9, wq = function(J) {
      for (var Z = 0; Z < c9.length; Z += 5)
        if (!J || c9[Z + 4] && c9[Z + 4].query === J)
          c9[Z].style.cssText = c9[Z + 1], c9[Z].getBBox && c9[Z].setAttribute("transform", c9[Z + 2] || ""), c9[Z + 3].uncache = 1;
    }, v$ = function(J, Z) {
      var K;
      for (P9 = 0; P9 < X0.length; P9++)
        if (K = X0[P9], K && (!Z || K._ctx === Z))
          if (J)
            K.kill(1);
          else
            K.revert(true, true);
      fK = true, Z && wq(Z), Z || d8("revert");
    }, Tq = function(J, Z) {
      U0.cache++, (Z || !w9) && U0.forEach(function(K) {
        return D9(K) && K.cacheID++ && (K.rec = 0);
      }), l9(J) && (L0.history.scrollRestoration = b$ = J);
    }, w9, v8 = 0, Wq, gU = function() {
      if (Wq !== v8) {
        var J = Wq = v8;
        requestAnimationFrame(function() {
          return J === v8 && h8(true);
        });
      }
    }, Sq = function() {
      A0.appendChild(DZ), x$ = !I9 && DZ.offsetHeight || L0.innerHeight, A0.removeChild(DZ);
    }, Uq = function(J) {
      return O1(
        ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end"
      ).forEach(function(Z) {
        return Z.style.display = J ? "none" : "block";
      });
    }, h8 = function(J, Z) {
      if (o9 = P0.documentElement, A0 = P0.body, S$ = [L0, P0, o9, A0], ZJ && !J && !fK) {
        $9(B0, "scrollEnd", Pq);
        return;
      }
      Sq(), w9 = B0.isRefreshing = true, U0.forEach(function($) {
        return D9($) && ++$.cacheID && ($.rec = $());
      });
      var K = d8("refreshInit");
      jq && B0.sort(), Z || v$(), U0.forEach(function($) {
        if (D9($))
          $.smooth && ($.target.style.scrollBehavior = "auto"), $(0);
      }), X0.slice(0).forEach(function($) {
        return $.refresh();
      }), fK = false, X0.forEach(function($) {
        if ($._subPinOffset && $.pin) {
          var H = $.vars.horizontal ? "offsetWidth" : "offsetHeight", G = $.pin[H];
          $.revert(true, 1), $.adjustPinSpacing($.pin[H] - G), $.refresh();
        }
      }), I$ = 1, Uq(true), X0.forEach(function($) {
        var H = OJ($.scroller, $._dir), G = $.vars.end === "max" || $._endClamp && $.end > H, q = $._startClamp && $.start >= H;
        (G || q) && $.setPositions(
          q ? H - 1 : $.start,
          G ? Math.max(q ? H : $.start + 1, H) : $.end,
          true
        );
      }), Uq(false), I$ = 0, K.forEach(function($) {
        return $ && $.render && $.render(-1);
      }), U0.forEach(function($) {
        if (D9($))
          $.smooth && requestAnimationFrame(function() {
            return $.target.style.scrollBehavior = "smooth";
          }), $.rec && $($.rec);
      }), Tq(b$, 1), xK.pause(), v8++, w9 = 2, uJ(2), X0.forEach(function($) {
        return D9($.vars.onRefresh) && $.vars.onRefresh($);
      }), w9 = B0.isRefreshing = false, d8("refresh");
    }, w$ = 0, TK = 1, M1, uJ = function(J) {
      if (J === 2 || !w9 && !fK) {
        B0.isUpdating = true, M1 && M1.update(0);
        var Z = X0.length, K = V9(), $ = K - V$ >= 50, H = Z && X0[0].scroll();
        if (TK = w$ > H ? -1 : 1, w9 || (w$ = H), $) {
          if (ZJ && !_K && K - ZJ > 200)
            ZJ = 0, d8("scrollEnd");
          X1 = V$, V$ = K;
        }
        if (TK < 0) {
          P9 = Z;
          while (P9-- > 0)
            X0[P9] && X0[P9].update(0, $);
          TK = 1;
        } else
          for (P9 = 0; P9 < Z; P9++)
            X0[P9] && X0[P9].update(0, $);
        B0.isUpdating = false;
      }
      E1 = 0;
    }, T$, SK, dU = function(J, Z, K) {
      MZ(K);
      var $ = J._gsap;
      if ($.spacerIsNative)
        MZ($.spacerState);
      else if (J._gsap.swappedIn) {
        var H = Z.parentNode;
        if (H)
          H.insertBefore(J, Z), H.removeChild(Z);
      }
      J._gsap.swappedIn = false;
    }, O$ = function(J, Z, K, $) {
      if (!J._gsap.swappedIn) {
        var H = T$.length, G = Z.style, q = J.style, B;
        while (H--)
          B = T$[H], G[B] = K[B];
        if (G.position = K.position === "absolute" ? "absolute" : "relative", K.display === "inline" && (G.display = "inline-block"), q[h$] = q[f$] = "auto", G.flexBasis = K.flexBasis || "auto", G.overflow = "visible", G.boxSizing = "border-box", G[y8] = hK(J, j9) + e0, G[_8] = hK(J, n0) + e0, G[r0] = q[e9] = q[kq] = q[Cq] = "0", MZ($), q[y8] = q["max" + OZ] = K[y8], q[_8] = q["max" + y$] = K[_8], q[r0] = K[r0], J.parentNode !== Z)
          J.parentNode.insertBefore(Z, J), Z.appendChild(J);
        J._gsap.swappedIn = true;
      }
    }, mU, MZ = function(J) {
      if (J) {
        var Z = J.t.style, K = J.length, $ = 0, H, G;
        (J.t._gsap || p.core.getCache(J.t)).uncache = 1;
        for (; $ < K; $ += 2)
          if (G = J[$ + 1], H = J[$], G)
            Z[H] = G;
          else if (Z[H])
            Z.removeProperty(H.replace(mU, "-$1").toLowerCase());
      }
    }, CK = function(J) {
      var Z = SK.length, K = J.style, $ = [], H = 0;
      for (; H < Z; H++)
        $.push(SK[H], K[SK[H]]);
      return $.t = J, $;
    }, pU = function(J, Z, K) {
      var $ = [], H = J.length, G = K ? 8 : 0, q;
      for (; G < H; G += 2)
        q = J[G], $.push(q, q in Z ? Z[q] : J[G + 1]);
      return $.t = J.t, $;
    }, bK, Xq = function(J, Z, K, $, H, G, q, B, W, U, X, z, L, R) {
      if (D9(J) && (J = J(B)), l9(J) && J.substr(0, 3) === "max")
        J = z + (J.charAt(4) === "=" ? PK("0" + J.substr(3), K) : 0);
      var Y = L ? L.time() : 0, N, V, F;
      if (L && L.seek(0), isNaN(J) || (J = +J), !Y1(J)) {
        D9(Z) && (Z = Z(B));
        var j = (J || "0").split(" "), D, M, O, A;
        if (F = k9(Z, B) || A0, D = vJ(F) || {}, (!D || !D.left && !D.top) && JJ(F).display === "none")
          A = F.style.display, F.style.display = "block", D = vJ(F), A ? F.style.display = A : F.style.removeProperty("display");
        M = PK(j[0], D[$.d]), O = PK(j[1] || "0", K), J = D[$.p] - W[$.p] - U + M + H - O, q && wK(q, O, $, K - O < 20 || q._isStart && O > 20), K -= K - O;
      } else
        L && (J = p.utils.mapRange(
          L.scrollTrigger.start,
          L.scrollTrigger.end,
          0,
          z,
          J
        )), q && wK(q, K, $, true);
      if (R)
        B[R] = J || -1e-3, J < 0 && (J = 0);
      if (G) {
        var k = J + K, w = G._isStart;
        if (N = "scroll" + $.d2, wK(
          G,
          k,
          $,
          w && k > 20 || !w && (X ? Math.max(A0[N], o9[N]) : G.parentNode[N]) <= k + 1
        ), X)
          W = vJ(q), X && (G.style[$.op.p] = W[$.op.p] - $.op.m - G._offset + e0);
      }
      if (L && F)
        N = vJ(F), L.seek(z), V = vJ(F), L._caScrollDist = N[$.p] - V[$.p], J = J / L._caScrollDist * z;
      return L && L.seek(Y), L ? J : Math.round(J);
    }, cU, zq = function(J, Z, K, $) {
      if (J.parentNode !== Z) {
        var H = J.style, G, q;
        if (Z === A0) {
          J._stOrig = H.cssText, q = JJ(J);
          for (G in q)
            if (!+G && !cU.test(G) && q[G] && typeof H[G] === "string" && G !== "0")
              H[G] = q[G];
          H.top = K, H.left = $;
        } else
          H.cssText = J._stOrig;
        p.core.getCache(J).uncache = 1, Z.appendChild(J);
      }
    }, bq = function(J, Z, K) {
      var $ = Z, H = $;
      return function(G) {
        var q = Math.round(J());
        if (q !== $ && q !== H && Math.abs(q - $) > 3 && Math.abs(q - H) > 3)
          G = q, K && K();
        return H = $, $ = Math.round(G), $;
      };
    }, kK = function(J, Z, K) {
      var $ = {};
      $[Z.p] = "+=" + K, p.set(J, $);
    }, Lq = function(J, Z) {
      var K = yJ(J, Z), $ = "_scroll" + Z.p2, H = function G(q, B, W, U, X) {
        var z = G.tween, L = B.onComplete, R = {};
        W = W || K();
        var Y = bq(K, W, function() {
          z.kill(), G.tween = 0;
        });
        return X = U && X || 0, U = U || q - W, z && z.kill(), B[$] = q, B.inherit = false, B.modifiers = R, R[$] = function() {
          return Y(W + U * z.ratio + X * z.ratio * z.ratio);
        }, B.onUpdate = function() {
          U0.cache++, G.tween && uJ();
        }, B.onComplete = function() {
          G.tween = 0, L && L.call(z);
        }, z = G.tween = p.to(J, B), z;
      };
      return J[$] = K, K.wheelHandler = function() {
        return H.tween && H.tween.kill() && (H.tween = 0);
      }, $9(J, "wheel", K.wheelHandler), B0.isTouch && $9(J, "touchmove", K.wheelHandler), H;
    }, B0, Yq = function(J, Z, K, $) {
      return Z > $ ? J($) : Z < 0 && J(0), K > $ ? ($ - Z) / (K - Z) : K < 0 ? Z / (Z - K) : 1;
    }, E$ = function Q(J, Z) {
      if (Z === true)
        J.style.removeProperty("touch-action");
      else
        J.style.touchAction = Z === true ? "auto" : Z ? "pan-" + Z + (g0.isTouch ? " pinch-zoom" : "") : "none";
      J === o9 && Q(A0, Z);
    }, IK, lU = function(J) {
      var { event: Z, target: K, axis: $ } = J, H = (Z.changedTouches ? Z.changedTouches[0] : Z).target, G = H._gsap || p.core.getCache(H), q = V9(), B;
      if (!G._isScrollT || q - G._isScrollT > 2e3) {
        while (H && H !== A0 && (H.scrollHeight <= H.clientHeight && H.scrollWidth <= H.clientWidth || !(IK[(B = JJ(H)).overflowY] || IK[B.overflowX])))
          H = H.parentNode;
        G._isScroll = H && H !== K && !u8(H) && (IK[(B = JJ(H)).overflowY] || IK[B.overflowX]), G._isScrollT = q;
      }
      if (G._isScroll || $ === "x")
        Z.stopPropagation(), Z._gsapAllow = true;
    }, xq = function(J, Z, K, $) {
      return g0.create({
        target: J,
        capture: true,
        debounce: false,
        lockAxis: true,
        type: Z,
        onWheel: $ = $ && lU,
        onPress: $,
        onDrag: $,
        onScroll: $,
        onEnable: function() {
          return K && $9(P0, g0.eventTypes[0], Nq, false, true);
        },
        onDisable: function() {
          return Q9(P0, g0.eventTypes[0], Nq, true);
        }
      });
    }, oU, Rq, Nq = function(J) {
      var Z = oU.test(J.target.tagName);
      if (Z || Rq)
        J._gsapAllow = true, Rq = Z;
    }, iU = function(J) {
      f8(J) || (J = {}), J.preventDefault = J.isNormalizer = J.allowClicks = true, J.type || (J.type = "wheel,touch"), J.debounce = !!J.debounce, J.id = J.id || "normalizer";
      var Z = J, K = Z.normalizeScrollX, $ = Z.momentum, H = Z.allowNestedScroll, G = Z.onRelease, q, B, W = k9(J.target) || o9, U = p.core.globals().ScrollSmoother, X = U && U.get(), z = U8 && (J.content && k9(J.content) || X && J.content !== false && !X.smooth() && X.content()), L = yJ(W, n0), R = yJ(W, j9), Y = 1, N = (g0.isTouch && L0.visualViewport ? L0.visualViewport.scale * L0.visualViewport.width : L0.outerWidth) / L0.innerWidth, V = 0, F = D9($) ? function() {
        return $(q);
      } : function() {
        return $ || 2.8;
      }, j, D, M = xq(W, J.type, true, H), O = function() {
        return D = false;
      }, A = MJ, k = MJ, w = function() {
        B = OJ(W, n0), k = N1(U8 ? 1 : 0, B), K && (A = N1(0, OJ(W, j9))), j = v8;
      }, S = function() {
        z._gsap.y = L1(parseFloat(z._gsap.y) + L.offset) + "px", z.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(z._gsap.y) + ", 0, 1)", L.offset = L.cacheID = 0;
      }, h = function() {
        if (D) {
          requestAnimationFrame(O);
          var _ = L1(q.deltaY / 2), g = k(L.v - _);
          if (z && g !== L.v + L.offset) {
            L.offset = g - L.v;
            var C = L1((parseFloat(z && z._gsap.y) || 0) - L.offset);
            z.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + C + ", 0, 1)", z._gsap.y = C + "px", L.cacheID = U0.cache, uJ();
          }
          return true;
        }
        L.offset && S(), D = true;
      }, I, T, f, P, E = function() {
        if (w(), I.isActive() && I.vars.scrollY > B)
          L() > B ? I.progress(1) && L(B) : I.resetTo("scrollY", B);
      };
      return z && p.set(z, { y: "+=0" }), J.ignoreCheck = function(x) {
        return U8 && x.type === "touchmove" && h(x) || Y > 1.05 && x.type !== "touchstart" || q.isGesturing || x.touches && x.touches.length > 1;
      }, J.onPress = function() {
        D = false;
        var x = Y;
        Y = L1((L0.visualViewport && L0.visualViewport.scale || 1) / N), I.pause(), x !== Y && E$(W, Y > 1.01 ? true : K ? false : "x"), T = R(), f = L(), w(), j = v8;
      }, J.onRelease = J.onGestureStart = function(x, _) {
        if (L.offset && S(), !_)
          P.restart(true);
        else {
          U0.cache++;
          var g = F(), C, m;
          if (K)
            C = R(), m = C + g * 0.05 * -x.velocityX / 0.227, g *= Yq(R, C, m, OJ(W, j9)), I.vars.scrollX = A(m);
          if (C = L(), m = C + g * 0.05 * -x.velocityY / 0.227, g *= Yq(L, C, m, OJ(W, n0)), I.vars.scrollY = k(m), I.invalidate().duration(g).play(0.01), U8 && I.vars.scrollY >= B || C >= B - 1)
            p.to({}, { onUpdate: E, duration: g });
        }
        G && G(x);
      }, J.onWheel = function() {
        if (I._ts && I.pause(), V9() - V > 1e3)
          j = 0, V = V9();
      }, J.onChange = function(x, _, g, C, m) {
        if (v8 !== j && w(), _ && K && R(A(C[2] === _ ? T + (x.startX - x.x) : R() + _ - C[1])), g) {
          L.offset && S();
          var l = m[2] === g, e = l ? f + x.startY - x.y : L() + g - m[1], s = k(e);
          l && e !== s && (f += s - e), L(s);
        }
        (g || _) && uJ();
      }, J.onEnable = function() {
        if (E$(W, K ? false : "x"), B0.addEventListener("refresh", E), $9(L0, "resize", E), L.smooth)
          L.target.style.scrollBehavior = "auto", L.smooth = R.smooth = false;
        M.enable();
      }, J.onDisable = function() {
        E$(W, true), Q9(L0, "resize", E), B0.removeEventListener("refresh", E), M.kill();
      }, J.lockAxis = J.lockAxis !== false, q = new g0(J), q.iOS = U8, U8 && !L() && L(1), U8 && p.ticker.add(MJ), P = q._dc, I = p.to(q, {
        ease: "power4",
        paused: true,
        inherit: false,
        scrollX: K ? "+=0.1" : "+=0",
        scrollY: "+=0.1",
        modifiers: {
          scrollY: bq(L, L(), function() {
            return I.pause();
          })
        },
        onUpdate: uJ,
        onComplete: P.vars.onComplete
      }), q;
    };
    var fq = g9(() => {
      eG();
      V9 = Date.now, V$ = V9(), NZ = Math.abs, qq = {
        startColor: "green",
        endColor: "red",
        indent: 0,
        fontSize: "16px",
        fontWeight: "normal"
      }, EK = { toggleActions: "play", anticipatePin: 0 }, yK = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 }, X0 = [], P$ = {}, g8 = {}, uU = [], c9 = [], T$ = [
        Cq,
        kq,
        h$,
        f$,
        e9 + D1,
        e9 + j1,
        e9 + V1,
        e9 + F1,
        "display",
        "flexShrink",
        "float",
        "zIndex",
        "gridColumnStart",
        "gridColumnEnd",
        "gridRowStart",
        "gridRowEnd",
        "gridArea",
        "justifySelf",
        "alignSelf",
        "placeSelf",
        "order"
      ], SK = T$.concat([
        y8,
        _8,
        "boxSizing",
        "max" + OZ,
        "max" + y$,
        "position",
        e9,
        r0,
        r0 + V1,
        r0 + j1,
        r0 + D1,
        r0 + F1
      ]), mU = /([A-Z])/g, bK = { left: 0, top: 0 }, cU = /(webkit|moz|length|cssText|inset)/i, B0 = function() {
        function Q(Z, K) {
          FZ || Q.register(p) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), k$(this), this.init(Z, K);
        }
        var J = Q.prototype;
        return J.init = function(K, $) {
          if (this.progress = this.start = 0, this.vars && this.kill(true, true), !z1) {
            this.update = this.refresh = this.kill = MJ;
            return;
          }
          K = Gq(l9(K) || Y1(K) || K.nodeType ? { trigger: K } : K, EK);
          var H = K, G = H.onUpdate, q = H.toggleClass, B = H.id, W = H.onToggle, U = H.onRefresh, X = H.scrub, z = H.trigger, L = H.pin, R = H.pinSpacing, Y = H.invalidateOnRefresh, N = H.anticipatePin, V = H.onScrubComplete, F = H.onSnapComplete, j = H.once, D = H.snap, M = H.pinReparent, O = H.pinSpacer, A = H.containerAnimation, k = H.fastScrollEnd, w = H.preventOverlaps, S = K.horizontal || K.containerAnimation && K.horizontal !== false ? j9 : n0, h = !X && X !== 0, I = k9(K.scroller || L0), T = p.core.getCache(I), f = u8(I), P = ("pinType" in K ? K.pinType : _J(I, "pinType") || f && "fixed") === "fixed", E = [K.onEnter, K.onLeave, K.onEnterBack, K.onLeaveBack], x = h && K.toggleActions.split(" "), _ = "markers" in K ? K.markers : EK.markers, g = f ? 0 : parseFloat(JJ(I)["border" + S.p2 + OZ]) || 0, C = this, m = K.onRefreshInit && function() {
            return K.onRefreshInit(C);
          }, l = fU(I, f, S), e = hU(I, f), s = 0, a = 0, J0 = 0, N0 = yJ(I, S), D0, i, v, o, Y0, c, t, o0, y0, b, Q0, j0, M0, u, i9, nJ, j8, Z9, rJ, d0, QJ, s9, IJ, gZ, i0, s1, PJ, JZ, ZZ, aJ, F8, R0, V8, $J, HJ, GJ, D8, KZ, wJ;
          if (C._startClamp = C._endClamp = false, C._dir = S, N *= 45, C.scroller = I, C.scroll = A ? A.time.bind(A) : N0, o = N0(), C.vars = K, $ = $ || K.animation, "refreshPriority" in K)
            jq = 1, K.refreshPriority === -9999 && (M1 = C);
          if (T.tweenScroll = T.tweenScroll || {
            top: Lq(I, n0),
            left: Lq(I, j9)
          }, C.tweenTo = D0 = T.tweenScroll[S.p], C.scrubDuration = function(d) {
            if (V8 = Y1(d) && d, !V8)
              R0 && R0.progress(1).kill(), R0 = 0;
            else
              R0 ? R0.duration(d) : R0 = p.to($, {
                ease: "expo",
                totalProgress: "+=0",
                inherit: false,
                duration: V8,
                paused: true,
                onComplete: function() {
                  return V && V(C);
                }
              });
          }, $)
            $.vars.lazy = false, $._initted && !C.isReverted || $.vars.immediateRender !== false && K.immediateRender !== false && $.duration() && $.render(0, true, true), C.animation = $.pause(), $.scrollTrigger = C, C.scrubDuration(X), aJ = 0, B || (B = $.vars.id);
          if (D) {
            if (!f8(D) || D.push)
              D = { snapTo: D };
            "scrollBehavior" in A0.style && p.set(f ? [A0, o9] : I, { scrollBehavior: "auto" }), U0.forEach(function(d) {
              return D9(d) && d.target === (f ? P0.scrollingElement || o9 : I) && (d.smooth = false);
            }), v = D9(D.snapTo) ? D.snapTo : D.snapTo === "labels" ? _U($) : D.snapTo === "labelsDirectional" ? vU($) : D.directional !== false ? function(d, $0) {
              return _$(D.snapTo)(
                d,
                V9() - a < 500 ? 0 : $0.direction
              );
            } : p.utils.snap(D.snapTo), $J = D.duration || { min: 0.1, max: 2 }, $J = f8($J) ? N1($J.min, $J.max) : N1($J, $J), HJ = p.delayedCall(D.delay || V8 / 2 || 0.1, function() {
              var d = N0(), $0 = V9() - a < 500, n = D0.tween;
              if (($0 || Math.abs(C.getVelocity()) < 10) && !n && !_K && s !== d) {
                var H0 = (d - c) / u, K9 = $ && !h ? $.totalProgress() : H0, F0 = $0 ? 0 : (K9 - F8) / (V9() - X1) * 1e3 || 0, m0 = p.utils.clamp(
                  -H0,
                  1 - H0,
                  NZ(F0 / 2) * F0 / 0.185
                ), z9 = H0 + (D.inertia === false ? 0 : m0), _0, S0, C0 = D, qJ = C0.onStart, x0 = C0.onInterrupt, u9 = C0.onComplete;
                if (_0 = v(z9, C), Y1(_0) || (_0 = z9), S0 = Math.max(0, Math.round(c + _0 * u)), d <= t && d >= c && S0 !== d) {
                  if (n && !n._initted && n.data <= NZ(S0 - d))
                    return;
                  if (D.inertia === false)
                    m0 = _0 - H0;
                  D0(
                    S0,
                    {
                      duration: $J(
                        NZ(
                          Math.max(NZ(z9 - K9), NZ(_0 - K9)) * 0.185 / F0 / 0.05 || 0
                        )
                      ),
                      ease: D.ease || "power3",
                      data: NZ(S0 - d),
                      onInterrupt: function() {
                        return HJ.restart(true) && x0 && x0(C);
                      },
                      onComplete: function() {
                        if (C.update(), s = N0(), $ && !h)
                          R0 ? R0.resetTo(
                            "totalProgress",
                            _0,
                            $._tTime / $._tDur
                          ) : $.progress(_0);
                        aJ = F8 = $ && !h ? $.totalProgress() : C.progress, F && F(C), u9 && u9(C);
                      }
                    },
                    d,
                    m0 * u,
                    S0 - d - m0 * u
                  ), qJ && qJ(C, D0.tween);
                }
              } else if (C.isActive && s !== d)
                HJ.restart(true);
            }).pause();
          }
          if (B && (P$[B] = C), z = C.trigger = k9(z || L !== true && L), wJ = z && z._gsap && z._gsap.stRevert, wJ && (wJ = wJ(C)), L = L === true ? z : k9(L), l9(q) && (q = { targets: z, className: q }), L) {
            if (R === false || R === e9 || (R = !R && L.parentNode && L.parentNode.style && JJ(L.parentNode).display === "flex" ? false : r0), C.pin = L, i = p.core.getCache(L), !i.spacer) {
              if (O)
                O = k9(O), O && !O.nodeType && (O = O.current || O.nativeElement), i.spacerIsNative = !!O, O && (i.spacerState = CK(O));
              i.spacer = Z9 = O || P0.createElement("div"), Z9.classList.add("pin-spacer"), B && Z9.classList.add("pin-spacer-" + B), i.pinState = i9 = CK(L);
            } else
              i9 = i.pinState;
            K.force3D !== false && p.set(L, { force3D: true }), C.spacer = Z9 = i.spacer, ZZ = JJ(L), gZ = ZZ[R + S.os2], d0 = p.getProperty(L), QJ = p.quickSetter(L, S.a, e0), O$(L, Z9, ZZ), j8 = CK(L);
          }
          if (_) {
            j0 = f8(_) ? Gq(_, qq) : qq, b = AK("scroller-start", B, I, S, j0, 0), Q0 = AK("scroller-end", B, I, S, j0, 0, b), rJ = b["offset" + S.op.d2];
            var dZ = k9(_J(I, "content") || I);
            if (o0 = this.markerStart = AK("start", B, dZ, S, j0, rJ, 0, A), y0 = this.markerEnd = AK("end", B, dZ, S, j0, rJ, 0, A), A && (KZ = p.quickSetter([o0, y0], S.a, e0)), !P && !(WJ.length && _J(I, "fixedMarkers") === true))
              yU(f ? A0 : I), p.set([b, Q0], { force3D: true }), s1 = p.quickSetter(b, S.a, e0), JZ = p.quickSetter(Q0, S.a, e0);
          }
          if (A) {
            var q0 = A.vars.onUpdate, r = A.vars.onUpdateParams;
            A.eventCallback("onUpdate", function() {
              C.update(0, 0, 1), q0 && q0.apply(A, r || []);
            });
          }
          if (C.previous = function() {
            return X0[X0.indexOf(C) - 1];
          }, C.next = function() {
            return X0[X0.indexOf(C) + 1];
          }, C.revert = function(d, $0) {
            if (!$0)
              return C.kill(true);
            var n = d !== false || !C.enabled, H0 = F9;
            if (n !== C.isReverted) {
              if (n)
                GJ = Math.max(N0(), C.scroll.rec || 0), J0 = C.progress, D8 = $ && $.progress();
              if (o0 && [o0, y0, b, Q0].forEach(function(K9) {
                return K9.style.display = n ? "none" : "block";
              }), n)
                F9 = C, C.update(n);
              if (L && (!M || !C.isActive))
                if (n)
                  dU(L, Z9, i9);
                else
                  O$(L, Z9, JJ(L), i0);
              n || C.update(n), F9 = H0, C.isReverted = n;
            }
          }, C.refresh = function(d, $0, n, H0) {
            if ((F9 || !C.enabled) && !$0)
              return;
            if (L && d && ZJ) {
              $9(Q, "scrollEnd", Pq);
              return;
            }
            if (!w9 && m && m(C), F9 = C, D0.tween && !n)
              D0.tween.kill(), D0.tween = 0;
            if (R0 && R0.pause(), Y && $)
              $.revert({ kill: false }).invalidate(), $.getChildren && $.getChildren(true, true, false).forEach(function(tJ) {
                return tJ.vars.immediateRender && tJ.render(0, true, true);
              });
            C.isReverted || C.revert(true, true), C._subPinOffset = false;
            var K9 = l(), F0 = e(), m0 = A ? A.duration() : OJ(I, S), z9 = u <= 0.01 || !u, _0 = 0, S0 = H0 || 0, C0 = f8(n) ? n.end : K.end, qJ = K.endTrigger || z, x0 = f8(n) ? n.start : K.start || (K.start === 0 || !z ? 0 : L ? "0 0" : "0 100%"), u9 = C.pinnedContainer = K.pinnedContainer && k9(K.pinnedContainer, C), YJ = z && Math.max(0, X0.indexOf(C)) || 0, H9 = YJ, G9, L9, M8, n1, Y9, a0, RJ, DQ, CH, mZ, NJ, pZ, r1;
            if (_ && f8(n))
              pZ = p.getProperty(b, S.p), r1 = p.getProperty(Q0, S.p);
            while (H9-- > 0) {
              if (a0 = X0[H9], a0.end || a0.refresh(0, 1) || (F9 = C), RJ = a0.pin, RJ && (RJ === z || RJ === L || RJ === u9) && !a0.isReverted)
                mZ || (mZ = []), mZ.unshift(a0), a0.revert(true, true);
              if (a0 !== X0[H9])
                YJ--, H9--;
            }
            if (D9(x0) && (x0 = x0(C)), x0 = Kq(x0, "start", C), c = Xq(
              x0,
              z,
              K9,
              S,
              N0(),
              o0,
              b,
              C,
              F0,
              g,
              P,
              m0,
              A,
              C._startClamp && "_startClamp"
            ) || (L ? -1e-3 : 0), D9(C0) && (C0 = C0(C)), l9(C0) && !C0.indexOf("+="))
              if (~C0.indexOf(" "))
                C0 = (l9(x0) ? x0.split(" ")[0] : "") + C0;
              else
                _0 = PK(C0.substr(2), K9), C0 = l9(x0) ? x0 : (A ? p.utils.mapRange(
                  0,
                  A.duration(),
                  A.scrollTrigger.start,
                  A.scrollTrigger.end,
                  c
                ) : c) + _0, qJ = z;
            C0 = Kq(C0, "end", C), t = Math.max(
              c,
              Xq(
                C0 || (qJ ? "100% 0" : m0),
                qJ,
                K9,
                S,
                N0() + _0,
                y0,
                Q0,
                C,
                F0,
                g,
                P,
                m0,
                A,
                C._endClamp && "_endClamp"
              )
            ) || -1e-3, _0 = 0, H9 = YJ;
            while (H9--)
              if (a0 = X0[H9], RJ = a0.pin, RJ && a0.start - a0._pinPush <= c && !A && a0.end > 0) {
                if (G9 = a0.end - (C._startClamp ? Math.max(0, a0.start) : a0.start), (RJ === z && a0.start - a0._pinPush < c || RJ === u9) && isNaN(x0))
                  _0 += G9 * (1 - a0.progress);
                RJ === L && (S0 += G9);
              }
            if (c += _0, t += _0, C._startClamp && (C._startClamp += _0), C._endClamp && !w9)
              C._endClamp = t || -1e-3, t = Math.min(t, OJ(I, S));
            if (u = t - c || (c -= 0.01) && 1e-3, z9)
              J0 = p.utils.clamp(0, 1, p.utils.normalize(c, t, GJ));
            if (C._pinPush = S0, o0 && _0)
              G9 = {}, G9[S.a] = "+=" + _0, u9 && (G9[S.p] = "-=" + N0()), p.set([o0, y0], G9);
            if (L && !(I$ && C.end >= OJ(I, S))) {
              if (G9 = JJ(L), n1 = S === n0, M8 = N0(), s9 = parseFloat(d0(S.a)) + S0, !m0 && t > 1) {
                if (NJ = (f ? P0.scrollingElement || o9 : I).style, NJ = {
                  style: NJ,
                  value: NJ["overflow" + S.a.toUpperCase()]
                }, f && JJ(A0)["overflow" + S.a.toUpperCase()] !== "scroll")
                  NJ.style["overflow" + S.a.toUpperCase()] = "scroll";
              }
              if (O$(L, Z9, G9), j8 = CK(L), L9 = vJ(L, true), DQ = P && yJ(I, n1 ? j9 : n0)(), R) {
                if (i0 = [R + S.os2, u + S0 + e0], i0.t = Z9, H9 = R === r0 ? hK(L, S) + u + S0 : 0, H9)
                  i0.push(S.d, H9 + e0), Z9.style.flexBasis !== "auto" && (Z9.style.flexBasis = H9 + e0);
                if (MZ(i0), u9)
                  X0.forEach(function(tJ) {
                    if (tJ.pin === u9 && tJ.vars.pinSpacing !== false)
                      tJ._subPinOffset = true;
                  });
                P && N0(GJ);
              } else
                H9 = hK(L, S), H9 && Z9.style.flexBasis !== "auto" && (Z9.style.flexBasis = H9 + e0);
              if (P)
                Y9 = {
                  top: L9.top + (n1 ? M8 - c : DQ) + e0,
                  left: L9.left + (n1 ? DQ : M8 - c) + e0,
                  boxSizing: "border-box",
                  position: "fixed"
                }, Y9[y8] = Y9["max" + OZ] = Math.ceil(L9.width) + e0, Y9[_8] = Y9["max" + y$] = Math.ceil(L9.height) + e0, Y9[e9] = Y9[e9 + V1] = Y9[e9 + j1] = Y9[e9 + D1] = Y9[e9 + F1] = "0", Y9[r0] = G9[r0], Y9[r0 + V1] = G9[r0 + V1], Y9[r0 + j1] = G9[r0 + j1], Y9[r0 + D1] = G9[r0 + D1], Y9[r0 + F1] = G9[r0 + F1], nJ = pU(i9, Y9, M), w9 && N0(0);
              if ($)
                CH = $._initted, j$(1), $.render($.duration(), true, true), IJ = d0(S.a) - s9 + u + S0, PJ = Math.abs(u - IJ) > 1, P && PJ && nJ.splice(nJ.length - 2, 2), $.render(0, true, true), CH || $.invalidate(true), $.parent || $.totalTime($.totalTime()), j$(0);
              else
                IJ = u;
              NJ && (NJ.value ? NJ.style["overflow" + S.a.toUpperCase()] = NJ.value : NJ.style.removeProperty("overflow-" + S.a));
            } else if (z && N0() && !A) {
              L9 = z.parentNode;
              while (L9 && L9 !== A0) {
                if (L9._pinOffset)
                  c -= L9._pinOffset, t -= L9._pinOffset;
                L9 = L9.parentNode;
              }
            }
            if (mZ && mZ.forEach(function(tJ) {
              return tJ.revert(false, true);
            }), C.start = c, C.end = t, o = Y0 = w9 ? GJ : N0(), !A && !w9)
              o < GJ && N0(GJ), C.scroll.rec = 0;
            if (C.revert(false, true), a = V9(), HJ)
              s = -1, HJ.restart(true);
            if (F9 = 0, $ && h && ($._initted || D8) && $.progress() !== D8 && $.progress(D8 || 0, true).render($.time(), true, true), z9 || J0 !== C.progress || A || Y || $ && !$._initted)
              $ && !h && ($._initted || J0 || $.vars.immediateRender !== false) && $.totalProgress(
                A && c < -1e-3 && !J0 ? p.utils.normalize(c, t, 0) : J0,
                true
              ), C.progress = z9 || (o - c) / u === J0 ? 0 : J0;
            if (L && R && (Z9._pinOffset = Math.round(C.progress * IJ)), R0 && R0.invalidate(), !isNaN(pZ))
              pZ -= p.getProperty(b, S.p), r1 -= p.getProperty(Q0, S.p), kK(b, S, pZ), kK(o0, S, pZ - (H0 || 0)), kK(Q0, S, r1), kK(y0, S, r1 - (H0 || 0));
            if (z9 && !w9 && C.update(), U && !w9 && !M0)
              M0 = true, U(C), M0 = false;
          }, C.getVelocity = function() {
            return (N0() - Y0) / (V9() - X1) * 1e3 || 0;
          }, C.endAnimation = function() {
            if (U1(C.callbackAnimation), $)
              R0 ? R0.progress(1) : !$.paused() ? U1($, $.reversed()) : h || U1($, C.direction < 0, 1);
          }, C.labelToScroll = function(d) {
            return $ && $.labels && (c || C.refresh() || c) + $.labels[d] / $.duration() * u || 0;
          }, C.getTrailing = function(d) {
            var $0 = X0.indexOf(C), n = C.direction > 0 ? X0.slice(0, $0).reverse() : X0.slice($0 + 1);
            return (l9(d) ? n.filter(function(H0) {
              return H0.vars.preventOverlaps === d;
            }) : n).filter(function(H0) {
              return C.direction > 0 ? H0.end <= c : H0.start >= t;
            });
          }, C.update = function(d, $0, n) {
            if (A && !n && !d)
              return;
            var H0 = w9 === true ? GJ : C.scroll(), K9 = d ? 0 : (H0 - c) / u, F0 = K9 < 0 ? 0 : K9 > 1 ? 1 : K9 || 0, m0 = C.progress, z9, _0, S0, C0, qJ, x0, u9, YJ;
            if ($0) {
              if (Y0 = o, o = A ? N0() : H0, D)
                F8 = aJ, aJ = $ && !h ? $.totalProgress() : F0;
            }
            if (N && L && !F9 && !VK && ZJ) {
              if (!F0 && c < H0 + (H0 - Y0) / (V9() - X1) * N)
                F0 = 1e-4;
              else if (F0 === 1 && t > H0 + (H0 - Y0) / (V9() - X1) * N)
                F0 = 0.9999;
            }
            if (F0 !== m0 && C.enabled) {
              if (z9 = C.isActive = !!F0 && F0 < 1, _0 = !!m0 && m0 < 1, x0 = z9 !== _0, qJ = x0 || !!F0 !== !!m0, C.direction = F0 > m0 ? 1 : -1, C.progress = F0, qJ && !F9) {
                if (S0 = F0 && !m0 ? 0 : F0 === 1 ? 1 : m0 === 1 ? 2 : 3, h)
                  C0 = !x0 && x[S0 + 1] !== "none" && x[S0 + 1] || x[S0], YJ = $ && (C0 === "complete" || C0 === "reset" || C0 in $);
              }
              if (w && (x0 || YJ) && (YJ || X || !$) && (D9(w) ? w(C) : C.getTrailing(w).forEach(function(M8) {
                return M8.endAnimation();
              })), !h) {
                if (R0 && !F9 && !VK)
                  if (R0._dp._time - R0._start !== R0._time && R0.render(R0._dp._time - R0._start), R0.resetTo)
                    R0.resetTo("totalProgress", F0, $._tTime / $._tDur);
                  else
                    R0.vars.totalProgress = F0, R0.invalidate().restart();
                else if ($)
                  $.totalProgress(F0, !!(F9 && (a || d)));
              }
              if (L) {
                if (d && R && (Z9.style[R + S.os2] = gZ), !P)
                  QJ(L1(s9 + IJ * F0));
                else if (qJ) {
                  if (u9 = !d && F0 > m0 && t + 1 > H0 && H0 + 1 >= OJ(I, S), M)
                    if (!d && (z9 || u9)) {
                      var H9 = vJ(L, true), G9 = H0 - c;
                      zq(
                        L,
                        A0,
                        H9.top + (S === n0 ? G9 : 0) + e0,
                        H9.left + (S === n0 ? 0 : G9) + e0
                      );
                    } else
                      zq(L, Z9);
                  MZ(z9 || u9 ? nJ : j8), PJ && F0 < 1 && z9 || QJ(s9 + (F0 === 1 && !u9 ? IJ : 0));
                }
              }
              if (D && !D0.tween && !F9 && !VK && HJ.restart(true), q && (x0 || j && F0 && (F0 < 1 || !F$)) && O1(q.targets).forEach(function(M8) {
                return M8.classList[z9 || j ? "add" : "remove"](
                  q.className
                );
              }), G && !h && !d && G(C), qJ && !F9) {
                if (h) {
                  if (YJ)
                    if (C0 === "complete")
                      $.pause().totalProgress(1);
                    else if (C0 === "reset")
                      $.restart(true).pause();
                    else if (C0 === "restart")
                      $.restart(true);
                    else
                      $[C0]();
                  G && G(C);
                }
                if (x0 || !F$) {
                  if (W && x0 && D$(C, W), E[S0] && D$(C, E[S0]), j && (F0 === 1 ? C.kill(false, 1) : E[S0] = 0), !x0)
                    S0 = F0 === 1 ? 1 : 3, E[S0] && D$(C, E[S0]);
                }
                if (k && !z9 && Math.abs(C.getVelocity()) > (Y1(k) ? k : 2500))
                  U1(C.callbackAnimation), R0 ? R0.progress(1) : U1($, C0 === "reverse" ? 1 : !F0, 1);
              } else if (h && G && !F9)
                G(C);
            }
            if (JZ) {
              var L9 = A ? H0 / A.duration() * (A._caScrollDist || 0) : H0;
              s1(L9 + (b._isFlipped ? 1 : 0)), JZ(L9);
            }
            KZ && KZ(-H0 / A.duration() * (A._caScrollDist || 0));
          }, C.enable = function(d, $0) {
            if (!C.enabled) {
              if (C.enabled = true, $9(I, "resize", R1), f || $9(I, "scroll", jZ), m && $9(Q, "refreshInit", m), d !== false)
                C.progress = J0 = 0, o = Y0 = s = N0();
              $0 !== false && C.refresh();
            }
          }, C.getTween = function(d) {
            return d && D0 ? D0.tween : R0;
          }, C.setPositions = function(d, $0, n, H0) {
            if (A) {
              var K9 = A.scrollTrigger, F0 = A.duration(), m0 = K9.end - K9.start;
              d = K9.start + m0 * d / F0, $0 = K9.start + m0 * $0 / F0;
            }
            C.refresh(
              false,
              false,
              {
                start: Qq(d, n && !!C._startClamp),
                end: Qq($0, n && !!C._endClamp)
              },
              H0
            ), C.update();
          }, C.adjustPinSpacing = function(d) {
            if (i0 && d) {
              var $0 = i0.indexOf(S.d) + 1;
              i0[$0] = parseFloat(i0[$0]) + d + e0, i0[1] = parseFloat(i0[1]) + d + e0, MZ(i0);
            }
          }, C.disable = function(d, $0) {
            if (C.enabled) {
              if (d !== false && C.revert(true, true), C.enabled = C.isActive = false, $0 || R0 && R0.pause(), GJ = 0, i && (i.uncache = 1), m && Q9(Q, "refreshInit", m), HJ)
                HJ.pause(), D0.tween && D0.tween.kill() && (D0.tween = 0);
              if (!f) {
                var n = X0.length;
                while (n--)
                  if (X0[n].scroller === I && X0[n] !== C)
                    return;
                Q9(I, "resize", R1), f || Q9(I, "scroll", jZ);
              }
            }
          }, C.kill = function(d, $0) {
            C.disable(d, $0), R0 && !$0 && R0.kill(), B && delete P$[B];
            var n = X0.indexOf(C);
            if (n >= 0 && X0.splice(n, 1), n === P9 && TK > 0 && P9--, n = 0, X0.forEach(function(H0) {
              return H0.scroller === C.scroller && (n = 1);
            }), n || w9 || (C.scroll.rec = 0), $)
              $.scrollTrigger = null, d && $.revert({ kill: false }), $0 || $.kill();
            if (o0 && [o0, y0, b, Q0].forEach(function(H0) {
              return H0.parentNode && H0.parentNode.removeChild(H0);
            }), M1 === C && (M1 = 0), L)
              i && (i.uncache = 1), n = 0, X0.forEach(function(H0) {
                return H0.pin === L && n++;
              }), n || (i.spacer = 0);
            K.onKill && K.onKill(C);
          }, X0.push(C), C.enable(false, false), wJ && wJ(C), $ && $.add && !u) {
            var E0 = C.update;
            C.update = function() {
              C.update = E0, U0.cache++, c || t || C.refresh();
            }, p.delayedCall(0.01, C.update), u = 0.01, c = t = 0;
          } else
            C.refresh();
          L && gU();
        }, Q.register = function(K) {
          if (!FZ)
            p = K || Oq(), Mq() && window.document && Q.enable(), FZ = z1;
          return FZ;
        }, Q.defaults = function(K) {
          if (K)
            for (var $ in K)
              EK[$] = K[$];
          return EK;
        }, Q.disable = function(K, $) {
          z1 = 0, X0.forEach(function(G) {
            return G[$ ? "kill" : "disable"](K);
          }), Q9(L0, "wheel", jZ), Q9(P0, "scroll", jZ), clearInterval(FK), Q9(P0, "touchcancel", MJ), Q9(A0, "touchstart", MJ), MK(Q9, P0, "pointerdown,touchstart,mousedown", $q), MK(Q9, P0, "pointerup,touchend,mouseup", Hq), xK.kill(), DK(Q9);
          for (var H = 0; H < U0.length; H += 3)
            OK(Q9, U0[H], U0[H + 1]), OK(Q9, U0[H], U0[H + 2]);
        }, Q.enable = function() {
          if (L0 = window, P0 = document, o9 = P0.documentElement, A0 = P0.body, p) {
            if (O1 = p.utils.toArray, N1 = p.utils.clamp, k$ = p.core.context || MJ, j$ = p.core.suppressOverwrites || MJ, b$ = L0.history.scrollRestoration || "auto", w$ = L0.pageYOffset || 0, p.core.globals("ScrollTrigger", Q), A0) {
              if (z1 = 1, DZ = document.createElement("div"), DZ.style.height = "100vh", DZ.style.position = "absolute", Sq(), xU(), g0.register(p), Q.isTouch = g0.isTouch, U8 = g0.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), C$ = g0.isTouch === 1, $9(L0, "wheel", jZ), S$ = [L0, P0, o9, A0], p.matchMedia)
                Q.matchMedia = function(W) {
                  var U = p.matchMedia(), X;
                  for (X in W)
                    U.add(X, W[X]);
                  return U;
                }, p.addEventListener("matchMediaInit", function() {
                  return v$();
                }), p.addEventListener("matchMediaRevert", function() {
                  return wq();
                }), p.addEventListener("matchMedia", function() {
                  h8(0, 1), d8("matchMedia");
                }), p.matchMedia().add("(orientation: portrait)", function() {
                  return M$(), M$;
                });
              else
                console.warn("Requires GSAP 3.11.0 or later");
              M$(), $9(P0, "scroll", jZ);
              var K = A0.hasAttribute("style"), $ = A0.style, H = $.borderTopStyle, G = p.core.Animation.prototype, q, B;
              if (G.revert || Object.defineProperty(G, "revert", {
                value: function() {
                  return this.time(-0.01, true);
                }
              }), $.borderTopStyle = "solid", q = vJ(A0), n0.m = Math.round(q.top + n0.sc()) || 0, j9.m = Math.round(q.left + j9.sc()) || 0, H ? $.borderTopStyle = H : $.removeProperty("border-top-style"), !K)
                A0.setAttribute("style", ""), A0.removeAttribute("style");
              FK = setInterval(Bq, 250), p.delayedCall(0.5, function() {
                return VK = 0;
              }), $9(P0, "touchcancel", MJ), $9(A0, "touchstart", MJ), MK($9, P0, "pointerdown,touchstart,mousedown", $q), MK($9, P0, "pointerup,touchend,mouseup", Hq), A$ = p.utils.checkPrefix("transform"), SK.push(A$), FZ = V9(), xK = p.delayedCall(0.2, h8).pause(), VZ = [
                P0,
                "visibilitychange",
                function() {
                  var { innerWidth: W, innerHeight: U } = L0;
                  if (P0.hidden)
                    Jq = W, Zq = U;
                  else if (Jq !== W || Zq !== U)
                    R1();
                },
                P0,
                "DOMContentLoaded",
                h8,
                L0,
                "load",
                h8,
                L0,
                "resize",
                R1
              ], DK($9), X0.forEach(function(W) {
                return W.enable(0, 1);
              });
              for (B = 0; B < U0.length; B += 3)
                OK(Q9, U0[B], U0[B + 1]), OK(Q9, U0[B], U0[B + 2]);
            }
          }
        }, Q.config = function(K) {
          "limitCallbacks" in K && (F$ = !!K.limitCallbacks);
          var $ = K.syncInterval;
          if ($ && clearInterval(FK) || (FK = $) && setInterval(Bq, $), "ignoreMobileResize" in K && (C$ = Q.isTouch === 1 && K.ignoreMobileResize), "autoRefreshEvents" in K)
            DK(Q9) || DK($9, K.autoRefreshEvents || "none"), Fq = (K.autoRefreshEvents + "").indexOf("resize") === -1;
        }, Q.scrollerProxy = function(K, $) {
          var H = k9(K), G = U0.indexOf(H), q = u8(H);
          if (~G)
            U0.splice(G, q ? 6 : 2);
          if ($)
            q ? WJ.unshift(L0, $, A0, $, o9, $) : WJ.unshift(H, $);
        }, Q.clearMatchMedia = function(K) {
          X0.forEach(function($) {
            return $._ctx && $._ctx.query === K && $._ctx.kill(true, true);
          });
        }, Q.isInViewport = function(K, $, H) {
          var G = (l9(K) ? k9(K) : K).getBoundingClientRect(), q = G[H ? y8 : _8] * $ || 0;
          return H ? G.right - q > 0 && G.left + q < L0.innerWidth : G.bottom - q > 0 && G.top + q < L0.innerHeight;
        }, Q.positionInViewport = function(K, $, H) {
          l9(K) && (K = k9(K));
          var G = K.getBoundingClientRect(), q = G[H ? y8 : _8], B = $ == null ? q / 2 : $ in yK ? yK[$] * q : ~$.indexOf("%") ? parseFloat($) * q / 100 : parseFloat($) || 0;
          return H ? (G.left + B) / L0.innerWidth : (G.top + B) / L0.innerHeight;
        }, Q.killAll = function(K) {
          if (X0.slice(0).forEach(function(H) {
            return H.vars.id !== "ScrollSmoother" && H.kill();
          }), K !== true) {
            var $ = g8.killAll || [];
            g8 = {}, $.forEach(function(H) {
              return H();
            });
          }
        }, Q;
      }();
      B0.version = "3.13.0";
      B0.saveStyles = function(Q) {
        return Q ? O1(Q).forEach(function(J) {
          if (J && J.style) {
            var Z = c9.indexOf(J);
            Z >= 0 && c9.splice(Z, 5), c9.push(
              J,
              J.style.cssText,
              J.getBBox && J.getAttribute("transform"),
              p.core.getCache(J),
              k$()
            );
          }
        }) : c9;
      };
      B0.revert = function(Q, J) {
        return v$(!Q, J);
      };
      B0.create = function(Q, J) {
        return new B0(Q, J);
      };
      B0.refresh = function(Q) {
        return Q ? R1(true) : (FZ || B0.register()) && h8(true);
      };
      B0.update = function(Q) {
        return ++U0.cache && uJ(Q === true ? 2 : 0);
      };
      B0.clearScrollMemory = Tq;
      B0.maxScroll = function(Q, J) {
        return OJ(Q, J ? j9 : n0);
      };
      B0.getScrollFunc = function(Q, J) {
        return yJ(k9(Q), J ? j9 : n0);
      };
      B0.getById = function(Q) {
        return P$[Q];
      };
      B0.getAll = function() {
        return X0.filter(function(Q) {
          return Q.vars.id !== "ScrollSmoother";
        });
      };
      B0.isScrolling = function() {
        return !!ZJ;
      };
      B0.snapDirectional = _$;
      B0.addEventListener = function(Q, J) {
        var Z = g8[Q] || (g8[Q] = []);
        ~Z.indexOf(J) || Z.push(J);
      };
      B0.removeEventListener = function(Q, J) {
        var Z = g8[Q], K = Z && Z.indexOf(J);
        K >= 0 && Z.splice(K, 1);
      };
      B0.batch = function(Q, J) {
        var Z = [], K = {}, $ = J.interval || 0.016, H = J.batchMax || 1e9, G = function(W, U) {
          var X = [], z = [], L = p.delayedCall($, function() {
            U(X, z), X = [], z = [];
          }).pause();
          return function(R) {
            X.length || L.restart(true), X.push(R.trigger), z.push(R), H <= X.length && L.progress(1);
          };
        }, q;
        for (q in J)
          K[q] = q.substr(0, 2) === "on" && D9(J[q]) && q !== "onRefreshInit" ? G(q, J[q]) : J[q];
        if (D9(H))
          H = H(), $9(B0, "refresh", function() {
            return H = J.batchMax();
          });
        return O1(Q).forEach(function(B) {
          var W = {};
          for (q in K)
            W[q] = K[q];
          W.trigger = B, Z.push(B0.create(W));
        }), Z;
      };
      IK = { auto: 1, scroll: 1 }, oU = /(input|label|select|textarea)/i;
      B0.sort = function(Q) {
        if (D9(Q))
          return X0.sort(Q);
        var J = L0.pageYOffset || 0;
        return B0.getAll().forEach(function(Z) {
          return Z._sortY = Z.trigger ? J + Z.trigger.getBoundingClientRect().top : Z.start + L0.innerHeight;
        }), X0.sort(
          Q || function(Z, K) {
            return (Z.vars.refreshPriority || 0) * -1e6 + (Z.vars.containerAnimation ? 1e6 : Z._sortY) - ((K.vars.containerAnimation ? 1e6 : K._sortY) + (K.vars.refreshPriority || 0) * -1e6);
          }
        );
      };
      B0.observe = function(Q) {
        return new g0(Q);
      };
      B0.normalizeScroll = function(Q) {
        if (typeof Q > "u")
          return I9;
        if (Q === true && I9)
          return I9.enable();
        if (Q === false) {
          I9 && I9.kill(), I9 = Q;
          return;
        }
        var J = Q instanceof g0 ? Q : iU(Q);
        return I9 && I9.target === J.target && I9.kill(), u8(J.target) && (I9 = J), J;
      };
      B0.core = {
        _getVelocityProp: jK,
        _inputObserver: xq,
        _scrollers: U0,
        _proxies: WJ,
        bridge: {
          ss: function() {
            ZJ || d8("scrollStart"), ZJ = V9();
          },
          ref: function() {
            return F9;
          }
        }
      };
      Oq() && p.registerPlugin(B0);
    });
    function vq(Q) {
      Q = hq(Q) && aU.test(Q) ? document.querySelector(Q) || Q : Q;
      var J = Q.getAttribute ? Q : 0, Z;
      if (J && (Q = Q.getAttribute("d"))) {
        if (!J._gsPath)
          J._gsPath = {};
        return Z = J._gsPath[Q], Z && !Z._dirty ? Z : J._gsPath[Q] = gJ(Q);
      }
      return !Q ? console.warn("Expecting a <path> element or an SVG path data string") : hq(Q) ? gJ(Q) : _q(Q[0]) ? [Q] : Q;
    }
    function EZ(Q) {
      var J = 0, Z;
      Q.reverse();
      for (; J < Q.length; J += 2)
        Z = Q[J], Q[J] = Q[J + 1], Q[J + 1] = Z;
      Q.reversed = !Q.reversed;
    }
    function u$(Q, J) {
      var Z = Q.tagName.toLowerCase(), K = 0.552284749831, $, H, G, q, B, W, U, X, z, L, R, Y, N, V, F, j, D, M, O, A, k, w;
      if (Z === "path" || !Q.getBBox)
        return Q;
      if (W = eU(Q, "x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"), w = Z4(Q, J4[Z]), Z === "rect")
        if (q = w.rx, B = w.ry || q, H = w.x, G = w.y, L = w.width - q * 2, R = w.height - B * 2, q || B)
          Y = H + q * (1 - K), N = H + q, V = N + L, F = V + q * K, j = V + q, D = G + B * (1 - K), M = G + B, O = M + R, A = O + B * K, k = O + B, $ = "M" + j + "," + M + " V" + O + " C" + [
            j,
            A,
            F,
            k,
            V,
            k,
            V - (V - N) / 3,
            k,
            N + (V - N) / 3,
            k,
            N,
            k,
            Y,
            k,
            H,
            A,
            H,
            O,
            H,
            O - (O - M) / 3,
            H,
            M + (O - M) / 3,
            H,
            M,
            H,
            D,
            Y,
            G,
            N,
            G,
            N + (V - N) / 3,
            G,
            V - (V - N) / 3,
            G,
            V,
            G,
            F,
            G,
            j,
            D,
            j,
            M
          ].join(",") + "z";
        else
          $ = "M" + (H + L) + "," + G + " v" + R + " h" + -L + " v" + -R + " h" + L + "z";
      else if (Z === "circle" || Z === "ellipse") {
        if (Z === "circle")
          q = B = w.r, X = q * K;
        else
          q = w.rx, B = w.ry, X = B * K;
        H = w.cx, G = w.cy, U = q * K, $ = "M" + (H + q) + "," + G + " C" + [
          H + q,
          G + X,
          H + U,
          G + B,
          H,
          G + B,
          H - U,
          G + B,
          H - q,
          G + X,
          H - q,
          G,
          H - q,
          G - X,
          H - U,
          G - B,
          H,
          G - B,
          H + U,
          G - B,
          H + q,
          G - X,
          H + q,
          G
        ].join(",") + "z";
      } else if (Z === "line")
        $ = "M" + w.x1 + "," + w.y1 + " L" + w.x2 + "," + w.y2;
      else if (Z === "polyline" || Z === "polygon") {
        if (z = (Q.getAttribute("points") + "").match(nU) || [], H = z.shift(), G = z.shift(), $ = "M" + H + "," + G + " L" + z.join(","), Z === "polygon")
          $ += "," + H + "," + G + "z";
      }
      if (W.setAttribute("d", m8(W._gsRawPath = gJ($))), J && Q.parentNode)
        Q.parentNode.insertBefore(W, Q), Q.parentNode.removeChild(Q);
      return W;
    }
    function K4(Q, J, Z, K, $, H, G, q, B) {
      if (Q === q && J === B)
        return;
      Z = C1(Z), K = C1(K);
      var W = $ % 360 * tU, U = uK(W), X = vK(W), z = Math.PI, L = z * 2, R = (Q - q) / 2, Y = (J - B) / 2, N = U * R + X * Y, V = -X * R + U * Y, F = N * N, j = V * V, D = F / (Z * Z) + j / (K * K);
      if (D > 1)
        Z = A1(D) * Z, K = A1(D) * K;
      var M = Z * Z, O = K * K, A = (M * O - M * j - O * F) / (M * j + O * F);
      if (A < 0)
        A = 0;
      var k = (H === G ? -1 : 1) * A1(A), w = k * (Z * V / K), S = k * -(K * N / Z), h = (Q + q) / 2, I = (J + B) / 2, T = h + (U * w - X * S), f = I + (X * w + U * S), P = (N - w) / Z, E = (V - S) / K, x = (-N - w) / Z, _ = (-V - S) / K, g = P * P + E * E, C = (E < 0 ? -1 : 1) * Math.acos(P / A1(g)), m = (P * _ - E * x < 0 ? -1 : 1) * Math.acos((P * x + E * _) / A1(g * (x * x + _ * _)));
      if (isNaN(m) && (m = z), !G && m > 0)
        m -= L;
      else if (G && m < 0)
        m += L;
      C %= L, m %= L;
      var l = Math.ceil(C1(m) / (L / 4)), e = [], s = m / l, a = 1.3333333333333333 * vK(s / 2) / (1 + uK(s / 2)), J0 = U * Z, N0 = X * Z, D0 = X * -K, i = U * K, v;
      for (v = 0; v < l; v++)
        $ = C + v * s, N = uK($), V = vK($), P = uK($ += s), E = vK($), e.push(N - a * V, V + a * N, P + a * E, E - a * P, P, E);
      for (v = 0; v < e.length; v += 2)
        N = e[v], V = e[v + 1], e[v] = N * J0 + V * D0 + T, e[v + 1] = N * N0 + V * i + f;
      return e[v - 2] = q, e[v - 1] = B, e;
    }
    function gJ(Q) {
      var J = (Q + "").replace(rU, function(w) {
        var S = +w;
        return S < 1e-4 && S > -1e-4 ? 0 : S;
      }).match(sU) || [], Z = [], K = 0, $ = 0, H = 0.6666666666666666, G = J.length, q = 0, B = "ERROR: malformed path: " + Q, W, U, X, z, L, R, Y, N, V, F, j, D, M, O, A, k = function(S, h, I, T) {
        F = (I - S) / 3, j = (T - h) / 3, Y.push(S + F, h + j, I - F, T - j, I, T);
      };
      if (!Q || !isNaN(J[0]) || isNaN(J[1]))
        return console.log(B), Z;
      for (W = 0; W < G; W++) {
        if (M = L, isNaN(J[W]))
          L = J[W].toUpperCase(), R = L !== J[W];
        else
          W--;
        if (X = +J[W + 1], z = +J[W + 2], R)
          X += K, z += $;
        if (!W)
          N = X, V = z;
        if (L === "M") {
          if (Y)
            if (Y.length < 8)
              Z.length -= 1;
            else
              q += Y.length;
          K = N = X, $ = V = z, Y = [X, z], Z.push(Y), W += 2, L = "L";
        } else if (L === "C") {
          if (!Y)
            Y = [0, 0];
          if (!R)
            K = $ = 0;
          Y.push(
            X,
            z,
            K + J[W + 3] * 1,
            $ + J[W + 4] * 1,
            K += J[W + 5] * 1,
            $ += J[W + 6] * 1
          ), W += 6;
        } else if (L === "S") {
          if (F = K, j = $, M === "C" || M === "S")
            F += K - Y[Y.length - 4], j += $ - Y[Y.length - 3];
          if (!R)
            K = $ = 0;
          Y.push(F, j, X, z, K += J[W + 3] * 1, $ += J[W + 4] * 1), W += 4;
        } else if (L === "Q") {
          if (F = K + (X - K) * H, j = $ + (z - $) * H, !R)
            K = $ = 0;
          K += J[W + 3] * 1, $ += J[W + 4] * 1, Y.push(F, j, K + (X - K) * H, $ + (z - $) * H, K, $), W += 4;
        } else if (L === "T")
          F = K - Y[Y.length - 4], j = $ - Y[Y.length - 3], Y.push(
            K + F,
            $ + j,
            X + (K + F * 1.5 - X) * H,
            z + ($ + j * 1.5 - z) * H,
            K = X,
            $ = z
          ), W += 2;
        else if (L === "H")
          k(K, $, K = X, $), W += 1;
        else if (L === "V")
          k(K, $, K, $ = X + (R ? $ - K : 0)), W += 1;
        else if (L === "L" || L === "Z") {
          if (L === "Z")
            X = N, z = V, Y.closed = true;
          if (L === "L" || C1(K - X) > 0.5 || C1($ - z) > 0.5) {
            if (k(K, $, X, z), L === "L")
              W += 2;
          }
          K = X, $ = z;
        } else if (L === "A") {
          if (O = J[W + 4], A = J[W + 5], F = J[W + 6], j = J[W + 7], U = 7, O.length > 1) {
            if (O.length < 3)
              j = F, F = A, U--;
            else
              j = A, F = O.substr(2), U -= 2;
            A = O.charAt(1), O = O.charAt(0);
          }
          if (D = K4(
            K,
            $,
            +J[W + 1],
            +J[W + 2],
            +J[W + 3],
            +O,
            +A,
            (R ? K : 0) + F * 1,
            (R ? $ : 0) + j * 1
          ), W += U, D)
            for (U = 0; U < D.length; U++)
              Y.push(D[U]);
          K = Y[Y.length - 2], $ = Y[Y.length - 1];
        } else
          console.log(B);
      }
      if (W = Y.length, W < 6)
        Z.pop(), W = 0;
      else if (Y[0] === Y[W - 2] && Y[1] === Y[W - 1])
        Y.closed = true;
      return Z.totalPoints = q + W, Z;
    }
    function m8(Q) {
      if (_q(Q[0]))
        Q = [Q];
      var J = "", Z = Q.length, K, $, H, G;
      for ($ = 0; $ < Z; $++) {
        G = Q[$], J += "M" + X8(G[0]) + "," + X8(G[1]) + " C", K = G.length;
        for (H = 2; H < K; H++)
          J += X8(G[H++]) + "," + X8(G[H++]) + " " + X8(G[H++]) + "," + X8(G[H++]) + " " + X8(G[H++]) + "," + X8(G[H]) + " ";
        if (G.closed)
          J += "z";
      }
      return J;
    }
    var sU, nU, rU, aU, tU, Ez, vK, uK, C1, A1, hq = function(J) {
      return typeof J === "string";
    }, _q = function(J) {
      return typeof J === "number";
    }, yq = 1e5, X8 = function(J) {
      return Math.round(J * yq) / yq || 0;
    }, eU = function(J, Z) {
      var K = document.createElementNS("http://www.w3.org/2000/svg", "path"), $ = [].slice.call(J.attributes), H = $.length, G;
      Z = "," + Z + ",";
      while (--H > -1)
        if (G = $[H].nodeName.toLowerCase(), Z.indexOf("," + G + ",") < 0)
          K.setAttributeNS(null, G, $[H].nodeValue);
      return K;
    }, J4, Z4 = function(J, Z) {
      var K = Z ? Z.split(",") : [], $ = {}, H = K.length;
      while (--H > -1)
        $[K[H]] = +J.getAttribute(K[H]) || 0;
      return $;
    };
    var uq = g9(() => {
      sU = /[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, nU = /(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, rU = /[\+\-]?\d*\.?\d+e[\+\-]?\d+/gi, aU = /(^[#\.][a-z]|[a-y][a-z])/i, tU = Math.PI / 180, Ez = 180 / Math.PI, vK = Math.sin, uK = Math.cos, C1 = Math.abs, A1 = Math.sqrt;
      J4 = {
        rect: "rx,ry,x,y,width,height",
        circle: "r,cx,cy",
        ellipse: "rx,ry,cx,cy",
        line: "x1,x2,y1,y2"
      };
    });
    var UJ, l$, k1, Q4, tq, I1, eq = function() {
      return UJ || typeof window < "u" && (UJ = window.gsap) && UJ.registerPlugin && UJ;
    }, g$ = function(J) {
      return typeof J === "function";
    }, p8, gq, dq, dJ, gK, mq, $4, H4, J5 = 1e20, w1, G4, q4, z8 = function(J) {
      return console && console.warn(J);
    }, B4 = 1, pq = function(J) {
      var Z = J.length, K = 0, $ = 0, H;
      for (H = 0; H < Z; H++)
        K += J[H++], $ += J[H];
      return [K / (Z / 2), $ / (Z / 2)];
    }, AZ = function(J) {
      var Z = J.length, K = J[0], $ = K, H = J[1], G = H, q, B, W;
      for (W = 6; W < Z; W += 6) {
        if (q = J[W], B = J[W + 1], q > K)
          K = q;
        else if (q < $)
          $ = q;
        if (B > H)
          H = B;
        else if (B < G)
          G = B;
      }
      return J.centerX = (K + $) / 2, J.centerY = (H + G) / 2, J.size = (K - $) * (H - G);
    }, P1 = function(J, Z) {
      if (Z === void 0)
        Z = 3;
      var K = J.length, $ = J[0][0], H = $, G = J[0][1], q = G, B = 1 / Z, W, U, X, z, L, R, Y, N, V, F, j, D, M, O, A, k;
      while (--K > -1) {
        L = J[K], W = L.length;
        for (z = 6; z < W; z += 6) {
          V = L[z], F = L[z + 1], j = L[z + 2] - V, O = L[z + 3] - F, D = L[z + 4] - V, A = L[z + 5] - F, M = L[z + 6] - V, k = L[z + 7] - F, R = Z;
          while (--R > -1) {
            if (Y = B * R, N = 1 - Y, U = (Y * Y * M + 3 * N * (Y * D + N * j)) * Y + V, X = (Y * Y * k + 3 * N * (Y * A + N * O)) * Y + F, U > $)
              $ = U;
            else if (U < H)
              H = U;
            if (X > G)
              G = X;
            else if (X < q)
              q = X;
          }
        }
      }
      return J.centerX = ($ + H) / 2, J.centerY = (G + q) / 2, J.left = H, J.width = $ - H, J.top = q, J.height = G - q, J.size = ($ - H) * (G - q);
    }, W4 = function(J, Z) {
      return Z.length - J.length;
    }, cq = function(J, Z) {
      var K = J.size || AZ(J), $ = Z.size || AZ(Z);
      return Math.abs($ - K) < (K + $) / 20 ? Z.centerX - J.centerX || Z.centerY - J.centerY : $ - K;
    }, lq = function(J, Z) {
      var K = J.slice(0), $ = J.length, H = $ - 2, G, q;
      Z = Z | 0;
      for (G = 0; G < $; G++)
        q = (G + Z) % H, J[G++] = K[q], J[G] = K[q + 1];
    }, d$ = function(J, Z, K, $, H) {
      var G = J.length, q = 0, B = G - 2, W, U, X, z;
      K *= 6;
      for (U = 0; U < G; U += 6)
        W = (U + K) % B, z = J[W] - (Z[U] - $), X = J[W + 1] - (Z[U + 1] - H), q += dJ(X * X + z * z);
      return q;
    }, U4 = function(J, Z, K) {
      var $ = J.length, H = pq(J), G = pq(Z), q = G[0] - H[0], B = G[1] - H[1], W = d$(J, Z, 0, q, B), U = 0, X, z, L;
      for (L = 6; L < $; L += 6)
        if (z = d$(J, Z, L / 6, q, B), z < W)
          W = z, U = L;
      if (K) {
        X = J.slice(0), EZ(X);
        for (L = 6; L < $; L += 6)
          if (z = d$(X, Z, L / 6, q, B), z < W)
            W = z, U = -L;
      }
      return U / 6;
    }, X4 = function(J, Z, K) {
      var $ = J.length, H = J5, G = 0, q = 0, B, W, U, X, z, L;
      while (--$ > -1) {
        B = J[$], L = B.length;
        for (z = 0; z < L; z += 6)
          if (W = B[z] - Z, U = B[z + 1] - K, X = dJ(W * W + U * U), X < H)
            H = X, G = B[z], q = B[z + 1];
      }
      return [G, q];
    }, z4 = function(J, Z, K, $, H, G) {
      var q = Z.length, B = 0, W = Math.min(J.size || AZ(J), Z[K].size || AZ(Z[K])) * $, U = J5, X = J.centerX + H, z = J.centerY + G, L, R, Y, N, V;
      for (R = K; R < q; R++) {
        if (L = Z[R].size || AZ(Z[R]), L < W)
          break;
        if (Y = Z[R].centerX - X, N = Z[R].centerY - z, V = dJ(Y * Y + N * N), V < U)
          B = R, U = V;
      }
      return V = Z[B], Z.splice(B, 1), V;
    }, m$ = function(J, Z) {
      var K = 0, $ = 0.999999, H = J.length, G = Z / ((H - 2) / 6), q, B, W, U, X, z, L, R, Y, N, V, F, j, D;
      for (j = 2; j < H; j += 6) {
        K += G;
        while (K > $)
          q = J[j - 2], B = J[j - 1], W = J[j], U = J[j + 1], X = J[j + 2], z = J[j + 3], L = J[j + 4], R = J[j + 5], D = 1 / ((Math.floor(K) || 1) + 1), Y = q + (W - q) * D, V = W + (X - W) * D, Y += (V - Y) * D, V += (X + (L - X) * D - V) * D, N = B + (U - B) * D, F = U + (z - U) * D, N += (F - N) * D, F += (z + (R - z) * D - F) * D, J.splice(
            j,
            4,
            q + (W - q) * D,
            B + (U - B) * D,
            Y,
            N,
            Y + (V - Y) * D,
            N + (F - N) * D,
            V,
            F,
            X + (L - X) * D,
            z + (R - z) * D
          ), j += 6, H += 6, K--;
      }
      return J;
    }, p$ = function(J, Z, K, $, H) {
      var G = Z.length - J.length, q = G > 0 ? Z : J, B = G > 0 ? J : Z, W = 0, U = $ === "complexity" ? W4 : cq, X = $ === "position" ? 0 : typeof $ === "number" ? $ : 0.8, z = B.length, L = typeof K === "object" && K.push ? K.slice(0) : [K], R = L[0] === "reverse" || L[0] < 0, Y = K === "log", N, V, F, j, D, M, O;
      if (!B[0])
        return;
      if (q.length > 1) {
        if (J.sort(U), Z.sort(U), M = q.size || P1(q), M = B.size || P1(B), M = q.centerX - B.centerX, O = q.centerY - B.centerY, U === cq)
          for (z = 0; z < B.length; z++)
            q.splice(z, 0, z4(B[z], q, z, X, M, O));
      }
      if (G) {
        if (G < 0)
          G = -G;
        if (q[0].length > B[0].length)
          m$(B[0], (q[0].length - B[0].length) / 6 | 0);
        z = B.length;
        while (W < G)
          j = q[z].size || AZ(q[z]), F = X4(B, q[z].centerX, q[z].centerY), j = F[0], D = F[1], B[z++] = [j, D, j, D, j, D, j, D], B.totalPoints += 8, W++;
      }
      for (z = 0; z < J.length; z++) {
        if (N = Z[z], V = J[z], G = N.length - V.length, G < 0)
          m$(N, -G / 6 | 0);
        else if (G > 0)
          m$(V, G / 6 | 0);
        if (R && H !== false && !V.reversed)
          EZ(V);
        if (K = L[z] || L[z] === 0 ? L[z] : "auto", K) {
          if (V.closed || Math.abs(V[0] - V[V.length - 2]) < 0.5 && Math.abs(V[1] - V[V.length - 1]) < 0.5) {
            if (K === "auto" || K === "log") {
              if (L[z] = K = U4(V, N, !z || H === false), K < 0)
                R = true, EZ(V), K = -K;
              lq(V, K * 6);
            } else if (K !== "reverse") {
              if (z && K < 0)
                EZ(V);
              lq(V, (K < 0 ? -K : K) * 6);
            }
          } else if (!R && (K === "auto" && Math.abs(N[0] - V[0]) + Math.abs(N[1] - V[1]) + Math.abs(N[N.length - 2] - V[V.length - 2]) + Math.abs(N[N.length - 1] - V[V.length - 1]) > Math.abs(N[0] - V[V.length - 2]) + Math.abs(N[1] - V[V.length - 1]) + Math.abs(N[N.length - 2] - V[0]) + Math.abs(N[N.length - 1] - V[1]) || K % 2))
            EZ(V), L[z] = -1, R = true;
          else if (K === "auto")
            L[z] = 0;
          else if (K === "reverse")
            L[z] = -1;
          if (V.closed !== N.closed)
            V.closed = N.closed = false;
        }
      }
      return Y && z8("shapeIndex:[" + L.join(",") + "]"), J.shapeIndex = L, L;
    }, oq = function(J, Z, K, $, H) {
      var G = gJ(J[0]), q = gJ(J[1]);
      if (!p$(G, q, Z || Z === 0 ? Z : "auto", K, H))
        return;
      if (J[0] = m8(G), J[1] = m8(q), $ === "log" || $ === true)
        z8('precompile:["' + J[0] + '","' + J[1] + '"]');
    }, L4 = function(J, Z) {
      if (!Z)
        return J;
      var K = J.match(w1) || [], $ = K.length, H = "", G, q, B;
      if (Z === "reverse")
        q = $ - 1, G = -2;
      else
        q = ((parseInt(Z, 10) || 0) * 2 + 1 + $ * 100) % $, G = 2;
      for (B = 0; B < $; B += 2)
        H += K[q - 1] + "," + K[q] + " ", q = (q + G) % $;
      return H;
    }, iq = function(J, Z) {
      var K = 0, $ = parseFloat(J[0]), H = parseFloat(J[1]), G = $ + "," + H + " ", q = 0.999999, B, W, U, X, z, L, R;
      U = J.length, B = Z * 0.5 / (U * 0.5 - 1);
      for (W = 0; W < U - 2; W += 2) {
        if (K += B, L = parseFloat(J[W + 2]), R = parseFloat(J[W + 3]), K > q) {
          z = 1 / (Math.floor(K) + 1), X = 1;
          while (K > q)
            G += ($ + (L - $) * z * X).toFixed(2) + "," + (H + (R - H) * z * X).toFixed(2) + " ", K--, X++;
        }
        G += L + "," + R + " ", $ = L, H = R;
      }
      return G;
    }, c$ = function(J) {
      var Z = J[0].match(w1) || [], K = J[1].match(w1) || [], $ = K.length - Z.length;
      if ($ > 0)
        J[0] = iq(Z, $);
      else
        J[1] = iq(K, -$);
    }, Y4 = function(J) {
      return !isNaN(J) ? function(Z) {
        c$(Z), Z[1] = L4(Z[1], parseInt(J, 10));
      } : c$;
    }, R4 = function(J, Z, K) {
      var $ = typeof J === "string", H, G;
      if (!$ || G4.test(J) || (J.match(w1) || []).length < 3)
        if (H = l$(J)[0], H) {
          if (G = (H.nodeName + "").toUpperCase(), Z && G !== "PATH")
            H = u$(H, false), G = "PATH";
          if (J = H.getAttribute(G === "PATH" ? "d" : "points") || "", H === K)
            J = H.getAttributeNS(null, "data-original") || J;
        } else
          z8("WARNING: invalid morph to: " + J), J = false;
      return J;
    }, sq = function(J, Z) {
      var K = J.length, $ = 0.2 * (Z || 1), H, G, q, B, W, U, X, z, L, R, Y, N;
      while (--K > -1) {
        G = J[K], Y = G.isSmooth = G.isSmooth || [0, 0, 0, 0], N = G.smoothData = G.smoothData || [0, 0, 0, 0], Y.length = 4, z = G.length - 2;
        for (X = 6; X < z; X += 6) {
          if (q = G[X] - G[X - 2], B = G[X + 1] - G[X - 1], W = G[X + 2] - G[X], U = G[X + 3] - G[X + 1], L = p8(B, q), R = p8(U, W), H = Math.abs(L - R) < $, H)
            N[X - 2] = L, N[X + 2] = R, N[X - 1] = dJ(q * q + B * B), N[X + 3] = dJ(W * W + U * U);
          Y.push(H, H, 0, 0, H, H);
        }
        if (G[z] === G[0] && G[z + 1] === G[1]) {
          if (q = G[0] - G[z - 2], B = G[1] - G[z - 1], W = G[2] - G[0], U = G[3] - G[1], L = p8(B, q), R = p8(U, W), Math.abs(L - R) < $)
            N[z - 2] = L, N[2] = R, N[z - 1] = dJ(q * q + B * B), N[3] = dJ(W * W + U * U), Y[z - 2] = Y[z - 1] = true;
        }
      }
      return J;
    }, nq = function(J) {
      var Z = J.trim().split(" "), K = ~J.indexOf("left") ? 0 : ~J.indexOf("right") ? 100 : isNaN(parseFloat(Z[0])) ? 50 : parseFloat(Z[0]), $ = ~J.indexOf("top") ? 0 : ~J.indexOf("bottom") ? 100 : isNaN(parseFloat(Z[1])) ? 50 : parseFloat(Z[1]);
      return { x: K / 100, y: $ / 100 };
    }, N4 = function(J) {
      return J !== J % gK ? J + (J < 0 ? mq : -mq) : J;
    }, rq = "Use MorphSVGPlugin.convertToPath() to convert to a path before morphing.", j4 = function(J, Z, K, $) {
      var H = this._origin, G = this._eOrigin, q = J[K] - H.x, B = J[K + 1] - H.y, W = dJ(q * q + B * B), U = p8(B, q), X, z;
      if (q = Z[K] - G.x, B = Z[K + 1] - G.y, X = p8(B, q) - U, z = N4(X), !$ && k1 && Math.abs(z + k1.ca) < $4)
        $ = k1;
      return this._anchorPT = k1 = {
        _next: this._anchorPT,
        t: J,
        sa: U,
        ca: $ && z * $.ca < 0 && Math.abs(z) > H4 ? X : z,
        sl: W,
        cl: dJ(q * q + B * B) - W,
        i: K
      };
    }, aq = function(J) {
      if (UJ = eq(), I1 = I1 || UJ && UJ.plugins.morphSVG, UJ && I1)
        l$ = UJ.utils.toArray, Q4 = document, I1.prototype._tweenRotation = j4, tq = 1;
      else if (J)
        z8("Please gsap.registerPlugin(MorphSVGPlugin)");
    }, EJ;
    var Z5 = g9(() => {
      uq();
      p8 = Math.atan2, gq = Math.cos, dq = Math.sin, dJ = Math.sqrt, gK = Math.PI, mq = gK * 2, $4 = gK * 0.3, H4 = gK * 0.7, w1 = /[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi, G4 = /(^[#\.][a-z]|[a-y][a-z])/i, q4 = /[achlmqstvz]/i, EJ = {
        version: "3.13.0",
        name: "morphSVG",
        rawVars: 1,
        register: function(J, Z) {
          UJ = J, I1 = Z, aq();
        },
        init: function(J, Z, K, $, H) {
          if (tq || aq(1), !Z)
            return z8("invalid shape"), false;
          g$(Z) && (Z = Z.call(K, $, J, H));
          var G, q, B, W, U, X, z, L, R, Y, N, V, F, j, D, M, O, A, k, w, S, h;
          if (typeof Z === "string" || Z.getBBox || Z[0])
            Z = { shape: Z };
          else if (typeof Z === "object") {
            G = {};
            for (q in Z)
              G[q] = g$(Z[q]) && q !== "render" ? Z[q].call(K, $, J, H) : Z[q];
            Z = G;
          }
          var I = J.nodeType ? window.getComputedStyle(J) : {}, T = I.fill + "", f = !(T === "none" || (T.match(w1) || [])[3] === "0" || I.fillRule === "evenodd"), P = (Z.origin || "50 50").split(",");
          if (G = (J.nodeName + "").toUpperCase(), U = G === "POLYLINE" || G === "POLYGON", G !== "PATH" && !U && !Z.prop)
            return z8("Cannot morph a <" + G + "> element. " + rq), false;
          if (q = G === "PATH" ? "d" : "points", !Z.prop && !g$(J.setAttribute))
            return false;
          if (W = R4(Z.shape || Z.d || Z.points || "", q === "d", J), U && q4.test(W))
            return z8("A <" + G + "> cannot accept path data. " + rq), false;
          if (X = Z.shapeIndex || Z.shapeIndex === 0 ? Z.shapeIndex : "auto", z = Z.map || EJ.defaultMap, this._prop = Z.prop, this._render = Z.render || EJ.defaultRender, this._apply = "updateTarget" in Z ? Z.updateTarget : EJ.defaultUpdateTarget, this._rnd = Math.pow(10, isNaN(Z.precision) ? 2 : +Z.precision), this._tween = K, W) {
            if (this._target = J, O = typeof Z.precompile === "object", Y = this._prop ? J[this._prop] : J.getAttribute(q), !this._prop && !J.getAttributeNS(null, "data-original"))
              J.setAttributeNS(null, "data-original", Y);
            if (q === "d" || this._prop) {
              if (Y = gJ(O ? Z.precompile[0] : Y), N = gJ(O ? Z.precompile[1] : W), !O && !p$(Y, N, X, z, f))
                return false;
              if (Z.precompile === "log" || Z.precompile === true)
                z8('precompile:["' + m8(Y) + '","' + m8(N) + '"]');
              if (S = (Z.type || EJ.defaultType) !== "linear", S) {
                if (Y = sq(Y, Z.smoothTolerance), N = sq(N, Z.smoothTolerance), !Y.size)
                  P1(Y);
                if (!N.size)
                  P1(N);
                if (w = nq(P[0]), this._origin = Y.origin = { x: Y.left + w.x * Y.width, y: Y.top + w.y * Y.height }, P[1])
                  w = nq(P[1]);
                this._eOrigin = {
                  x: N.left + w.x * N.width,
                  y: N.top + w.y * N.height
                };
              }
              this._rawPath = J._gsRawPath = Y, F = Y.length;
              while (--F > -1) {
                D = Y[F], M = N[F], L = D.isSmooth || [], R = M.isSmooth || [], j = D.length, k1 = 0;
                for (V = 0; V < j; V += 2)
                  if (M[V] !== D[V] || M[V + 1] !== D[V + 1])
                    if (S)
                      if (L[V] && R[V])
                        A = D.smoothData, k = M.smoothData, h = V + (V === j - 4 ? 7 - j : 5), this._controlPT = {
                          _next: this._controlPT,
                          i: V,
                          j: F,
                          l1s: A[V + 1],
                          l1c: k[V + 1] - A[V + 1],
                          l2s: A[h],
                          l2c: k[h] - A[h]
                        }, B = this._tweenRotation(D, M, V + 2), this._tweenRotation(D, M, V, B), this._tweenRotation(D, M, h - 1, B), V += 4;
                      else
                        this._tweenRotation(D, M, V);
                    else
                      B = this.add(D, V, D[V], M[V], 0, 0, 0, 0, 0, 1), B = this.add(
                        D,
                        V + 1,
                        D[V + 1],
                        M[V + 1],
                        0,
                        0,
                        0,
                        0,
                        0,
                        1
                      ) || B;
              }
            } else
              B = this.add(
                J,
                "setAttribute",
                J.getAttribute(q) + "",
                W + "",
                $,
                H,
                0,
                Y4(X),
                q
              );
            if (S)
              this.add(
                this._origin,
                "x",
                this._origin.x,
                this._eOrigin.x,
                0,
                0,
                0,
                0,
                0,
                1
              ), B = this.add(
                this._origin,
                "y",
                this._origin.y,
                this._eOrigin.y,
                0,
                0,
                0,
                0,
                0,
                1
              );
            if (B)
              this._props.push("morphSVG"), B.end = W, B.endProp = q;
          }
          return B4;
        },
        render: function(J, Z) {
          var {
            _rawPath: K,
            _controlPT: $,
            _anchorPT: H,
            _rnd: G,
            _target: q,
            _pt: B
          } = Z, W, U, X, z, L, R, Y, N, V, F, j, D, M;
          while (B)
            B.r(J, B.d), B = B._next;
          if (J === 1 && Z._apply) {
            B = Z._pt;
            while (B) {
              if (B.end)
                if (Z._prop)
                  q[Z._prop] = B.end;
                else
                  q.setAttribute(B.endProp, B.end);
              B = B._next;
            }
          } else if (K) {
            while (H)
              R = H.sa + J * H.ca, L = H.sl + J * H.cl, H.t[H.i] = Z._origin.x + gq(R) * L, H.t[H.i + 1] = Z._origin.y + dq(R) * L, H = H._next;
            X = J < 0.5 ? 2 * J * J : (4 - 2 * J) * J - 1;
            while ($)
              Y = $.i, z = K[$.j], M = Y + (Y === z.length - 4 ? 7 - z.length : 5), R = p8(z[M] - z[Y + 1], z[M - 1] - z[Y]), j = dq(R), D = gq(R), V = z[Y + 2], F = z[Y + 3], L = $.l1s + X * $.l1c, z[Y] = V - D * L, z[Y + 1] = F - j * L, L = $.l2s + X * $.l2c, z[M - 1] = V + D * L, z[M] = F + j * L, $ = $._next;
            if (q._gsRawPath = K, Z._apply) {
              W = "", U = " ";
              for (N = 0; N < K.length; N++) {
                z = K[N], L = z.length, W += "M" + (z[0] * G | 0) / G + U + (z[1] * G | 0) / G + " C";
                for (Y = 2; Y < L; Y++)
                  W += (z[Y] * G | 0) / G + U;
              }
              if (Z._prop)
                q[Z._prop] = W;
              else
                q.setAttribute("d", W);
            }
          }
          Z._render && K && Z._render.call(Z._tween, K, q);
        },
        kill: function(J) {
          this._pt = this._rawPath = 0;
        },
        getRawPath: vq,
        stringToRawPath: gJ,
        rawPathToString: m8,
        normalizeStrings: function(J, Z, K) {
          var { shapeIndex: $, map: H } = K, G = [J, Z];
          return oq(G, $, H), G;
        },
        pathFilter: oq,
        pointsFilter: c$,
        getTotalSize: P1,
        equalizeSegmentQuantity: p$,
        convertToPath: function(J, Z) {
          return l$(J).map(function(K) {
            return u$(K, Z !== false);
          });
        },
        defaultType: "linear",
        defaultUpdateTarget: true,
        defaultMap: "size"
      };
      eq() && UJ.registerPlugin(EJ);
    });
    var K5 = () => {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }, T1 = () => {
      return window.matchMedia("(max-width: 1024px)").matches;
    };
    var S1, CZ, i$, V4 = () => i$ || IZ.register(window.gsap), Q5, dK = (Q) => typeof Q === "string" ? dK(document.querySelectorAll(Q)) : "length" in Q ? Array.from(Q) : [Q], $5 = (Q) => dK(Q).filter((J) => J instanceof HTMLElement), s$, o$ = function() {
    }, D4, H5, G5, q5 = (Q, J) => {
      if (J) {
        let Z = new Set(Q.join("").match(J) || s$), K = Q.length, $, H, G, q;
        if (Z.size)
          while (--K > -1) {
            H = Q[K];
            for (G of Z)
              if (G.startsWith(H) && G.length > H.length) {
                $ = 0, q = H;
                while (G.startsWith(q += Q[K + ++$]) && q.length < G.length)
                  ;
                if ($ && q.length === G.length) {
                  Q[K] = G, Q.splice(K + 1, $);
                  break;
                }
              }
          }
      }
      return Q;
    }, B5 = (Q) => window.getComputedStyle(Q).display === "inline" && (Q.style.display = "inline-block"), kZ = (Q, J, Z) => J.insertBefore(typeof Q === "string" ? document.createTextNode(Q) : Q, Z), n$ = (Q, J, Z) => {
      let K = J[Q + "sClass"] || "", { tag: $ = "div", aria: H = "auto", propIndex: G = false } = J, q = Q === "line" ? "block" : "inline-block", B = K.indexOf("++") > -1, W = (U) => {
        let X = document.createElement($), z = Z.length + 1;
        if (K && (X.className = K + (B ? " " + K + z : "")), G && X.style.setProperty("--" + Q, z + ""), H !== "none" && X.setAttribute("aria-hidden", "true"), $ !== "span")
          X.style.position = "relative", X.style.display = q;
        return X.textContent = U, Z.push(X), X;
      };
      return B && (K = K.replace("++", "")), W.collection = Z, W;
    }, M4 = (Q, J, Z, K) => {
      let $ = n$("line", Z, K), H = window.getComputedStyle(Q).textAlign || "left";
      return (G, q) => {
        let B = $("");
        B.style.textAlign = H, Q.insertBefore(B, J[G]);
        for (; G < q; G++)
          B.appendChild(J[G]);
        B.normalize();
      };
    }, W5 = (Q, J, Z, K, $, H, G, q, B, W) => {
      var U;
      let X = Array.from(Q.childNodes), z = 0, { wordDelimiter: L, reduceWhiteSpace: R = true, prepareText: Y } = J, N = Q.getBoundingClientRect(), V = N, F = !R && window.getComputedStyle(Q).whiteSpace.substring(0, 3) === "pre", j = 0, D = Z.collection, M, O, A, k, w, S, h, I, T, f, P, E, x, _, g, C, m, l;
      if (typeof L === "object")
        A = L.delimiter || L, O = L.replaceWith || "";
      else
        O = L === "" ? "" : L || " ";
      M = O !== " ";
      for (; z < X.length; z++)
        if (k = X[z], k.nodeType === 3) {
          if (g = k.textContent || "", R)
            g = g.replace(D4, " ");
          else if (F)
            g = g.replace(
              /\n/g,
              O + `
`
            );
          Y && (g = Y(g, Q)), k.textContent = g, w = O || A ? g.split(A || O) : g.match(q) || s$, m = w[w.length - 1], I = M ? m.slice(-1) === " " : !m, m || w.pop(), V = N, h = M ? w[0].charAt(0) === " " : !w[0], h && kZ(" ", Q, k), w[0] || w.shift(), q5(w, B), H && W || (k.textContent = "");
          for (T = 1; T <= w.length; T++) {
            if (C = w[T - 1], !R && F && C.charAt(0) === `
`)
              (U = k.previousSibling) == null || U.remove(), kZ(document.createElement("br"), Q, k), C = C.slice(1);
            if (!R && C === "")
              kZ(O, Q, k);
            else if (C === " ")
              Q.insertBefore(document.createTextNode(" "), k);
            else {
              if (M && C.charAt(0) === " " && kZ(" ", Q, k), j && T === 1 && !h && D.indexOf(j.parentNode) > -1)
                S = D[D.length - 1], S.appendChild(document.createTextNode(K ? "" : C));
              else
                S = Z(K ? "" : C), kZ(S, Q, k), j && T === 1 && !h && S.insertBefore(j, S.firstChild);
              if (K) {
                P = Q5 ? q5(
                  [...Q5.segment(C)].map((e) => e.segment),
                  B
                ) : C.match(q) || s$;
                for (l = 0; l < P.length; l++)
                  S.appendChild(
                    P[l] === " " ? document.createTextNode(" ") : K(P[l])
                  );
              }
              if (H && W) {
                if (g = k.textContent = g.substring(C.length + 1, g.length), f = S.getBoundingClientRect(), f.top > V.top && f.left <= V.left) {
                  E = Q.cloneNode(), x = Q.childNodes[0];
                  while (x && x !== S)
                    _ = x, x = x.nextSibling, E.appendChild(_);
                  Q.parentNode.insertBefore(E, Q), $ && B5(E);
                }
                V = f;
              }
              if (T < w.length || I)
                kZ(
                  T >= w.length ? " " : M && C.slice(-1) === " " ? " " + O : O,
                  Q,
                  k
                );
            }
          }
          Q.removeChild(k), j = 0;
        } else if (k.nodeType === 1) {
          if (G && G.indexOf(k) > -1)
            D.indexOf(k.previousSibling) > -1 && D[D.length - 1].appendChild(k), j = k;
          else
            W5(k, J, Z, K, $, H, G, q, B, true), j = 0;
          $ && B5(k);
        }
    }, U5 = class Q {
      constructor(J, Z) {
        this.isSplit = false, V4(), this.elements = $5(J), this.chars = [], this.words = [], this.lines = [], this.masks = [], this.vars = Z, this._split = () => this.isSplit && this.split(this.vars);
        let K = [], $, H = () => {
          let G = K.length, q;
          while (G--) {
            q = K[G];
            let B = q.element.offsetWidth;
            if (B !== q.width) {
              q.width = B, this._split();
              return;
            }
          }
        };
        this._data = {
          orig: K,
          obs: typeof ResizeObserver < "u" && new ResizeObserver(() => {
            clearTimeout($), $ = setTimeout(H, 200);
          })
        }, o$(this), this.split(Z);
      }
      split(J) {
        this.isSplit && this.revert(), this.vars = J = J || this.vars || {};
        let {
          type: Z = "chars,words,lines",
          aria: K = "auto",
          deepSlice: $ = true,
          smartWrap: H,
          onSplit: G,
          autoSplit: q = false,
          specialChars: B,
          mask: W
        } = this.vars, U = Z.indexOf("lines") > -1, X = Z.indexOf("chars") > -1, z = Z.indexOf("words") > -1, L = X && !z && !U, R = B && ("push" in B ? new RegExp("(?:" + B.join("|") + ")", "gu") : B), Y = R ? new RegExp(R.source + "|" + H5.source, "gu") : H5, N = !!J.ignore && $5(J.ignore), { orig: V, animTime: F, obs: j } = this._data, D;
        if (X || z || U)
          this.elements.forEach((M, O) => {
            V[O] = {
              element: M,
              html: M.innerHTML,
              ariaL: M.getAttribute("aria-label"),
              ariaH: M.getAttribute("aria-hidden")
            }, K === "auto" ? M.setAttribute("aria-label", (M.textContent || "").trim()) : K === "hidden" && M.setAttribute("aria-hidden", "true");
            let A = [], k = [], w = [], S = X ? n$("char", J, A) : null, h = n$("word", J, k), I, T, f, P;
            if (W5(M, J, h, S, L, $ && (U || L), N, Y, R, false), U) {
              let E = dK(M.childNodes), x = M4(M, E, J, w), _, g = [], C = 0, m = E.map(
                (e) => e.nodeType === 1 ? e.getBoundingClientRect() : G5
              ), l = G5;
              for (I = 0; I < E.length; I++)
                if (_ = E[I], _.nodeType === 1)
                  if (_.nodeName === "BR")
                    g.push(_), x(C, I + 1), C = I + 1, l = m[C];
                  else {
                    if (I && m[I].top > l.top && m[I].left <= l.left)
                      x(C, I), C = I;
                    l = m[I];
                  }
              C < I && x(C, I), g.forEach((e) => {
                var s;
                return (s = e.parentNode) == null ? void 0 : s.removeChild(e);
              });
            }
            if (!z) {
              for (I = 0; I < k.length; I++)
                if (T = k[I], X || !T.nextSibling || T.nextSibling.nodeType !== 3)
                  if (H && !U) {
                    f = document.createElement("span"), f.style.whiteSpace = "nowrap";
                    while (T.firstChild)
                      f.appendChild(T.firstChild);
                    T.replaceWith(f);
                  } else
                    T.replaceWith(...T.childNodes);
                else if (P = T.nextSibling, P && P.nodeType === 3)
                  P.textContent = (T.textContent || "") + (P.textContent || ""), T.remove();
              k.length = 0, M.normalize();
            }
            this.lines.push(...w), this.words.push(...k), this.chars.push(...A);
          }), W && this[W] && this.masks.push(
            ...this[W].map((M) => {
              let O = M.cloneNode();
              return M.replaceWith(O), O.appendChild(M), M.className && (O.className = M.className.replace(
                /(\b\w+\b)/g,
                "$1-mask"
              )), O.style.overflow = "clip", O;
            })
          );
        if (this.isSplit = true, CZ && (q ? CZ.addEventListener("loadingdone", this._split) : CZ.status === "loading" && console.warn("SplitText called before fonts loaded")), (D = G && G(this)) && D.totalTime)
          this._data.anim = F ? D.totalTime(F) : D;
        return U && q && this.elements.forEach((M, O) => {
          V[O].width = M.offsetWidth, j && j.observe(M);
        }), this;
      }
      revert() {
        var J, Z;
        let { orig: K, anim: $, obs: H } = this._data;
        if (H && H.disconnect(), K.forEach(({ element: G, html: q, ariaL: B, ariaH: W }) => {
          G.innerHTML = q, B ? G.setAttribute("aria-label", B) : G.removeAttribute("aria-label"), W ? G.setAttribute("aria-hidden", W) : G.removeAttribute("aria-hidden");
        }), this.chars.length = this.words.length = this.lines.length = K.length = this.masks.length = 0, this.isSplit = false, CZ == null || CZ.removeEventListener("loadingdone", this._split), $)
          this._data.animTime = $.totalTime(), $.revert();
        return (Z = (J = this.vars).onRevert) == null || Z.call(J, this), this;
      }
      static create(J, Z) {
        return new Q(J, Z);
      }
      static register(J) {
        if (S1 = S1 || J || window.gsap, S1)
          dK = S1.utils.toArray, o$ = S1.core.context || o$;
        if (!i$ && window.innerWidth > 0)
          CZ = document.fonts, i$ = true;
      }
    }, IZ;
    var X5 = g9(() => {
      Q5 = typeof Intl < "u" ? new Intl.Segmenter() : 0, s$ = [], D4 = /\s+/g, H5 = new RegExp(
        "\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.",
        "gu"
      ), G5 = { left: 0, top: 0, width: 0, height: 0 };
      U5.version = "3.13.0";
      IZ = U5;
    });
    function r$(Q) {
      var J = Q.nodeType, Z = "";
      if (J === 1 || J === 9 || J === 11)
        if (typeof Q.textContent === "string")
          return Q.textContent;
        else
          for (Q = Q.firstChild; Q; Q = Q.nextSibling)
            Z += r$(Q);
      else if (J === 3 || J === 4)
        return Q.nodeValue;
      return Z;
    }
    function mK(Q, J, Z, K, $) {
      var H = Q.firstChild, G = [], q;
      while (H) {
        if (H.nodeType === 3) {
          if (q = (H.nodeValue + "").replace(/^\n+/g, ""), !K)
            q = q.replace(/\s+/g, " ");
          G.push.apply(G, a$(q, J, Z, K, $));
        } else if ((H.nodeName + "").toLowerCase() === "br")
          G[G.length - 1] += "<br>";
        else
          G.push(H.outerHTML);
        H = H.nextSibling;
      }
      if (!$) {
        q = G.length;
        while (q--)
          G[q] === "&" && G.splice(q, 1, "&amp;");
      }
      return G;
    }
    function a$(Q, J, Z, K, $) {
      if (Q += "", Z && (Q = Q.trim ? Q.trim() : Q.replace(O4, "")), J && J !== "")
        return Q.replace(/>/g, "&gt;").replace(/</g, "&lt;").split(J);
      var H = [], G = Q.length, q = 0, B, W;
      for (; q < G; q++) {
        if (W = Q.charAt(q), W.charCodeAt(0) >= 55296 && W.charCodeAt(0) <= 56319 || Q.charCodeAt(q + 1) >= 65024 && Q.charCodeAt(q + 1) <= 65039)
          B = ((Q.substr(q, 12).split(E4) || [])[1] || "").length || 2, W = Q.substr(q, B), H.emoji = 1, q += B - 1;
        H.push(
          $ ? W : W === ">" ? "&gt;" : W === "<" ? "&lt;" : K && W === " " && (Q.charAt(q - 1) === " " || Q.charAt(q + 1) === " ") ? "&nbsp;" : W
        );
      }
      return H;
    }
    var O4, E4;
    var z5 = g9(() => {
      O4 = /(?:^\s+|\s+$)/g, E4 = /([\uD800-\uDBFF][\uDC00-\uDFFF](?:[\u200D\uFE0F][\uD800-\uDBFF][\uDC00-\uDFFF]){2,}|\uD83D\uDC69(?:\u200D(?:(?:\uD83D\uDC69\u200D)?\uD83D\uDC67|(?:\uD83D\uDC69\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2642\u2640]\uFE0F|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDD27\uDCBC\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC6F\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3C-\uDD3E\uDDD6-\uDDDF])\u200D[\u2640\u2642]\uFE0F|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|(?:\u26F9|\uD83C[\uDFCC\uDFCB]|\uD83D\uDD75)(?:\uFE0F\u200D[\u2640\u2642]|(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642])\uFE0F|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC69\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708]))\uFE0F|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83D\uDC69\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]))|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\u200D(?:(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F)/;
    });
    var b1, pK, A4 = function() {
      return b1 || typeof window < "u" && (b1 = window.gsap) && b1.registerPlugin && b1;
    }, c8;
    var L5 = g9(() => {
      z5();
      c8 = {
        version: "3.13.0",
        name: "text",
        init: function(J, Z, K) {
          typeof Z !== "object" && (Z = { value: Z });
          var $ = J.nodeName.toUpperCase(), H = this, G = Z, q = G.newClass, B = G.oldClass, W = G.preserveSpaces, U = G.rtl, X = H.delimiter = Z.delimiter || "", z = H.fillChar = Z.fillChar || (Z.padSpace ? "&nbsp;" : ""), L, R, Y, N, V, F, j, D;
          if (H.svg = J.getBBox && ($ === "TEXT" || $ === "TSPAN"), !("innerHTML" in J) && !H.svg)
            return false;
          if (H.target = J, !("value" in Z)) {
            H.text = H.original = [""];
            return;
          }
          if (Y = mK(J, X, false, W, H.svg), pK || (pK = document.createElement("div")), pK.innerHTML = Z.value, R = mK(pK, X, false, W, H.svg), H.from = K._from, (H.from || U) && !(U && H.from))
            $ = Y, Y = R, R = $;
          if (H.hasClass = !!(q || B), H.newClass = U ? B : q, H.oldClass = U ? q : B, $ = Y.length - R.length, L = $ < 0 ? Y : R, $ < 0)
            $ = -$;
          while (--$ > -1)
            L.push(z);
          if (Z.type === "diff") {
            N = 0, V = [], F = [], j = "";
            for ($ = 0; $ < R.length; $++)
              if (D = R[$], D === Y[$])
                j += D;
              else
                V[N] = j + D, F[N++] = j + Y[$], j = "";
            if (R = V, Y = F, j)
              R.push(j), Y.push(j);
          }
          Z.speed && K.duration(
            Math.min(0.05 / Z.speed * L.length, Z.maxDuration || 9999)
          ), H.rtl = U, H.original = Y, H.text = R, H._props.push("text");
        },
        render: function(J, Z) {
          if (J > 1)
            J = 1;
          else if (J < 0)
            J = 0;
          if (Z.from)
            J = 1 - J;
          var {
            text: K,
            hasClass: $,
            newClass: H,
            oldClass: G,
            delimiter: q,
            target: B,
            fillChar: W,
            original: U,
            rtl: X
          } = Z, z = K.length, L = (X ? 1 - J : J) * z + 0.5 | 0, R, Y, N;
          if ($ && J)
            R = H && L, Y = G && L !== z, N = (R ? "<span class='" + H + "'>" : "") + K.slice(0, L).join(q) + (R ? "</span>" : "") + (Y ? "<span class='" + G + "'>" : "") + q + U.slice(L).join(q) + (Y ? "</span>" : "");
          else
            N = K.slice(0, L).join(q) + q + U.slice(L).join(q);
          if (Z.svg)
            B.textContent = N;
          else
            B.innerHTML = W === "&nbsp;" && ~N.indexOf("  ") ? N.split("  ").join("&nbsp;&nbsp;") : N;
        }
      };
      c8.splitInnerHTML = mK;
      c8.emojiSafeSplit = a$;
      c8.getText = r$;
      A4() && b1.registerPlugin(c8);
    });
    function zJ(Q, J, Z, K) {
      if (!Q || !Q.parentNode || (mJ || iK(Q)).documentElement === Q)
        return new L8();
      var $ = C4(Q), H = K7(Q), G = H ? R5 : N5, q = P4(Q, Z), B = G[0].getBoundingClientRect(), W = G[1].getBoundingClientRect(), U = G[2].getBoundingClientRect(), X = q.parentNode, z = !K && k4(Q), L = new L8(
        (W.left - B.left) / 100,
        (W.top - B.top) / 100,
        (U.left - B.left) / 100,
        (U.top - B.top) / 100,
        B.left + (z ? 0 : nK()),
        B.top + (z ? 0 : sK())
      );
      if (X.removeChild(q), $) {
        B = $.length;
        while (B--)
          W = $[B], W.scaleX = W.scaleY = 0, W.renderTransform(1, W);
      }
      return J ? L.inverse() : L;
    }
    var mJ, l8, Z7, oK, x1, cK, lK, f1, XJ = "transform", J7, Y5, iK = function(J) {
      var Z = J.ownerDocument || J;
      if (!(XJ in J.style) && "msTransform" in J.style)
        XJ = "msTransform", J7 = XJ + "Origin";
      while (Z.parentNode && (Z = Z.parentNode))
        ;
      if (l8 = window, lK = new L8(), Z) {
        mJ = Z, Z7 = Z.documentElement, oK = Z.body, f1 = mJ.createElementNS("http://www.w3.org/2000/svg", "g"), f1.style.transform = "none";
        var K = Z.createElement("div"), $ = Z.createElement("div"), H = Z && (Z.body || Z.firstElementChild);
        if (H && H.appendChild)
          H.appendChild(K), K.appendChild($), K.setAttribute(
            "style",
            "position:static;transform:translate3d(0,0,1px)"
          ), Y5 = $.offsetParent !== K, H.removeChild(K);
      }
      return Z;
    }, C4 = function(J) {
      var Z, K;
      while (J && J !== oK) {
        if (K = J._gsap, K && K.uncache && K.get(J, "x"), K && !K.scaleX && !K.scaleY && K.renderTransform)
          K.scaleX = K.scaleY = 1e-4, K.renderTransform(1, K), Z ? Z.push(K) : Z = [K];
        J = J.parentNode;
      }
      return Z;
    }, R5, N5, sK = function() {
      return l8.pageYOffset || mJ.scrollTop || Z7.scrollTop || oK.scrollTop || 0;
    }, nK = function() {
      return l8.pageXOffset || mJ.scrollLeft || Z7.scrollLeft || oK.scrollLeft || 0;
    }, K7 = function(J) {
      return J.ownerSVGElement || ((J.tagName + "").toLowerCase() === "svg" ? J : null);
    }, k4 = function Q(J) {
      if (l8.getComputedStyle(J).position === "fixed")
        return true;
      if (J = J.parentNode, J && J.nodeType === 1)
        return Q(J);
    }, t$ = function Q(J, Z) {
      if (J.parentNode && (mJ || iK(J))) {
        var K = K7(J), $ = K ? K.getAttribute("xmlns") || "http://www.w3.org/2000/svg" : "http://www.w3.org/1999/xhtml", H = K ? Z ? "rect" : "g" : "div", G = Z !== 2 ? 0 : 100, q = Z === 3 ? 100 : 0, B = "position:absolute;display:block;pointer-events:none;margin:0;padding:0;", W = mJ.createElementNS ? mJ.createElementNS($.replace(/^https/, "http"), H) : mJ.createElement(H);
        if (Z)
          if (!K) {
            if (!x1)
              x1 = Q(J), x1.style.cssText = B;
            W.style.cssText = B + "width:0.1px;height:0.1px;top:" + q + "px;left:" + G + "px", x1.appendChild(W);
          } else
            cK || (cK = Q(J)), W.setAttribute("width", 0.01), W.setAttribute("height", 0.01), W.setAttribute("transform", "translate(" + G + "," + q + ")"), cK.appendChild(W);
        return W;
      }
      throw "Need document and parent.";
    }, I4 = function(J) {
      var Z = new L8(), K = 0;
      for (; K < J.numberOfItems; K++)
        Z.multiply(J.getItem(K).matrix);
      return Z;
    }, Q7 = function(J) {
      var Z = J.getCTM(), K;
      if (!Z)
        K = J.style[XJ], J.style[XJ] = "none", J.appendChild(f1), Z = f1.getCTM(), J.removeChild(f1), K ? J.style[XJ] = K : J.style.removeProperty(
          XJ.replace(/([A-Z])/g, "-$1").toLowerCase()
        );
      return Z || lK.clone();
    }, P4 = function(J, Z) {
      var K = K7(J), $ = J === K, H = K ? R5 : N5, G = J.parentNode, q = G && !K && G.shadowRoot && G.shadowRoot.appendChild ? G.shadowRoot : G, B, W, U, X, z, L;
      if (J === l8)
        return J;
      if (H.length || H.push(t$(J, 1), t$(J, 2), t$(J, 3)), B = K ? cK : x1, K) {
        if ($)
          U = Q7(J), X = -U.e / U.a, z = -U.f / U.d, W = lK;
        else if (J.getBBox)
          U = J.getBBox(), W = J.transform ? J.transform.baseVal : {}, W = !W.numberOfItems ? lK : W.numberOfItems > 1 ? I4(W) : W.getItem(0).matrix, X = W.a * U.x + W.c * U.y, z = W.b * U.x + W.d * U.y;
        else
          W = new L8(), X = z = 0;
        if (Z && J.tagName.toLowerCase() === "g")
          X = z = 0;
        ($ ? K : G).appendChild(B), B.setAttribute(
          "transform",
          "matrix(" + W.a + "," + W.b + "," + W.c + "," + W.d + "," + (W.e + X) + "," + (W.f + z) + ")"
        );
      } else {
        if (X = z = 0, Y5) {
          W = J.offsetParent, U = J;
          while (U && (U = U.parentNode) && U !== W && U.parentNode)
            if ((l8.getComputedStyle(U)[XJ] + "").length > 4)
              X = U.offsetLeft, z = U.offsetTop, U = 0;
        }
        if (L = l8.getComputedStyle(J), L.position !== "absolute" && L.position !== "fixed") {
          W = J.offsetParent;
          while (G && G !== W)
            X += G.scrollLeft || 0, z += G.scrollTop || 0, G = G.parentNode;
        }
        U = B.style, U.top = J.offsetTop - z + "px", U.left = J.offsetLeft - X + "px", U[XJ] = L[XJ], U[J7] = L[J7], U.position = L.position === "fixed" ? "fixed" : "absolute", q.appendChild(B);
      }
      return B;
    }, e$ = function(J, Z, K, $, H, G, q) {
      return J.a = Z, J.b = K, J.c = $, J.d = H, J.e = G, J.f = q, J;
    }, L8;
    var j5 = g9(() => {
      J7 = XJ + "Origin", R5 = [], N5 = [], L8 = function() {
        function Q(Z, K, $, H, G, q) {
          if (Z === void 0)
            Z = 1;
          if (K === void 0)
            K = 0;
          if ($ === void 0)
            $ = 0;
          if (H === void 0)
            H = 1;
          if (G === void 0)
            G = 0;
          if (q === void 0)
            q = 0;
          e$(this, Z, K, $, H, G, q);
        }
        var J = Q.prototype;
        return J.inverse = function() {
          var K = this.a, $ = this.b, H = this.c, G = this.d, q = this.e, B = this.f, W = K * G - $ * H || 1e-10;
          return e$(
            this,
            G / W,
            -$ / W,
            -H / W,
            K / W,
            (H * B - G * q) / W,
            -(K * B - $ * q) / W
          );
        }, J.multiply = function(K) {
          var $ = this.a, H = this.b, G = this.c, q = this.d, B = this.e, W = this.f, U = K.a, X = K.c, z = K.b, L = K.d, R = K.e, Y = K.f;
          return e$(
            this,
            U * $ + z * G,
            U * H + z * q,
            X * $ + L * G,
            X * H + L * q,
            B + R * $ + Y * G,
            W + R * H + Y * q
          );
        }, J.clone = function() {
          return new Q(this.a, this.b, this.c, this.d, this.e, this.f);
        }, J.equals = function(K) {
          var $ = this.a, H = this.b, G = this.c, q = this.d, B = this.e, W = this.f;
          return $ === K.a && H === K.b && G === K.c && q === K.d && B === K.e && W === K.f;
        }, J.apply = function(K, $) {
          if ($ === void 0)
            $ = {};
          var { x: H, y: G } = K, q = this.a, B = this.b, W = this.c, U = this.d, X = this.e, z = this.f;
          return $.x = H * q + G * W + X || 0, $.y = H * B + G * U + z || 0, $;
        }, Q;
      }();
    });
    var w4 = 1, SZ, M9, T0, h1, Y8, pJ, U7, F5 = function(J, Z) {
      return J.actions.forEach(function(K) {
        return K.vars[Z] && K.vars[Z](K);
      });
    }, X7, V5, T4, tK, D5, ZQ, L7 = function(J) {
      return typeof J === "string" ? J.split(" ").join("").split(",") : J;
    }, S4, KQ, y1 = function(J) {
      return SZ(J)[0] || console.warn("Element not found:", J);
    }, PZ = function(J) {
      return Math.round(J * 1e4) / 1e4 || 0;
    }, $7 = function(J, Z, K) {
      return J.forEach(function($) {
        return $.classList[K](Z);
      });
    }, M5, k5, I5 = function(J) {
      return J.replace(/([A-Z])/g, "-$1").toLowerCase();
    }, wZ = function(J, Z) {
      var K = {}, $;
      for ($ in J)
        Z[$] || (K[$] = J[$]);
      return K;
    }, Y7, P5 = function(J) {
      var Z = Y7[J] = L7(J);
      return ZQ[J] = Z.concat(KQ), Z;
    }, b4 = function(J) {
      var Z = J._gsap || M9.core.getCache(J);
      if (Z.gmCache === M9.ticker.frame)
        return Z.gMatrix;
      return Z.gmCache = M9.ticker.frame, Z.gMatrix = zJ(J, true, false, true);
    }, x4 = function Q(J, Z, K) {
      if (K === void 0)
        K = 0;
      var $ = J.parentNode, H = 1e3 * Math.pow(10, K) * (Z ? -1 : 1), G = Z ? -H * 900 : 0;
      while (J)
        G += H, J = J.previousSibling;
      return $ ? G + Q($, Z, K + 1) : G;
    }, eK = function(J, Z, K) {
      return J.forEach(function($) {
        return $.d = x4(K ? $.element : $.t, Z);
      }), J.sort(function($, H) {
        return $.d - H.d;
      }), J;
    }, _1 = function(J, Z) {
      var K = J.element.style, $ = J.css = J.css || [], H = Z.length, G, q;
      while (H--)
        G = Z[H], q = K[G] || K.getPropertyValue(G), $.push(q ? G : D5[G] || (D5[G] = I5(G)), q);
      return K;
    }, JQ = function(J) {
      var Z = J.css, K = J.element.style, $ = 0;
      J.cache.uncache = 1;
      for (; $ < Z.length; $ += 2)
        Z[$ + 1] ? K[Z[$]] = Z[$ + 1] : K.removeProperty(Z[$]);
      if (!Z[Z.indexOf("transform") + 1] && K.translate)
        K.removeProperty("translate"), K.removeProperty("scale"), K.removeProperty("rotate");
    }, O5 = function(J, Z) {
      J.forEach(function(K) {
        return K.a.cache.uncache = 1;
      }), Z || J.finalStates.forEach(JQ);
    }, H7, R7 = function(J, Z, K) {
      var { element: $, width: H, height: G, uncache: q, getProp: B } = J, W = $.style, U = 4, X, z, L;
      if (typeof Z !== "object" && (Z = J), T0 && K !== 1)
        return T0._abs.push({ t: $, b: J, a: J, sd: 0 }), T0._final.push(function() {
          return (J.cache.uncache = 1) && JQ(J);
        }), $;
      if (z = B("display") === "none", !J.isVisible || z)
        z && (_1(J, ["display"]).display = Z.display), J.matrix = Z.matrix, J.width = H = J.width || Z.width, J.height = G = J.height || Z.height;
      _1(J, H7), L = window.getComputedStyle($);
      while (U--)
        W[H7[U]] = L[H7[U]];
      if (W.gridArea = "1 / 1 / 1 / 1", W.transition = "none", W.position = "absolute", W.width = H + "px", W.height = G + "px", W.top || (W.top = "0px"), W.left || (W.left = "0px"), q)
        X = new o8($);
      else if (X = wZ(J, tK), X.position = "absolute", J.simple) {
        var R = $.getBoundingClientRect();
        X.matrix = new L8(1, 0, 0, 1, R.left + nK(), R.top + sK());
      } else
        X.matrix = zJ($, false, false, true);
      return X = TZ(X, J, true), J.x = pJ(X.x, 0.01), J.y = pJ(X.y, 0.01), $;
    }, E5 = function(J, Z) {
      if (Z !== true)
        Z = SZ(Z), J = J.filter(function(K) {
          if (Z.indexOf((K.sd < 0 ? K.b : K.a).element) !== -1)
            return true;
          else if (K.t._gsap.renderTransform(1), K.b.isVisible)
            K.t.style.width = K.b.width + "px", K.t.style.height = K.b.height + "px";
        });
      return J;
    }, w5 = function(J) {
      return eK(J, true).forEach(function(Z) {
        return (Z.a.isVisible || Z.b.isVisible) && R7(Z.sd < 0 ? Z.b : Z.a, Z.b, 1);
      });
    }, f4 = function(J, Z) {
      return Z && J.idLookup[z7(Z).id] || J.elementStates[0];
    }, z7 = function(J, Z, K, $) {
      return J instanceof o8 ? J : J instanceof LJ ? f4(J, $) : new o8(
        typeof J === "string" ? y1(J) || console.warn(J + " not found") : J,
        Z,
        K
      );
    }, h4 = function(J, Z) {
      var K = M9.getProperty(J.element, null, "native"), $ = J.props = {}, H = Z.length;
      while (H--)
        $[Z[H]] = (K(Z[H]) + "").trim();
      return $.zIndex && ($.zIndex = parseFloat($.zIndex) || 0), J;
    }, T5 = function(J, Z) {
      var K = J.style || J, $;
      for ($ in Z)
        K[$] = Z[$];
    }, y4 = function(J) {
      var Z = J.getAttribute("data-flip-id");
      return Z || J.setAttribute("data-flip-id", Z = "auto-" + w4++), Z;
    }, S5 = function(J) {
      return J.map(function(Z) {
        return Z.element;
      });
    }, A5 = function(J, Z, K) {
      return J && Z.length && K.add(J(S5(Z), K, new LJ(Z, 0, true)), 0);
    }, TZ = function(J, Z, K, $, H, G) {
      var { element: q, cache: B, parent: W, x: U, y: X } = J, z = Z.width, L = Z.height, R = Z.scaleX, Y = Z.scaleY, N = Z.rotation, V = Z.bounds, F = G && U7 && U7(q, "transform,width,height"), j = J, D = Z.matrix, M = D.e, O = D.f, A = J.bounds.width !== V.width || J.bounds.height !== V.height || J.scaleX !== R || J.scaleY !== Y || J.rotation !== N, k = !A && J.simple && Z.simple && !H, w, S, h, I, T, f, P;
      if (k || !W)
        R = Y = 1, N = w = 0;
      else {
        if (T = b4(W), f = T.clone().multiply(
          Z.ctm ? Z.matrix.clone().multiply(Z.ctm) : Z.matrix
        ), N = PZ(Math.atan2(f.b, f.a) * V5), w = PZ(Math.atan2(f.c, f.d) * V5 + N) % 360, R = Math.sqrt(Math.pow(f.a, 2) + Math.pow(f.b, 2)), Y = Math.sqrt(Math.pow(f.c, 2) + Math.pow(f.d, 2)) * Math.cos(w * T4), H)
          H = SZ(H)[0], I = M9.getProperty(H), P = H.getBBox && typeof H.getBBox === "function" && H.getBBox(), j = {
            scaleX: I("scaleX"),
            scaleY: I("scaleY"),
            width: P ? P.width : Math.ceil(parseFloat(I("width", "px"))),
            height: P ? P.height : parseFloat(I("height", "px"))
          };
        B.rotation = N + "deg", B.skewX = w + "deg";
      }
      if (K)
        R *= z === j.width || !j.width ? 1 : z / j.width, Y *= L === j.height || !j.height ? 1 : L / j.height, B.scaleX = R, B.scaleY = Y;
      else
        z = pJ(z * R / j.scaleX, 0), L = pJ(L * Y / j.scaleY, 0), q.style.width = z + "px", q.style.height = L + "px";
      if ($ && T5(q, Z.props), k || !W)
        U += M - J.matrix.e, X += O - J.matrix.f;
      else if (A || W !== Z.parent)
        B.renderTransform(1, B), f = zJ(H || q, false, false, true), S = T.apply({ x: f.e, y: f.f }), h = T.apply({ x: M, y: O }), U += h.x - S.x, X += h.y - S.y;
      else
        T.e = T.f = 0, h = T.apply({ x: M - J.matrix.e, y: O - J.matrix.f }), U += h.x, X += h.y;
      if (U = pJ(U, 0.02), X = pJ(X, 0.02), G && !(G instanceof o8))
        F && F.revert();
      else
        B.x = U + "px", B.y = X + "px", B.renderTransform(1, B);
      if (G)
        if (G.x = U, G.y = X, G.rotation = N, G.skewX = w, K)
          G.scaleX = R, G.scaleY = Y;
        else
          G.width = z, G.height = L;
      return G || B;
    }, G7 = function(J, Z) {
      return J instanceof LJ ? J : new LJ(J, Z);
    }, b5 = function(J, Z, K) {
      var $ = J.idLookup[K], H = J.alt[K];
      return H.isVisible && (!(Z.getElementState(H.element) || H).isVisible || !$.isVisible) ? H : $;
    }, q7, B7, rK, C5 = function(J) {
      if (J !== rK) {
        var Z = Y8.style, K = Y8.clientWidth === window.outerWidth, $ = Y8.clientHeight === window.outerHeight, H = 4;
        if (J && (K || $)) {
          while (H--)
            q7[H] = Z[B7[H]];
          if (K)
            Z.width = Y8.clientWidth + "px", Z.overflowY = "hidden";
          if ($)
            Z.height = Y8.clientHeight + "px", Z.overflowX = "hidden";
          rK = J;
        } else if (rK) {
          while (H--)
            q7[H] ? Z[B7[H]] = q7[H] : Z.removeProperty(I5(B7[H]));
          rK = J;
        }
      }
    }, W7 = function(J, Z, K, $) {
      J instanceof LJ && Z instanceof LJ || console.warn("Not a valid state object."), K = K || {};
      var H = K, G = H.clearProps, q = H.onEnter, B = H.onLeave, W = H.absolute, U = H.absoluteOnLeave, X = H.custom, z = H.delay, L = H.paused, R = H.repeat, Y = H.repeatDelay, N = H.yoyo, V = H.toggleClass, F = H.nested, j = H.zIndex, D = H.scale, M = H.fade, O = H.stagger, A = H.spin, k = H.prune, w = ("props" in K ? K : J).props, S = wZ(K, M5), h = M9.timeline({
        delay: z,
        paused: L,
        repeat: R,
        repeatDelay: Y,
        yoyo: N,
        data: "isFlip"
      }), I = S, T = [], f = [], P = [], E = [], x = A === true ? 1 : A || 0, _ = typeof A === "function" ? A : function() {
        return x;
      }, g = J.interrupted || Z.interrupted, C = h[$ !== 1 ? "to" : "from"], m, l, e, s, a, J0, N0, D0, i, v, o, Y0, c, t;
      for (l in Z.idLookup)
        if (o = !Z.alt[l] ? Z.idLookup[l] : b5(Z, J, l), a = o.element, v = J.idLookup[l], J.alt[l] && a === v.element && (J.alt[l].isVisible || !o.isVisible) && (v = J.alt[l]), v) {
          if (J0 = {
            t: a,
            b: v,
            a: o,
            sd: v.element === a ? 0 : o.isVisible ? 1 : -1
          }, P.push(J0), J0.sd) {
            if (J0.sd < 0)
              J0.b = o, J0.a = v;
            g && _1(J0.b, w ? ZQ[w] : KQ), M && P.push(
              J0.swap = {
                t: v.element,
                b: J0.b,
                a: J0.a,
                sd: -J0.sd,
                swap: J0
              }
            );
          }
          a._flip = v.element._flip = T0 ? T0.timeline : h;
        } else if (o.isVisible)
          P.push({
            t: a,
            b: wZ(o, { isVisible: 1 }),
            a: o,
            sd: 0,
            entering: 1
          }), a._flip = T0 ? T0.timeline : h;
      if (w && (Y7[w] || P5(w)).forEach(function(b) {
        return S[b] = function(Q0) {
          return P[Q0].a.props[b];
        };
      }), P.finalStates = i = [], Y0 = function() {
        eK(P), C5(true);
        for (s = 0; s < P.length; s++) {
          if (J0 = P[s], c = J0.a, t = J0.b, k && !c.isDifferent(t) && !J0.entering)
            P.splice(s--, 1);
          else {
            if (a = J0.t, F && !(J0.sd < 0) && s && (c.matrix = zJ(a, false, false, true)), t.isVisible && c.isVisible) {
              if (J0.sd < 0)
                N0 = new o8(a, w, J.simple), TZ(N0, c, D, 0, 0, N0), N0.matrix = zJ(a, false, false, true), N0.css = J0.b.css, J0.a = c = N0, M && (a.style.opacity = g ? t.opacity : c.opacity), O && E.push(a);
              else if (J0.sd > 0 && M)
                a.style.opacity = g ? c.opacity - t.opacity : "0";
              TZ(c, t, D, w);
            } else if (t.isVisible !== c.isVisible) {
              if (!t.isVisible)
                c.isVisible && T.push(c), P.splice(s--, 1);
              else if (!c.isVisible)
                t.css = c.css, f.push(t), P.splice(s--, 1), W && F && TZ(c, t, D, w);
            }
            if (!D)
              a.style.maxWidth = Math.max(c.width, t.width) + "px", a.style.maxHeight = Math.max(c.height, t.height) + "px", a.style.minWidth = Math.min(c.width, t.width) + "px", a.style.minHeight = Math.min(c.height, t.height) + "px";
            F && V && a.classList.add(V);
          }
          i.push(c);
        }
        var Q0;
        if (V)
          Q0 = i.map(function(u) {
            return u.element;
          }), F && Q0.forEach(function(u) {
            return u.classList.remove(V);
          });
        if (C5(false), D)
          S.scaleX = function(u) {
            return P[u].a.scaleX;
          }, S.scaleY = function(u) {
            return P[u].a.scaleY;
          };
        else
          S.width = function(u) {
            return P[u].a.width + "px";
          }, S.height = function(u) {
            return P[u].a.height + "px";
          }, S.autoRound = K.autoRound || false;
        if (S.x = function(u) {
          return P[u].a.x + "px";
        }, S.y = function(u) {
          return P[u].a.y + "px";
        }, S.rotation = function(u) {
          return P[u].a.rotation + (A ? _(u, D0[u], D0) * 360 : 0);
        }, S.skewX = function(u) {
          return P[u].a.skewX;
        }, D0 = P.map(function(u) {
          return u.t;
        }), j || j === 0)
          S.modifiers = {
            zIndex: function() {
              return j;
            }
          }, S.zIndex = j, S.immediateRender = K.immediateRender !== false;
        if (M && (S.opacity = function(u) {
          return P[u].sd < 0 ? 0 : P[u].sd > 0 ? P[u].a.opacity : "+=0";
        }), E.length) {
          O = M9.utils.distribute(O);
          var j0 = D0.slice(E.length);
          S.stagger = function(u, i9) {
            return O(~E.indexOf(i9) ? D0.indexOf(P[u].swap.t) : u, i9, j0);
          };
        }
        if (S4.forEach(function(u) {
          return K[u] && h.eventCallback(u, K[u], K[u + "Params"]);
        }), X && D0.length) {
          if (I = wZ(S, M5), "scale" in X)
            X.scaleX = X.scaleY = X.scale, delete X.scale;
          for (l in X)
            m = wZ(X[l], k5), m[l] = S[l], !("duration" in m) && "duration" in S && (m.duration = S.duration), m.stagger = S.stagger, C.call(h, D0, m, 0), delete I[l];
        }
        if (D0.length || f.length || T.length)
          V && h.add(function() {
            return $7(Q0, V, h._zTime < 0 ? "remove" : "add");
          }, 0) && !L && $7(Q0, V, "add"), D0.length && C.call(h, D0, I, 0);
        A5(q, T, h), A5(B, f, h);
        var M0 = T0 && T0.timeline;
        if (M0)
          M0.add(h, 0), T0._final.push(function() {
            return O5(P, !G);
          });
        e = h.duration(), h.call(function() {
          var u = h.time() >= e;
          u && !M0 && O5(P, !G), V && $7(Q0, V, u ? "remove" : "add");
        });
      }, U && (W = P.filter(function(b) {
        return !b.sd && !b.a.isVisible && b.b.isVisible;
      }).map(function(b) {
        return b.a.element;
      })), T0) {
        var o0;
        W && (o0 = T0._abs).push.apply(o0, E5(P, W)), T0._run.push(Y0);
      } else
        W && w5(E5(P, W)), Y0();
      var y0 = T0 ? T0.timeline : h;
      return y0.revert = function() {
        return N7(y0, 1, 1);
      }, y0;
    }, _4 = function Q(J) {
      J.vars.onInterrupt && J.vars.onInterrupt.apply(J, J.vars.onInterruptParams || []), J.getChildren(true, false, true).forEach(Q);
    }, N7 = function(J, Z, K) {
      if (J && J.progress() < 1 && (!J.paused() || K)) {
        if (Z)
          _4(J), Z < 2 && J.progress(1), J.kill();
        return true;
      }
    }, aK = function(J) {
      var Z = J.idLookup = {}, K = J.alt = {}, $ = J.elementStates, H = $.length, G;
      while (H--)
        G = $[H], Z[G.id] ? K[G.id] = G : Z[G.id] = G;
    }, LJ, o8, v4, u4, bZ;
    var x5 = g9(() => {
      j5();
      X7 = {}, V5 = 180 / Math.PI, T4 = Math.PI / 180, tK = {}, D5 = {}, ZQ = {}, S4 = L7("onStart,onUpdate,onComplete,onReverseComplete,onInterrupt"), KQ = L7(
        "transform,transformOrigin,width,height,position,top,left,opacity,zIndex,maxWidth,maxHeight,minWidth,minHeight"
      ), M5 = {
        zIndex: 1,
        kill: 1,
        simple: 1,
        spin: 1,
        clearProps: 1,
        targets: 1,
        toggleClass: 1,
        onComplete: 1,
        onUpdate: 1,
        onInterrupt: 1,
        onStart: 1,
        delay: 1,
        repeat: 1,
        repeatDelay: 1,
        yoyo: 1,
        scale: 1,
        fade: 1,
        absolute: 1,
        props: 1,
        onEnter: 1,
        onLeave: 1,
        custom: 1,
        paused: 1,
        nested: 1,
        prune: 1,
        absoluteOnLeave: 1
      }, k5 = {
        zIndex: 1,
        simple: 1,
        clearProps: 1,
        scale: 1,
        absolute: 1,
        fitChild: 1,
        getVars: 1,
        props: 1
      }, Y7 = {}, H7 = "paddingTop,paddingRight,paddingBottom,paddingLeft,gridArea,transition".split(
        ","
      ), q7 = [], B7 = "width,height,overflowX,overflowY".split(","), LJ = function() {
        function Q(Z, K, $) {
          if (this.props = K && K.props, this.simple = !!(K && K.simple), $)
            this.targets = S5(Z), this.elementStates = Z, aK(this);
          else {
            this.targets = SZ(Z);
            var H = K && (K.kill === false || K.batch && !K.kill);
            T0 && !H && T0._kill.push(this), this.update(H || !!T0);
          }
        }
        var J = Q.prototype;
        return J.update = function(K) {
          var $ = this;
          return this.elementStates = this.targets.map(function(H) {
            return new o8(H, $.props, $.simple);
          }), aK(this), this.interrupt(K), this.recordInlineStyles(), this;
        }, J.clear = function() {
          return this.targets.length = this.elementStates.length = 0, aK(this), this;
        }, J.fit = function(K, $, H) {
          var G = eK(this.elementStates.slice(0), false, true), q = (K || this).idLookup, B = 0, W, U;
          for (; B < G.length; B++)
            W = G[B], H && (W.matrix = zJ(W.element, false, false, true)), U = q[W.id], U && TZ(W, U, $, true, 0, W), W.matrix = zJ(W.element, false, false, true);
          return this;
        }, J.getProperty = function(K, $) {
          var H = this.getElementState(K) || tK;
          return ($ in H ? H : H.props || tK)[$];
        }, J.add = function(K) {
          var $ = K.targets.length, H = this.idLookup, G = this.alt, q, B, W;
          while ($--)
            if (B = K.elementStates[$], W = H[B.id], W && (B.element === W.element || G[B.id] && G[B.id].element === B.element))
              q = this.elementStates.indexOf(
                B.element === W.element ? W : G[B.id]
              ), this.targets.splice(q, 1, K.targets[$]), this.elementStates.splice(q, 1, B);
            else
              this.targets.push(K.targets[$]), this.elementStates.push(B);
          return K.interrupted && (this.interrupted = true), K.simple || (this.simple = false), aK(this), this;
        }, J.compare = function(K) {
          var $ = K.idLookup, H = this.idLookup, G = [], q = [], B = [], W = [], U = [], X = K.alt, z = this.alt, L = function(k, w, S) {
            return (k.isVisible !== w.isVisible ? k.isVisible ? B : W : k.isVisible ? q : G).push(S) && U.push(S);
          }, R = function(k, w, S) {
            return U.indexOf(S) < 0 && L(k, w, S);
          }, Y, N, V, F, j, D, M, O;
          for (V in $)
            if (j = X[V], D = z[V], Y = !j ? $[V] : b5(K, this, V), F = Y.element, N = H[V], D) {
              if (O = N.isVisible || !D.isVisible && F === N.element ? N : D, M = j && !Y.isVisible && !j.isVisible && O.element === j.element ? j : Y, M.isVisible && O.isVisible && M.element !== O.element)
                (M.isDifferent(O) ? q : G).push(M.element, O.element), U.push(M.element, O.element);
              else
                L(M, O, M.element);
              j && M.element === j.element && (j = $[V]), R(M.element !== N.element && j ? j : M, N, N.element), R(j && j.element === D.element ? j : M, D, D.element), j && R(j, D.element === j.element ? D : N, j.element);
            } else
              !N ? B.push(F) : !N.isDifferent(Y) ? G.push(F) : L(Y, N, F), j && R(j, N, j.element);
          for (V in H)
            if (!$[V])
              W.push(H[V].element), z[V] && W.push(z[V].element);
          return { changed: q, unchanged: G, enter: B, leave: W };
        }, J.recordInlineStyles = function() {
          var K = ZQ[this.props] || KQ, $ = this.elementStates.length;
          while ($--)
            _1(this.elementStates[$], K);
        }, J.interrupt = function(K) {
          var $ = this, H = [];
          this.targets.forEach(function(G) {
            var q = G._flip, B = N7(q, K ? 0 : 1);
            K && B && H.indexOf(q) < 0 && q.add(function() {
              return $.updateVisibility();
            }), B && H.push(q);
          }), !K && H.length && this.updateVisibility(), this.interrupted || (this.interrupted = !!H.length);
        }, J.updateVisibility = function() {
          this.elementStates.forEach(function(K) {
            var $ = K.element.getBoundingClientRect();
            K.isVisible = !!($.width || $.height || $.top || $.left), K.uncache = 1;
          });
        }, J.getElementState = function(K) {
          return this.elementStates[this.targets.indexOf(y1(K))];
        }, J.makeAbsolute = function() {
          return eK(this.elementStates.slice(0), true, true).map(R7);
        }, Q;
      }(), o8 = function() {
        function Q(Z, K, $) {
          this.element = Z, this.update(K, $);
        }
        var J = Q.prototype;
        return J.isDifferent = function(K) {
          var $ = this.bounds, H = K.bounds;
          return $.top !== H.top || $.left !== H.left || $.width !== H.width || $.height !== H.height || !this.matrix.equals(K.matrix) || this.opacity !== K.opacity || this.props && K.props && JSON.stringify(this.props) !== JSON.stringify(K.props);
        }, J.update = function(K, $) {
          var H = this, G = H.element, q = M9.getProperty(G), B = M9.core.getCache(G), W = G.getBoundingClientRect(), U = G.getBBox && typeof G.getBBox === "function" && G.nodeName.toLowerCase() !== "svg" && G.getBBox(), X = $ ? new L8(1, 0, 0, 1, W.left + nK(), W.top + sK()) : zJ(G, false, false, true);
          B.uncache = 1, H.getProp = q, H.element = G, H.id = y4(G), H.matrix = X, H.cache = B, H.bounds = W, H.isVisible = !!(W.width || W.height || W.left || W.top), H.display = q("display"), H.position = q("position"), H.parent = G.parentNode, H.x = q("x"), H.y = q("y"), H.scaleX = B.scaleX, H.scaleY = B.scaleY, H.rotation = q("rotation"), H.skewX = q("skewX"), H.opacity = q("opacity"), H.width = U ? U.width : pJ(q("width", "px"), 0.04), H.height = U ? U.height : pJ(q("height", "px"), 0.04), K && h4(H, Y7[K] || P5(K)), H.ctm = G.getCTM && G.nodeName.toLowerCase() === "svg" && Q7(G).inverse(), H.simple = $ || PZ(X.a) === 1 && !PZ(X.b) && !PZ(X.c) && PZ(X.d) === 1, H.uncache = 0;
        }, Q;
      }(), v4 = function() {
        function Q(Z, K) {
          this.vars = Z, this.batch = K, this.states = [], this.timeline = K.timeline;
        }
        var J = Q.prototype;
        return J.getStateById = function(K) {
          var $ = this.states.length;
          while ($--)
            if (this.states[$].idLookup[K])
              return this.states[$];
        }, J.kill = function() {
          this.batch.remove(this);
        }, Q;
      }(), u4 = function() {
        function Q(Z) {
          this.id = Z, this.actions = [], this._kill = [], this._final = [], this._abs = [], this._run = [], this.data = {}, this.state = new LJ(), this.timeline = M9.timeline();
        }
        var J = Q.prototype;
        return J.add = function(K) {
          var $ = this.actions.filter(function(H) {
            return H.vars === K;
          });
          if ($.length)
            return $[0];
          return $ = new v4(typeof K === "function" ? { animate: K } : K, this), this.actions.push($), $;
        }, J.remove = function(K) {
          var $ = this.actions.indexOf(K);
          return $ >= 0 && this.actions.splice($, 1), this;
        }, J.getState = function(K) {
          var $ = this, H = T0, G = h1;
          return T0 = this, this.state.clear(), this._kill.length = 0, this.actions.forEach(function(q) {
            if (q.vars.getState)
              q.states.length = 0, h1 = q, q.state = q.vars.getState(q);
            K && q.states.forEach(function(B) {
              return $.state.add(B);
            });
          }), h1 = G, T0 = H, this.killConflicts(), this;
        }, J.animate = function() {
          var K = this, $ = T0, H = this.timeline, G = this.actions.length, q, B;
          T0 = this, H.clear(), this._abs.length = this._final.length = this._run.length = 0, this.actions.forEach(function(W) {
            W.vars.animate && W.vars.animate(W);
            var U = W.vars.onEnter, X = W.vars.onLeave, z = W.targets, L, R;
            if (z && z.length && (U || X))
              L = new LJ(), W.states.forEach(function(Y) {
                return L.add(Y);
              }), R = L.compare(bZ.getState(z)), R.enter.length && U && U(R.enter), R.leave.length && X && X(R.leave);
          }), w5(this._abs), this._run.forEach(function(W) {
            return W();
          }), B = H.duration(), q = this._final.slice(0), H.add(function() {
            if (B <= H.time())
              q.forEach(function(W) {
                return W();
              }), F5(K, "onComplete");
          }), T0 = $;
          while (G--)
            this.actions[G].vars.once && this.actions[G].kill();
          return F5(this, "onStart"), H.restart(), this;
        }, J.loadState = function(K) {
          K || (K = function() {
            return 0;
          });
          var $ = [];
          return this.actions.forEach(function(H) {
            if (H.vars.loadState) {
              var G, q = function B(W) {
                if (W && (H.targets = W), G = $.indexOf(B), ~G)
                  $.splice(G, 1), $.length || K();
              };
              $.push(q), H.vars.loadState(q);
            }
          }), $.length || K(), this;
        }, J.setState = function() {
          return this.actions.forEach(function(K) {
            return K.targets = K.vars.setState && K.vars.setState(K);
          }), this;
        }, J.killConflicts = function(K) {
          return this.state.interrupt(K), this._kill.forEach(function($) {
            return $.interrupt(K);
          }), this;
        }, J.run = function(K, $) {
          var H = this;
          if (this !== T0)
            K || this.getState($), this.loadState(function() {
              if (!H._killed)
                H.setState(), H.animate();
            });
          return this;
        }, J.clear = function(K) {
          this.state.clear(), K || (this.actions.length = 0);
        }, J.getStateById = function(K) {
          var $ = this.actions.length, H;
          while ($--)
            if (H = this.actions[$].getStateById(K), H)
              return H;
          return this.state.idLookup[K] && this.state;
        }, J.kill = function() {
          this._killed = 1, this.clear(), delete X7[this.id];
        }, Q;
      }(), bZ = function() {
        function Q() {
        }
        return Q.getState = function(Z, K) {
          var $ = G7(Z, K);
          return h1 && h1.states.push($), K && K.batch && Q.batch(K.batch).state.add($), $;
        }, Q.from = function(Z, K) {
          return K = K || {}, "clearProps" in K || (K.clearProps = true), W7(
            Z,
            G7(K.targets || Z.targets, {
              props: K.props || Z.props,
              simple: K.simple,
              kill: !!K.kill
            }),
            K,
            -1
          );
        }, Q.to = function(Z, K) {
          return W7(
            Z,
            G7(K.targets || Z.targets, {
              props: K.props || Z.props,
              simple: K.simple,
              kill: !!K.kill
            }),
            K,
            1
          );
        }, Q.fromTo = function(Z, K, $) {
          return W7(Z, K, $);
        }, Q.fit = function(Z, K, $) {
          var H = $ ? wZ($, k5) : {}, G = $ || H, q = G.absolute, B = G.scale, W = G.getVars, U = G.props, X = G.runBackwards, z = G.onComplete, L = G.simple, R = $ && $.fitChild && y1($.fitChild), Y = z7(K, U, L, Z), N = z7(Z, 0, L, Y), V = U ? ZQ[U] : KQ, F = M9.context();
          if (U && T5(H, Y.props), _1(N, V), X)
            "immediateRender" in H || (H.immediateRender = true), H.onComplete = function() {
              JQ(N), z && z.apply(this, arguments);
            };
          return q && R7(N, Y), H = TZ(
            N,
            Y,
            B || R,
            !H.duration && U,
            R,
            H.duration || W ? H : 0
          ), typeof $ === "object" && "zIndex" in $ && (H.zIndex = $.zIndex), F && !W && F.add(function() {
            return function() {
              return JQ(N);
            };
          }), W ? H : H.duration ? M9.to(N.element, H) : null;
        }, Q.makeAbsolute = function(Z, K) {
          return (Z instanceof LJ ? Z : new LJ(Z, K)).makeAbsolute();
        }, Q.batch = function(Z) {
          return Z || (Z = "default"), X7[Z] || (X7[Z] = new u4(Z));
        }, Q.killFlipsOf = function(Z, K) {
          (Z instanceof LJ ? Z.targets : SZ(Z)).forEach(function($) {
            return $ && N7($._flip, K !== false ? 1 : 2);
          });
        }, Q.isFlipping = function(Z) {
          var K = Q.getByTarget(Z);
          return !!K && K.isActive();
        }, Q.getByTarget = function(Z) {
          return (y1(Z) || tK)._flip;
        }, Q.getElementState = function(Z, K) {
          return new o8(y1(Z), K);
        }, Q.convertCoordinates = function(Z, K, $) {
          var H = zJ(K, true, true).multiply(zJ(Z));
          return $ ? H.apply($) : H;
        }, Q.register = function(Z) {
          if (Y8 = typeof document < "u" && document.body, Y8) {
            M9 = Z, iK(Y8), SZ = M9.utils.toArray, U7 = M9.core.getStyleSaver;
            var K = M9.utils.snap(0.1);
            pJ = function(H, G) {
              return K(parseFloat(H) + G);
            };
          }
        }, Q;
      }();
      bZ.version = "3.13.0";
      typeof window < "u" && window.gsap && window.gsap.registerPlugin(bZ);
    });
    var h5 = {};
    W0(h5, {
      reduced: () => i8,
      defaults: () => f5,
      default: () => y,
      TextPlugin: () => c8,
      SplitText: () => IZ,
      ScrollTrigger: () => B0,
      MorphSVGPlugin: () => EJ,
      Flip: () => bZ
    });
    var f5, i8, y;
    var O0 = g9(() => {
      pG();
      fq();
      Z5();
      X5();
      L5();
      x5();
      H1.registerPlugin(B0, EJ, IZ, c8, bZ);
      f5 = { ease: "expo.out", duration: 1.2 };
      H1.defaults(f5);
      i8 = K5(), y = H1;
    });
    var N6 = wH((R6, WQ) => {
      (function(Q, J) {
        if (typeof WQ == "object" && WQ.exports)
          WQ.exports = J();
        else
          Q.EvEmitter = J();
      })(typeof window < "u" ? window : R6, function() {
        function Q() {
        }
        let J = Q.prototype;
        return J.on = function(Z, K) {
          if (!Z || !K)
            return this;
          let $ = this._events = this._events || {}, H = $[Z] = $[Z] || [];
          if (!H.includes(K))
            H.push(K);
          return this;
        }, J.once = function(Z, K) {
          if (!Z || !K)
            return this;
          this.on(Z, K);
          let $ = this._onceEvents = this._onceEvents || {}, H = $[Z] = $[Z] || {};
          return H[K] = true, this;
        }, J.off = function(Z, K) {
          let $ = this._events && this._events[Z];
          if (!$ || !$.length)
            return this;
          let H = $.indexOf(K);
          if (H != -1)
            $.splice(H, 1);
          return this;
        }, J.emitEvent = function(Z, K) {
          let $ = this._events && this._events[Z];
          if (!$ || !$.length)
            return this;
          $ = $.slice(0), K = K || [];
          let H = this._onceEvents && this._onceEvents[Z];
          for (let G of $) {
            if (H && H[G])
              this.off(Z, G), delete H[G];
            G.apply(this, K);
          }
          return this;
        }, J.allOff = function() {
          return delete this._events, delete this._onceEvents, this;
        }, Q;
      });
    });
    var F6 = wH((j6, UQ) => {
      (function(Q, J) {
        if (typeof UQ == "object" && UQ.exports)
          UQ.exports = J(Q, N6());
        else
          Q.imagesLoaded = J(Q, Q.EvEmitter);
      })(typeof window < "u" ? window : j6, function(J, Z) {
        let { jQuery: K, console: $ } = J;
        function H(X) {
          if (Array.isArray(X))
            return X;
          if (typeof X == "object" && typeof X.length == "number")
            return [...X];
          return [X];
        }
        function G(X, z, L) {
          if (!(this instanceof G))
            return new G(X, z, L);
          let R = X;
          if (typeof X == "string")
            R = document.querySelectorAll(X);
          if (!R) {
            $.error(`Bad element for imagesLoaded ${R || X}`);
            return;
          }
          if (this.elements = H(R), this.options = {}, typeof z == "function")
            L = z;
          else
            Object.assign(this.options, z);
          if (L)
            this.on("always", L);
          if (this.getImages(), K)
            this.jqDeferred = new K.Deferred();
          setTimeout(this.check.bind(this));
        }
        G.prototype = Object.create(Z.prototype), G.prototype.getImages = function() {
          this.images = [], this.elements.forEach(this.addElementImages, this);
        };
        let q = [1, 9, 11];
        G.prototype.addElementImages = function(X) {
          if (X.nodeName === "IMG")
            this.addImage(X);
          if (this.options.background === true)
            this.addElementBackgroundImages(X);
          let { nodeType: z } = X;
          if (!z || !q.includes(z))
            return;
          let L = X.querySelectorAll("img");
          for (let R of L)
            this.addImage(R);
          if (typeof this.options.background == "string") {
            let R = X.querySelectorAll(this.options.background);
            for (let Y of R)
              this.addElementBackgroundImages(Y);
          }
        };
        let B = /url\((['"])?(.*?)\1\)/gi;
        G.prototype.addElementBackgroundImages = function(X) {
          let z = getComputedStyle(X);
          if (!z)
            return;
          let L = B.exec(z.backgroundImage);
          while (L !== null) {
            let R = L && L[2];
            if (R)
              this.addBackground(R, X);
            L = B.exec(z.backgroundImage);
          }
        }, G.prototype.addImage = function(X) {
          let z = new W(X);
          this.images.push(z);
        }, G.prototype.addBackground = function(X, z) {
          let L = new U(X, z);
          this.images.push(L);
        }, G.prototype.check = function() {
          if (this.progressedCount = 0, this.hasAnyBroken = false, !this.images.length) {
            this.complete();
            return;
          }
          let X = (z, L, R) => {
            setTimeout(() => {
              this.progress(z, L, R);
            });
          };
          this.images.forEach(function(z) {
            z.once("progress", X), z.check();
          });
        }, G.prototype.progress = function(X, z, L) {
          if (this.progressedCount++, this.hasAnyBroken = this.hasAnyBroken || !X.isLoaded, this.emitEvent("progress", [this, X, z]), this.jqDeferred && this.jqDeferred.notify)
            this.jqDeferred.notify(this, X);
          if (this.progressedCount === this.images.length)
            this.complete();
          if (this.options.debug && $)
            $.log(`progress: ${L}`, X, z);
        }, G.prototype.complete = function() {
          let X = this.hasAnyBroken ? "fail" : "done";
          if (this.isComplete = true, this.emitEvent(X, [this]), this.emitEvent("always", [this]), this.jqDeferred) {
            let z = this.hasAnyBroken ? "reject" : "resolve";
            this.jqDeferred[z](this);
          }
        };
        function W(X) {
          this.img = X;
        }
        W.prototype = Object.create(Z.prototype), W.prototype.check = function() {
          if (this.getIsImageComplete()) {
            this.confirm(this.img.naturalWidth !== 0, "naturalWidth");
            return;
          }
          if (this.proxyImage = new Image(), this.img.crossOrigin)
            this.proxyImage.crossOrigin = this.img.crossOrigin;
          this.proxyImage.addEventListener("load", this), this.proxyImage.addEventListener("error", this), this.img.addEventListener("load", this), this.img.addEventListener("error", this), this.proxyImage.src = this.img.currentSrc || this.img.src;
        }, W.prototype.getIsImageComplete = function() {
          return this.img.complete && this.img.naturalWidth;
        }, W.prototype.confirm = function(X, z) {
          this.isLoaded = X;
          let { parentNode: L } = this.img, R = L.nodeName === "PICTURE" ? L : this.img;
          this.emitEvent("progress", [this, R, z]);
        }, W.prototype.handleEvent = function(X) {
          let z = "on" + X.type;
          if (this[z])
            this[z](X);
        }, W.prototype.onload = function() {
          this.confirm(true, "onload"), this.unbindEvents();
        }, W.prototype.onerror = function() {
          this.confirm(false, "onerror"), this.unbindEvents();
        }, W.prototype.unbindEvents = function() {
          this.proxyImage.removeEventListener("load", this), this.proxyImage.removeEventListener("error", this), this.img.removeEventListener("load", this), this.img.removeEventListener("error", this);
        };
        function U(X, z) {
          this.url = X, this.element = z, this.img = new Image();
        }
        return U.prototype = Object.create(W.prototype), U.prototype.check = function() {
          if (this.img.addEventListener("load", this), this.img.addEventListener("error", this), this.img.src = this.url, this.getIsImageComplete())
            this.confirm(this.img.naturalWidth !== 0, "naturalWidth"), this.unbindEvents();
        }, U.prototype.unbindEvents = function() {
          this.img.removeEventListener("load", this), this.img.removeEventListener("error", this);
        }, U.prototype.confirm = function(X, z) {
          this.isLoaded = X, this.emitEvent("progress", [this, this.element, z]);
        }, G.makeJQueryPlugin = function(X) {
          if (X = X || J.jQuery, !X)
            return;
          K = X, K.fn.imagesLoaded = function(z, L) {
            return new G(this, z, L).jqDeferred.promise(K(this));
          };
        }, G.makeJQueryPlugin(), G;
      });
    });
    var Hz = {};
    W0(Hz, { App: () => VQ });
    var mB = "1.3.8";
    function bH(Q, J, Z) {
      return Math.max(Q, Math.min(J, Z));
    }
    function pB(Q, J, Z) {
      return (1 - Z) * Q + Z * J;
    }
    function cB(Q, J, Z, K) {
      return pB(Q, J, 1 - Math.exp(-Z * K));
    }
    function lB(Q, J) {
      return (Q % J + J) % J;
    }
    var oB = class {
      constructor() {
        __publicField(this, "isRunning", false);
        __publicField(this, "value", 0);
        __publicField(this, "from", 0);
        __publicField(this, "to", 0);
        __publicField(this, "currentTime", 0);
        __publicField(this, "lerp");
        __publicField(this, "duration");
        __publicField(this, "easing");
        __publicField(this, "onUpdate");
      }
      advance(Q) {
        if (!this.isRunning)
          return;
        let J = false;
        if (this.duration && this.easing) {
          this.currentTime += Q;
          let Z = bH(0, this.currentTime / this.duration, 1);
          J = Z >= 1;
          let K = J ? 1 : this.easing(Z);
          this.value = this.from + (this.to - this.from) * K;
        } else if (this.lerp) {
          if (this.value = cB(this.value, this.to, this.lerp * 60, Q), Math.round(this.value) === this.to)
            this.value = this.to, J = true;
        } else
          this.value = this.to, J = true;
        if (J)
          this.stop();
        this.onUpdate?.(this.value, J);
      }
      stop() {
        this.isRunning = false;
      }
      fromTo(Q, J, { lerp: Z, duration: K, easing: $, onStart: H, onUpdate: G }) {
        this.from = this.value = Q, this.to = J, this.lerp = Z, this.duration = K, this.easing = $, this.currentTime = 0, this.isRunning = true, H?.(), this.onUpdate = G;
      }
    };
    function iB(Q, J) {
      let Z;
      return function(...K) {
        let $ = this;
        clearTimeout(Z), Z = setTimeout(() => {
          Z = void 0, Q.apply($, K);
        }, J);
      };
    }
    var sB = class {
      constructor(Q, J, { autoResize: Z = true, debounce: K = 250 } = {}) {
        __publicField(this, "width", 0);
        __publicField(this, "height", 0);
        __publicField(this, "scrollHeight", 0);
        __publicField(this, "scrollWidth", 0);
        __publicField(this, "debouncedResize");
        __publicField(this, "wrapperResizeObserver");
        __publicField(this, "contentResizeObserver");
        __publicField(this, "resize", () => {
          this.onWrapperResize(), this.onContentResize();
        });
        __publicField(this, "onWrapperResize", () => {
          if (this.wrapper instanceof Window)
            this.width = window.innerWidth, this.height = window.innerHeight;
          else
            this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight;
        });
        __publicField(this, "onContentResize", () => {
          if (this.wrapper instanceof Window)
            this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth;
          else
            this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth;
        });
        if (this.wrapper = Q, this.content = J, Z) {
          if (this.debouncedResize = iB(this.resize, K), this.wrapper instanceof Window)
            window.addEventListener("resize", this.debouncedResize, false);
          else
            this.wrapperResizeObserver = new ResizeObserver(
              this.debouncedResize
            ), this.wrapperResizeObserver.observe(this.wrapper);
          this.contentResizeObserver = new ResizeObserver(
            this.debouncedResize
          ), this.contentResizeObserver.observe(this.content);
        }
        this.resize();
      }
      destroy() {
        if (this.wrapperResizeObserver?.disconnect(), this.contentResizeObserver?.disconnect(), this.wrapper === window && this.debouncedResize)
          window.removeEventListener("resize", this.debouncedResize, false);
      }
      get limit() {
        return {
          x: this.scrollWidth - this.width,
          y: this.scrollHeight - this.height
        };
      }
    }, xH = class {
      constructor() {
        __publicField(this, "events", {});
      }
      emit(Q, ...J) {
        let Z = this.events[Q] || [];
        for (let K = 0, $ = Z.length; K < $; K++)
          Z[K]?.(...J);
      }
      on(Q, J) {
        return this.events[Q]?.push(J) || (this.events[Q] = [J]), () => {
          this.events[Q] = this.events[Q]?.filter((Z) => J !== Z);
        };
      }
      off(Q, J) {
        this.events[Q] = this.events[Q]?.filter((Z) => J !== Z);
      }
      destroy() {
        this.events = {};
      }
    }, TH = 16.666666666666668, eJ = { passive: false }, nB = class {
      constructor(Q, J = { wheelMultiplier: 1, touchMultiplier: 1 }) {
        __publicField(this, "touchStart", { x: 0, y: 0 });
        __publicField(this, "lastDelta", { x: 0, y: 0 });
        __publicField(this, "window", { width: 0, height: 0 });
        __publicField(this, "emitter", new xH());
        __publicField(this, "onTouchStart", (Q) => {
          let { clientX: J, clientY: Z } = Q.targetTouches ? Q.targetTouches[0] : Q;
          this.touchStart.x = J, this.touchStart.y = Z, this.lastDelta = { x: 0, y: 0 }, this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: Q });
        });
        __publicField(this, "onTouchMove", (Q) => {
          let { clientX: J, clientY: Z } = Q.targetTouches ? Q.targetTouches[0] : Q, K = -(J - this.touchStart.x) * this.options.touchMultiplier, $ = -(Z - this.touchStart.y) * this.options.touchMultiplier;
          this.touchStart.x = J, this.touchStart.y = Z, this.lastDelta = { x: K, y: $ }, this.emitter.emit("scroll", { deltaX: K, deltaY: $, event: Q });
        });
        __publicField(this, "onTouchEnd", (Q) => {
          this.emitter.emit("scroll", {
            deltaX: this.lastDelta.x,
            deltaY: this.lastDelta.y,
            event: Q
          });
        });
        __publicField(this, "onWheel", (Q) => {
          let { deltaX: J, deltaY: Z, deltaMode: K } = Q, $ = K === 1 ? TH : K === 2 ? this.window.width : 1, H = K === 1 ? TH : K === 2 ? this.window.height : 1;
          J *= $, Z *= H, J *= this.options.wheelMultiplier, Z *= this.options.wheelMultiplier, this.emitter.emit("scroll", { deltaX: J, deltaY: Z, event: Q });
        });
        __publicField(this, "onWindowResize", () => {
          this.window = { width: window.innerWidth, height: window.innerHeight };
        });
        this.element = Q, this.options = J, window.addEventListener("resize", this.onWindowResize, false), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, eJ), this.element.addEventListener("touchstart", this.onTouchStart, eJ), this.element.addEventListener("touchmove", this.onTouchMove, eJ), this.element.addEventListener("touchend", this.onTouchEnd, eJ);
      }
      on(Q, J) {
        return this.emitter.on(Q, J);
      }
      destroy() {
        this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize, false), this.element.removeEventListener("wheel", this.onWheel, eJ), this.element.removeEventListener("touchstart", this.onTouchStart, eJ), this.element.removeEventListener("touchmove", this.onTouchMove, eJ), this.element.removeEventListener("touchend", this.onTouchEnd, eJ);
      }
    }, SH = (Q) => Math.min(1, 1.001 - Math.pow(2, -10 * Q)), fH = class {
      constructor({
        wrapper: Q = window,
        content: J = document.documentElement,
        eventsTarget: Z = Q,
        smoothWheel: K = true,
        syncTouch: $ = false,
        syncTouchLerp: H = 0.075,
        touchInertiaExponent: G = 1.7,
        duration: q,
        easing: B,
        lerp: W = 0.1,
        infinite: U = false,
        orientation: X = "vertical",
        gestureOrientation: z = "vertical",
        touchMultiplier: L = 1,
        wheelMultiplier: R = 1,
        autoResize: Y = true,
        prevent: N,
        virtualScroll: V,
        overscroll: F = true,
        autoRaf: j = false,
        anchors: D = false,
        autoToggle: M = false,
        allowNestedScroll: O = false,
        __experimental__naiveDimensions: A = false
      } = {}) {
        __publicField(this, "_isScrolling", false);
        __publicField(this, "_isStopped", false);
        __publicField(this, "_isLocked", false);
        __publicField(this, "_preventNextNativeScrollEvent", false);
        __publicField(this, "_resetVelocityTimeout", null);
        __publicField(this, "__rafID", null);
        __publicField(this, "isTouching");
        __publicField(this, "time", 0);
        __publicField(this, "userData", {});
        __publicField(this, "lastVelocity", 0);
        __publicField(this, "velocity", 0);
        __publicField(this, "direction", 0);
        __publicField(this, "options");
        __publicField(this, "targetScroll");
        __publicField(this, "animatedScroll");
        __publicField(this, "animate", new oB());
        __publicField(this, "emitter", new xH());
        __publicField(this, "dimensions");
        __publicField(this, "virtualScroll");
        __publicField(this, "onScrollEnd", (Q) => {
          if (!(Q instanceof CustomEvent)) {
            if (this.isScrolling === "smooth" || this.isScrolling === false)
              Q.stopPropagation();
          }
        });
        __publicField(this, "dispatchScrollendEvent", () => {
          this.options.wrapper.dispatchEvent(
            new CustomEvent("scrollend", {
              bubbles: this.options.wrapper === window,
              detail: { lenisScrollEnd: true }
            })
          );
        });
        __publicField(this, "onTransitionEnd", (Q) => {
          if (Q.propertyName.includes("overflow")) {
            let J = this.isHorizontal ? "overflow-x" : "overflow-y", Z = getComputedStyle(this.rootElement)[J];
            if (["hidden", "clip"].includes(Z))
              this.internalStop();
            else
              this.internalStart();
          }
        });
        __publicField(this, "onClick", (Q) => {
          let Z = Q.composedPath().find(
            (K) => K instanceof HTMLAnchorElement && (K.getAttribute("href")?.startsWith("#") || K.getAttribute("href")?.startsWith("/#") || K.getAttribute("href")?.startsWith("./#"))
          );
          if (Z) {
            let K = Z.getAttribute("href");
            if (K) {
              let $ = typeof this.options.anchors === "object" && this.options.anchors ? this.options.anchors : void 0, H = `#${K.split("#")[1]}`;
              if (["#", "/#", "./#", "#top", "/#top", "./#top"].includes(K))
                H = 0;
              this.scrollTo(H, $);
            }
          }
        });
        __publicField(this, "onPointerDown", (Q) => {
          if (Q.button === 1)
            this.reset();
        });
        __publicField(this, "onVirtualScroll", (Q) => {
          if (typeof this.options.virtualScroll === "function" && this.options.virtualScroll(Q) === false)
            return;
          let { deltaX: J, deltaY: Z, event: K } = Q;
          if (this.emitter.emit("virtual-scroll", {
            deltaX: J,
            deltaY: Z,
            event: K
          }), K.ctrlKey)
            return;
          if (K.lenisStopPropagation)
            return;
          let $ = K.type.includes("touch"), H = K.type.includes("wheel");
          this.isTouching = K.type === "touchstart" || K.type === "touchmove";
          let G = J === 0 && Z === 0;
          if (this.options.syncTouch && $ && K.type === "touchstart" && G && !this.isStopped && !this.isLocked) {
            this.reset();
            return;
          }
          let B = this.options.gestureOrientation === "vertical" && Z === 0 || this.options.gestureOrientation === "horizontal" && J === 0;
          if (G || B)
            return;
          let W = K.composedPath();
          W = W.slice(0, W.indexOf(this.rootElement));
          let U = this.options.prevent;
          if (W.find(
            (N) => N instanceof HTMLElement && (typeof U === "function" && U?.(N) || N.hasAttribute?.("data-lenis-prevent") || $ && N.hasAttribute?.("data-lenis-prevent-touch") || H && N.hasAttribute?.("data-lenis-prevent-wheel") || this.options.allowNestedScroll && this.checkNestedScroll(N, { deltaX: J, deltaY: Z }))
          ))
            return;
          if (this.isStopped || this.isLocked) {
            if (K.cancelable)
              K.preventDefault();
            return;
          }
          if (!(this.options.syncTouch && $ || this.options.smoothWheel && H)) {
            this.isScrolling = "native", this.animate.stop(), K.lenisStopPropagation = true;
            return;
          }
          let z = Z;
          if (this.options.gestureOrientation === "both")
            z = Math.abs(Z) > Math.abs(J) ? Z : J;
          else if (this.options.gestureOrientation === "horizontal")
            z = J;
          if (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && Z > 0 || this.animatedScroll === this.limit && Z < 0))
            K.lenisStopPropagation = true;
          if (K.cancelable)
            K.preventDefault();
          let L = $ && this.options.syncTouch, Y = $ && K.type === "touchend";
          if (Y)
            z = Math.sign(this.velocity) * Math.pow(
              Math.abs(this.velocity),
              this.options.touchInertiaExponent
            );
          this.scrollTo(this.targetScroll + z, {
            programmatic: false,
            ...L ? { lerp: Y ? this.options.syncTouchLerp : 1 } : {
              lerp: this.options.lerp,
              duration: this.options.duration,
              easing: this.options.easing
            }
          });
        });
        __publicField(this, "onNativeScroll", () => {
          if (this._resetVelocityTimeout !== null)
            clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null;
          if (this._preventNextNativeScrollEvent) {
            this._preventNextNativeScrollEvent = false;
            return;
          }
          if (this.isScrolling === false || this.isScrolling === "native") {
            let Q = this.animatedScroll;
            if (this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - Q, this.direction = Math.sign(this.animatedScroll - Q), !this.isStopped)
              this.isScrolling = "native";
            if (this.emit(), this.velocity !== 0)
              this._resetVelocityTimeout = setTimeout(() => {
                this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = false, this.emit();
              }, 400);
          }
        });
        __publicField(this, "raf", (Q) => {
          let J = Q - (this.time || Q);
          if (this.time = Q, this.animate.advance(J * 1e-3), this.options.autoRaf)
            this.__rafID = requestAnimationFrame(this.raf);
        });
        if (window.lenisVersion = mB, !Q || Q === document.documentElement)
          Q = window;
        if (typeof q === "number" && typeof B !== "function")
          B = SH;
        else if (typeof B === "function" && typeof q !== "number")
          q = 1;
        if (this.options = {
          wrapper: Q,
          content: J,
          eventsTarget: Z,
          smoothWheel: K,
          syncTouch: $,
          syncTouchLerp: H,
          touchInertiaExponent: G,
          duration: q,
          easing: B,
          lerp: W,
          infinite: U,
          gestureOrientation: z,
          orientation: X,
          touchMultiplier: L,
          wheelMultiplier: R,
          autoResize: Y,
          prevent: N,
          virtualScroll: V,
          overscroll: F,
          autoRaf: j,
          anchors: D,
          autoToggle: M,
          allowNestedScroll: O,
          __experimental__naiveDimensions: A
        }, this.dimensions = new sB(Q, J, { autoResize: Y }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener(
          "scroll",
          this.onNativeScroll,
          false
        ), this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
          capture: true
        }), this.options.anchors && this.options.wrapper === window)
          this.options.wrapper.addEventListener("click", this.onClick, false);
        if (this.options.wrapper.addEventListener(
          "pointerdown",
          this.onPointerDown,
          false
        ), this.virtualScroll = new nB(Z, {
          touchMultiplier: L,
          wheelMultiplier: R
        }), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoToggle)
          this.rootElement.addEventListener(
            "transitionend",
            this.onTransitionEnd,
            { passive: true }
          );
        if (this.options.autoRaf)
          this.__rafID = requestAnimationFrame(this.raf);
      }
      destroy() {
        if (this.emitter.destroy(), this.options.wrapper.removeEventListener(
          "scroll",
          this.onNativeScroll,
          false
        ), this.options.wrapper.removeEventListener(
          "scrollend",
          this.onScrollEnd,
          { capture: true }
        ), this.options.wrapper.removeEventListener(
          "pointerdown",
          this.onPointerDown,
          false
        ), this.options.anchors && this.options.wrapper === window)
          this.options.wrapper.removeEventListener("click", this.onClick, false);
        if (this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this.__rafID)
          cancelAnimationFrame(this.__rafID);
      }
      on(Q, J) {
        return this.emitter.on(Q, J);
      }
      off(Q, J) {
        return this.emitter.off(Q, J);
      }
      setScroll(Q) {
        if (this.isHorizontal)
          this.options.wrapper.scrollTo({ left: Q, behavior: "instant" });
        else
          this.options.wrapper.scrollTo({ top: Q, behavior: "instant" });
      }
      resize() {
        this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit();
      }
      emit() {
        this.emitter.emit("scroll", this);
      }
      reset() {
        this.isLocked = false, this.isScrolling = false, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop();
      }
      start() {
        if (!this.isStopped)
          return;
        if (this.options.autoToggle) {
          this.rootElement.style.removeProperty("overflow");
          return;
        }
        this.internalStart();
      }
      internalStart() {
        if (!this.isStopped)
          return;
        this.reset(), this.isStopped = false, this.emit();
      }
      stop() {
        if (this.isStopped)
          return;
        if (this.options.autoToggle) {
          this.rootElement.style.setProperty("overflow", "clip");
          return;
        }
        this.internalStop();
      }
      internalStop() {
        if (this.isStopped)
          return;
        this.reset(), this.isStopped = true, this.emit();
      }
      scrollTo(Q, {
        offset: J = 0,
        immediate: Z = false,
        lock: K = false,
        duration: $ = this.options.duration,
        easing: H = this.options.easing,
        lerp: G = this.options.lerp,
        onStart: q,
        onComplete: B,
        force: W = false,
        programmatic: U = true,
        userData: X
      } = {}) {
        if ((this.isStopped || this.isLocked) && !W)
          return;
        if (typeof Q === "string" && ["top", "left", "start"].includes(Q))
          Q = 0;
        else if (typeof Q === "string" && ["bottom", "right", "end"].includes(Q))
          Q = this.limit;
        else {
          let z;
          if (typeof Q === "string")
            z = document.querySelector(Q);
          else if (Q instanceof HTMLElement && Q?.nodeType)
            z = Q;
          if (z) {
            if (this.options.wrapper !== window) {
              let R = this.rootElement.getBoundingClientRect();
              J -= this.isHorizontal ? R.left : R.top;
            }
            let L = z.getBoundingClientRect();
            Q = (this.isHorizontal ? L.left : L.top) + this.animatedScroll;
          }
        }
        if (typeof Q !== "number")
          return;
        if (Q += J, Q = Math.round(Q), this.options.infinite) {
          if (U) {
            this.targetScroll = this.animatedScroll = this.scroll;
            let z = Q - this.animatedScroll;
            if (z > this.limit / 2)
              Q = Q - this.limit;
            else if (z < -this.limit / 2)
              Q = Q + this.limit;
          }
        } else
          Q = bH(0, Q, this.limit);
        if (Q === this.targetScroll) {
          q?.(this), B?.(this);
          return;
        }
        if (this.userData = X ?? {}, Z) {
          this.animatedScroll = this.targetScroll = Q, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), B?.(this), this.userData = {}, requestAnimationFrame(() => {
            this.dispatchScrollendEvent();
          });
          return;
        }
        if (!U)
          this.targetScroll = Q;
        if (typeof $ === "number" && typeof H !== "function")
          H = SH;
        else if (typeof H === "function" && typeof $ !== "number")
          $ = 1;
        this.animate.fromTo(this.animatedScroll, Q, {
          duration: $,
          easing: H,
          lerp: G,
          onStart: () => {
            if (K)
              this.isLocked = true;
            this.isScrolling = "smooth", q?.(this);
          },
          onUpdate: (z, L) => {
            if (this.isScrolling = "smooth", this.lastVelocity = this.velocity, this.velocity = z - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = z, this.setScroll(this.scroll), U)
              this.targetScroll = z;
            if (!L)
              this.emit();
            if (L)
              this.reset(), this.emit(), B?.(this), this.userData = {}, requestAnimationFrame(() => {
                this.dispatchScrollendEvent();
              }), this.preventNextNativeScrollEvent();
          }
        });
      }
      preventNextNativeScrollEvent() {
        this._preventNextNativeScrollEvent = true, requestAnimationFrame(() => {
          this._preventNextNativeScrollEvent = false;
        });
      }
      checkNestedScroll(Q, { deltaX: J, deltaY: Z }) {
        let K = Date.now(), $ = Q._lenis ?? (Q._lenis = {}), H, G, q, B, W, U, X, z, L = this.options.gestureOrientation;
        if (K - ($.time ?? 0) > 2e3) {
          $.time = Date.now();
          let M = window.getComputedStyle(Q);
          $.computedStyle = M;
          let { overflowX: O, overflowY: A } = M;
          if (H = ["auto", "overlay", "scroll"].includes(O), G = ["auto", "overlay", "scroll"].includes(A), $.hasOverflowX = H, $.hasOverflowY = G, !H && !G)
            return false;
          if (L === "vertical" && !G)
            return false;
          if (L === "horizontal" && !H)
            return false;
          W = Q.scrollWidth, U = Q.scrollHeight, X = Q.clientWidth, z = Q.clientHeight, q = W > X, B = U > z, $.isScrollableX = q, $.isScrollableY = B, $.scrollWidth = W, $.scrollHeight = U, $.clientWidth = X, $.clientHeight = z;
        } else
          q = $.isScrollableX, B = $.isScrollableY, H = $.hasOverflowX, G = $.hasOverflowY, W = $.scrollWidth, U = $.scrollHeight, X = $.clientWidth, z = $.clientHeight;
        if (!H && !G || !q && !B)
          return false;
        if (L === "vertical" && (!G || !B))
          return false;
        if (L === "horizontal" && (!H || !q))
          return false;
        let R;
        if (L === "horizontal")
          R = "x";
        else if (L === "vertical")
          R = "y";
        else {
          let M = J !== 0, O = Z !== 0;
          if (M && H && q)
            R = "x";
          if (O && G && B)
            R = "y";
        }
        if (!R)
          return false;
        let Y, N, V, F, j;
        if (R === "x")
          Y = Q.scrollLeft, N = W - X, V = J, F = H, j = q;
        else if (R === "y")
          Y = Q.scrollTop, N = U - z, V = Z, F = G, j = B;
        else
          return false;
        return (V > 0 ? Y < N : Y > 0) && F && j;
      }
      get rootElement() {
        return this.options.wrapper === window ? document.documentElement : this.options.wrapper;
      }
      get limit() {
        if (this.options.__experimental__naiveDimensions)
          if (this.isHorizontal)
            return this.rootElement.scrollWidth - this.rootElement.clientWidth;
          else
            return this.rootElement.scrollHeight - this.rootElement.clientHeight;
        else
          return this.dimensions.limit[this.isHorizontal ? "x" : "y"];
      }
      get isHorizontal() {
        return this.options.orientation === "horizontal";
      }
      get actualScroll() {
        let Q = this.options.wrapper;
        return this.isHorizontal ? Q.scrollX ?? Q.scrollLeft : Q.scrollY ?? Q.scrollTop;
      }
      get scroll() {
        return this.options.infinite ? lB(this.animatedScroll, this.limit) : this.animatedScroll;
      }
      get progress() {
        return this.limit === 0 ? 1 : this.scroll / this.limit;
      }
      get isScrolling() {
        return this._isScrolling;
      }
      set isScrolling(Q) {
        if (this._isScrolling !== Q)
          this._isScrolling = Q, this.updateClassName();
      }
      get isStopped() {
        return this._isStopped;
      }
      set isStopped(Q) {
        if (this._isStopped !== Q)
          this._isStopped = Q, this.updateClassName();
      }
      get isLocked() {
        return this._isLocked;
      }
      set isLocked(Q) {
        if (this._isLocked !== Q)
          this._isLocked = Q, this.updateClassName();
      }
      get isSmooth() {
        return this.isScrolling === "smooth";
      }
      get className() {
        let Q = "lenis";
        if (this.options.autoToggle)
          Q += " lenis-autoToggle";
        if (this.isStopped)
          Q += " lenis-stopped";
        if (this.isLocked)
          Q += " lenis-locked";
        if (this.isScrolling)
          Q += " lenis-scrolling";
        if (this.isScrolling === "smooth")
          Q += " lenis-smooth";
        return Q;
      }
      updateClassName() {
        this.cleanUpClassName(), this.rootElement.className = `${this.rootElement.className} ${this.className}`.trim();
      }
      cleanUpClassName() {
        this.rootElement.className = this.rootElement.className.replace(/lenis(-\w+)?/g, "").trim();
      }
    };
    O0();
    function y5(Q = null) {
      let J = () => {
        let H = document.body.firstElementChild;
        return H instanceof HTMLElement && H.classList.contains("w-editor-publish-node");
      }, Z = J(), K = Z;
      if (new MutationObserver((H) => {
        H.forEach((G) => {
          if (G.type === "childList") {
            let q = J();
            if (q !== Z) {
              if (console.log("Editor state changed to:", q), Q)
                Q(q);
              Z = q;
            }
          }
        });
      }).observe(document.body, { childList: true, subtree: false }), Q)
        Q(K);
      return K;
    }
    var g4 = { infinite: false, lerp: 0.1, smoothWheel: true, touchMultiplier: 2 };
    class _5 extends fH {
      constructor() {
        super(g4);
        __privateAdd(this, _Q2);
        __privateAdd(this, _J2, y.ticker.add((Q) => this.raf(Q * 1e3)));
        __privateAdd(this, _Z2, []);
        this.on("scroll", __privateMethod(this, _Q2, Q_fn).bind(this));
      }
      toTop() {
        this.scrollTo(0, { immediate: true });
      }
      get currentScroll() {
        return this.scroll;
      }
      add(Q, J = 0, Z = Symbol()) {
        let K = __privateGet(this, _Z2).findIndex(($) => $.priority > J);
        if (K === -1)
          __privateGet(this, _Z2).push({ fn: Q, priority: J, id: Z });
        else
          __privateGet(this, _Z2).splice(K, 0, { fn: Q, priority: J, id: Z });
        return () => this.remove(Z);
      }
      remove(Q) {
        __privateSet(this, _Z2, __privateGet(this, _Z2).filter((J) => J.id !== Q));
      }
      notify(Q) {
        if (__privateGet(this, _Z2).length < 1)
          return;
        __privateGet(this, _Z2).forEach((J) => J.fn(Q));
      }
    }
    _J2 = new WeakMap();
    _Q2 = new WeakSet();
    Q_fn = function(Q) {
      this.notify(Q);
    };
    _Z2 = new WeakMap();
    var z0 = new _5();
    y5((Q) => {
      if (Q)
        z0.destroy();
      else
        z0.start();
    });
    function X9() {
      if (!(this instanceof X9))
        return new X9();
      this.size = 0, this.uid = 0, this.selectors = [], this.selectorObjects = {}, this.indexes = Object.create(this.indexes), this.activeIndexes = [];
    }
    var v1 = window.document.documentElement, d4 = v1.matches || v1.webkitMatchesSelector || v1.mozMatchesSelector || v1.oMatchesSelector || v1.msMatchesSelector;
    X9.prototype.matchesSelector = function(Q, J) {
      return d4.call(Q, J);
    };
    X9.prototype.querySelectorAll = function(Q, J) {
      return J.querySelectorAll(Q);
    };
    X9.prototype.indexes = [];
    var m4 = /^#((?:[\w\u00c0-\uFFFF\-]|\\.)+)/g;
    X9.prototype.indexes.push({
      name: "ID",
      selector: function(J) {
        var Z;
        if (Z = J.match(m4))
          return Z[0].slice(1);
      },
      element: function(J) {
        if (J.id)
          return [J.id];
      }
    });
    var p4 = /^\.((?:[\w\u00c0-\uFFFF\-]|\\.)+)/g;
    X9.prototype.indexes.push({
      name: "CLASS",
      selector: function(J) {
        var Z;
        if (Z = J.match(p4))
          return Z[0].slice(1);
      },
      element: function(J) {
        var Z = J.className;
        if (Z) {
          if (typeof Z === "string")
            return Z.split(/\s/);
          else if (typeof Z === "object" && "baseVal" in Z)
            return Z.baseVal.split(/\s/);
        }
      }
    });
    var c4 = /^((?:[\w\u00c0-\uFFFF\-]|\\.)+)/g;
    X9.prototype.indexes.push({
      name: "TAG",
      selector: function(J) {
        var Z;
        if (Z = J.match(c4))
          return Z[0].toUpperCase();
      },
      element: function(J) {
        return [J.nodeName.toUpperCase()];
      }
    });
    X9.prototype.indexes.default = {
      name: "UNIVERSAL",
      selector: function() {
        return true;
      },
      element: function() {
        return [true];
      }
    };
    var j7;
    if (typeof window.Map === "function")
      j7 = window.Map;
    else
      j7 = function() {
        function Q() {
          this.map = {};
        }
        return Q.prototype.get = function(J) {
          return this.map[J + " "];
        }, Q.prototype.set = function(J, Z) {
          this.map[J + " "] = Z;
        }, Q;
      }();
    var v5 = /((?:\((?:\([^()]+\)|[^()]+)+\)|\[(?:\[[^\[\]]*\]|['"][^'"]*['"]|[^\[\]'"]+)+\]|\\.|[^ >+~,(\[\\]+)+|[>+~])(\s*,\s*)?((?:.|\r|\n)*)/g;
    function u5(Q, J) {
      Q = Q.slice(0).concat(Q.default);
      var Z = Q.length, K, $, H, G, q = J, B, W, U = [];
      do
        if (v5.exec(""), H = v5.exec(q)) {
          if (q = H[3], H[2] || !q) {
            for (K = 0; K < Z; K++)
              if (W = Q[K], B = W.selector(H[1])) {
                $ = U.length, G = false;
                while ($--)
                  if (U[$].index === W && U[$].key === B) {
                    G = true;
                    break;
                  }
                if (!G)
                  U.push({ index: W, key: B });
                break;
              }
          }
        }
      while (H);
      return U;
    }
    function l4(Q, J) {
      var Z, K, $;
      for (Z = 0, K = Q.length; Z < K; Z++)
        if ($ = Q[Z], J.isPrototypeOf($))
          return $;
    }
    X9.prototype.logDefaultIndexUsed = function() {
    };
    X9.prototype.add = function(Q, J) {
      var Z, K, $, H, G, q, B, W, U = this.activeIndexes, X = this.selectors, z = this.selectorObjects;
      if (typeof Q !== "string")
        return;
      Z = { id: this.uid++, selector: Q, data: J }, z[Z.id] = Z, B = u5(this.indexes, Q);
      for (K = 0; K < B.length; K++) {
        if (W = B[K], H = W.key, $ = W.index, G = l4(U, $), !G)
          G = Object.create($), G.map = new j7(), U.push(G);
        if ($ === this.indexes.default)
          this.logDefaultIndexUsed(Z);
        if (q = G.map.get(H), !q)
          q = [], G.map.set(H, q);
        q.push(Z);
      }
      this.size++, X.push(Q);
    };
    X9.prototype.remove = function(Q, J) {
      if (typeof Q !== "string")
        return;
      var Z, K, $, H, G, q, B, W, U = this.activeIndexes, X = this.selectors = [], z = this.selectorObjects, L = {}, R = arguments.length === 1;
      Z = u5(this.indexes, Q);
      for ($ = 0; $ < Z.length; $++) {
        K = Z[$], H = U.length;
        while (H--)
          if (q = U[H], K.index.isPrototypeOf(q)) {
            if (B = q.map.get(K.key), B) {
              G = B.length;
              while (G--)
                if (W = B[G], W.selector === Q && (R || W.data === J))
                  B.splice(G, 1), L[W.id] = true;
            }
            break;
          }
      }
      for ($ in L)
        delete z[$], this.size--;
      for ($ in z)
        X.push(z[$].selector);
    };
    function g5(Q, J) {
      return Q.id - J.id;
    }
    X9.prototype.queryAll = function(Q) {
      if (!this.selectors.length)
        return [];
      var J = {}, Z = [], K = this.querySelectorAll(this.selectors.join(", "), Q), $, H, G, q, B, W, U, X;
      for ($ = 0, G = K.length; $ < G; $++) {
        B = K[$], W = this.matches(B);
        for (H = 0, q = W.length; H < q; H++) {
          if (X = W[H], !J[X.id])
            U = { id: X.id, selector: X.selector, data: X.data, elements: [] }, J[X.id] = U, Z.push(U);
          else
            U = J[X.id];
          U.elements.push(B);
        }
      }
      return Z.sort(g5);
    };
    X9.prototype.matches = function(Q) {
      if (!Q)
        return [];
      var J, Z, K, $, H, G, q, B, W, U, X, z = this.activeIndexes, L = {}, R = [];
      for (J = 0, $ = z.length; J < $; J++)
        if (q = z[J], B = q.element(Q), B) {
          for (Z = 0, H = B.length; Z < H; Z++)
            if (W = q.map.get(B[Z])) {
              for (K = 0, G = W.length; K < G; K++)
                if (U = W[K], X = U.id, !L[X] && this.matchesSelector(Q, U.selector))
                  L[X] = true, R.push(U);
            }
        }
      return R.sort(g5);
    };
    var s8 = {}, cJ = {}, QQ = [
      "mouseenter",
      "mouseleave",
      "pointerenter",
      "pointerleave",
      "blur",
      "focus"
    ];
    function F7(Q) {
      if (cJ[Q] === void 0)
        cJ[Q] = /* @__PURE__ */ new Set();
    }
    function m5(Q, J) {
      if (cJ[Q])
        cJ[Q].forEach((Z) => {
          Z(...J);
        });
    }
    function V7(Q) {
      return typeof Q === "string" ? document.querySelectorAll(Q) : Q;
    }
    function u1(Q) {
      let J = o4(s8[Q.type], Q.target);
      if (J.length)
        for (let Z = 0; Z < J.length; Z++)
          for (let K = 0; K < J[Z].stack.length; K++)
            if (QQ.indexOf(Q.type) !== -1) {
              if (d5(Q, J[Z].delegatedTarget), Q.target === J[Z].delegatedTarget)
                J[Z].stack[K].data(Q);
            } else
              d5(Q, J[Z].delegatedTarget), J[Z].stack[K].data(Q);
    }
    function o4(Q, J) {
      let Z = [], K = J;
      do {
        if (K.nodeType !== 1)
          break;
        let $ = Q.matches(K);
        if ($.length)
          Z.push({ delegatedTarget: K, stack: $ });
      } while (K = K.parentElement);
      return Z;
    }
    function d5(Q, J) {
      Object.defineProperty(Q, "currentTarget", {
        configurable: true,
        enumerable: true,
        get: () => J
      });
    }
    function p5(Q) {
      let J = {};
      for (let Z in Q)
        J[Z] = [...Q[Z]];
      return J;
    }
    class c5 {
      bindAll(Q, J) {
        if (!J)
          J = Object.getOwnPropertyNames(Object.getPrototypeOf(Q));
        for (let Z = 0; Z < J.length; Z++)
          Q[J[Z]] = Q[J[Z]].bind(Q);
      }
      on(Q, J, Z, K) {
        let $ = Q.split(" ");
        for (let H = 0; H < $.length; H++) {
          if (typeof J === "function" && Z === void 0) {
            F7($[H]), cJ[$[H]].add(J);
            continue;
          }
          if (J.nodeType && J.nodeType === 1 || J === window || J === document) {
            J.addEventListener($[H], Z, K);
            continue;
          }
          J = V7(J);
          for (let G = 0; G < J.length; G++)
            J[G].addEventListener($[H], Z, K);
        }
      }
      delegate(Q, J, Z) {
        let K = Q.split(" ");
        for (let $ = 0; $ < K.length; $++) {
          let H = s8[K[$]];
          if (H === void 0)
            if (H = new X9(), s8[K[$]] = H, QQ.indexOf(K[$]) !== -1)
              document.addEventListener(K[$], u1, true);
            else
              document.addEventListener(K[$], u1);
          H.add(J, Z);
        }
      }
      off(Q, J, Z, K) {
        let $ = Q.split(" ");
        for (let H = 0; H < $.length; H++) {
          if (J === void 0) {
            cJ[$[H]]?.clear();
            continue;
          }
          if (typeof J === "function") {
            F7($[H]), cJ[$[H]].delete(J);
            continue;
          }
          let G = s8[$[H]];
          if (G !== void 0) {
            if (G.remove(J, Z), G.size === 0) {
              if (delete s8[$[H]], QQ.indexOf($[H]) !== -1)
                document.removeEventListener($[H], u1, true);
              else
                document.removeEventListener($[H], u1);
              continue;
            }
          }
          if (J.removeEventListener !== void 0) {
            J.removeEventListener($[H], Z, K);
            continue;
          }
          J = V7(J);
          for (let q = 0; q < J.length; q++)
            J[q].removeEventListener($[H], Z, K);
        }
      }
      emit(Q, ...J) {
        m5(Q, J);
      }
      debugDelegated() {
        return JSON.parse(JSON.stringify(s8));
      }
      debugBus() {
        return p5(cJ);
      }
      hasBus(Q) {
        return this.debugBus().hasOwnProperty(Q);
      }
    }
    var i4 = new c5(), lJ = i4;
    var s4 = new DOMParser();
    function l5(Q) {
      return typeof Q === "string" ? s4.parseFromString(Q, "text/html") : Q;
    }
    function AJ(Q) {
      let J = new URL(Q, window.location.origin), Z = J.hash.length ? Q.replace(J.hash, "") : null;
      return {
        hasHash: J.hash.length > 0,
        pathname: J.pathname.replace(/\/+$/, ""),
        host: J.host,
        search: J.search,
        raw: Q,
        href: Z || J.href
      };
    }
    function D7(Q, J) {
      Q.parentNode.replaceChild(o5(Q, J), Q);
    }
    function M7(Q, J) {
      (Q.parentNode.tagName === "HEAD" ? document.head : document.body).appendChild(o5(Q, J));
    }
    function o5(Q, J) {
      let Z = document.createElement(J);
      for (let K = 0; K < Q.attributes.length; K++) {
        let $ = Q.attributes[K];
        Z.setAttribute($.nodeName, $.nodeValue);
      }
      if (Q.innerHTML)
        Z.innerHTML = Q.innerHTML;
      return Z;
    }
    class oJ {
      constructor({ wrapper: Q }) {
        this.wrapper = Q;
      }
      leave(Q) {
        return new Promise((J) => {
          this.onLeave({ ...Q, done: J });
        });
      }
      enter(Q) {
        return new Promise((J) => {
          this.onEnter({ ...Q, done: J });
        });
      }
      onLeave({ from: Q, trigger: J, done: Z }) {
        Z();
      }
      onEnter({ to: Q, trigger: J, done: Z }) {
        Z();
      }
    }
    class xZ {
      constructor({ content: Q, page: J, title: Z, wrapper: K }) {
        this._contentString = Q.outerHTML, this._DOM = null, this.page = J, this.title = Z, this.wrapper = K, this.content = this.wrapper.lastElementChild;
      }
      onEnter() {
      }
      onEnterCompleted() {
      }
      onLeave() {
      }
      onLeaveCompleted() {
      }
      initialLoad() {
        this.onEnter(), this.onEnterCompleted();
      }
      update() {
        document.title = this.title, this.wrapper.appendChild(this._DOM.firstElementChild), this.content = this.wrapper.lastElementChild, this._DOM = null;
      }
      createDom() {
        if (!this._DOM)
          this._DOM = document.createElement("div"), this._DOM.innerHTML = this._contentString;
      }
      remove() {
        this.wrapper.firstElementChild.remove();
      }
      enter(Q, J) {
        return new Promise((Z) => {
          this.onEnter(), Q.enter({ trigger: J, to: this.content }).then(() => {
            this.onEnterCompleted(), Z();
          });
        });
      }
      leave(Q, J, Z) {
        return new Promise((K) => {
          this.onLeave(), Q.leave({ trigger: J, from: this.content }).then(() => {
            if (Z)
              this.remove();
            this.onLeaveCompleted(), K();
          });
        });
      }
    }
    class $Q {
      constructor() {
        __publicField(this, "data", /* @__PURE__ */ new Map());
        __publicField(this, "regexCache", /* @__PURE__ */ new Map());
      }
      add(Q, J, Z) {
        if (!this.data.has(Q))
          this.data.set(Q, /* @__PURE__ */ new Map()), this.regexCache.set(Q, new RegExp(`^${Q}$`));
        this.data.get(Q).set(J, Z), this.regexCache.set(J, new RegExp(`^${J}$`));
      }
      findMatch(Q, J) {
        for (let [Z, K] of this.data)
          if (Q.pathname.match(this.regexCache.get(Z))) {
            for (let [$, H] of K)
              if (J.pathname.match(this.regexCache.get($)))
                return H;
            break;
          }
        return null;
      }
    }
    var i5 = "A transition is currently in progress";
    class g1 {
      constructor(Q = {}) {
        __publicField(this, "isTransitioning", false);
        __publicField(this, "currentCacheEntry", null);
        __publicField(this, "cache", /* @__PURE__ */ new Map());
        __publicField(this, "activePromises", /* @__PURE__ */ new Map());
        __publicField(this, "onClick", (Q) => {
          if (!(Q.metaKey || Q.ctrlKey)) {
            let J = AJ(Q.currentTarget.href);
            if (this.currentLocation = AJ(window.location.href), this.currentLocation.host !== J.host)
              return;
            if (this.currentLocation.href !== J.href || this.currentLocation.hasHash && !J.hasHash) {
              Q.preventDefault(), this.navigateTo(
                J.raw,
                Q.currentTarget.dataset.transition || false,
                Q.currentTarget
              ).catch((Z) => console.warn(Z));
              return;
            }
            if (!this.currentLocation.hasHash && !J.hasHash)
              Q.preventDefault();
          }
        });
        __publicField(this, "onPopstate", () => {
          let Q = AJ(window.location.href);
          if (Q.pathname === this.currentLocation.pathname && Q.search === this.currentLocation.search && !this.isPopping)
            return false;
          if (!this.allowInterruption && (this.isTransitioning || this.isPopping))
            return window.history.pushState({}, "", this.popTarget), console.warn(i5), false;
          if (!this.isPopping)
            this.popTarget = window.location.href;
          this.isPopping = true, this.navigateTo(window.location.href, false, "popstate");
        });
        __publicField(this, "onPrefetch", (Q) => {
          let J = AJ(Q.currentTarget.href);
          if (this.currentLocation.host !== J.host)
            return;
          this.preload(Q.currentTarget.href, false);
        });
        let {
          links: J = "a[href]:not([target]):not([href^=\\#]):not([data-taxi-ignore])",
          removeOldContent: Z = true,
          allowInterruption: K = false,
          bypassCache: $ = false,
          enablePrefetch: H = true,
          renderers: G = { default: xZ },
          transitions: q = { default: oJ },
          reloadJsFilter: B = (U) => U.dataset.taxiReload !== void 0,
          reloadCssFilter: W = (U) => true
        } = Q;
        this.renderers = G, this.transitions = q, this.defaultRenderer = this.renderers.default || xZ, this.defaultTransition = this.transitions.default || oJ, this.wrapper = document.querySelector("[data-taxi]"), this.reloadJsFilter = B, this.reloadCssFilter = W, this.removeOldContent = Z, this.allowInterruption = K, this.bypassCache = $, this.enablePrefetch = H, this.cache = /* @__PURE__ */ new Map(), this.isPopping = false, this.attachEvents(J), this.currentLocation = AJ(window.location.href), this.cache.set(
          this.currentLocation.href,
          this.createCacheEntry(document.cloneNode(true), window.location.href)
        ), this.currentCacheEntry = this.cache.get(this.currentLocation.href), this.currentCacheEntry.renderer.initialLoad();
      }
      setDefaultRenderer(Q) {
        this.defaultRenderer = this.renderers[Q];
      }
      setDefaultTransition(Q) {
        this.defaultTransition = this.transitions[Q];
      }
      addRoute(Q, J, Z) {
        if (!this.router)
          this.router = new $Q();
        this.router.add(Q, J, Z);
      }
      preload(Q, J = false) {
        if (Q = AJ(Q).href, !this.cache.has(Q))
          return this.fetch(Q, false).then(async (Z) => {
            if (this.cache.set(Q, this.createCacheEntry(Z.html, Z.url)), J)
              this.cache.get(Q).renderer.createDom();
          }).catch((Z) => console.warn(Z));
        return Promise.resolve();
      }
      updateCache(Q) {
        let J = AJ(Q || window.location.href).href;
        if (this.cache.has(J))
          this.cache.delete(J);
        this.cache.set(J, this.createCacheEntry(document.cloneNode(true), J));
      }
      clearCache(Q) {
        let J = AJ(Q || window.location.href).href;
        if (this.cache.has(J))
          this.cache.delete(J);
      }
      navigateTo(Q, J = false, Z = false) {
        return new Promise((K, $) => {
          if (!this.allowInterruption && this.isTransitioning) {
            $(Error(i5));
            return;
          }
          this.isTransitioning = true, this.isPopping = true, this.targetLocation = AJ(Q), this.popTarget = window.location.href;
          let H = new (this.chooseTransition(J))({ wrapper: this.wrapper }), G;
          if (this.bypassCache || !this.cache.has(this.targetLocation.href) || this.cache.get(this.targetLocation.href).skipCache) {
            let q = this.fetch(this.targetLocation.href).then((B) => {
              this.cache.set(
                this.targetLocation.href,
                this.createCacheEntry(B.html, B.url)
              ), this.cache.get(this.targetLocation.href).renderer.createDom();
            }).catch((B) => {
              window.location.href = Q;
            });
            G = this.beforeFetch(this.targetLocation, H, Z).then(async () => {
              return q.then(async () => {
                return await this.afterFetch(
                  this.targetLocation,
                  H,
                  this.cache.get(this.targetLocation.href),
                  Z
                );
              });
            });
          } else
            this.cache.get(this.targetLocation.href).renderer.createDom(), G = this.beforeFetch(this.targetLocation, H, Z).then(async () => {
              return await this.afterFetch(
                this.targetLocation,
                H,
                this.cache.get(this.targetLocation.href),
                Z
              );
            });
          G.then(() => {
            K();
          });
        });
      }
      on(Q, J) {
        lJ.on(Q, J);
      }
      off(Q, J) {
        lJ.off(Q, J);
      }
      beforeFetch(Q, J, Z) {
        return lJ.emit("NAVIGATE_OUT", { from: this.currentCacheEntry, trigger: Z }), new Promise((K) => {
          this.currentCacheEntry.renderer.leave(J, Z, this.removeOldContent).then(() => {
            if (Z !== "popstate")
              window.history.pushState({}, "", Q.raw);
            K();
          });
        });
      }
      afterFetch(Q, J, Z, K) {
        return this.currentLocation = Q, this.popTarget = this.currentLocation.href, new Promise(($) => {
          if (Z.renderer.update(), lJ.emit("NAVIGATE_IN", {
            from: this.currentCacheEntry,
            to: Z,
            trigger: K
          }), this.reloadJsFilter)
            this.loadScripts(Z.scripts);
          if (this.reloadCssFilter)
            this.loadStyles(Z.styles);
          if (K !== "popstate" && Q.href !== Z.finalUrl)
            window.history.replaceState({}, "", Z.finalUrl);
          Z.renderer.enter(J, K).then(() => {
            lJ.emit("NAVIGATE_END", {
              from: this.currentCacheEntry,
              to: Z,
              trigger: K
            }), this.currentCacheEntry = Z, this.isTransitioning = false, this.isPopping = false, $();
          });
        });
      }
      loadScripts(Q) {
        let J = [...Q], Z = Array.from(document.querySelectorAll("script")).filter(
          this.reloadJsFilter
        );
        for (let K = 0; K < Z.length; K++)
          for (let $ = 0; $ < J.length; $++)
            if (Z[K].outerHTML === J[$].outerHTML) {
              D7(Z[K], "SCRIPT"), J.splice($, 1);
              break;
            }
        for (let K of J)
          M7(K, "SCRIPT");
      }
      loadStyles(Q) {
        let J = Array.from(
          document.querySelectorAll('link[rel="stylesheet"]')
        ).filter(this.reloadCssFilter), Z = Array.from(document.querySelectorAll("style")).filter(
          this.reloadCssFilter
        ), K = Q.filter(($) => {
          if (!$.href)
            return true;
          else if (!J.find((H) => H.href === $.href))
            return document.body.append($), false;
        });
        for (let $ = 0; $ < Z.length; $++)
          for (let H = 0; H < K.length; H++)
            if (Z[$].outerHTML === K[H].outerHTML) {
              D7(Z[$], "STYLE"), K.splice(H, 1);
              break;
            }
        for (let $ of K)
          M7($, "STYLE");
      }
      attachEvents(Q) {
        if (lJ.delegate("click", Q, this.onClick), lJ.on("popstate", window, this.onPopstate), this.enablePrefetch)
          lJ.delegate("mouseenter focus", Q, this.onPrefetch);
      }
      fetch(Q, J = true) {
        if (this.activePromises.has(Q))
          return this.activePromises.get(Q);
        let Z = new Promise((K, $) => {
          let H;
          fetch(Q, {
            mode: "same-origin",
            method: "GET",
            headers: { "X-Requested-With": "Taxi" },
            credentials: "same-origin"
          }).then((G) => {
            if (!G.ok) {
              if ($("Taxi encountered a non 2xx HTTP status code"), J)
                window.location.href = Q;
            }
            return H = G.url, G.text();
          }).then((G) => {
            K({ html: l5(G), url: H });
          }).catch((G) => {
            if ($(G), J)
              window.location.href = Q;
          }).finally(() => {
            this.activePromises.delete(Q);
          });
        });
        return this.activePromises.set(Q, Z), Z;
      }
      chooseTransition(Q) {
        if (Q)
          return this.transitions[Q];
        let J = this.router?.findMatch(this.currentLocation, this.targetLocation);
        if (J)
          return this.transitions[J];
        return this.defaultTransition;
      }
      createCacheEntry(Q, J) {
        let Z = Q.querySelector("[data-taxi-view]"), K = Z.dataset.taxiView.length ? this.renderers[Z.dataset.taxiView] : this.defaultRenderer;
        if (!K)
          console.warn(
            `The Renderer "${Z.dataset.taxiView}" was set in the data-taxi-view of the requested page, but not registered in Taxi.`
          );
        return {
          page: Q,
          content: Z,
          finalUrl: J,
          skipCache: Z.hasAttribute("data-taxi-nocache"),
          scripts: this.reloadJsFilter ? Array.from(Q.querySelectorAll("script")).filter(this.reloadJsFilter) : [],
          styles: this.reloadCssFilter ? Array.from(
            Q.querySelectorAll('link[rel="stylesheet"], style')
          ).filter(this.reloadCssFilter) : [],
          title: Q.title,
          renderer: new K({
            wrapper: this.wrapper,
            title: Q.title,
            content: Z,
            page: Q
          })
        };
      }
    }
    function n5(Q) {
      try {
        if (!Q)
          return "/";
        let Z = Q.split("#")[0].split("?")[0].trim();
        if (Z.length === 0)
          return "/";
        if (Z.length > 1 && Z.endsWith("/"))
          Z = Z.slice(0, -1);
        return Z || "/";
      } catch {
        return "/";
      }
    }
    function s5(Q) {
      try {
        if (!Q || Q === "#" || Q.startsWith("javascript:"))
          return null;
        let J = new URL(Q, window.location.origin);
        return n5(J.pathname);
      } catch {
        return null;
      }
    }
    function HQ(Q = {}) {
      let J = Q.root ?? document, Z = n5(Q.currentPath ?? window.location.pathname);
      J.querySelectorAll("a.w--current, a[aria-current=page]").forEach((H) => {
        let G = H.getAttribute("href") || "";
        if (s5(G) !== Z) {
          if (H.classList.remove("w--current"), H.getAttribute("aria-current") === "page")
            H.removeAttribute("aria-current");
        }
      }), J.querySelectorAll("a[href]").forEach((H) => {
        let G = H.getAttribute("href") || "", q = s5(G);
        if (!q)
          return;
        if (q === Z) {
          if (H.classList.add("w--current"), !H.getAttribute("aria-current"))
            H.setAttribute("aria-current", "page");
        } else if (H.classList.remove("w--current"), H.getAttribute("aria-current") === "page")
          H.removeAttribute("aria-current");
      });
    }
    O0();
    var n4 = {
      "work-cms-page": "work",
      "reel-page": "reel",
      "ai-page": "ai",
      "bts-cms-page": "bts-cms"
    }, r5 = "default", d1 = null;
    function r4(Q) {
      let J = Q || document;
      for (let [Z, K] of Object.entries(n4))
        if (J.querySelector(`[data-module="${Z}"]`))
          return K;
      return null;
    }
    async function a4(Q) {
      let J = y.timeline();
      try {
        let Z = document.querySelector(".page_brand_wrap_inner");
        if (Z)
          J.to(Z, { y: "-150%", duration: 1, ease: "expo.out" }, 0);
        let K = document.querySelector(".page_header");
        if (K) {
          let G = K.querySelectorAll('[data-module="nav-link"]');
          if (G.length > 0)
            J.to(
              G,
              { y: "-150%", duration: 1, ease: "expo.out", stagger: 0.05 },
              "<"
            );
        }
        let $ = `[${Q}-back="link"]`, H = document.querySelector($);
        if (H)
          y.set(H, { visibility: "visible" }), J.to(
            H,
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.out" },
            "<=0.1"
          );
        await J;
      } catch (Z) {
        console.warn("Error animating to special page state:", Z);
      }
    }
    async function t4(Q) {
      let J = y.timeline();
      try {
        let Z = document.querySelector(".page_brand_wrap_inner");
        if (Z)
          J.to(Z, { y: "0%", duration: 1, ease: "expo.out" }, 0);
        let K = document.querySelector(".page_header");
        if (K) {
          let $ = K.querySelectorAll('[data-module="nav-link"]');
          if ($.length > 0)
            J.to(
              $,
              { y: "0%", duration: 1, ease: "expo.out", stagger: 0.05 },
              "<"
            );
        }
        if (Q) {
          let $ = `[${Q}-back="link"]`, H = document.querySelector($);
          if (H)
            J.to(
              H,
              {
                clipPath: "inset(0% 0% 100% 0%)",
                duration: 1,
                ease: "expo.out",
                onComplete: () => {
                  y.set(H, { visibility: "hidden" });
                }
              },
              "<"
            );
        }
        await J;
      } catch (Z) {
        console.warn("Error animating to default state:", Z);
      }
    }
    async function GQ(Q = {}) {
      let { container: J, force: Z = false } = Q;
      try {
        let K = r4(J), $ = K ? "special-page" : "default";
        if (r5 === $ && d1 === K && !Z)
          return;
        r5 = $;
        let H = d1;
        if (d1 = K, $ === "special-page" && d1)
          await a4(d1);
        else
          await t4(H);
      } catch (K) {
        console.warn("Error in navControl:", K);
      }
    }
    O0();
    class a5 {
      constructor() {
        __publicField(this, "events");
        this.events = {};
      }
      on(Q, J) {
        if (!this.events[Q])
          this.events[Q] = [];
        this.events[Q].push(J);
      }
      off(Q, J) {
        if (!this.events[Q])
          return;
        this.events[Q] = this.events[Q].filter((Z) => Z !== J);
      }
      emit(Q, J) {
        if (!this.events[Q])
          return;
        this.events[Q].forEach((Z) => Z(J));
      }
    }
    const _CJ = class _CJ {
      static createProxy(Q) {
        return new Proxy(Q, {
          set: function(J, Z, K, $) {
            return _CJ.emitter.emit(Z.toString(), K), Reflect.set(J, Z, K, $);
          }
        });
      }
      static on(Q, J) {
        this.emitter.on(Q, J);
      }
      static off(Q, J) {
        this.emitter.off(Q, J);
      }
    };
    __publicField(_CJ, "emitter", new a5());
    __publicField(_CJ, "state", {});
    __publicField(_CJ, "proxy", new Proxy(_CJ.state, {
      set: function(Q, J, Z, K) {
        if (typeof Z === "object" && Z !== null)
          Z = _CJ.createProxy(Z);
        return _CJ.emitter.emit(J.toString(), Z), Reflect.set(Q, J, Z, K);
      }
    }));
    let CJ = _CJ;
    var e4 = {
      get(Q, J) {
        if (typeof J === "string" && J in CJ)
          return CJ[J].bind(CJ);
        return Q[J];
      },
      set(Q, J, Z, K) {
        return Reflect.set(CJ.proxy, J, Z, K);
      }
    }, m1 = new Proxy(CJ.proxy, e4);
    var VH = {};
    W0(VH, {
      unfreezeParallax: () => MH,
      freezeParallax: () => DH,
      default: () => bB
    });
    O0();
    class O7 {
      constructor() {
        __privateAdd(this, _J3, []);
      }
      add(Q, J = 0, Z = Symbol()) {
        let K = __privateGet(this, _J3).findIndex(($) => $.priority > J);
        if (K === -1)
          __privateGet(this, _J3).push({ fn: Q, priority: J, id: Z });
        else
          __privateGet(this, _J3).splice(K, 0, { fn: Q, priority: J, id: Z });
        return () => this.remove(Z);
      }
      remove(Q) {
        __privateSet(this, _J3, __privateGet(this, _J3).filter((J) => J.id !== Q));
      }
      notify(Q) {
        if (__privateGet(this, _J3).length < 1)
          return;
        __privateGet(this, _J3).forEach((J) => J.fn(Q));
      }
    }
    _J3 = new WeakMap();
    class t5 extends O7 {
      constructor() {
        super();
        y.ticker.add(this.update.bind(this));
      }
      update(Q, J) {
        this.notify({ deltaTime: Q, time: J * 0.01 });
      }
    }
    class e5 extends O7 {
      constructor() {
        super();
        __publicField(this, "width", window.innerWidth);
        __publicField(this, "height", window.innerHeight);
        __publicField(this, "timeoutId", null);
        __publicField(this, "debounceDelay", 100);
        window.addEventListener("resize", this.update.bind(this));
      }
      update(Q) {
        if (this.timeoutId)
          window.clearTimeout(this.timeoutId);
        this.timeoutId = window.setTimeout(() => {
          let { innerWidth: J, innerHeight: Z } = window;
          if (J !== this.width || Z !== this.height)
            this.width = J, this.height = Z, this.notify({ width: this.width, height: this.height });
          this.timeoutId = null;
        }, this.debounceDelay);
      }
    }
    var _9 = new t5(), J9 = new e5();
    var n8 = [], E7 = [], qQ = null;
    function J6(Q) {
      qQ = Q;
    }
    function C7() {
      qQ = null;
    }
    function K0(Q) {
      E7.push(Q);
    }
    function G0(Q) {
      n8.push({ fn: Q, element: qQ || void 0 });
    }
    function Z6(Q) {
      if (Q)
        n8.filter(({ element: Z }) => {
          if (!Z)
            return false;
          return Q.contains(Z);
        }).forEach(({ fn: Z }) => Z()), n8.splice(
          0,
          n8.length,
          ...n8.filter(({ element: Z }) => {
            if (!Z)
              return true;
            return !Q.contains(Z);
          })
        );
      else
        n8.forEach(({ fn: J }) => J()), n8.length = 0;
    }
    function k7() {
      E7.forEach((Q) => Q()), E7.length = 0;
    }
    var R8 = [], A7 = [];
    function fZ(Q, { element: J } = {}) {
      let Z = J || qQ;
      if (Z)
        R8.push({
          fn: async () => {
            let K = Z.getBoundingClientRect();
            return K.top < J9.height && K.bottom > 0 ? await Q() : Promise.resolve();
          },
          element: Z
        });
      else
        R8.push({ fn: Q, element: void 0 });
    }
    async function K6(Q) {
      if (Q) {
        let J = R8.filter(({ element: Z }) => {
          if (!Z)
            return false;
          return Q.contains(Z);
        });
        await Promise.allSettled(J.map(({ fn: Z }) => Z())), R8.splice(
          0,
          R8.length,
          ...R8.filter(({ element: Z }) => {
            if (!Z)
              return true;
            return !Q.contains(Z);
          })
        );
      } else
        await Promise.allSettled(R8.map(({ fn: J }) => J())), R8.length = 0;
    }
    function w0(Q) {
      A7.push(Q);
    }
    async function I7() {
      await Promise.allSettled(A7.map((Q) => Q())), A7.length = 0;
    }
    function kJ(Q, { root: J, rootMargin: Z, threshold: K, autoStart: $, once: H, callback: G }) {
      let q = new p1(Q, {
        root: J,
        rootMargin: Z,
        threshold: K,
        autoStart: $,
        once: H,
        callback: G
      });
      return G0(() => {
        q.destroy();
      }), q;
    }
    function Q6(Q, J = {}) {
      let Z = new P7(Q, J);
      return G0(() => {
        Z.destroy();
      }), Z;
    }
    var w7 = {};
    W0(w7, { default: () => H6 });
    O0();
    class $6 {
      constructor() {
        __publicField(this, "isFirstSession");
        __publicField(this, "isInTransition", false);
        if (!sessionStorage.getItem("firstSession"))
          this.isFirstSession = true, sessionStorage.setItem("firstSession", "true");
        else
          this.isFirstSession = false;
      }
      get firstSession() {
        return this.isFirstSession;
      }
      get isTransition() {
        return this.isInTransition;
      }
      setTransitionState(Q) {
        this.isInTransition = Q;
      }
    }
    var Z0 = new $6();
    function H6(Q, J) {
      let Z = Q.querySelectorAll("[about-page=intro-text] .word"), K = Q.querySelector("[video-cycle=video]"), $ = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let H = y.timeline();
        H.from(
          K,
          {
            scale: 1.3,
            filter: "grayscale(100%) blur(10px)",
            rotate: 4,
            ease: "expo.out",
            duration: 2
          },
          $
        ), H.from(
          Z,
          {
            y: "110%",
            rotateX: -30,
            stagger: 0.06,
            ease: "expo.out",
            duration: 1.8
          },
          "<"
        );
      });
    }
    var T7 = {};
    W0(T7, { default: () => G6 });
    O0();
    function G6(Q, J) {
      let Z = Q.querySelectorAll("[ai-page=intro-heading] .line"), K = Q.querySelectorAll("[ai-page=intro-sub] .line"), $ = Q.querySelector("[ai-page=visual-wrap]"), H = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let G = y.timeline();
        G.from(
          $,
          {
            scale: 1.3,
            filter: "grayscale(100%) blur(10px)",
            rotate: 4,
            ease: "expo.out",
            duration: 2
          },
          H
        ), G.from(
          Z,
          {
            y: "110%",
            rotateX: -30,
            stagger: 0.06,
            ease: "expo.out",
            duration: 1.4
          },
          "<"
        ), G.from(K, { y: "110%", ease: "expo.out", duration: 1.4 }, "<=0.2");
      });
    }
    var S7 = {};
    W0(S7, { default: () => q6 });
    O0();
    function q6(Q, J) {
      let Z = Q.querySelectorAll("[bts-cms-page=intro-heading] .line"), K = Q.querySelectorAll("[bts-cms-page=intro-sub] .line"), $ = Q.querySelector("[bts-cms-page=visual-wrap]"), H = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let G = y.timeline();
        G.from(
          $,
          {
            scale: 1.3,
            filter: "grayscale(100%) blur(10px)",
            rotate: 4,
            ease: "expo.out",
            duration: 2
          },
          H
        ), G.from(
          Z,
          {
            y: "110%",
            rotateX: -30,
            stagger: 0.06,
            ease: "expo.out",
            duration: 1.4
          },
          "<"
        ), G.from(K, { y: "110%", ease: "expo.out", duration: 1.4 }, "<=0.2");
      });
    }
    var b7 = {};
    W0(b7, { default: () => B6 });
    O0();
    function B6(Q, J) {
      let Z = Q.querySelectorAll("[bts-slider=p]"), K = Q.querySelectorAll("[bts-slider=img]"), $ = Q.querySelector("[data-module=bts-thumb]"), H = Z0.firstSession && !Z0.isTransition ? "<=1.55" : !Z0.isTransition ? "<=1.55" : "<=0.8";
      w0(async () => {
        let G = y.timeline();
        G.to(
          Z,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.01
          },
          H
        ), G.from(
          K,
          {
            scale: 1.5,
            rotate: 10,
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.01
          },
          "<"
        ), G.from(
          $,
          { y: 40, opacity: 0, duration: 1.4, ease: "expo.out" },
          "<=0.4"
        );
      });
    }
    var x7 = {};
    W0(x7, { default: () => z6 });
    var JX = Object.create, {
      getPrototypeOf: ZX,
      defineProperty: W6,
      getOwnPropertyNames: KX
    } = Object, QX = Object.prototype.hasOwnProperty, $X = (Q, J, Z) => {
      Z = Q != null ? JX(ZX(Q)) : {};
      let K = J || !Q || !Q.__esModule ? W6(Z, "default", { value: Q, enumerable: true }) : Z;
      for (let $ of KX(Q))
        if (!QX.call(K, $))
          W6(K, $, { get: () => Q[$], enumerable: true });
      return K;
    }, HX = (Q, J) => () => (J || Q((J = { exports: {} }).exports, J), J.exports), GX = HX((Q, J) => {
      (function(Z, K) {
        typeof Q == "object" && typeof J < "u" ? J.exports = K() : typeof define == "function" && define.amd ? define(K) : (Z || self).virtualScroll = K();
      })(Q, function() {
        var Z = 0;
        function K(Y) {
          return "__private_" + Z++ + "_" + Y;
        }
        function $(Y, N) {
          if (!Object.prototype.hasOwnProperty.call(Y, N))
            throw TypeError("attempted to use private field on non-instance");
          return Y;
        }
        function H() {
        }
        H.prototype = {
          on: function(Y, N, V) {
            var F = this.e || (this.e = {});
            return (F[Y] || (F[Y] = [])).push({ fn: N, ctx: V }), this;
          },
          once: function(Y, N, V) {
            var F = this;
            function j() {
              F.off(Y, j), N.apply(V, arguments);
            }
            return j._ = N, this.on(Y, j, V);
          },
          emit: function(Y) {
            for (var N = [].slice.call(arguments, 1), V = ((this.e || (this.e = {}))[Y] || []).slice(), F = 0, j = V.length; F < j; F++)
              V[F].fn.apply(V[F].ctx, N);
            return this;
          },
          off: function(Y, N) {
            var V = this.e || (this.e = {}), F = V[Y], j = [];
            if (F && N)
              for (var D = 0, M = F.length; D < M; D++)
                F[D].fn !== N && F[D].fn._ !== N && j.push(F[D]);
            return j.length ? V[Y] = j : delete V[Y], this;
          }
        };
        var G = H;
        G.TinyEmitter = H;
        var q, B = "virtualscroll", W = K("options"), U = K("el"), X = K("emitter"), z = K("event"), L = K("touchStart"), R = K("bodyTouchAction");
        return function() {
          function Y(V) {
            var F = this;
            Object.defineProperty(this, W, { writable: true, value: void 0 }), Object.defineProperty(this, U, { writable: true, value: void 0 }), Object.defineProperty(this, X, { writable: true, value: void 0 }), Object.defineProperty(this, z, { writable: true, value: void 0 }), Object.defineProperty(this, L, { writable: true, value: void 0 }), Object.defineProperty(this, R, { writable: true, value: void 0 }), this._onWheel = function(j) {
              var D = $(F, W)[W], M = $(F, z)[z];
              M.deltaX = j.wheelDeltaX || -1 * j.deltaX, M.deltaY = j.wheelDeltaY || -1 * j.deltaY, q.isFirefox && j.deltaMode === 1 && (M.deltaX *= D.firefoxMultiplier, M.deltaY *= D.firefoxMultiplier), M.deltaX *= D.mouseMultiplier, M.deltaY *= D.mouseMultiplier, F._notify(j);
            }, this._onMouseWheel = function(j) {
              var D = $(F, z)[z];
              D.deltaX = j.wheelDeltaX ? j.wheelDeltaX : 0, D.deltaY = j.wheelDeltaY ? j.wheelDeltaY : j.wheelDelta, F._notify(j);
            }, this._onTouchStart = function(j) {
              var D = j.targetTouches ? j.targetTouches[0] : j;
              $(F, L)[L].x = D.pageX, $(F, L)[L].y = D.pageY;
            }, this._onTouchMove = function(j) {
              var D = $(F, W)[W];
              D.preventTouch && !j.target.classList.contains(D.unpreventTouchClass) && j.preventDefault();
              var M = $(F, z)[z], O = j.targetTouches ? j.targetTouches[0] : j;
              M.deltaX = (O.pageX - $(F, L)[L].x) * D.touchMultiplier, M.deltaY = (O.pageY - $(F, L)[L].y) * D.touchMultiplier, $(F, L)[L].x = O.pageX, $(F, L)[L].y = O.pageY, F._notify(j);
            }, this._onKeyDown = function(j) {
              var D = $(F, z)[z];
              D.deltaX = D.deltaY = 0;
              var M = window.innerHeight - 40;
              switch (j.keyCode) {
                case 37:
                case 38:
                  D.deltaY = $(F, W)[W].keyStep;
                  break;
                case 39:
                case 40:
                  D.deltaY = -$(F, W)[W].keyStep;
                  break;
                case 32:
                  D.deltaY = M * (j.shiftKey ? 1 : -1);
                  break;
                default:
                  return;
              }
              F._notify(j);
            }, $(this, U)[U] = window, V && V.el && ($(this, U)[U] = V.el, delete V.el), q || (q = {
              hasWheelEvent: "onwheel" in document,
              hasMouseWheelEvent: "onmousewheel" in document,
              hasTouch: "ontouchstart" in document,
              hasTouchWin: navigator.msMaxTouchPoints && navigator.msMaxTouchPoints > 1,
              hasPointer: !!window.navigator.msPointerEnabled,
              hasKeyDown: "onkeydown" in document,
              isFirefox: navigator.userAgent.indexOf("Firefox") > -1
            }), $(this, W)[W] = Object.assign(
              {
                mouseMultiplier: 1,
                touchMultiplier: 2,
                firefoxMultiplier: 15,
                keyStep: 120,
                preventTouch: false,
                unpreventTouchClass: "vs-touchmove-allowed",
                useKeyboard: true,
                useTouch: true
              },
              V
            ), $(this, X)[X] = new G(), $(this, z)[z] = { y: 0, x: 0, deltaX: 0, deltaY: 0 }, $(this, L)[L] = { x: null, y: null }, $(this, R)[R] = null, $(this, W)[W].passive !== void 0 && (this.listenerOptions = { passive: $(this, W)[W].passive });
          }
          var N = Y.prototype;
          return N._notify = function(V) {
            var F = $(this, z)[z];
            F.x += F.deltaX, F.y += F.deltaY, $(this, X)[X].emit(B, {
              x: F.x,
              y: F.y,
              deltaX: F.deltaX,
              deltaY: F.deltaY,
              originalEvent: V
            });
          }, N._bind = function() {
            q.hasWheelEvent && $(this, U)[U].addEventListener(
              "wheel",
              this._onWheel,
              this.listenerOptions
            ), q.hasMouseWheelEvent && $(this, U)[U].addEventListener(
              "mousewheel",
              this._onMouseWheel,
              this.listenerOptions
            ), q.hasTouch && $(this, W)[W].useTouch && ($(this, U)[U].addEventListener(
              "touchstart",
              this._onTouchStart,
              this.listenerOptions
            ), $(this, U)[U].addEventListener(
              "touchmove",
              this._onTouchMove,
              this.listenerOptions
            )), q.hasPointer && q.hasTouchWin && ($(this, R)[R] = document.body.style.msTouchAction, document.body.style.msTouchAction = "none", $(this, U)[U].addEventListener(
              "MSPointerDown",
              this._onTouchStart,
              true
            ), $(this, U)[U].addEventListener(
              "MSPointerMove",
              this._onTouchMove,
              true
            )), q.hasKeyDown && $(this, W)[W].useKeyboard && document.addEventListener("keydown", this._onKeyDown);
          }, N._unbind = function() {
            q.hasWheelEvent && $(this, U)[U].removeEventListener("wheel", this._onWheel), q.hasMouseWheelEvent && $(this, U)[U].removeEventListener(
              "mousewheel",
              this._onMouseWheel
            ), q.hasTouch && ($(this, U)[U].removeEventListener(
              "touchstart",
              this._onTouchStart
            ), $(this, U)[U].removeEventListener(
              "touchmove",
              this._onTouchMove
            )), q.hasPointer && q.hasTouchWin && (document.body.style.msTouchAction = $(this, R)[R], $(this, U)[U].removeEventListener(
              "MSPointerDown",
              this._onTouchStart,
              true
            ), $(this, U)[U].removeEventListener(
              "MSPointerMove",
              this._onTouchMove,
              true
            )), q.hasKeyDown && $(this, W)[W].useKeyboard && document.removeEventListener("keydown", this._onKeyDown);
          }, N.on = function(V, F) {
            $(this, X)[X].on(B, V, F);
            var j = $(this, X)[X].e;
            j && j[B] && j[B].length === 1 && this._bind();
          }, N.off = function(V, F) {
            $(this, X)[X].off(B, V, F);
            var j = $(this, X)[X].e;
            (!j[B] || j[B].length <= 0) && this._unbind();
          }, N.destroy = function() {
            $(this, X)[X].off(), this._unbind();
          }, Y;
        }();
      });
    }), qX = $X(GX(), 1);
    function hZ(Q, J, Z, K) {
      let $ = 1 - Math.exp(-Z * K);
      return Q + (J - Q) * $;
    }
    function U6(Q, J) {
      let Z = Q % J;
      if (Math.abs(Z) > J / 2)
        Z = Z > 0 ? Z - J : Z + J;
      return Z;
    }
    var BX = {
      infinite: true,
      snap: true,
      dragSensitivity: 5e-3,
      lerpFactor: 0.3,
      scrollSensitivity: 1,
      snapStrength: 0.1,
      speedDecay: 0.85,
      bounceLimit: 1,
      virtualScroll: {
        mouseMultiplier: 0.5,
        touchMultiplier: 2,
        firefoxMultiplier: 30,
        useKeyboard: false,
        passive: true
      },
      setOffset: ({ itemWidth: Q, wrapperWidth: J }) => Q,
      scrollInput: false
    };
    class X6 {
      constructor(Q, J = {}) {
        __privateAdd(this, _L);
        __privateAdd(this, _U2);
        __privateAdd(this, _Y);
        __privateAdd(this, _X2);
        __privateAdd(this, _R);
        __privateAdd(this, _G2);
        __privateAdd(this, _q2);
        __privateAdd(this, _B2);
        __privateAdd(this, _N);
        __privateAdd(this, _j);
        __privateAdd(this, _F);
        __privateAdd(this, _z);
        __publicField(this, "speed", 0);
        __privateAdd(this, _J4, 0);
        __privateAdd(this, _Q3, 0);
        __privateAdd(this, _Z3, 0);
        __publicField(this, "deltaTime", 0);
        __privateAdd(this, _K2, true);
        __privateAdd(this, _H2, false);
        __privateAdd(this, _$2, 0);
        __privateAdd(this, _W2, 0);
        __publicField(this, "config");
        __publicField(this, "wrapper");
        __publicField(this, "items");
        __publicField(this, "viewport");
        __publicField(this, "isDragging", false);
        __publicField(this, "dragStart", 0);
        __publicField(this, "dragStartTarget", 0);
        __publicField(this, "isVisible", false);
        __publicField(this, "current", 0);
        __publicField(this, "target", 0);
        __publicField(this, "maxScroll", 0);
        __publicField(this, "resizeTimeout");
        __publicField(this, "virtualScroll");
        __publicField(this, "observer");
        __publicField(this, "touchStartY");
        __publicField(this, "touchStartX");
        __publicField(this, "scrollDirection");
        __publicField(this, "parallaxValues");
        __publicField(this, "webglValue", 0);
        __publicField(this, "onSlideChange");
        __publicField(this, "onResize");
        __publicField(this, "onUpdate");
        if (this.config = { ...BX, ...J }, J.onSlideChange)
          this.onSlideChange = J.onSlideChange;
        if (J.onResize)
          this.onResize = J.onResize;
        if (J.onUpdate)
          this.onUpdate = J.onUpdate;
        delete this.config.onSlideChange, delete this.config.onResize, delete this.config.onUpdate, this.wrapper = Q, this.items = [...Q.children], this.current = 0, this.target = 0, this.isDragging = false, this.dragStart = 0, this.dragStartTarget = 0, this.isVisible = false, __privateSet(this, _$2, 0), __privateSet(this, _W2, 0), __privateMethod(this, _U2, U_fn).call(this), __privateMethod(this, _L, L_fn).call(this), __privateMethod(this, _Y, Y_fn).call(this), this.wrapper.style.cursor = "grab", __privateMethod(this, _U2, U_fn).call(this), __privateMethod(this, _R, R_fn).call(this);
      }
      update() {
        if (!this.isVisible || !__privateGet(this, _K2))
          return;
        let Q = performance.now();
        if (this.deltaTime = (Q - __privateGet(this, _Z3)) / 1e3, __privateSet(this, _Z3, Q), this.config.snap && !this.isDragging) {
          let J = Math.round(this.target) - this.target;
          this.target += J * this.config.snapStrength;
        }
        if (this.current = hZ(
          this.current,
          this.target,
          1 / this.config.lerpFactor,
          this.deltaTime
        ), this.config.infinite) {
          let J = Math.round(-this.current), Z = this.items.length, K = (J % Z + Z) % Z;
          __privateMethod(this, _z, z_fn).call(this, K), __privateMethod(this, _j, j_fn).call(this);
        } else
          __privateMethod(this, _z, z_fn).call(this, Math.round(Math.abs(this.current))), __privateMethod(this, _N, N_fn).call(this);
        __privateMethod(this, _F, F_fn).call(this), this.onUpdate?.(this);
      }
      goToNext() {
        if (!this.config.infinite)
          this.target = Math.max(this.maxScroll, Math.round(this.target - 1));
        else
          this.target = Math.round(this.target - 1);
      }
      goToPrev() {
        if (!this.config.infinite)
          this.target = Math.min(0, Math.round(this.target + 1));
        else
          this.target = Math.round(this.target + 1);
      }
      goToIndex(Q) {
        this.target = -Q;
      }
      set snap(Q) {
        this.config.snap = Q;
      }
      getProgress() {
        let Q = this.items.length;
        return Math.abs(this.current) % Q / Q;
      }
      destroy() {
        if (this.kill(), window.removeEventListener("mousemove", (Q) => __privateMethod(this, _q2, q_fn).call(this, Q)), window.removeEventListener("mouseup", () => __privateMethod(this, _B2, B_fn).call(this)), window.removeEventListener("touchmove", (Q) => {
          let J = Q.touches[0];
          __privateMethod(this, _q2, q_fn).call(this, J);
        }), window.removeEventListener("touchend", () => __privateMethod(this, _B2, B_fn).call(this)), this.wrapper.removeEventListener("mousedown", (Q) => __privateMethod(this, _G2, G_fn).call(this, Q)), this.wrapper.removeEventListener("touchstart", (Q) => {
          let J = Q.touches[0];
          __privateMethod(this, _G2, G_fn).call(this, J);
        }), this.resizeTimeout)
          clearTimeout(this.resizeTimeout);
        if (this.virtualScroll && this.config.scrollInput)
          this.virtualScroll.destroy();
        if (this.observer)
          this.observer.disconnect();
      }
      get currentSlide() {
        return __privateGet(this, _$2);
      }
      kill() {
        __privateSet(this, _K2, false), this.items.forEach((Q) => {
          Q.style.transform = "";
        }), this.current = 0, this.target = 0, this.speed = 0, __privateSet(this, _J4, 0);
      }
      init() {
        __privateSet(this, _K2, true), __privateSet(this, _Z3, performance.now());
      }
      set paused(Q) {
        __privateSet(this, _H2, Q);
      }
      get paused() {
        return __privateGet(this, _H2);
      }
      get progress() {
        if (this.config.infinite) {
          let Q = -this.target, J = this.items.length;
          return (Q % J + J) % J / (J - 1);
        } else {
          let Q = Math.abs(this.current), J = Math.abs(this.maxScroll);
          return Math.max(0, Math.min(1, Q / J));
        }
      }
      resize() {
        __privateMethod(this, _U2, U_fn).call(this);
        let Q = __privateGet(this, _K2), J = this.isVisible;
        __privateSet(this, _K2, true), this.isVisible = true, this.update(), __privateSet(this, _K2, Q), this.isVisible = J;
      }
    }
    _J4 = new WeakMap();
    _Q3 = new WeakMap();
    _Z3 = new WeakMap();
    _K2 = new WeakMap();
    _H2 = new WeakMap();
    _$2 = new WeakMap();
    _W2 = new WeakMap();
    _L = new WeakSet();
    L_fn = function() {
      let Q = { root: null, rootMargin: "50px", threshold: 0 };
      this.observer = new IntersectionObserver((J) => {
        J.forEach((Z) => {
          this.isVisible = Z.isIntersecting;
        });
      }, Q), this.observer.observe(this.wrapper);
    };
    _U2 = new WeakSet();
    U_fn = function() {
      this.viewport = {
        itemWidth: this.items[0].getBoundingClientRect().width,
        wrapperWidth: this.wrapper.clientWidth,
        totalWidth: this.items.reduce((Q, J) => Q + J.clientWidth, 0)
      }, __privateSet(this, _Q3, this.config.setOffset(this.viewport)), this.maxScroll = -(this.viewport.totalWidth - __privateGet(this, _Q3)) / this.viewport.itemWidth, queueMicrotask(() => {
        this.onResize?.(this);
      });
    };
    _Y = new WeakSet();
    Y_fn = function() {
      let Q = (q) => __privateMethod(this, _G2, G_fn).call(this, q), J = (q) => __privateMethod(this, _q2, q_fn).call(this, q), Z = () => __privateMethod(this, _B2, B_fn).call(this);
      this.wrapper.addEventListener("mousedown", Q), window.addEventListener("mousemove", J), window.addEventListener("mouseup", Z);
      let K = 5, $ = (q) => {
        let B = q.touches[0];
        this.touchStartY = B.clientY, this.touchStartX = B.clientX, this.scrollDirection = void 0, __privateMethod(this, _G2, G_fn).call(this, B);
      }, H = (q) => {
        let B = q.touches[0], W = Math.abs(B.clientY - this.touchStartY), U = Math.abs(B.clientX - this.touchStartX);
        if (!this.scrollDirection && (U > K || W > K))
          this.scrollDirection = U > W ? "horizontal" : "vertical";
        if (this.scrollDirection === "horizontal")
          q.preventDefault(), __privateMethod(this, _q2, q_fn).call(this, B);
      }, G = () => {
        this.scrollDirection = void 0, __privateMethod(this, _B2, B_fn).call(this);
      };
      this.wrapper.addEventListener("touchstart", $), window.addEventListener("touchmove", H, { passive: false }), window.addEventListener("touchend", G), new ResizeObserver(() => {
        if (this.resizeTimeout)
          clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => this.resize(), 10);
      }).observe(this.wrapper);
    };
    _X2 = new WeakSet();
    X_fn = function(Q) {
      if (!this.config.infinite) {
        if (Q > this.config.bounceLimit)
          return this.config.bounceLimit;
        else if (Q < this.maxScroll - this.config.bounceLimit)
          return this.maxScroll - this.config.bounceLimit;
      }
      return Q;
    };
    _R = new WeakSet();
    R_fn = function() {
      this.virtualScroll = new qX.default({
        ...this.config.virtualScroll,
        el: this.wrapper
      });
      let Q = 5;
      this.virtualScroll.on((J) => {
        if (!this.isDragging && !__privateGet(this, _H2)) {
          if (J.touchDevice) {
            let $ = Math.abs(J.deltaY), H = Math.abs(J.deltaX);
            if ($ < Q && H < Q)
              return;
            if ($ > H)
              return;
          }
          let Z = (!this.config.scrollInput ? J.deltaX : Math.abs(J.deltaX) > Math.abs(J.deltaY) ? J.deltaX : J.deltaY) * this.config.scrollSensitivity * 1e-3, K = this.target + Z;
          if (!this.config.infinite) {
            if (K > 0)
              K = 0;
            else if (K < this.maxScroll)
              K = this.maxScroll;
          }
          this.target = __privateMethod(this, _X2, X_fn).call(this, K), this.speed = -Z * 10;
        }
      });
    };
    _G2 = new WeakSet();
    G_fn = function(Q) {
      if (__privateGet(this, _H2))
        return;
      this.isDragging = true, this.dragStart = Q.clientX, this.dragStartTarget = this.target, this.wrapper.style.cursor = "grabbing";
    };
    _q2 = new WeakSet();
    q_fn = function(Q) {
      if (!this.isDragging || __privateGet(this, _H2))
        return;
      let J = Q.clientX - this.dragStart, Z = this.dragStartTarget + J * this.config.dragSensitivity;
      if (this.target = __privateMethod(this, _X2, X_fn).call(this, Z), "movementX" in Q)
        this.speed += Q.movementX * 0.01;
    };
    _B2 = new WeakSet();
    B_fn = function() {
      if (this.isDragging = false, this.wrapper.style.cursor = "grab", !this.config.infinite) {
        if (this.target > 0)
          this.target = 0;
        else if (this.target < this.maxScroll)
          this.target = this.maxScroll;
        else if (this.config.snap) {
          let Q = Math.round(this.target);
          this.target = Math.min(0, Math.max(this.maxScroll, Q));
        }
      } else if (this.config.snap)
        this.target = Math.round(this.target);
    };
    _N = new WeakSet();
    N_fn = function() {
      this.parallaxValues = this.items.map((Q, J) => {
        let Z = this.current * this.viewport.itemWidth;
        return Q.style.transform = `translateX(${Z}px)`, Z;
      });
    };
    _j = new WeakSet();
    j_fn = function() {
      this.parallaxValues = this.items.map((Q, J) => {
        let Z = this.current + J, K = (U6(Z, this.items.length) - J) * this.viewport.itemWidth;
        return Q.style.transform = `translateX(${K}px)`, U6(Z, this.items.length);
      });
    };
    _F = new WeakSet();
    F_fn = function() {
      __privateSet(this, _J4, hZ(
        __privateGet(this, _J4),
        this.speed,
        1 / this.config.lerpFactor,
        this.deltaTime
      )), this.speed *= this.config.speedDecay;
    };
    _z = new WeakSet();
    z_fn = function(Q) {
      if (__privateGet(this, _$2) !== Q)
        __privateSet(this, _W2, __privateGet(this, _$2)), __privateSet(this, _$2, Q), this.onSlideChange?.(__privateGet(this, _$2), __privateGet(this, _W2));
    };
    var yZ = X6;
    O0();
    function BQ(Q, J = {}) {
      let {
        dragThreshold: Z = 5,
        timeThreshold: K = 200,
        selector: $ = "a, button"
      } = J, H = Array.from(Q.querySelectorAll($));
      H.forEach((q) => {
        q.style.pointerEvents = "none";
      });
      let G = /* @__PURE__ */ new Map();
      return H.forEach((q) => {
        let B = q.parentElement;
        if (!B)
          return;
        let W = 0, U = 0, X = 0, z = false, L = (N) => {
          if (N.target.querySelector($) !== q)
            return;
          W = N.clientX, U = N.clientY, X = Date.now(), z = false;
        }, R = (N) => {
          if (!X)
            return;
          let V = Math.abs(N.clientX - W), F = Math.abs(N.clientY - U);
          if (V > Z || F > Z)
            z = true;
        }, Y = (N) => {
          if (!X)
            return;
          let V = Date.now() - X;
          if (!z && V < K)
            q.click();
          X = 0, z = false;
        };
        B.addEventListener("mousedown", L), B.addEventListener("mousemove", R), B.addEventListener("mouseup", Y), G.set(q, {
          handleMouseDown: L,
          handleMouseMove: R,
          handleMouseUp: Y
        });
      }), () => {
        H.forEach((q) => {
          q.style.pointerEvents = "";
          let B = q.parentElement, W = G.get(q);
          if (B && W)
            B.removeEventListener("mousedown", W.handleMouseDown), B.removeEventListener("mousemove", W.handleMouseMove), B.removeEventListener("mouseup", W.handleMouseUp);
        }), G.clear();
      };
    }
    function z6(Q) {
      let J = null;
      K0(() => {
        let Z = Q.querySelector("[bts-slider='slider-wrapper']");
        if (!Z)
          return;
        J = new L6(Z, {
          speedDecay: 0.9,
          scrollInput: true,
          snap: false,
          lerpFactor: 0.4,
          infinite: true,
          virtualScroll: { useKeyboard: true }
        });
      }), G0(() => {
        if (J)
          J.destroy(), J = null;
      });
    }
    class L6 extends yZ {
      constructor(Q, J = {}) {
        super(Q, {
          speedDecay: 0.9,
          onSlideChange: (K, $) => {
            this.activeIndex = K, this.updateActiveSlideClass(K);
          },
          ...J
        });
        __publicField(this, "parallaxTargets", []);
        __publicField(this, "lerpedSpeed", 0);
        __publicField(this, "tickRef", null);
        __publicField(this, "slides", []);
        __publicField(this, "images", []);
        __publicField(this, "loaders", []);
        __publicField(this, "videoObserver", null);
        __publicField(this, "videos", []);
        __publicField(this, "thumbElement", null);
        __publicField(this, "thumbGoToUnsub", null);
        __publicField(this, "mediaQuery", null);
        __publicField(this, "handleMediaChange", null);
        __publicField(this, "isMobile", false);
        __publicField(this, "parallaxDisabledApplied", false);
        __publicField(this, "maxLoadedVideosMobile", 2);
        __publicField(this, "disableMotion", false);
        __publicField(this, "dataSaverMode", false);
        __publicField(this, "maxLoadedImages", 5);
        __publicField(this, "mediaCache", /* @__PURE__ */ new Set());
        __publicField(this, "preloadCache", /* @__PURE__ */ new Map());
        __publicField(this, "useVideoHiding", false);
        __publicField(this, "activeIndex", 0);
        __publicField(this, "lastActiveIndex", -1);
        __publicField(this, "assetLoadingQueue", []);
        __publicField(this, "isLoadingAssets", false);
        __publicField(this, "sizeBasedLoadingEnabled", true);
        __publicField(this, "cleanupDragClick", null);
        __publicField(this, "onUpdate", ({ parallaxValues: Q, speed: J, deltaTime: Z }) => {
          if (this.disableMotion) {
            if (!this.parallaxDisabledApplied)
              this.resetParallaxEffects(), this.parallaxDisabledApplied = true;
            return;
          } else if (this.parallaxDisabledApplied)
            this.parallaxDisabledApplied = false;
          if (this.lerpedSpeed = hZ(this.lerpedSpeed, J, this.isMobile ? 1 : 5, Z), this.updateThumbProgress(), this.sizeBasedLoadingEnabled)
            this.updateSizeBasedLoading();
        });
        if (this.setupThumbCommunication(), this.setupThumbGoToListener(), typeof window < "u" && "matchMedia" in window)
          this.mediaQuery = window.matchMedia("(max-width: 768px)"), this.isMobile = this.mediaQuery.matches, this.disableMotion = this.isMobile || i8, this.handleMediaChange = (K) => {
            if (this.isMobile = K.matches, this.disableMotion = this.isMobile || i8, this.isMobile)
              this.resetParallaxEffects(), this.parallaxDisabledApplied = true;
            else
              this.parallaxDisabledApplied = false;
          }, this.mediaQuery.addEventListener("change", this.handleMediaChange);
        if (this.disableMotion)
          this.resetParallaxEffects(), this.parallaxDisabledApplied = true;
        this.parallaxTargets = Array.from(
          Q.querySelectorAll("[bts-slider='p']")
        ), this.slides = Array.from(Q.querySelectorAll("[bts-slider='slide']")), this.images = this.slides.map((K) => K.querySelector("[bts-slider='img']")).filter((K) => !!K), this.loaders = this.slides.map((K) => K.querySelector("[bts-slider='loader']")).filter((K) => !!K), this.videos = Array.from(Q.querySelectorAll("video")), this.setupLoaders(), this.setupMediaInitialVisibility(), this.optimizeImagesForLazyLoading(), this.applyContentVisibilityHints(), this.setupImageLoadingDetection(), this.prepareVideosForLazyLoading(), this.prepareImagesForLazyLoading(), this.setupVideoLazyLoading();
        let Z = this.computeActiveIndex();
        this.activeIndex = Z, this.updateActiveSlideClass(Z), this.initializeSizeBasedLoading(), this.cleanupDragClick = BQ(Q, {
          dragThreshold: 5,
          timeThreshold: 200,
          selector: "a, button"
        }), this.tickRef = this.update.bind(this), y.ticker.add(this.tickRef);
      }
      resetParallaxEffects() {
        this.parallaxTargets.forEach((Q) => {
          Q.style.transform = "translateX(0%)";
        }), this.images.forEach((Q) => {
          y.set(Q, { xPercent: 0 });
        });
      }
      updateImageParallax() {
        this.slides.forEach((Q, J) => {
          let Z = this.images[J];
          if (!Z)
            return;
          let K = Q.getBoundingClientRect();
          if (K.right < 0 || K.left > window.innerWidth)
            return;
          let $ = K.left + K.width / 2, H = y.utils.clamp(
            -1,
            1,
            y.utils.mapRange(0, window.innerWidth, -1, 1, $)
          ), G = this.isMobile ? 1 : 2, q = -H * G;
          y.set(Z, { xPercent: q });
        });
      }
      computeActiveIndex() {
        let Q = this.currentSlide;
        if (typeof Q === "number" && !Number.isNaN(Q))
          return Q;
        let J = 0, Z = Number.POSITIVE_INFINITY, K = window.innerWidth / 2;
        for (let $ = 0; $ < this.slides.length; $++) {
          let H = this.slides[$].getBoundingClientRect(), G = H.left + H.width / 2, q = Math.abs(G - K);
          if (q < Z)
            Z = q, J = $;
        }
        return J;
      }
      calculateSmoothProgressIndex() {
        if (this.slides.length <= 1)
          return 0;
        let Q = window.innerWidth / 2, J = 0, Z = 0;
        if (this.slides.forEach(($, H) => {
          let G = $.getBoundingClientRect(), q = G.left + G.width / 2, B = Math.abs(q - Q), W = window.innerWidth;
          if (B > W)
            return;
          let U = Math.max(0, 1 - B / W);
          if (U > 0.01)
            J += U, Z += H * U;
        }), J === 0)
          return 0;
        let K = Z / J;
        return Math.max(0, Math.min(this.slides.length - 1, K));
      }
      updateActiveSlideClass(Q) {
        if (!this.slides.length)
          return;
        let J = Math.max(0, Math.min(Q, this.slides.length - 1));
        if (this.lastActiveIndex === J)
          return;
        if (this.lastActiveIndex >= 0 && this.lastActiveIndex < this.slides.length)
          this.slides[this.lastActiveIndex].classList.remove("is-active");
        this.slides[J].classList.add("is-active"), this.lastActiveIndex = J;
      }
      setupVideoLazyLoading() {
        if (this.videoObserver)
          return;
        let Q = this.isMobile ? "0px 300px" : "0px 500px", Z = `${this.disableMotion ? "50px" : "100px"} ${Q}`;
        this.videoObserver = new IntersectionObserver(
          (K) => this.onSlideIntersect(K),
          { root: null, rootMargin: Z, threshold: [0.01, 0.1, 0.25] }
        ), this.slides.forEach((K) => {
          if (K.querySelector("video") || K.querySelector("img"))
            this.videoObserver.observe(K);
        });
      }
      onSlideIntersect(Q) {
        Q.forEach((J) => {
          let Z = J.target;
          if (J.isIntersecting) {
            if (J.intersectionRatio >= 0.25)
              this.lazyLoadSlideVideos(Z), this.lazyLoadSlideImages(Z);
            else if (J.intersectionRatio >= 0.1)
              this.lazyLoadSlideImages(Z), this.lazyLoadSlideVideos(Z);
            else if (J.intersectionRatio >= 0.01) {
              if (this.lazyLoadSlideImages(Z), !this.isMobile)
                this.lazyLoadSlideVideos(Z);
            }
            if (this.sizeBasedLoadingEnabled)
              this.triggerSizeBasedLoadingForSlide(Z);
            this.enforceMobileVideoCap(), this.enforceImageCap();
          } else
            this.maybeUnloadSlideVideos(Z, J), this.maybeUnloadSlideImages(Z, J);
        });
      }
      prepareVideosForLazyLoading() {
        this.videos.forEach((Q) => {
          if (Q.dataset.lazyPrepared === "true")
            return;
          if (Q.preload = "none", Q.pause(), this.isMobile && Q.hasAttribute("autoplay"))
            Q.removeAttribute("autoplay");
          let J = Q.getAttribute("src");
          if (J)
            Q.setAttribute("data-src", J), Q.removeAttribute("src");
          Array.from(Q.querySelectorAll("source")).forEach((K) => {
            let $ = K.getAttribute("src");
            if ($)
              K.setAttribute("data-src", $), K.removeAttribute("src");
          }), Q.dataset.lazyPrepared = "true";
        });
      }
      lazyLoadSlideVideos(Q) {
        Array.from(Q.querySelectorAll("video")).forEach((Z) => {
          if (Z.dataset.loaded === "true")
            return;
          this.showLoader(Q), setTimeout(() => {
            this.loadVideo(Z, Q);
          }, 1e3);
        });
      }
      loadVideo(Q, J) {
        if (Q.dataset.loaded === "true")
          return;
        if (Q.dataset.loaded === "unloaded") {
          Q.style.opacity = "1", Q.style.visibility = "visible", Q.dataset.loaded = "true", this.hideLoader(J);
          let G = Q.getAttribute("data-was-playing") === "true", q = parseFloat(Q.getAttribute("data-current-time") || "0");
          if (G)
            Q.currentTime = q, this.attemptVideoAutoplay(Q), Q.removeAttribute("data-was-playing"), Q.removeAttribute("data-current-time");
          else if (Q.hasAttribute("data-should-autoplay"))
            this.attemptVideoAutoplay(Q);
          return;
        }
        let Z = Q.getAttribute("data-poster");
        if (Z)
          Q.poster = Z;
        if (Q.preload = this.isMobile ? "metadata" : "auto", Q.playsInline = true, this.isMobile)
          Q.muted = true;
        let K = Q.getAttribute("data-src");
        if (K && !K.includes("vimeo.com"))
          Q.crossOrigin = "anonymous";
        if (K) {
          let G = this.getOptimizedVideoSrc(K);
          Q.src = G, this.mediaCache.add(G);
        } else
          Array.from(Q.querySelectorAll("source")).forEach((q) => {
            let B = q.getAttribute("data-src");
            if (B) {
              let W = this.getOptimizedVideoSrc(B);
              q.src = W, this.mediaCache.add(W);
            }
          });
        let $ = false, H = () => {
          if ($)
            return;
          $ = true, Q.dataset.loaded = "true", this.hideLoader(J);
        };
        if (this.isMobile)
          Q.addEventListener("loadedmetadata", H, { once: true });
        Q.addEventListener("loadeddata", H, { once: true }), Q.addEventListener("canplay", H, { once: true });
        try {
          Q.load();
        } catch {
        }
        if (this.isMobile) {
          if (Q.readyState >= 1)
            H();
        } else if (Q.readyState >= 2)
          H();
        if (!this.isMobile && Q.hasAttribute("autoplay"))
          Q.setAttribute("data-should-autoplay", "true"), this.attemptVideoAutoplay(Q);
      }
      attemptVideoAutoplay(Q) {
        if (!Q.src && !Q.currentSrc) {
          console.warn("Attempting to play video without src");
          return;
        }
        if (Q.muted = true, Q.playsInline = true, Q.readyState < 2) {
          let Z = () => {
            if (Q.readyState >= 2)
              this.attemptVideoAutoplay(Q);
          };
          Q.addEventListener("canplay", Z, { once: true });
          return;
        }
        let J = Q.play();
        if (J && typeof J.catch === "function")
          J.catch((Z) => {
            console.warn("Video autoplay failed:", Z, "Video src:", Q.src), setTimeout(() => {
              if (Q.dataset.loaded === "true" && Q.style.visibility !== "hidden") {
                let K = Q.play();
                if (K && typeof K.catch === "function")
                  K.catch(($) => {
                    console.warn("Video autoplay retry failed:", $), Q.load();
                  });
              }
            }, 500);
          });
      }
      prepareImagesForLazyLoading() {
        this.images.forEach((Q) => {
          let J = Q.querySelector("img");
          if (!J || J.dataset.lazyPrepared === "true")
            return;
          let Z = J.getAttribute("src");
          if (Z)
            J.setAttribute("data-src", Z), J.removeAttribute("src");
          let K = J.getAttribute("srcset");
          if (K)
            J.setAttribute("data-srcset", K), J.removeAttribute("srcset");
          J.dataset.lazyPrepared = "true";
        });
      }
      lazyLoadSlideImages(Q) {
        let J = Q.querySelector("[bts-slider='img']");
        if (!J)
          return;
        let Z = J.querySelector("img");
        if (!Z)
          return;
        if (Z.dataset.loaded === "true")
          return;
        if (Z.dataset.loaded === "unloaded") {
          Z.style.opacity = "1", Z.style.visibility = "visible", Z.dataset.loaded = "true", this.hideLoader(Q);
          return;
        }
        this.showLoader(Q), this.enforceImageCap();
        let K = Z.getAttribute("data-src"), $ = K ? this.getOptimizedImageSrc(K) : null;
        if ($ && this.mediaCache.has($)) {
          Z.src = $, Z.dataset.loaded = "true", this.hideLoader(Q);
          return;
        }
        if (K)
          Z.src = this.getOptimizedImageSrc(K), this.mediaCache.add(Z.src);
        let H = Z.getAttribute("data-srcset");
        if (H)
          Z.srcset = this.getOptimizedImageSrcset(H);
        if (Z.decoding = "async", $ && !$.includes("vimeo.com") && !$.includes("amazonaws.com"))
          Z.crossOrigin = "anonymous";
        if (this.isMobile)
          Z.fetchPriority = "low";
        let G = () => {
          Z.dataset.loaded = "true";
          let q = Z.decode?.bind(Z);
          if (typeof q === "function")
            q().then(() => this.hideLoader(Q)).catch(() => this.hideLoader(Q));
          else
            this.hideLoader(Q);
        };
        if (Z.complete && Z.naturalWidth > 0)
          G();
        else
          Z.addEventListener("load", G, { once: true }), Z.addEventListener(
            "error",
            () => {
              Z.dataset.loaded = "true", this.hideLoader(Q);
            },
            { once: true }
          );
      }
      getOptimizedImageSrc(Q) {
        if (this.dataSaverMode || this.isMobile)
          return Q;
        return Q;
      }
      getOptimizedImageSrcset(Q) {
        if (this.dataSaverMode)
          return Q.split(",").filter((J) => !J.includes("2x") && !J.includes("3x")).join(",");
        return Q;
      }
      enforceImageCap() {
        let Q = this.slides.map((K) => ({
          slide: K,
          rect: K.getBoundingClientRect(),
          hasLoadedImage: !!K.querySelector("img[data-loaded='true']")
        })).filter((K) => K.hasLoadedImage), J = this.isMobile ? 3 : this.maxLoadedImages;
        if (this.dataSaverMode)
          J = 2;
        if (Q.length <= J)
          return;
        let Z = window.innerWidth / 2;
        Q.map((K) => ({
          slide: K.slide,
          distance: Math.abs(K.rect.left + K.rect.width / 2 - Z)
        })).sort((K, $) => K.distance - $.distance).forEach((K, $) => {
          if ($ >= J)
            this.unloadSlideImage(K.slide);
        });
      }
      unloadSlideImage(Q) {
        let J = Q.querySelector("[bts-slider='img']");
        if (!J)
          return;
        let Z = J.querySelector("img");
        if (!Z || Z.dataset.loaded !== "true")
          return;
        let K = Z.getAttribute("src");
        if (K) {
          if (this.mediaCache.add(K), !this.preloadCache.has(K)) {
            let $ = new Image();
            $.src = K, this.preloadCache.set(K, $);
          }
        }
        this.showLoader(Q), Z.style.opacity = "0", Z.style.visibility = "hidden", Z.dataset.loaded = "unloaded";
      }
      maybeUnloadSlideImages(Q, J) {
        let Z = J.boundingClientRect, K = window.innerWidth, $ = Z.right < -1.5 * K, H = Z.left > 2.5 * K;
        if ($ || H)
          this.unloadSlideImage(Q);
      }
      maybeUnloadSlideVideos(Q, J) {
        let Z = J.boundingClientRect, K = window.innerWidth, $ = Z.right < -3 * K, H = Z.left > 4 * K;
        if (!$ && !H)
          return;
        Array.from(Q.querySelectorAll("video")).forEach((q) => {
          if (q.dataset.loaded !== "true")
            return;
          let B = !q.paused && !q.ended, W = q.currentTime;
          try {
            q.pause();
          } catch {
          }
          let U = q.getAttribute("src");
          if (U)
            this.mediaCache.add(U);
          if (Array.from(q.querySelectorAll("source")).forEach((z) => {
            if (z.src)
              this.mediaCache.add(z.src);
          }), this.useVideoHiding && !this.isMobile) {
            if (B)
              q.setAttribute("data-was-playing", "true"), q.setAttribute("data-current-time", W.toString());
            this.showLoader(Q), q.style.opacity = "0", q.style.visibility = "hidden", q.dataset.loaded = "unloaded";
          } else {
            this.showLoader(Q);
            let z = q.getAttribute("src");
            if (z)
              q.setAttribute("data-src", z), q.removeAttribute("src");
            Array.from(q.querySelectorAll("source")).forEach((R) => {
              if (R.src)
                R.setAttribute("data-src", R.src), R.removeAttribute("src");
            }), q.removeAttribute("poster"), q.dataset.loaded = "false", q.load();
          }
        });
      }
      enforceMobileVideoCap() {
        let Q = this.slides.map((Z) => ({
          slide: Z,
          rect: Z.getBoundingClientRect(),
          hasLoaded: Array.from(Z.querySelectorAll("video")).some(
            (K) => K.dataset.loaded === "true"
          )
        })).filter((Z) => Z.hasLoaded);
        if (Q.length <= this.maxLoadedVideosMobile)
          return;
        let J = window.innerWidth / 2;
        Q.map((Z) => ({
          slide: Z.slide,
          distance: Math.abs(Z.rect.left + Z.rect.width / 2 - J)
        })).sort((Z, K) => Z.distance - K.distance).forEach((Z, K) => {
          if (K >= this.maxLoadedVideosMobile)
            this.maybeUnloadSlideVideos(Z.slide, {
              boundingClientRect: Z.slide.getBoundingClientRect(),
              intersectionRatio: 0,
              isIntersecting: false,
              rootBounds: null,
              target: Z.slide,
              time: performance.now()
            });
        });
      }
      getOptimizedVideoSrc(Q) {
        if (!this.isMobile)
          return Q;
        let J = navigator.connection, Z = J?.saveData === true, K = J?.effectiveType || "", $ = Z || K.includes("2g") || K.includes("3g") ? "540p" : "720p";
        if (/\/rendition\/(2160p|1440p|1080p|720p|540p)\//.test(Q))
          return Q.replace(/(\/rendition\/)\w+(\/)/, `$1${$}$2`);
        return Q;
      }
      optimizeImagesForLazyLoading() {
        this.images.forEach((Q) => {
          let J = Q.querySelector("img");
          if (!J)
            return;
          if (J.removeAttribute("loading"), J.decoding = "async", this.isMobile || this.dataSaverMode)
            J.fetchPriority = "low";
          this.addImageFormatSupport(J);
        });
      }
      addImageFormatSupport(Q) {
        let J = this.supportsImageFormat("webp");
        if (this.supportsImageFormat("avif"))
          Q.dataset.preferredFormat = "avif";
        else if (J)
          Q.dataset.preferredFormat = "webp";
        Q.dataset.devicePixelRatio = window.devicePixelRatio.toString(), Q.dataset.viewportWidth = window.innerWidth.toString();
      }
      supportsImageFormat(Q) {
        let J = document.createElement("canvas");
        J.width = 1, J.height = 1;
        try {
          return J.toDataURL(`image/${Q}`).indexOf(`data:image/${Q}`) === 0;
        } catch {
          return false;
        }
      }
      applyContentVisibilityHints() {
        if (!this.isMobile)
          return;
        this.slides.forEach((Q) => {
          Q.style.contentVisibility = "auto", Q.style.containIntrinsicSize = "720px";
        });
      }
      setupLoaders() {
        this.loaders.forEach((Q) => {
          Q.style.display = "", Q.style.opacity = "1";
        });
      }
      hideLoader(Q) {
        let J = Q.querySelector("[bts-slider='loader']");
        if (!J)
          return;
        y.to(J, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
          onComplete: () => {
            J.style.display = "none";
          }
        });
      }
      showLoader(Q) {
        let J = Q.querySelector("[bts-slider='loader']");
        if (!J)
          return;
        J.style.display = "", y.set(J, { opacity: 1 });
      }
      setupImageLoadingDetection() {
        this.slides.forEach((Q) => {
          let J = Q.querySelector("img"), Z = Q.querySelector("video"), K = J && !J.classList.contains("w-condition-invisible") && getComputedStyle(J).display !== "none", $ = Z && !Z.classList.contains("w-condition-invisible") && getComputedStyle(Z).display !== "none";
          if (K && !$)
            if (J.complete && J.naturalWidth > 0) {
              let H = J.decode?.bind(J);
              if (typeof H === "function")
                H().then(() => this.hideLoader(Q)).catch(() => this.hideLoader(Q));
              else
                this.hideLoader(Q);
            } else {
              let H = () => {
                let G = J.decode?.bind(J);
                if (typeof G === "function")
                  G().then(() => this.hideLoader(Q)).catch(() => this.hideLoader(Q));
                else
                  this.hideLoader(Q);
              };
              J.addEventListener("load", H, { once: true });
            }
          else if ($)
            ;
          else if (!K && !$ && (J || Z))
            this.hideLoader(Q);
        });
      }
      setupMediaInitialVisibility() {
        this.slides.forEach((Q) => {
          let J = Q.querySelector("img"), Z = Q.querySelector("video"), K = J && !J.classList.contains("w-condition-invisible") && getComputedStyle(J).display !== "none", $ = Z && !Z.classList.contains("w-condition-invisible") && getComputedStyle(Z).display !== "none";
          if (!K && !$)
            this.hideLoader(Q);
        });
      }
      debugVideoPlayback() {
        console.log("=== Video Playback Debug ==="), this.videos.forEach((Q, J) => {
          console.log(`Video ${J}:`, {
            src: Q.src,
            currentSrc: Q.currentSrc,
            readyState: Q.readyState,
            paused: Q.paused,
            muted: Q.muted,
            autoplay: Q.hasAttribute("autoplay"),
            loaded: Q.dataset.loaded,
            style: { opacity: Q.style.opacity, visibility: Q.style.visibility }
          });
        });
      }
      debugSizeBasedLoading() {
        if (console.log("=== Size-Based Loading Debug ==="), console.log("Loading enabled:", this.sizeBasedLoadingEnabled), console.log("Currently loading:", this.isLoadingAssets), console.log("Queue length:", this.assetLoadingQueue.length), console.log("Media cache size:", this.mediaCache.size), console.log("Preload cache size:", this.preloadCache.size), this.assetLoadingQueue.length > 0)
          console.log("Next 5 items in queue:"), this.assetLoadingQueue.slice(0, 5).forEach((Q, J) => {
            console.log(
              `  ${J + 1}. ${Q.type} - ${Q.src} (size: ${Q.estimatedSize}, priority: ${Q.priority}, distance: ${Q.distance})`
            );
          });
        this.slides.forEach((Q, J) => {
          let Z = Array.from(Q.querySelectorAll("img")), K = Array.from(Q.querySelectorAll("video")), $ = Z.filter((G) => G.dataset.loaded === "true").length, H = K.filter((G) => G.dataset.loaded === "true").length;
          console.log(
            `Slide ${J}: ${$}/${Z.length} images, ${H}/${K.length} videos loaded`
          );
        });
      }
      toggleSizeBasedLoading(Q) {
        if (typeof Q === "boolean")
          this.sizeBasedLoadingEnabled = Q;
        else
          this.sizeBasedLoadingEnabled = !this.sizeBasedLoadingEnabled;
        if (console.log(
          "Size-based loading:",
          this.sizeBasedLoadingEnabled ? "enabled" : "disabled"
        ), this.sizeBasedLoadingEnabled)
          this.buildAssetLoadingQueue(), this.processAssetLoadingQueue();
        else
          this.assetLoadingQueue = [], this.isLoadingAssets = false;
      }
      initializeSizeBasedLoading() {
        if (!this.sizeBasedLoadingEnabled)
          return;
        this.buildAssetLoadingQueue(), this.processAssetLoadingQueue();
      }
      buildAssetLoadingQueue() {
        this.assetLoadingQueue = [];
        let Q = this.computeActiveIndex();
        this.slides.forEach((J, Z) => {
          let K = Math.abs(Z - Q);
          Array.from(J.querySelectorAll("img")).forEach((G) => {
            let q = G.getAttribute("data-src");
            if (q && !this.mediaCache.has(q))
              this.assetLoadingQueue.push({
                slide: J,
                asset: G,
                type: "image",
                src: q,
                estimatedSize: this.estimateImageSize(q),
                priority: this.calculatePriority("image", K),
                distance: K
              });
          }), Array.from(J.querySelectorAll("video")).forEach((G) => {
            let q = G.getAttribute("data-src");
            if (q && !this.mediaCache.has(q))
              this.assetLoadingQueue.push({
                slide: J,
                asset: G,
                type: "video",
                src: q,
                estimatedSize: this.estimateVideoSize(q),
                priority: this.calculatePriority("video", K),
                distance: K
              });
          });
        }), this.assetLoadingQueue.sort((J, Z) => {
          if (J.priority !== Z.priority)
            return Z.priority - J.priority;
          return J.estimatedSize - Z.estimatedSize;
        });
      }
      estimateImageSize(Q) {
        if (Q.includes("thumbnail") || Q.includes("thumb"))
          return 5e4;
        if (Q.includes("small") || Q.includes("sm"))
          return 1e5;
        if (Q.includes("medium") || Q.includes("md"))
          return 3e5;
        if (Q.includes("large") || Q.includes("lg"))
          return 8e5;
        if (Q.includes("xlarge") || Q.includes("xl"))
          return 15e5;
        if (Q.includes(".webp"))
          return 2e5;
        if (Q.includes(".jpg") || Q.includes(".jpeg"))
          return 5e5;
        if (Q.includes(".png"))
          return 8e5;
        return 5e5;
      }
      estimateVideoSize(Q) {
        if (Q.includes("540p") || Q.includes("480p"))
          return 2e6;
        if (Q.includes("720p"))
          return 5e6;
        if (Q.includes("1080p"))
          return 1e7;
        if (Q.includes("1440p") || Q.includes("2k"))
          return 2e7;
        if (Q.includes("2160p") || Q.includes("4k"))
          return 5e7;
        return 1e7;
      }
      calculatePriority(Q, J) {
        let Z = Q === "image" ? 100 : 50, K = Math.max(0, 50 - J * 10);
        if (J === 0)
          Z += 100;
        let $ = this.getNetworkBasedPriority(), H = this.getBehaviorBasedPriority(J);
        return Z + K + $ + H;
      }
      getNetworkBasedPriority() {
        let Q = navigator.connection;
        if (!Q)
          return 0;
        if (Q.saveData)
          return -50;
        if (Q.effectiveType === "slow-2g" || Q.effectiveType === "2g")
          return -30;
        if (Q.effectiveType === "3g")
          return -10;
        if (Q.effectiveType === "4g")
          return 10;
        return 0;
      }
      getBehaviorBasedPriority(Q) {
        if (Math.abs(this.lerpedSpeed) > 0.5)
          return Q <= 1 ? 20 : -20;
        return 0;
      }
      async processAssetLoadingQueue() {
        if (this.isLoadingAssets || this.assetLoadingQueue.length === 0)
          return;
        this.isLoadingAssets = true;
        let Q = this.getOptimalBatchSize(), Z = this.assetLoadingQueue.splice(0, Q).map((K) => this.loadAssetTask(K));
        try {
          await Promise.allSettled(Z);
        } catch (K) {
          console.warn("Asset loading batch failed:", K);
        }
        if (this.isLoadingAssets = false, this.assetLoadingQueue.length > 0) {
          let K = this.getOptimalDelay();
          setTimeout(() => this.processAssetLoadingQueue(), K);
        }
      }
      getOptimalBatchSize() {
        let Q = this.isMobile ? 1 : 2, J = navigator.connection;
        if (J) {
          if (J.saveData)
            Q = 1;
          else if (J.effectiveType === "slow-2g" || J.effectiveType === "2g")
            Q = 1;
          else if (J.effectiveType === "3g")
            Q = Math.min(Q, 2);
          else if (J.effectiveType === "4g")
            Q = Math.min(Q + 1, 4);
        }
        if (Math.abs(this.lerpedSpeed) > 0.5)
          Q = Math.max(1, Q - 1);
        return Math.max(1, Q);
      }
      getOptimalDelay() {
        let Q = 200, J = navigator.connection;
        if (J) {
          if (J.saveData)
            Q = 1e3;
          else if (J.effectiveType === "slow-2g" || J.effectiveType === "2g")
            Q = 800;
          else if (J.effectiveType === "3g")
            Q = 400;
          else if (J.effectiveType === "4g")
            Q = 100;
        }
        if (Math.abs(this.lerpedSpeed) > 0.5)
          Q = Math.max(50, Q / 2);
        return Q;
      }
      async loadAssetTask(Q) {
        let { slide: J, asset: Z, type: K, src: $ } = Q;
        try {
          if (K === "image")
            await this.loadImageAsset(Z, J, $);
          else
            await this.loadVideoAsset(Z, J, $);
          this.mediaCache.add($);
        } catch (H) {
          console.warn(`Failed to load ${K} asset:`, $, H);
        }
      }
      async loadImageAsset(Q, J, Z) {
        return new Promise((K, $) => {
          this.showLoader(J);
          let H = () => {
            Q.dataset.loaded = "true", this.hideLoader(J), K();
          }, G = () => {
            Q.dataset.loaded = "true", this.hideLoader(J), $(Error(`Failed to load image: ${Z}`));
          };
          if (Q.addEventListener("load", H, { once: true }), Q.addEventListener("error", G, { once: true }), Q.src = this.getOptimizedImageSrc(Z), Q.complete && Q.naturalWidth > 0)
            H();
        });
      }
      async loadVideoAsset(Q, J, Z) {
        return new Promise((K, $) => {
          this.showLoader(J);
          let H = () => {
            Q.dataset.loaded = "true", this.hideLoader(J), K();
          }, G = () => {
            Q.dataset.loaded = "true", this.hideLoader(J), $(Error(`Failed to load video: ${Z}`));
          };
          if (Q.addEventListener("canplay", H, { once: true }), Q.addEventListener("error", G, { once: true }), Q.preload = this.isMobile ? "metadata" : "auto", Q.src = this.getOptimizedVideoSrc(Z), Q.load(), Q.readyState >= 2)
            H();
        });
      }
      preloadNearbyMedia() {
        if (this.dataSaverMode)
          return;
        let Q = this.computeActiveIndex();
        [
          Math.max(0, Q - 1),
          Q,
          Math.min(this.slides.length - 1, Q + 1),
          Math.min(this.slides.length - 1, Q + 2)
        ].forEach((Z) => {
          if (Z >= 0 && Z < this.slides.length)
            this.preloadSlideMedia(this.slides[Z]);
        });
      }
      preloadSlideMedia(Q) {
        let J = Q.querySelector("[bts-slider='img']");
        if (J) {
          let K = J.querySelector("img");
          if (K) {
            let $ = K.getAttribute("data-src");
            if ($ && !this.mediaCache.has($)) {
              let H = new Image();
              H.src = this.getOptimizedImageSrc($), this.preloadCache.set($, H), this.mediaCache.add($);
            }
          }
        }
        let Z = Q.querySelector("video");
        if (Z && !this.isMobile) {
          let K = Z.getAttribute("data-src");
          if (K && !this.mediaCache.has(K)) {
            let $ = document.createElement("video");
            $.preload = "metadata", $.style.display = "none", $.src = this.getOptimizedVideoSrc(K), document.body.appendChild($), $.addEventListener(
              "loadedmetadata",
              () => {
                document.body.removeChild($);
              },
              { once: true }
            ), this.preloadCache.set(K, $), this.mediaCache.add(K);
          }
        }
      }
      destroy() {
        if (this.thumbGoToUnsub)
          this.thumbGoToUnsub(), this.thumbGoToUnsub = null;
        if (this.mediaQuery && this.handleMediaChange)
          this.mediaQuery.removeEventListener("change", this.handleMediaChange), this.handleMediaChange = null, this.mediaQuery = null;
        if (this.videoObserver)
          this.videoObserver.disconnect(), this.videoObserver = null;
        if (this.tickRef)
          y.ticker.remove(this.tickRef), this.tickRef = null;
        if (this.cleanupDragClick)
          this.cleanupDragClick(), this.cleanupDragClick = null;
        this.assetLoadingQueue = [], this.isLoadingAssets = false, this.mediaCache.clear(), this.preloadCache.clear(), super.destroy();
      }
      setupThumbCommunication() {
        this.thumbElement = this.wrapper.parentElement?.querySelector(
          '[data-module="bts-thumb"]'
        ) || document.querySelector('[data-module="bts-thumb"]');
      }
      setupThumbGoToListener() {
        let Q = (J) => {
          let Z = J.detail || {}, K = typeof Z.index === "number" ? Z.index : -1;
          if (K >= 0)
            try {
              this.goToIndex(Math.round(K));
            } catch {
            }
        };
        if (this.thumbElement)
          this.thumbElement.addEventListener("slider-go-to-index", Q), this.thumbGoToUnsub = () => this.thumbElement?.removeEventListener("slider-go-to-index", Q);
        else
          document.addEventListener("slider-go-to-index", Q), this.thumbGoToUnsub = () => document.removeEventListener("slider-go-to-index", Q);
      }
      updateSizeBasedLoading() {
        let Q = this.computeActiveIndex();
        if (Math.abs(Q - this.activeIndex) > 0 || this.assetLoadingQueue.length === 0)
          this.buildAssetLoadingQueue(), this.processAssetLoadingQueue();
      }
      triggerSizeBasedLoadingForSlide(Q) {
        let J = this.slides.indexOf(Q);
        if (J === -1)
          return;
        let Z = this.computeActiveIndex(), K = Math.abs(J - Z), $ = [];
        if (Array.from(Q.querySelectorAll("img")).forEach((q) => {
          let B = q.getAttribute("data-src");
          if (B && !this.mediaCache.has(B))
            $.push({
              slide: Q,
              asset: q,
              type: "image",
              src: B,
              estimatedSize: this.estimateImageSize(B),
              priority: this.calculatePriority("image", K) + 50,
              distance: K
            });
        }), Array.from(Q.querySelectorAll("video")).forEach((q) => {
          let B = q.getAttribute("data-src");
          if (B && !this.mediaCache.has(B))
            $.push({
              slide: Q,
              asset: q,
              type: "video",
              src: B,
              estimatedSize: this.estimateVideoSize(B),
              priority: this.calculatePriority("video", K) + 50,
              distance: K
            });
        }), $.length > 0)
          this.assetLoadingQueue.unshift(...$), this.processAssetLoadingQueue();
      }
      updateThumbProgress() {
        let Q = this.calculateSmoothProgressIndex(), J = this.computeActiveIndex();
        this.activeIndex = J, this.updateActiveSlideClass(J);
        let Z = this.wrapper.scrollWidth - this.wrapper.clientWidth, K = this.position || 0, $ = Z > 0 ? Math.abs(K) / Z : 0, G = {
          progress: Math.max(0, Math.min(1, $)),
          speed: this.lerpedSpeed,
          position: K,
          slideCount: this.slides.length,
          activeIndex: J,
          progressIndex: Q
        };
        if (this.thumbElement)
          this.thumbElement.dispatchEvent(
            new CustomEvent("slider-progress", { detail: G })
          );
        document.dispatchEvent(
          new CustomEvent("slider-progress", {
            detail: G,
            bubbles: true,
            composed: true
          })
        );
      }
    }
    var f7 = {};
    W0(f7, { default: () => Y6 });
    O0();
    function Y6(Q) {
      let J = null, Z = [], K = -1, $ = -1, H = null, G = null;
      function q() {
        J = Q.querySelector('[bts-thumb="move"]');
      }
      function B() {
        let Y = Q.getBoundingClientRect(), N = Y.left + Y.width * 0.5;
        Z = Array.from(Q.querySelectorAll('[bts-thumb="line"]')).map((F) => {
          let j = F.getBoundingClientRect(), M = j.left + j.width * 0.5 - N;
          return { el: F, centerX: M };
        });
      }
      function W() {
        let Y = document.createElement("div");
        return Y.setAttribute("bts-thumb", "line"), Y.className = "bts_slider_line", Y;
      }
      function U(Y) {
        let N = Array.from(Q.querySelectorAll('[bts-thumb="line"]')), V = N.length;
        if (V === Y)
          return;
        if (V < Y) {
          let F = document.createDocumentFragment();
          for (let j = V; j < Y; j++)
            F.appendChild(W());
          Q.appendChild(F);
        } else
          for (let F = V - 1; F >= Y; F--)
            N[F]?.remove();
      }
      function X(Y) {
        if (!Z.length)
          return;
        let N = Math.max(0, Math.min(Y, Z.length - 1));
        if (N === $)
          return;
        if ($ >= 0 && $ < Z.length)
          Z[$].el.classList.remove("is-active");
        Z[N].el.classList.add("is-active"), $ = N, z(Z[N].centerX);
      }
      function z(Y) {
        if (!J)
          return;
        y.to(J, { x: Y, duration: 0.5, ease: "power2.out" });
      }
      function L(Y) {
        let N = { index: Y };
        Q.dispatchEvent(new CustomEvent("slider-go-to-index", { detail: N })), document.dispatchEvent(
          new CustomEvent("slider-go-to-index", { detail: N, bubbles: true })
        );
      }
      let R = (Y) => {
        if (!Z.length)
          return;
        let N = Y.target, V = -1, F = N?.closest('[bts-thumb="line"]');
        if (F)
          V = Z.findIndex((j) => j.el === F);
        else {
          let j = Q.getBoundingClientRect(), D = j.left + j.width * 0.5, M = Y.clientX - D, O = 0, A = Number.POSITIVE_INFINITY;
          for (let k = 0; k < Z.length; k++) {
            let w = Math.abs(Z[k].centerX - M);
            if (w < A)
              A = w, O = k;
          }
          V = O;
        }
        if (V >= 0)
          X(V), L(V);
      };
      K0(() => {
        q(), requestAnimationFrame(() => {
          if (B(), J && Z.length > 0)
            y.set(J, { x: Z[0].centerX });
        }), Q.addEventListener("click", R), G = () => Q.removeEventListener("click", R);
        let Y = (N) => {
          let V = N.detail || {}, F = typeof V.slideCount === "number" ? V.slideCount : 0, j = typeof V.activeIndex === "number" ? V.activeIndex : -1;
          if (F > 0 && F !== K) {
            if (U(F), B(), K = F, $ >= F)
              $ = F - 1;
          }
          if (j >= 0)
            X(j);
        };
        Q.addEventListener("slider-progress", Y), H = J9.add(() => {
          if (B(), $ >= 0 && Z.length > 0) {
            let N = Math.max(0, Math.min($, Z.length - 1));
            z(Z[N]?.centerX || 0);
          }
        }), G0(() => {
          if (Q.removeEventListener("slider-progress", Y), H)
            H();
          if (H = null, G)
            G();
          G = null, Z = [], J = null;
        });
      });
    }
    var h7 = {};
    W0(h7, { default: () => A6 });
    var V6 = gB(F6(), 1);
    function D6(Q = document, J = {}) {
      return new Promise((Z, K) => {
        let $ = V6.default(Q, J, () => {
          Z($);
        });
        $.on("fail", () => {
          K(Error("Some images failed to load"));
        });
      });
    }
    function M6(Q, J, Z, K = _9.deltaTime) {
      return WX(Q, J, 1 - Math.exp(-Z * K));
    }
    function WX(Q, J, Z) {
      return Q * (1 - Z) + J * Z;
    }
    function O6(Q, J, Z, K, $) {
      return K + ($ - K) * (Q - J) / (Z - J);
    }
    function E6(Q, J, Z) {
      return Math.min(Math.max(Z, Q), J);
    }
    var c0 = {
      damp: 4,
      dampFunc: M6,
      dampDecay: 1.2,
      events: [
        { name: "mousemove", handler: (Q) => Q.handleMove.bind(Q) },
        {
          name: "blur",
          handler: (Q) => () => {
            Q.in = false, Q._callbacks.blur.forEach((J) => J());
          }
        },
        {
          name: "mouseenter",
          handler: (Q) => () => {
            Q.in = true, Q._callbacks.enter.forEach((J) => J()), document.body.classList.remove("mouse-out");
          }
        },
        {
          name: "mouseleave",
          handler: (Q) => () => {
            Q.in = false, Q._callbacks.leave.forEach((J) => J()), document.body.classList.remove("mouse-down"), document.body.classList.add("mouse-out");
          }
        },
        {
          name: "visibilitychange",
          handler: (Q) => () => {
            Q.in = !document.hidden, Q._callbacks[document.hidden ? "leave" : "enter"].forEach(
              (J) => J()
            );
          }
        },
        {
          name: "mousedown",
          handler: (Q) => () => {
            Q.down = true, document.body.classList.add("mouse-down");
          }
        },
        {
          name: "mouseup",
          handler: (Q) => () => {
            Q.down = false, document.body.classList.remove("mouse-down");
          }
        }
      ]
    };
    const _l0 = class _l0 {
      static add(Q) {
        let J = Symbol(), Z = [];
        return Object.entries(Q).forEach(([K, $]) => {
          if ($ && K in this._callbacks)
            this._callbacks[K].set(J, $), Z.push(() => this._callbacks[K].delete(J));
        }), () => Z.forEach((K) => K());
      }
      static handleMove(Q) {
        if (__privateSet(this, _Z4, Q, Z_set), __privateSet(this, _K3, Q, K_set), this.down)
          document.body.classList.add("mouse-dragging");
      }
    };
    _J5 = new WeakMap();
    _Q4 = new WeakSet();
    Q_fn2 = function() {
      if (__privateSet(this, _$3, { x: this.x, y: this.y }, $_set), __privateSet(this, _H3, { x: this.sx, y: this.sy }, H_set), !this.down)
        document.body.classList.remove("mouse-dragging");
    };
    _Z4 = new WeakSet();
    Z_set = function({ clientX: Q, clientY: J }) {
      this.x = Q, this.y = J;
    };
    _K3 = new WeakSet();
    K_set = function({ clientX: Q, clientY: J }) {
      this.sx = Q / J9.width * 2 - 1, this.sy = -(J / J9.height) * 2 + 1;
    };
    _H3 = new WeakSet();
    H_set = function({ x: Q, y: J }) {
      this.sex = c0.dampFunc(this.sex, Q, c0.damp), this.sey = c0.dampFunc(this.sey, J, c0.damp);
    };
    _$3 = new WeakSet();
    $_set = function({ x: Q, y: J }) {
      if (this.ex[0] = c0.dampFunc(this.ex[0], Q, c0.damp), this.ey[0] = c0.dampFunc(this.ey[0], J, c0.damp), this.down)
        this.ex[1] = c0.dampFunc(
          this.ex[1],
          Q,
          c0.damp * c0.dampDecay * 0.2
        ), this.ey[1] = c0.dampFunc(
          this.ey[1],
          J,
          c0.damp * c0.dampDecay * 0.2
        );
      else
        this.ex[1] = c0.dampFunc(this.ex[1], Q, c0.damp * c0.dampDecay), this.ey[1] = c0.dampFunc(this.ey[1], J, c0.damp * c0.dampDecay);
    };
    __privateAdd(_l0, _Q4);
    __privateAdd(_l0, _Z4);
    __privateAdd(_l0, _K3);
    __privateAdd(_l0, _H3);
    __privateAdd(_l0, _$3);
    __publicField(_l0, "_callbacks", { enter: /* @__PURE__ */ new Map(), leave: /* @__PURE__ */ new Map(), blur: /* @__PURE__ */ new Map() });
    __privateAdd(_l0, _J5, _9.add(__privateMethod(_l0, _Q4, Q_fn2).bind(_l0)));
    c0.events.forEach(({ name: Q, handler: J }) => {
      document.addEventListener(Q, J(_l0));
    }), document.addEventListener("visibilitychange", () => {
      if (document.hidden)
        _l0.in = false;
      else
        _l0.in = true;
    });
    __publicField(_l0, "in", true);
    __publicField(_l0, "down", false);
    __publicField(_l0, "x", window.innerWidth / 2);
    __publicField(_l0, "y", window.innerHeight / 2);
    __publicField(_l0, "ex", [0, 0]);
    __publicField(_l0, "ey", [0, 0]);
    __publicField(_l0, "sx", 0);
    __publicField(_l0, "sy", 0);
    __publicField(_l0, "sex", 0);
    __publicField(_l0, "sey", 0);
    let l0 = _l0;
    O0();
    function A6(Q, J) {
      let Z = {
        moveThreshold: parseFloat(J.threshold || "80"),
        revealDuration: 0.5,
        hideDuration: 0.5,
        hideDelay: 0.45,
        revealEase: "power2.out",
        hideEase: "power3.out",
        scaleEase: "power2.out",
        fadeInEase: "power2.out",
        clipPathStart: "inset(50% 50%)",
        clipPathVisible: "inset(0% 0%)",
        clipPathEnd: "inset(45% 45%)",
        imageScaleStart: 1.6,
        imageScaleEnd: 1,
        mouseLerpFactor: 0.1,
        containerFadeInDuration: 0.5,
        imageObjectFit: "cover",
        enableDebugLogs: false,
        baseZIndex: 1,
        imageWidth: "100%",
        imageHeight: "100%",
        minItems: 14,
        enablePulse: true,
        pulseInterval: 300,
        pulseCount: 3,
        autoPulseDelay: 2e3,
        scrollPulseDelay: 1e3
      }, K = { x: 0, y: 0 }, $ = false, H = 0, G = Z.baseZIndex, q = null, B = null, W = false, U = false, X = null, z = null, L = false, R = Q.querySelector('[bts-trail="image-list"]'), Y = Array.from(Q.querySelectorAll('[bts-trail="image-item"]')), N = [], V = () => {
        let P = Q.getBoundingClientRect();
        if (P.width === 0 || P.height === 0)
          return false;
        return l0.x >= P.left && l0.x <= P.right && l0.y >= P.top && l0.y <= P.bottom;
      }, F = (P, E, x) => {
        return P + (E - P) * x;
      }, j = (P, E) => {
        return Math.sqrt(Math.pow(P.x - E.x, 2) + Math.pow(P.y - E.y, 2));
      }, D = () => {
        let P = Q.getBoundingClientRect(), E = 50, x = Math.random() * (P.width - 100) + 50, _ = Math.random() * (P.height - 100) + 50;
        return { x, y: _ };
      }, M = () => {
        if (z)
          z.timeouts.forEach((P) => clearTimeout(P)), z = null;
      }, O = () => {
        if (!Z.enablePulse || !$ || U)
          return;
        M(), z = { timeouts: [] };
        let P = 0, E = () => {
          if (P >= Z.pulseCount || !$ || U) {
            z = null;
            return;
          }
          let x = D();
          if (T(x.x, x.y), P++, P < Z.pulseCount && !U) {
            let _ = setTimeout(E, Z.pulseInterval);
            z?.timeouts.push(_);
          } else {
            if (!U)
              q = setTimeout(O, Z.autoPulseDelay);
            z = null;
          }
        };
        E();
      }, A = () => {
        if (!Z.enablePulse || W || U || L)
          return;
        W = true, M(), z = { timeouts: [] };
        let P = 0, E = () => {
          if (P >= Z.pulseCount || U) {
            z = null;
            return;
          }
          let x = D();
          if (T(x.x, x.y), P++, P < Z.pulseCount && !U) {
            let _ = setTimeout(E, Z.pulseInterval);
            z?.timeouts.push(_);
          } else
            z = null;
        };
        B = setTimeout(E, Z.scrollPulseDelay);
      }, k = () => {
        let P = U;
        if (U = true, !L) {
          if (L = true, Z.enableDebugLogs)
            console.log(
              "\u{1F393} User discovered interaction - disabling all future pulses"
            );
          if (M(), q)
            clearTimeout(q), q = null;
          if (B)
            clearTimeout(B), B = null;
          return;
        }
        if (X)
          clearTimeout(X);
        if (!P) {
          if (M(), q)
            clearTimeout(q), q = null;
          if (Z.enableDebugLogs)
            console.log("\u23F8\uFE0F User interacting - pausing pulse sequences");
        }
        X = setTimeout(() => {
          if (U = false, Z.enableDebugLogs)
            console.log("\u25B6\uFE0F User stopped interacting - resuming auto-pulse");
          if ($)
            q = setTimeout(O, Z.autoPulseDelay * 0.5);
        }, 1500);
      }, w = (P) => {
        if (P.length >= Z.minItems)
          return P;
        let E = [], x = 0;
        for (let _ = 0; _ < Z.minItems; _++) {
          let C = P[x].cloneNode(true);
          C.setAttribute("bts-trail", "image-item"), C.setAttribute("data-duplicated", "true"), E.push(C), x = (x + 1) % P.length;
        }
        if (Z.enableDebugLogs)
          console.log(
            `\u{1F504} Duplicated ${P.length} items to reach minimum of ${Z.minItems} items`
          );
        return E;
      }, S = () => {
        return document.body.classList.contains("menu-open");
      }, h = _9.add(() => {
        if (S())
          return;
        let P = $;
        if ($ = V(), $ !== P && Z.enableDebugLogs)
          console.log($ ? "\u2705 Mouse ENTERED module" : "\u274C Mouse LEFT module");
        let E = { x: l0.x, y: l0.y };
        if (j(E, K) > Z.moveThreshold && $) {
          if (Z.enableDebugLogs)
            console.log(
              `\u{1F3AF} Triggering image at Mouse.x: ${l0.x}, Mouse.y: ${l0.y}`
            );
          f(), K.x = l0.x, K.y = l0.y, k();
        }
        if ($ !== P)
          if ($) {
            if (!U)
              q = setTimeout(O, Z.autoPulseDelay);
          } else {
            if (q)
              clearTimeout(q), q = null;
            if (M(), U = false, X)
              clearTimeout(X), X = null;
          }
      }), I = () => {
        Y.forEach((P) => {
          let E = P.querySelector('[bts-trail="image"]');
          if (!E)
            return;
          y.set(P, {
            position: "absolute",
            top: 0,
            left: 0,
            opacity: 0,
            clipPath: Z.clipPathStart,
            zIndex: Z.baseZIndex
          }), y.set(E, {
            width: Z.imageWidth,
            height: Z.imageHeight,
            objectFit: Z.imageObjectFit,
            scale: Z.imageScaleStart
          }), N.push({ element: P, image: E, isAnimating: false });
        });
      }, T = (P, E) => {
        H = (H + 1) % N.length, G = Z.baseZIndex + H;
        let x = N[H];
        if (!x)
          return;
        y.killTweensOf([x.element, x.image]);
        let _ = x.element.getBoundingClientRect(), g = P - _.width / 2, C = E - _.height / 2;
        if (Z.enableDebugLogs)
          console.log(
            `\u{1F4CD} Positioning image at x: ${g}, y: ${C} (mouseX: ${P}, mouseY: ${E})`
          );
        let m = y.timeline();
        m.fromTo(
          x.element,
          { opacity: 1, clipPath: Z.clipPathStart, zIndex: G, x: g, y: C },
          {
            duration: Z.revealDuration,
            ease: Z.revealEase,
            clipPath: Z.clipPathVisible,
            x: g,
            y: C
          },
          0
        ), m.fromTo(
          x.image,
          { scale: Z.imageScaleStart },
          {
            duration: Z.revealDuration,
            ease: Z.scaleEase,
            scale: Z.imageScaleEnd
          },
          0
        ), m.to(
          x.element,
          {
            duration: Z.hideDuration,
            ease: Z.hideEase,
            opacity: 0,
            clipPath: Z.clipPathEnd
          },
          Z.hideDelay
        );
      }, f = () => {
        let P = Q.getBoundingClientRect(), E = l0.x - P.left, x = l0.y - P.top;
        T(E, x);
      };
      K0(() => {
        if (!R || Y.length === 0) {
          console.warn("BTS Trail: Missing required elements");
          return;
        }
        let P = w(Y);
        if (P.length > Y.length) {
          let x = [...Y];
          if (x.forEach((_) => _.remove()), P.forEach((_) => {
            R.appendChild(_);
          }), Y.length = 0, P.forEach((_) => Y.push(_)), Z.enableDebugLogs)
            console.log(
              `\u2705 Successfully replaced ${x.length} original items with ${P.length} items`
            );
        }
        if (Y.map((x) => {
          return x.querySelector('[bts-trail="image"]')?.src;
        }).filter(Boolean).length > 0)
          D6(R);
        if (I(), Z.enableDebugLogs)
          console.log(
            `\u{1F4CA} BTS Trail initialized with ${Y.length} items`
          );
        if (y.set(R, {
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0
        }), y.to(R, {
          opacity: 1,
          duration: Z.containerFadeInDuration,
          ease: Z.fadeInEase
        }), K.x = l0.x, K.y = l0.y, kJ(Q, {
          threshold: 0.3,
          autoStart: true,
          callback: ({ isIn: x }) => {
            if (x && !W && !L) {
              if (Z.enableDebugLogs)
                console.log(
                  "\u{1F393} Section in view - starting educational pulse sequence"
                );
              A();
            }
          }
        }), Z.enableDebugLogs)
          console.log(
            `\u{1F680} BTS Trail initialized with Mouse.x: ${l0.x}, Mouse.y: ${l0.y}`
          );
      }), G0(() => {
        if (h(), q)
          clearTimeout(q), q = null;
        if (B)
          clearTimeout(B), B = null;
        if (X)
          clearTimeout(X), X = null;
        if (M(), N.forEach((P) => {
          y.killTweensOf([P.element, P.image]);
        }), R)
          y.killTweensOf(R);
      });
    }
    var y7 = {};
    W0(y7, { default: () => C6 });
    O0();
    function C6(Q, J) {
      let Z = Q.querySelectorAll("[contact-page=intro-text] .line"), K = Q.querySelector("[contact-page=intro-line]"), $ = Q.querySelectorAll("[contact-page=intro-icon]"), H = Q.querySelectorAll("[contact-page=intro-sub] .word"), G = Q.querySelectorAll("[contact-page=form-field]"), q = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let B = y.timeline();
        B.from(
          Z,
          { y: "100%", stagger: 0.08, ease: "expo.out", duration: 1.8 },
          q
        ), B.from(
          K,
          { scaleX: 0, ease: "expo.out", duration: 2.6, stagger: 0.08 },
          "<"
        ), B.from(
          H,
          { y: "110%", ease: "expo.out", duration: 1.6, stagger: 0.05 },
          "<"
        ), B.from(
          $,
          { rotate: 270, scale: 0, ease: "expo.out", duration: 1.4 },
          "<=0.4"
        ), B.from(
          G,
          {
            y: "100%",
            opacity: 0,
            ease: "expo.out",
            duration: 1.4,
            stagger: 0.1
          },
          "<=0.2"
        );
      });
    }
    var _7 = {};
    W0(_7, { default: () => k6 });
    O0();
    function k6(Q, J) {
      K0(async () => {
        let Z = Q.querySelector('[data-cursor="circle"]'), K = Q.querySelector('[data-cursor="circle-svg"]'), $ = Q.querySelector('[data-cursor="background"]'), H = Q.querySelector('[data-cursor="progress"]'), G = Q.querySelector('[data-cursor="icon"]'), q = Q.querySelector('[data-cursor="icon-morph"]'), B = Q.querySelector('[data-cursor-svg="morph"]'), W = Q.querySelector('[data-cursor="box"]'), U = Q.querySelector('[data-cursor-svg="dot"]'), X = Q.querySelector('[data-cursor-svg="left-arrow"]'), z = Q.querySelector('[data-cursor-svg="right-arrow"]'), L = Q.querySelector('[data-cursor-svg="play"]'), R = Q.querySelector('[data-cursor-svg="pause"]'), Y = window.innerWidth / 2, N = window.innerHeight / 2, V = G ? G.offsetWidth / 2 : 0, F = G ? G.offsetHeight / 2 : 0, j = W ? W.offsetWidth / 2 : 0, D = W ? W.offsetHeight / 2 : 0;
        y.registerPlugin(EJ);
        let M = null, O = "default", A = 0.5, k = "expo.out", w = {}, S = {
          default: "auto",
          play: "auto",
          pause: "auto",
          next: "auto",
          prev: "auto"
        }, h = {};
        (() => {
          Object.entries({
            default: U,
            play: L,
            pause: R,
            next: z,
            prev: X
          }).forEach(([Q0, j0]) => {
            if (j0) {
              let M0 = j0.querySelector("path");
              if (M0) {
                let u = M0.getAttribute("d");
                if (u)
                  w[Q0] = u;
              }
            }
          });
        })();
        let T = (b, Q0 = A) => {
          if (!B || !w[b] || O === b)
            return;
          if (M)
            M.kill();
          let j0 = B.querySelector("path");
          if (!j0) {
            console.warn("No path element found in cursor morph SVG");
            return;
          }
          O = b;
          let M0 = { shape: w[b], type: "rotational", shapeIndex: S[b] };
          if (h[b])
            M0.precompile = h[b];
          M = y.to(j0, {
            morphSVG: M0,
            duration: Q0,
            ease: k,
            overwrite: true,
            onComplete: () => {
              M = null;
            }
          });
        }, f = (b = A) => {
          T("default", b);
        }, P = 0, E = 0, x = 0, _ = 0, g = 0, C = 0, m = 0.15, l = 0.08, e = 0.05, s = true, a = false, J0 = () => {
          if (!a)
            a = true, s = false;
        };
        document.addEventListener("mousemove", J0);
        let N0 = null, D0 = "view", i = (b) => {
          let Q0 = s ? Y : l0.x, j0 = s ? N : l0.y;
          if (P += (Q0 - P) * m, E += (j0 - E) * m, x += (Q0 - x) * l, _ += (j0 - _) * l, g += (Q0 - g) * e, C += (j0 - C) * e, s) {
            if (Math.sqrt(Math.pow(x - Y, 2) + Math.pow(_ - N, 2)) < 1)
              s = false;
          }
          if (Z)
            Z.style.left = x - V + "px", Z.style.top = _ - F + "px";
          if (G)
            G.style.left = P - V + "px", G.style.top = E - F + "px";
          if (W) {
            let M0 = W.querySelector("p");
            if (M0)
              M0.textContent = D0;
            W.style.left = g + j + "px", W.style.top = C - D * 4 + "px";
          }
        }, v = [], o = (b, Q0, j0) => {
          b.addEventListener(Q0, j0), v.push({ element: b, type: Q0, handler: j0 });
        };
        (() => {
          let b = (j0) => {
            let M0 = j0.target;
            if (!(M0 instanceof Element))
              return;
            let u = M0.closest(
              "[data-play-cursor],[data-pause-cursor],[data-next-cursor],[data-prev-cursor]"
            );
            if (!u)
              return;
            if (u.hasAttribute("data-play-cursor"))
              T("play");
            else if (u.hasAttribute("data-pause-cursor"))
              T("pause");
            else if (u.hasAttribute("data-next-cursor"))
              T("next");
            else if (u.hasAttribute("data-prev-cursor"))
              T("prev");
          }, Q0 = (j0) => {
            let M0 = j0.target;
            if (!(M0 instanceof Element))
              return;
            let u = M0.closest(
              "[data-play-cursor],[data-pause-cursor],[data-next-cursor],[data-prev-cursor]"
            );
            if (!u)
              return;
            if (u.hasAttribute("data-play-cursor") || u.hasAttribute("data-pause-cursor") || u.hasAttribute("data-next-cursor") || u.hasAttribute("data-prev-cursor"))
              f();
          };
          document.addEventListener("mouseenter", b, true), document.addEventListener("mouseleave", Q0, true), v.push(
            { element: document, type: "mouseenter", handler: b },
            { element: document, type: "mouseleave", handler: Q0 }
          );
        })(), (() => {
          let b = (j0) => {
            let M0 = j0.target;
            if (!(M0 instanceof Element))
              return;
            let u = M0.closest("[data-cursor-view]");
            if (u)
              N0 = u, D0 = u.getAttribute("data-cursor-view") || "PLAY";
          }, Q0 = (j0) => {
            let M0 = j0.target;
            if (!(M0 instanceof Element))
              return;
            if (M0.closest("[data-cursor-view]"))
              setTimeout(() => {
                N0 = null, D0 = "PLAY";
              }, 100);
          };
          document.addEventListener("mouseenter", b, true), document.addEventListener("mouseleave", Q0, true), v.push(
            { element: document, type: "mouseenter", handler: b },
            { element: document, type: "mouseleave", handler: Q0 }
          );
        })();
        let t = _9.add(i), o0 = () => {
        }, y0 = J9.add(o0);
        G0(() => {
          if (t(), y0(), document.removeEventListener("mousemove", J0), v.forEach(({ element: b, type: Q0, handler: j0 }) => {
            if (Q0 === "mouseenter" || Q0 === "mouseleave")
              b.removeEventListener(Q0, j0, true);
            else
              b.removeEventListener(Q0, j0);
          }), M)
            M.kill();
        });
      });
    }
    var I6 = {};
    var v7 = {};
    W0(v7, { default: () => P6 });
    O0();
    function P6(Q) {
      K0(() => {
        let J = document.querySelector(".footer_sticky");
        y.fromTo(
          Q,
          { yPercent: 30 },
          {
            yPercent: -1,
            ease: "none",
            duration: 1,
            scrollTrigger: {
              trigger: J,
              start: "bottom bottom",
              end: "bottom top",
              scrub: 0,
              markers: false
            }
          }
        );
      }), G0(() => {
        y.killTweensOf(Q);
      });
    }
    var u7 = {};
    W0(u7, { default: () => T6 });
    function w6() {
      let Q = window.Webflow || [];
      if (Q.length > 0)
        Q.forEach((J) => {
          J.destroy(), J.ready();
        });
      console.log(Q);
    }
    function T6(Q, J) {
      console.log("form", Q), K0(() => {
        w6();
      });
    }
    var g7 = {};
    W0(g7, { default: () => S6 });
    O0();
    function S6(Q, J) {
      let Z = Q.querySelectorAll("[home-page=intro-title] .char"), K = Q.querySelectorAll("[home-page=intro-sub] .char"), $ = Q.querySelector("[video-cycle=video-contain]"), H = Q.querySelector("[video-cycle=control-component]"), G = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let q = y.timeline();
        q.from(
          $,
          {
            scale: 1.3,
            filter: "grayscale(100%) blur(10px)",
            rotate: 4,
            ease: "expo.out",
            duration: 2
          },
          G
        ), q.from(
          Z,
          {
            y: "110%",
            rotateX: -30,
            stagger: 0.03,
            ease: "expo.out",
            duration: 1.6
          },
          "<"
        ), q.from(
          K,
          { y: "110%", ease: "expo.out", duration: 1.2, stagger: 0.02 },
          "<=0.2"
        ), q.to(
          H,
          { y: "0%", opacity: 1, ease: "expo.out", duration: 1.2 },
          "<=0.3"
        );
      });
    }
    var d7 = {};
    W0(d7, { default: () => b6 });
    function b6(Q, J) {
      let Z, K = null;
      K0(() => {
        let $ = Q.querySelector("[logo-marquee='move']"), H = 0.25, G = Number(J.marqueeSpeed), q = Number.isFinite(G) ? Math.abs(G) : 0.25, B = (J.marqueeDirection || "rtl").toLowerCase(), U = ["ltr", "left", "left-to-right", "l2r", "forward"].includes(B) ? 1 : -1, X = false;
        Z = new yZ($, {
          infinite: true,
          snap: false,
          onUpdate: ({ speed: F }) => {
            if (X) {
              if (Math.abs(F) > 5e-4)
                U = F > 0 ? 1 : -1;
            }
          }
        });
        let z = () => {
          X = true;
        }, L = () => {
          X = false;
        };
        $.addEventListener("pointerdown", z, { passive: true }), window.addEventListener("pointerup", L, { passive: true }), window.addEventListener("pointercancel", L, { passive: true });
        let R = false, Y = false, N = () => {
          if (document.visibilityState === "hidden")
            R = true;
          else if (R) {
            if (R = false, Y = true, Z) {
              let F = Z.current;
              Z.current = F, Z.target = F;
            }
          }
        };
        document.addEventListener("visibilitychange", N);
        function V() {
          if (Y) {
            Z.update(), Y = false, requestAnimationFrame(V);
            return;
          }
          let F = Math.min(Z.deltaTime, 0.016666666666666666);
          Z.target += U * q * F, Z.update(), requestAnimationFrame(V);
        }
        V(), K = () => {
          $.removeEventListener("pointerdown", z), window.removeEventListener("pointerup", L), window.removeEventListener("pointercancel", L), document.removeEventListener("visibilitychange", N);
        };
      }), G0(() => {
        if (K)
          K();
        if (Z)
          Z.destroy();
      });
    }
    var m7 = {};
    W0(m7, { default: () => x6 });
    function UX() {
      return new Promise((Q) => {
        if (document.fonts && document.fonts.ready)
          document.fonts.ready.then(() => {
            Q();
          });
        else
          setTimeout(() => {
            Q();
          }, 100);
      });
    }
    async function XQ(Q) {
      await UX();
      let { SplitText: J } = await Promise.resolve().then(() => (O0(), h5));
      return Promise.all(Q.map(({ element: Z, options: K }) => J.create(Z, K)));
    }
    O0();
    function x6(Q, J) {
      let Z = null, K = null, $ = null, H = null, G = false, q = false, B = null, W = 0.03, U = 1, X = -110, z = 110, L = 0, R = -35, Y = 35, N = 0, V = () => {
        if (B)
          clearTimeout(B), B = null;
        if (G)
          return;
        if (G = true, Z && K)
          K.kill(), K = D(), Z.play(0);
      }, F = () => {
        if (!G)
          return;
        B = setTimeout(() => {
          if (G = false, Z && K)
            Z.kill(), Z = j(), K.play(0);
        }, 50);
      }, j = () => {
        if (!$ || !H)
          return null;
        return y.timeline({ paused: true }).to(H.chars, {
          duration: U,
          ease: "expo.out",
          yPercent: X,
          rotateX: Y,
          stagger: W
        }).to(
          $.chars,
          {
            duration: U,
            ease: "expo.out",
            yPercent: L,
            rotateX: N,
            stagger: W
          },
          "<"
        );
      }, D = () => {
        if (!$ || !H)
          return null;
        return y.timeline({ paused: true }).to(H.chars, {
          duration: U,
          ease: "expo.out",
          yPercent: L,
          rotateX: N,
          stagger: W
        }).to(
          $.chars,
          {
            duration: U,
            ease: "expo.out",
            yPercent: z,
            rotateX: R,
            stagger: W
          },
          "<"
        );
      };
      K0(async () => {
        let M = Q.querySelector("[menu-link='text-ab'] > p"), O = Q.querySelector("[menu-link='text-rel'] > p");
        if (!M || !O)
          return;
        let [A, k] = await XQ([
          { element: M, options: { type: "chars", charClass: "char++" } },
          { element: O, options: { type: "chars", charClass: "char++" } }
        ]);
        $ = A, H = k, y.set($.chars, { yPercent: z, rotateX: R, willChange: "transform" }), y.set(H.chars, { yPercent: L, rotateX: N, willChange: "transform" }), Z = j(), K = D(), Q.addEventListener("mouseenter", V), Q.addEventListener("mouseleave", F);
      }), G0(() => {
        if (Q.removeEventListener("mouseenter", V), Q.removeEventListener("mouseleave", F), B)
          clearTimeout(B), B = null;
        if (Z)
          Z.kill(), Z = null;
        if (K)
          K.kill(), K = null;
        if ($?.revert)
          $.revert();
        if (H?.revert)
          H.revert();
        $ = null, H = null;
      }), w0(async () => {
      }), fZ(async () => {
      });
    }
    var p7 = {};
    W0(p7, { default: () => h6 });
    O0();
    class f6 {
      constructor() {
        __publicField(this, "closeCallback", null);
        __publicField(this, "isMenuOpen", false);
      }
      register(Q, J) {
        return this.closeCallback = Q, () => {
          if (this.closeCallback === Q)
            this.closeCallback = null;
        };
      }
      closeMenu() {
        if (this.closeCallback)
          this.closeCallback();
      }
      get hasMenu() {
        return this.closeCallback !== null;
      }
    }
    var zQ = new f6();
    function h6(Q, J) {
      K0(() => {
        let Z = Q.querySelector("[menu=overlay]"), K = Q.querySelector("[menu=slide]"), $ = Q.querySelectorAll("[data-module=menu-link]"), H = Q.querySelector("[menu=line]"), G = Q.querySelectorAll("[menu=social-link]"), q = document.querySelector("[menu=trigger]"), B = q.querySelector("p"), W = false, U = null, X = null, z = 0, L = 110;
        y.set(Q, { visibility: "hidden", pointerEvents: "none" }), y.set(Z, { opacity: 0 }), y.set(K, { clipPath: "inset(0% 0% 0% 100%)" }), y.set($, { yPercent: L }), y.set(G, { yPercent: L }), y.set(H, { scaleY: 0, opacity: 0, transformOrigin: "top" });
        let R = () => {
          if (W)
            return;
          if (W = true, document.body.classList.add("menu-open"), z0.stop(), U)
            U.kill();
          let O = y.timeline({ paused: true });
          if (U = O, O.to(Q, {
            visibility: "visible",
            pointerEvents: "auto",
            duration: 0.1
          }), O.to(Z, { duration: 1, opacity: 1, ease: "expo.out" }, "<"), O.to(
            K,
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.out" },
            "<"
          ), O.to(
            $,
            { duration: 1, ease: "expo.out", yPercent: z, stagger: 0.05 },
            "-=0.9"
          ), O.to(
            G,
            { duration: 0.9, ease: "expo.out", yPercent: z, stagger: 0.025 },
            "-=0.9"
          ), O.to(
            H,
            {
              scaleY: 1,
              opacity: 1,
              transformOrigin: "top",
              ease: "expo.out",
              duration: 1
            },
            "-=1.2"
          ), O.play(), B)
            y.to(B, {
              duration: 0.5,
              ease: "none",
              text: { value: "CLOSE", padSpace: true, type: "diff" },
              delay: 0.2
            });
        }, Y = () => {
          if (!W)
            return;
          if (W = false, z0.start(), U)
            U.kill();
          let O = y.timeline({ paused: true });
          if (U = O, O.to(G, {
            duration: 0.6,
            ease: "expo.out",
            yPercent: L,
            stagger: -0.02
          }), O.to(
            H,
            {
              scaleY: 0,
              ease: "expo.out",
              transformOrigin: "bottom",
              duration: 0.6
            },
            "<"
          ), O.to(
            $,
            { duration: 0.7, ease: "expo.out", yPercent: L, stagger: 0.03 },
            "<"
          ), O.to(
            K,
            {
              clipPath: "inset(0% 0% 0% 100%)",
              duration: 0.6,
              ease: "expo.out"
            },
            "<"
          ), O.to(
            Z,
            {
              duration: 0.8,
              opacity: 0,
              ease: "expo.out",
              onComplete: () => {
                y.to(Q, {
                  visibility: "hidden",
                  pointerEvents: "none",
                  duration: 0.1
                }), document.body.classList.remove("menu-open"), U = null;
              }
            },
            "<"
          ), O.play(), B)
            y.to(B, {
              duration: 0.5,
              ease: "none",
              text: { value: "MENU", padSpace: true, type: "diff" },
              delay: 0.1
            });
        };
        X = zQ.register(Y, () => W);
        let N = () => {
          if (W)
            Y();
          else
            R();
        }, V = (O) => {
          O.preventDefault(), N();
        }, F = (O) => {
          if (O.target === Z)
            O.preventDefault(), O.stopPropagation(), Y();
        }, j = (O) => {
          let A = Q.querySelector("[menu=slide]");
          if (A && !A.contains(O.target))
            Y();
        }, D = (O) => {
          if (O.key === "Escape" && W)
            Y();
        };
        q.addEventListener("click", V), Z.addEventListener("click", F), Q.addEventListener("click", j), document.addEventListener("keydown", D);
        let M = () => {
          if (q.removeEventListener("click", V), Z.removeEventListener("click", F), Q.removeEventListener("click", j), document.removeEventListener("keydown", D), X)
            X(), X = null;
          if (U)
            U.kill(), U = null;
        };
        Q._menuCleanup = M;
      }), G0(() => {
        console.log("menu destroyed");
        let Z = Q._menuCleanup;
        if (Z)
          Z();
      }), w0(async () => {
        console.log("menu page in");
      }), fZ(async () => {
        console.log("menu page out");
      });
    }
    var c7 = {};
    W0(c7, { default: () => y6 });
    function y6(Q, J) {
    }
    var l7 = {};
    W0(l7, { default: () => _6 });
    function _6(Q, J) {
    }
    var o7 = {};
    W0(o7, { default: () => v6 });
    function v6(Q) {
      m1.on("PAGE", (J) => {
        console.log("page changed");
      });
    }
    var n7 = {};
    W0(n7, {
      unfreezeParallax: () => s7,
      freezeParallax: () => i7,
      default: () => u6
    });
    O0();
    var _Z = [];
    function u6(Q) {
      let J = null;
      K0(() => {
        let Z = Q.getAttribute("data-parallax");
        if (!Z)
          return;
        let K = XX(Z), $ = Q.getAttribute("data-parallax-hero") === "true";
        y.set(Q, { willChange: "transform, opacity, clip-path" });
        let H = {}, G = {
          trigger: Q,
          start: K.start || "top bottom",
          end: K.end || "bottom top",
          scrub: true,
          markers: false
        }, q = Q.getBoundingClientRect(), B = window.innerHeight, W = window.innerWidth, U = B + q.height, X = W + q.width;
        if (K.x !== void 0)
          if (typeof K.x === "string" && K.x.endsWith("%"))
            H.x = K.x;
          else if ($)
            H.x = K.x;
          else
            H.x = K.x * X;
        if (K.y !== void 0)
          if (typeof K.y === "string" && K.y.endsWith("%"))
            H.y = K.y;
          else if ($)
            H.y = K.y;
          else
            H.y = K.y * U;
        if (K.scale !== void 0)
          H.scale = `+=${K.scale}`;
        if (K.rotate !== void 0)
          H.rotation = K.rotate;
        if (K.opacity !== void 0)
          H.opacity = `+=${K.opacity}`;
        if (K.clip !== void 0 || K.clipTop !== void 0 || K.clipRight !== void 0 || K.clipBottom !== void 0 || K.clipLeft !== void 0 || K.clipFromInitial)
          if (K.clipFromInitial) {
            let L = getComputedStyle(Q).clipPath;
            if (L && L !== "none") {
              let R = L, Y = L.match(/inset\(([^)]+)\)/i);
              if (Y) {
                let N = Y[1].trim().split(/\s+/);
                if (N.length === 3)
                  R = `inset(${N[0]} ${N[1]} ${N[2]} ${N[1]})`;
                else if (N.length === 2)
                  R = `inset(${N[0]} ${N[1]} ${N[0]} ${N[1]})`;
                else if (N.length === 1)
                  R = `inset(${N[0]} ${N[0]} ${N[0]} ${N[0]})`;
              }
              if (K.bounds) {
                let [N, V] = K.bounds;
                G.start = `top+=${N * 100}% bottom`, G.end = `bottom-=${(1 - V) * 100}% top`;
              }
              if ($)
                G.start = "top top", G.end = "bottom top";
              J = y.fromTo(
                Q,
                { clipPath: R, ...H },
                { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: G }
              ), _Z.push(J);
              return;
            }
          } else {
            let z = K.clipTop ?? K.clip ?? 0, L = K.clipRight ?? K.clip ?? 0, R = K.clipBottom ?? K.clip ?? 0, Y = K.clipLeft ?? K.clip ?? 0;
            H.clipPath = `inset(${z}% ${L}% ${R}% ${Y}%)`;
          }
        if (K.bounds) {
          let [z, L] = K.bounds;
          G.start = `top+=${z * 100}% bottom`, G.end = `bottom-=${(1 - L) * 100}% top`;
        }
        if ($)
          G.start = "top top", G.end = "bottom top";
        J = y.to(Q, { ...H, ease: "none", scrollTrigger: G }), _Z.push(J);
      }), G0(() => {
        if (J) {
          J.kill();
          let Z = _Z.indexOf(J);
          if (Z > -1)
            _Z.splice(Z, 1);
        }
        Q.style.willChange = "";
      });
    }
    function i7() {
      _Z.forEach((Q) => {
        if (Q.scrollTrigger)
          Q.scrollTrigger.disable(false);
      });
    }
    function s7() {
      _Z.forEach((Q) => {
        if (Q.scrollTrigger)
          Q.scrollTrigger.enable(false);
      });
    }
    function XX(Q) {
      let J = {};
      if (/^-?\d*\.?\d+$/.test(Q.trim()))
        return J.y = parseFloat(Q.trim()), J;
      return Q.split(",").map((K) => K.trim()).forEach((K) => {
        let [$, H] = K.split(":").map((q) => q.trim()), G = parseFloat(H);
        switch ($.toLowerCase()) {
          case "x":
            if (H.endsWith("%"))
              J.x = H;
            else if (!isNaN(G))
              J.x = G;
            break;
          case "y":
            if (H.endsWith("%"))
              J.y = H;
            else if (!isNaN(G))
              J.y = G;
            break;
          case "scale":
            if (!isNaN(G))
              J.scale = G;
            break;
          case "rotate":
            if (!isNaN(G))
              J.rotate = G;
            break;
          case "opacity":
            if (!isNaN(G))
              J.opacity = G;
            break;
          case "clip":
            if (!isNaN(G))
              J.clip = G;
            break;
          case "cliptop":
          case "clip-top":
            if (!isNaN(G))
              J.clipTop = G;
            break;
          case "clipright":
          case "clip-right":
            if (!isNaN(G))
              J.clipRight = G;
            break;
          case "clipbottom":
          case "clip-bottom":
            if (!isNaN(G))
              J.clipBottom = G;
            break;
          case "clipleft":
          case "clip-left":
            if (!isNaN(G))
              J.clipLeft = G;
            break;
          case "clipfrominitial":
          case "clip-from-initial":
            J.clipFromInitial = H === "true";
            break;
          case "start":
            J.start = H;
            break;
          case "end":
            J.end = H;
            break;
          case "bounds": {
            let q = H.split("-").map((B) => parseFloat(B.trim()));
            if (q.length === 2 && !isNaN(q[0]) && !isNaN(q[1]))
              J.bounds = [q[0], q[1]];
            break;
          }
        }
      }), J;
    }
    var r7 = {};
    W0(r7, { default: () => g6 });
    O0();
    function g6(Q) {
      console.log("parallax-observer initialized on:", Q);
      let J = null, Z = false;
      K0(() => {
        let K = Q.getAttribute("data-parallax");
        if (!K) {
          console.warn("No data-parallax attribute found on element:", Q);
          return;
        }
        let $ = zX(K);
        console.log("Parsed parallax config:", $), Q.style.willChange = "transform, opacity";
        let H = {
          y: $.y ? $.y * -50 : 0,
          x: $.x ? $.x * -50 : 0,
          scale: $.scale ? 1 - Math.abs($.scale) * 0.2 : 1,
          rotation: $.rotate ? $.rotate * -0.5 : 0,
          opacity: $.opacity !== void 0 ? Math.max(0, 1 + $.opacity) : 1
        };
        if (console.log("Setting initial GSAP state:", H), y.set(Q, H), J = kJ(Q, {
          threshold: 0.1,
          rootMargin: "-10%",
          autoStart: true,
          callback: ({ isIn: G }) => {
            if (console.log("Observer callback - isIn:", G, "isAnimated:", Z), G && !Z)
              console.log("Animating IN"), y.to(Q, {
                y: 0,
                x: 0,
                scale: 1,
                rotation: 0,
                opacity: 1,
                duration: $.duration || 1.2,
                ease: $.ease || "power2.out",
                delay: $.stagger ? Math.random() * $.stagger : 0
              }), Z = true;
            else if (!G && Z)
              console.log("Animating OUT"), y.to(Q, {
                y: $.y ? $.y * 30 : 0,
                x: $.x ? $.x * 30 : 0,
                scale: $.scale ? 1 + $.scale * 0.1 : 1,
                rotation: $.rotate ? $.rotate * 0.3 : 0,
                opacity: $.opacity !== void 0 ? Math.max(0, 1 - Math.abs($.opacity) * 0.5) : 0.7,
                duration: $.duration ? $.duration * 0.6 : 0.8,
                ease: "power2.inOut"
              }), Z = false;
          }
        }), J && !J.inView)
          J.start();
      }), G0(() => {
        if (J)
          J.destroy();
        Q.style.willChange = "", y.set(Q, { clearProps: "all" });
      });
    }
    function zX(Q) {
      let J = {};
      if (/^-?\d*\.?\d+$/.test(Q.trim()))
        return J.y = parseFloat(Q.trim()), J;
      return Q.split(",").map((K) => K.trim()).forEach((K) => {
        let [$, H] = K.split(":").map((q) => q.trim()), G = parseFloat(H);
        switch ($.toLowerCase()) {
          case "x":
            if (!isNaN(G))
              J.x = G;
            break;
          case "y":
            if (!isNaN(G))
              J.y = G;
            break;
          case "scale":
            if (!isNaN(G))
              J.scale = G;
            break;
          case "rotate":
            if (!isNaN(G))
              J.rotate = G;
            break;
          case "opacity":
            if (!isNaN(G))
              J.opacity = G;
            break;
          case "duration":
            if (!isNaN(G))
              J.duration = G;
            break;
          case "ease":
            J.ease = H;
            break;
          case "stagger":
            if (!isNaN(G))
              J.stagger = G;
            break;
        }
      }), J;
    }
    var a7 = {};
    W0(a7, { default: () => d6 });
    function d6(Q) {
      let J = null, Z = { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }, K = { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 };
      K0(() => {
        let $ = Q.getAttribute("data-parallax");
        if (!$) {
          console.warn("No data-parallax attribute found on element:", Q);
          return;
        }
        let H = LX($);
        Q.style.willChange = "transform, opacity";
        let G = getComputedStyle(Q), q = parseFloat(G.opacity) || 1;
        J = _9.add(() => {
          let B = Q.getBoundingClientRect(), W = window.innerHeight / 2, U = window.innerWidth / 2, X = B.top + B.height / 2, z = B.left + B.width / 2, L = (X - W) / W, R = (z - U) / U, Y = H.centerBias ?? 0.5, N = L * (1 - Y * Math.exp(-Math.abs(L))), V = R * (1 - Y * Math.exp(-Math.abs(R))), F = H.strength ?? 1;
          K.y = (H.y ?? 0) * N * F * 100, K.x = (H.x ?? 0) * V * F * 100;
          let j = Math.sqrt(L * L + R * R);
          K.scale = 1 + (H.scale ?? 0) * (1 - Math.min(1, j)) * F;
          let D = Math.atan2(L, R);
          K.rotate = (H.rotate ?? 0) * D * (180 / Math.PI) * Math.min(1, j) * F;
          let M = (H.opacity ?? 0) * (1 - Math.min(1, j)) * F;
          K.opacity = Math.max(0, Math.min(1, q + M));
          let O = H.smooth ?? 0.05;
          Z.y += (K.y - Z.y) * O, Z.x += (K.x - Z.x) * O, Z.scale += (K.scale - Z.scale) * O, Z.rotate += (K.rotate - Z.rotate) * O, Z.opacity += (K.opacity - Z.opacity) * O, Q.style.transform = `translate3d(${Z.x.toFixed(2)}px, ${Z.y.toFixed(2)}px, 0) scale(${Z.scale.toFixed(4)}) rotate(${Z.rotate.toFixed(2)}deg)`, Q.style.opacity = Z.opacity.toFixed(3);
        });
      }), G0(() => {
        if (J)
          J();
        Q.style.willChange = "", Q.style.transform = "", Q.style.opacity = "";
      });
    }
    function LX(Q) {
      let J = {};
      if (/^-?\d*\.?\d+$/.test(Q.trim()))
        return J.y = parseFloat(Q.trim()), J;
      return Q.split(",").map((K) => K.trim()).forEach((K) => {
        let [$, H] = K.split(":").map((q) => q.trim()), G = parseFloat(H);
        switch ($.toLowerCase()) {
          case "x":
            if (!isNaN(G))
              J.x = G;
            break;
          case "y":
            if (!isNaN(G))
              J.y = G;
            break;
          case "scale":
            if (!isNaN(G))
              J.scale = G;
            break;
          case "rotate":
            if (!isNaN(G))
              J.rotate = G;
            break;
          case "opacity":
            if (!isNaN(G))
              J.opacity = G;
            break;
          case "strength":
            if (!isNaN(G))
              J.strength = G;
            break;
          case "centerbias":
          case "center-bias":
            if (!isNaN(G))
              J.centerBias = Math.max(0, Math.min(1, G));
            break;
          case "smooth":
            if (!isNaN(G))
              J.smooth = Math.max(0, Math.min(1, G));
            break;
        }
      }), J;
    }
    var t7 = {};
    W0(t7, { default: () => m6 });
    function m6(Q, J) {
      K0(() => {
      });
    }
    var e7 = {};
    W0(e7, { default: () => p6 });
    O0();
    function p6(Q) {
      let J, Z;
      K0(() => {
        let K = document.querySelector("[reel-modal=open-btn]"), $ = document.querySelector("[reel-modal=close-btn]"), H = false;
        return J = () => {
          H = true, y.to(Q, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.out"
          });
        }, Z = () => {
          H = false, y.to(Q, {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.4,
            ease: "expo.out"
          });
        }, K.addEventListener("click", J), $.addEventListener("click", Z), document.addEventListener("keydown", (G) => {
          if (G.key === "Escape" && H)
            Z();
        }), G0(() => {
          K.removeEventListener("click", J), $.removeEventListener("click", Z);
        }), { open: J, close: Z };
      });
    }
    G0(() => {
      console.log("reel-modal destroyed");
    });
    var JH = {};
    W0(JH, { default: () => c6 });
    O0();
    function c6(Q, J) {
      let Z = Q.querySelectorAll("[reel-page=intro-heading] .line"), K = Q.querySelectorAll("[reel-page=intro-sub] .line"), $ = Q.querySelector("[reel-page=visual-wrap]"), H = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let G = y.timeline();
        G.from(
          $,
          {
            scale: 1.3,
            filter: "grayscale(100%) blur(10px)",
            rotate: 4,
            ease: "expo.out",
            duration: 2
          },
          H
        ), G.from(
          Z,
          {
            y: "110%",
            rotateX: -30,
            stagger: 0.06,
            ease: "expo.out",
            duration: 1.4
          },
          "<"
        ), G.from(K, { y: "110%", ease: "expo.out", duration: 1.4 }, "<=0.2");
      });
    }
    var ZH = {};
    W0(ZH, { default: () => l6 });
    O0();
    function l6(Q, J) {
      let Z = null;
      K0(() => {
        let K = Q.querySelectorAll("[section-header=title] .word"), $ = Q.querySelector("[section-header=line]"), H = Q.querySelectorAll("[section-header=icon]");
        if (Z = y.timeline({
          paused: true,
          scrollTrigger: {
            trigger: Q,
            start: "top bottom",
            end: "bottom top",
            markers: false
          }
        }), K.length > 0)
          Z.from(
            K,
            { y: "100%", stagger: 0.08, ease: "expo.out", duration: 1.8 },
            "<"
          );
        if ($)
          Z.to(
            $,
            { scaleX: 1, ease: "expo.out", duration: 2.6, stagger: 0.08 },
            "<"
          );
        if (H.length > 0)
          Z.from(
            H,
            { rotate: 270, scale: 0, ease: "expo.out", duration: 1.4 },
            "<=0.4"
          );
      }), G0(() => {
        if (Z)
          Z.scrollTrigger?.kill(), Z.kill(), Z = null;
      });
    }
    var KH = {};
    W0(KH, { default: () => o6 });
    O0();
    function o6(Q, J) {
      let Z;
      K0(() => {
        let K = Q.querySelectorAll("[service-item=service-heading] .char"), $ = Q.querySelectorAll("[service-item=service-num] .char"), H = Q.querySelectorAll("[service-item=service-info] .line");
        Z = y.timeline({
          scrollTrigger: { trigger: Q, start: "top bottom", end: "bottom top" }
        }), Z.from(
          K,
          { y: "100%", stagger: 0.013, ease: "expo.out", duration: 1.8 },
          "<"
        ), Z.from(
          $,
          { y: "100%", stagger: 0.05, ease: "expo.out", duration: 1.8 },
          "<=0.2"
        ), Z.from(
          H,
          { y: "100%", stagger: 0.08, ease: "expo.out", duration: 1.8 },
          "<=0.2"
        );
      }), G0(() => {
        Z?.kill(), B0.getAll().forEach((K) => {
          if (K.trigger === Q)
            K.kill();
        });
      });
    }
    var i6 = {};
    var QH = {};
    W0(QH, { default: () => s6 });
    O0();
    function s6(Q, J) {
      let Z = Q.querySelectorAll("[service-page=intro-text] .line"), K = Q.querySelector("[service-page=intro-line]"), $ = Q.querySelectorAll("[service-page=intro-icon]"), H = Q.querySelectorAll("[service-page=intro-sub] .word"), G = Q.querySelectorAll("[service-page=service-heading] .char"), q = Q.querySelectorAll("[service-page=service-num] .char"), B = Q.querySelectorAll("[service-page=service-info] .line"), W = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let U = y.timeline();
        U.from(
          Z,
          { y: "100%", stagger: 0.08, ease: "expo.out", duration: 1.8 },
          W
        ), U.from(
          K,
          { scaleX: 0, ease: "expo.out", duration: 2.6, stagger: 0.08 },
          "<"
        ), U.from(
          H,
          { y: "110%", ease: "expo.out", duration: 1.6, stagger: 0.05 },
          "<"
        ), U.from(
          $,
          { rotate: 270, scale: 0, ease: "expo.out", duration: 1.4 },
          "<=0.4"
        ), U.from(
          G,
          { y: "100%", stagger: 0.013, ease: "expo.out", duration: 1.8 },
          "<=0.2"
        ), U.from(
          q,
          { y: "100%", stagger: 0.05, ease: "expo.out", duration: 1.8 },
          "<=0.2"
        ), U.from(
          B,
          { y: "100%", stagger: 0.08, ease: "expo.out", duration: 1.8 },
          "<=0.2"
        );
      });
    }
    var $H = {};
    W0($H, { default: () => n6 });
    O0();
    function n6(Q) {
      let J = null;
      K0(() => {
        let Z = Q.querySelector("[service-slider='slider-wrapper']");
        if (!Z)
          return;
        J = new r6(Z, {
          speedDecay: 0.9,
          scrollInput: false,
          snap: false,
          lerpFactor: 0.4,
          infinite: true,
          virtualScroll: { useKeyboard: false }
        });
      }), G0(() => {
        if (J)
          J.destroy(), J = null;
      });
    }
    class r6 extends yZ {
      constructor(Q, J = {}) {
        super(Q, {
          speedDecay: 0.9,
          onSlideChange: (K, $) => {
            this.activeIndex = K, this.updateActiveSlideClass(K);
          },
          ...J
        });
        __publicField(this, "parallaxTargets", []);
        __publicField(this, "lerpedSpeed", 0);
        __publicField(this, "tickRef", null);
        __publicField(this, "slides", []);
        __publicField(this, "images", []);
        __publicField(this, "mediaQuery", null);
        __publicField(this, "handleMediaChange", null);
        __publicField(this, "isMobile", false);
        __publicField(this, "parallaxDisabledApplied", false);
        __publicField(this, "disableMotion", false);
        __publicField(this, "activeIndex", 0);
        __publicField(this, "lastActiveIndex", -1);
        __publicField(this, "cleanupDragClick", null);
        __publicField(this, "onUpdate", ({ parallaxValues: Q, speed: J, deltaTime: Z }) => {
          if (this.disableMotion) {
            if (!this.parallaxDisabledApplied)
              this.resetParallaxEffects(), this.parallaxDisabledApplied = true;
            return;
          } else if (this.parallaxDisabledApplied)
            this.parallaxDisabledApplied = false;
          this.lerpedSpeed = hZ(this.lerpedSpeed, J, this.isMobile ? 1 : 5, Z), this.parallaxTargets.forEach((K, $) => {
            let H = Q[$] || 0, G = this.isMobile ? 4 : 12, q = H * Math.abs(this.lerpedSpeed) * G;
            K.style.transform = `translateX(${q}%)`;
          }), this.updateImageParallax();
        });
        if (typeof window < "u" && "matchMedia" in window)
          this.mediaQuery = window.matchMedia("(max-width: 768px)"), this.isMobile = this.mediaQuery.matches, this.disableMotion = this.isMobile || i8, this.handleMediaChange = (K) => {
            if (this.isMobile = K.matches, this.disableMotion = this.isMobile || i8, this.isMobile)
              this.resetParallaxEffects(), this.parallaxDisabledApplied = true;
            else
              this.parallaxDisabledApplied = false;
          }, this.mediaQuery.addEventListener("change", this.handleMediaChange);
        if (this.disableMotion)
          this.resetParallaxEffects(), this.parallaxDisabledApplied = true;
        this.parallaxTargets = Array.from(
          Q.querySelectorAll("[service-slider='p']")
        ), this.slides = Array.from(
          Q.querySelectorAll("[service-slider='slide']")
        ), this.images = this.slides.map((K) => K.querySelector("[service-slider='img']")).filter((K) => !!K);
        let Z = this.computeActiveIndex();
        this.activeIndex = Z, this.updateActiveSlideClass(Z), this.cleanupDragClick = BQ(Q, {
          dragThreshold: 5,
          timeThreshold: 200,
          selector: "a, button"
        }), this.tickRef = this.update.bind(this), y.ticker.add(this.tickRef);
      }
      resetParallaxEffects() {
        this.parallaxTargets.forEach((Q) => {
          Q.style.transform = "translateX(0%)";
        }), this.images.forEach((Q) => {
          y.set(Q, { xPercent: 0 });
        });
      }
      updateImageParallax() {
        this.slides.forEach((Q, J) => {
          let Z = this.images[J];
          if (!Z)
            return;
          let K = Q.getBoundingClientRect();
          if (K.right < 0 || K.left > window.innerWidth)
            return;
          let $ = K.left + K.width / 2, H = y.utils.clamp(
            -1,
            1,
            y.utils.mapRange(0, window.innerWidth, -1, 1, $)
          ), G = this.isMobile ? 8 : 12, q = -H * G;
          y.set(Z, { xPercent: q });
        });
      }
      computeActiveIndex() {
        let Q = this.currentSlide;
        if (typeof Q === "number" && !Number.isNaN(Q))
          return Q;
        let J = 0, Z = Number.POSITIVE_INFINITY, K = window.innerWidth / 2;
        for (let $ = 0; $ < this.slides.length; $++) {
          let H = this.slides[$].getBoundingClientRect(), G = H.left + H.width / 2, q = Math.abs(G - K);
          if (q < Z)
            Z = q, J = $;
        }
        return J;
      }
      updateActiveSlideClass(Q) {
        if (!this.slides.length)
          return;
        let J = Math.max(0, Math.min(Q, this.slides.length - 1));
        if (this.lastActiveIndex === J)
          return;
        if (this.lastActiveIndex >= 0 && this.lastActiveIndex < this.slides.length)
          this.slides[this.lastActiveIndex].classList.remove("is-active");
        this.slides[J].classList.add("is-active"), this.lastActiveIndex = J;
      }
      destroy() {
        if (this.mediaQuery && this.handleMediaChange)
          this.mediaQuery.removeEventListener("change", this.handleMediaChange), this.handleMediaChange = null, this.mediaQuery = null;
        if (this.tickRef)
          y.ticker.remove(this.tickRef), this.tickRef = null;
        if (this.cleanupDragClick)
          this.cleanupDragClick(), this.cleanupDragClick = null;
        super.destroy();
      }
    }
    O0();
    var HH = {};
    W0(HH, { default: () => a6 });
    function YX(Q) {
      Q.setAttribute("aria-hidden", "true"), Q.style.position = "absolute", Q.style.left = "-9999px", Q.style.top = "-9999px", Q.style.width = "1px";
    }
    var RX = (Q) => {
      let J = Q.textContent;
      Q.textContent = "";
      let Z = document.createElement("span");
      Z.textContent = J, Q.appendChild(Z), YX(Z);
      let K = document.createElement("span");
      return K.setAttribute("data-css", "overflow-clip"), K.textContent = J, K.setAttribute("aria-hidden", "true"), Q.appendChild(K), new IZ(K, { type: "chars" });
    };
    function a6(Q) {
      let J = RX(Q);
      kJ(Q, {
        autoStart: true,
        callback: ({ isIn: Z }) => {
          if (Z)
            y.to(J.chars, { yPercent: 0, stagger: 0.02 });
          else
            y.killTweensOf(J.chars), y.set(J.chars, { yPercent: 100 });
        }
      });
    }
    var GH = {};
    W0(GH, { default: () => t6 });
    function t6(Q, J) {
    }
    var qH = {};
    W0(qH, { default: () => e6 });
    function e6(Q, J) {
      let Z = {
        videos: {
          items: Q.querySelectorAll("[video-cycle=video-item]"),
          videos: Q.querySelectorAll("[video-cycle=video]")
        },
        titles: { items: Q.querySelectorAll("[video-cycle=title-item]") },
        subs: { items: Q.querySelectorAll("[video-cycle=sub-item]") },
        controls: { items: Q.querySelectorAll("[video-cycle=control-item]") },
        nums: {
          items: Q.querySelectorAll("[video-cycle=num-item]"),
          reverse: true
        }
      }, K = Q.querySelector("[video-cycle=content]"), $ = Q.querySelector("[video-cycle=project-wrap]"), H = Q.querySelector("[video-cycle=title-wrap]"), G = Q.querySelector("[video-cycle=sub-wrap]"), q = Q.querySelector("[video-cycle=control-component]"), B = Q.querySelector("[video-cycle=num-wrap]"), W = Q.querySelector("[video-cycle=num-total]"), U = Q.querySelector("[video-cycle=control-list]"), X = Q.querySelector("[video-cycle=video-contain]"), z = Q.querySelector("[video-cycle=switch-prev]"), L = Q.querySelector("[video-cycle=switch-next]"), R = Z.videos.items, Y = Z.videos.videos, N = Z.titles.items, V = Z.subs.items, F = Z.controls.items, j = Z.nums.items, D = {
        TRANSITION_DURATION: 100,
        FALLBACK_CYCLE_TIME: 5e3,
        STARTUP_DELAY: 100
      }, M = 0, O = R.length - 1, A = null, k = null, w = false, S = null;
      K0(() => {
        if (W) {
          let v = R.length.toString().padStart(2, "0");
          W.textContent = v;
        }
        let h = (i, v = false) => {
          i.forEach((o, Y0) => {
            if (o.hasAttribute("video-cycle") && o.getAttribute("video-cycle") === "sub-item") {
              let c = o.closest('[video-cycle="sub-wrap"]');
              if (c) {
                let t = c.querySelectorAll('[video-cycle="sub-item"]'), y0 = Array.from(t).indexOf(o) - M % t.length, b = v ? -y0 : y0;
                o.dataset.cycleIndex = Y0.toString(), o.style.setProperty("--cycle-index", b.toString());
              }
            } else {
              let c = Y0 - M, t = v ? -c : c;
              o.dataset.cycleIndex = Y0.toString(), o.style.setProperty("--cycle-index", t.toString());
            }
          });
        }, I = () => {
          Object.entries(Z).forEach(([i, v]) => {
            h(v.items, v.reverse || false);
          });
        }, T = (i, v, o, Y0) => {
          [R, N, V, F, j].forEach((t) => {
            if (t[i]) {
              if (v === "set" && Y0)
                t[i].setAttribute(o, Y0);
              else if (v === "remove")
                t[i].removeAttribute(o);
            }
          });
        }, f = () => {
          for (let v = 0; v <= O; v++)
            T(v, "remove", "cycle-state");
          T(M, "set", "cycle-state", "active"), Q.querySelectorAll('[video-cycle="sub-wrap"]').forEach((v) => {
            let o = v.querySelectorAll('[video-cycle="sub-item"]'), Y0 = M % o.length;
            if (o.forEach((c) => {
              c.removeAttribute("cycle-state");
            }), o[Y0])
              o[Y0].setAttribute("cycle-state", "active");
          });
        }, P = () => {
          let i = Y[M];
          if (i && i.readyState >= 1)
            return i.duration;
          return null;
        }, E = (i) => {
          let v = Y[i];
          if (!v)
            return;
          v.muted = true, v.playsInline = true;
          let o = () => {
            try {
              v.currentTime = 0;
            } catch {
            }
          };
          if (v.readyState < 1) {
            let Y0 = () => {
              o(), v.play().catch(() => {
              }), v.removeEventListener("loadedmetadata", Y0);
            };
            v.addEventListener("loadedmetadata", Y0);
          } else
            o(), v.play().catch(() => {
            });
        }, x = (i) => {
          let v = Y[i];
          if (!v)
            return;
          v.pause();
          try {
            v.currentTime = 0;
          } catch {
          }
        }, _ = () => {
          (() => {
            P();
          })(), Y.forEach((v, o) => {
            v.addEventListener("loadedmetadata", () => {
              if (o === M)
                P();
            });
          });
        }, g = () => M < O ? M + 1 : 0, C = () => M > 0 ? M - 1 : O, m = (i) => {
          if (i < 0)
            return O;
          if (i > O)
            return 0;
          return i;
        }, l = (i, v = "auto") => {
          let o = M, Y0 = m(i);
          if (o === Y0)
            return;
          if (w && v === "manual")
            return;
          if (S)
            clearTimeout(S), S = null;
          w = true, T(o, "set", "is-changing", "true"), T(o, "remove", "cycle-state"), M = Y0, I(), f(), x(o), E(M), S = setTimeout(() => {
            T(o, "remove", "is-changing"), w = false, S = null;
          }, D.TRANSITION_DURATION), N0();
        }, e = () => l(g(), "auto"), s = () => l(C(), "manual"), a = () => l(g(), "manual"), J0 = (i) => l(i, "manual"), N0 = () => {
          if (A)
            clearTimeout(A);
          let i = P();
          if (i && i > 0)
            A = setTimeout(e, i * 1e3);
          else
            A = setTimeout(e, D.FALLBACK_CYCLE_TIME);
        }, D0 = () => {
          if (L)
            L.addEventListener("click", (v) => {
              v.preventDefault(), a();
            });
          if (z)
            z.addEventListener("click", (v) => {
              v.preventDefault(), s();
            });
          F.forEach((v) => {
            v.addEventListener("click", (o) => {
              o.preventDefault();
              let Y0 = parseInt(v.dataset.cycleIndex || "0");
              J0(Y0);
            });
          });
          let i = (v) => {
            switch (v.key) {
              case "ArrowRight":
              case "ArrowDown":
                v.preventDefault(), a();
                break;
              case "ArrowLeft":
              case "ArrowUp":
                v.preventDefault(), s();
                break;
              case "1":
              case "2":
              case "3":
              case "4":
              case "5":
              case "6":
              case "7":
              case "8":
              case "9":
                let o = parseInt(v.key) - 1;
                if (o <= O)
                  v.preventDefault(), J0(o);
                break;
            }
          };
          return document.addEventListener("keydown", i), () => {
            document.removeEventListener("keydown", i);
          };
        };
        I(), f(), _(), k = D0(), setTimeout(() => {
          E(M), N0();
        }, D.STARTUP_DELAY);
      }), G0(() => {
        if (A)
          clearTimeout(A);
        if (S)
          clearTimeout(S);
        if (k)
          k();
      });
    }
    var BH = {};
    W0(BH, { default: () => HB });
    function JB() {
      return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled || document.mozFullScreenEnabled || document.msFullscreenEnabled);
    }
    function ZB(Q) {
      if (Q.requestFullscreen)
        Q.requestFullscreen();
      else if (Q.webkitRequestFullscreen)
        Q.webkitRequestFullscreen();
      else if (Q.mozRequestFullScreen)
        Q.mozRequestFullScreen();
      else if (Q.msRequestFullscreen)
        Q.msRequestFullscreen();
    }
    function KB() {
      if (document.exitFullscreen)
        document.exitFullscreen();
      else if (document.webkitExitFullscreen)
        document.webkitExitFullscreen();
      else if (document.mozCancelFullScreen)
        document.mozCancelFullScreen();
      else if (document.msExitFullscreen)
        document.msExitFullscreen();
    }
    function NX() {
      return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
    }
    function QB() {
      if (document.fullscreenEnabled)
        return "fullscreenchange";
      if (document.webkitFullscreenEnabled)
        return "webkitfullscreenchange";
      if (document.mozFullScreenEnabled)
        return "mozfullscreenchange";
      if (document.msFullscreenEnabled)
        return "MSFullscreenChange";
      return "fullscreenchange";
    }
    class $B {
      constructor(Q) {
        __publicField(this, "video");
        __publicField(this, "events", {});
        this.video = Q, this.setupEventListeners();
      }
      setupEventListeners() {
        this.video.addEventListener("play", () => {
          this.trigger("play");
        }), this.video.addEventListener("pause", () => {
          this.trigger("pause");
        }), this.video.addEventListener("ended", () => {
          this.trigger("ended");
        }), this.video.addEventListener("timeupdate", () => {
          this.trigger("timeupdate", { seconds: this.video.currentTime });
        });
      }
      async play() {
        try {
          let Q = this.video.play();
          if (Q && typeof Q.then === "function")
            await Q;
        } catch (Q) {
          console.warn("Video play failed:", Q);
        }
      }
      pause() {
        this.video.pause();
      }
      setVolume(Q) {
        this.video.volume = Q;
      }
      setCurrentTime(Q) {
        this.video.currentTime = Q;
      }
      async getDuration() {
        return new Promise((Q) => {
          if (this.video.duration && !isNaN(this.video.duration))
            Q(this.video.duration);
          else {
            let J = () => {
              this.video.removeEventListener("loadedmetadata", J), Q(this.video.duration);
            };
            this.video.addEventListener("loadedmetadata", J);
          }
        });
      }
      destroy() {
      }
      on(Q, J) {
        if (!this.events[Q])
          this.events[Q] = [];
        this.events[Q].push(J);
      }
      trigger(Q, J) {
        if (this.events[Q])
          this.events[Q].forEach((Z) => Z(J));
      }
    }
    function HB(Q) {
      let J = null, Z = null, K = null, $ = null, H = T1() ? "theater" : "normal", G = null, q = { ["normal"]: "Theater", ["theater"]: "Full", ["fullscreen"]: "Min" };
      K0(() => {
        let B = Q.querySelector("[video-player-init]");
        if (!B)
          return;
        let W = B.getAttribute("video-src");
        if (!W)
          return;
        let U = B.querySelector("[vimeo-player='iframe']");
        if (!U)
          return;
        if (U.src = W, U.controls = false, U.muted = false, U.playsInline = true, B.getAttribute("vimeo-update-size") === "true") {
          let E = U.style;
          if (typeof E.objectFit < "u")
            E.objectFit = "cover";
          else
            E.position = "absolute", E.top = "50%", E.left = "50%", E.transform = "translate(-50%, -50%)", E.minWidth = "100%", E.minHeight = "100%";
          E.width = "100%", E.height = "100%";
        }
        J = new $B(U);
        let X = B.querySelector('[vimeo-control="fullscreen"]');
        function z() {
          H = "normal";
          let E = U.style;
          if (typeof E.objectFit < "u")
            E.objectFit = "cover", E.position = "", E.top = "", E.left = "", E.transform = "", E.minWidth = "", E.minHeight = "";
          else
            E.position = "absolute", E.top = "50%", E.left = "50%", E.transform = "translate(-50%, -50%)", E.minWidth = "100%", E.minHeight = "100%";
          B.setAttribute("video-mode", "normal"), Y();
        }
        function L() {
          H = "theater";
          let E = U.style;
          if (typeof E.objectFit < "u")
            E.objectFit = "contain", E.position = "", E.top = "", E.left = "", E.transform = "", E.minWidth = "", E.minHeight = "";
          else
            E.position = "absolute", E.top = "50%", E.left = "50%", E.transform = "translate(-50%, -50%)", E.width = "100%", E.height = "100%", E.maxWidth = "100%", E.maxHeight = "100%", E.minWidth = "auto", E.minHeight = "auto";
          B.setAttribute("video-mode", "theater"), Y();
        }
        function R() {
          H = "fullscreen", B.setAttribute("video-mode", "fullscreen"), Y();
        }
        function Y() {
          if (X) {
            let E = X.querySelector("p");
            if (E)
              E.textContent = q[H];
          }
        }
        function N() {
          let E = T1();
          switch (H) {
            case "normal":
              return "theater";
            case "theater":
              return "fullscreen";
            case "fullscreen":
              return E ? "theater" : "normal";
            default:
              return E ? "theater" : "normal";
          }
        }
        if (T1())
          L();
        else
          z();
        async function V() {
          B.setAttribute("vimeo-activated", "true"), B.setAttribute("vimeo-playing", "true");
          try {
            await J.play();
          } catch (E) {
            console.warn("Auto-play failed, user interaction required:", E), B.setAttribute("vimeo-playing", "false");
          }
        }
        function F() {
          J.pause();
        }
        function j(E) {
          let x = Math.floor(E / 60), _ = Math.floor(E % 60);
          return `${x}:${_.toString().padStart(2, "0")}`;
        }
        let D = B.getAttribute("vimeo-autoplay") === "true";
        if (!D)
          J.setVolume(1), J.pause();
        else {
          J.setVolume(0), U.muted = true, B.setAttribute("vimeo-muted", "true");
          let E = async () => {
            if (!J)
              return false;
            try {
              return await J.play(), J.pause(), true;
            } catch (x) {
              return console.warn(
                "Autoplay not allowed, requiring user interaction:",
                x
              ), false;
            }
          };
          if (B.getAttribute("vimeo-paused-by-user") === "false")
            E().then((x) => {
              if (x)
                kJ(B, {
                  threshold: 0.1,
                  autoStart: true,
                  callback: ({ isIn: _ }) => {
                    _ ? V() : F();
                  }
                });
              else
                B.setAttribute("vimeo-autoplay-blocked", "true");
            });
        }
        J.on("play", () => {
          B.setAttribute("vimeo-loaded", "true"), B.setAttribute("vimeo-playing", "true");
        }), J.on("pause", () => {
          B.setAttribute("vimeo-playing", "false");
        }), J.on("ended", () => {
          if (D)
            J.play().catch((E) => {
              console.warn("Auto-replay failed:", E);
            });
          else
            B.setAttribute("vimeo-activated", "false"), B.setAttribute("vimeo-playing", "false");
        });
        let M = B.querySelector('[vimeo-control="timeline"]'), O = B.querySelector("progress"), A = B.querySelector("[vimeo-duration]");
        function k(E) {
          if (!A || !O)
            return;
          let x = O.getBoundingClientRect(), _ = A.offsetParent?.getBoundingClientRect();
          if (_) {
            let C = x.left - _.left + E / 100 * x.width;
            A.style.left = `${C}px`;
          }
        }
        J.getDuration().then((E) => {
          if (A)
            A.textContent = j(E), A.style.position = "absolute", A.style.transform = "translateX(-50%)", A.style.willChange = "left", k(0);
          if (M)
            M.setAttribute("max", E.toString());
          if (O)
            O.setAttribute("max", E.toString());
        }), G = _9.add(() => {
          if (J && U && !U.paused) {
            let { currentTime: E, duration: x } = U;
            if (M)
              M.value = E.toString();
            if (O)
              O.value = E;
            if (A) {
              if (A.textContent = j(Math.trunc(E)), x && !isNaN(x) && x > 0) {
                let _ = E / x * 100;
                k(_);
              }
            }
          }
        }), J.on("timeupdate", (E) => {
          if (!G) {
            let x = U.duration;
            if (M)
              M.value = E.seconds.toString();
            if (O)
              O.value = E.seconds;
            if (A) {
              if (A.textContent = j(Math.trunc(E.seconds)), x && !isNaN(x) && x > 0) {
                let _ = E.seconds / x * 100;
                k(_);
              }
            }
          }
        });
        let w = B.querySelector('[vimeo-control="play"]');
        if (w)
          w.addEventListener("click", () => {
            J.setVolume(0), V().then(() => {
              if (B.getAttribute("vimeo-muted") === "true")
                J.setVolume(0);
              else
                J.setVolume(1);
            });
          });
        let S = B.querySelector('[vimeo-control="pause"]');
        if (S)
          S.addEventListener("click", () => {
            if (F(), D)
              B.setAttribute("vimeo-paused-by-user", "true");
          });
        if (M) {
          let E = () => {
            let x = parseFloat(M.value), _ = U.duration;
            if (J.setCurrentTime(x), O)
              O.value = x;
            if (A && _ && !isNaN(_) && _ > 0) {
              let g = x / _ * 100;
              k(g), A.textContent = j(Math.trunc(x));
            }
          };
          M.addEventListener("input", E), M.addEventListener("change", E);
        }
        let h = B.querySelector('[vimeo-control="mute"]');
        if (h)
          h.addEventListener("click", () => {
            if (B.getAttribute("vimeo-muted") === "true")
              J.setVolume(1), B.setAttribute("vimeo-muted", "false");
            else
              J.setVolume(0), B.setAttribute("vimeo-muted", "true");
          });
        if (X && JB())
          X.addEventListener("click", () => {
            let E = N();
            if (E === "fullscreen")
              ZB(B);
            else if (H === "fullscreen")
              KB();
            else if (E === "theater")
              L();
            else
              z();
          });
        K = () => {
          let E = NX() !== null;
          if (B.setAttribute("vimeo-fullscreen", E.toString()), E)
            R();
          else if (H === "fullscreen")
            z();
        };
        let I = QB();
        document.addEventListener(I, K), $ = (E) => {
          if (!(B.contains(document.activeElement) || B.getAttribute("vimeo-hover") === "true"))
            return;
          if ([
            " ",
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "f",
            "F",
            "m",
            "M"
          ].includes(E.key))
            E.preventDefault();
          switch (E.key) {
            case " ":
              if (U.paused)
                V().then(() => {
                  if (B.getAttribute("vimeo-muted") === "true")
                    J.setVolume(0);
                  else
                    J.setVolume(1);
                });
              else if (F(), D)
                B.setAttribute("vimeo-paused-by-user", "true");
              break;
            case "ArrowLeft":
              J.setCurrentTime(Math.max(0, U.currentTime - 5));
              break;
            case "ArrowRight":
              J.getDuration().then((s) => {
                J.setCurrentTime(Math.min(s, U.currentTime + 5));
              });
              break;
            case "ArrowUp":
              let g = U.volume, C = Math.min(1, g + 0.1);
              if (J.setVolume(C), C > 0)
                B.setAttribute("vimeo-muted", "false");
              break;
            case "ArrowDown":
              let m = U.volume, l = Math.max(0, m - 0.1);
              if (J.setVolume(l), l === 0)
                B.setAttribute("vimeo-muted", "true");
              break;
            case "f":
            case "F":
              if (X && JB()) {
                let s = N();
                if (s === "fullscreen")
                  ZB(B);
                else if (H === "fullscreen")
                  KB();
                else if (s === "theater")
                  L();
                else
                  z();
              }
              break;
            case "m":
            case "M":
              if (B.getAttribute("vimeo-muted") === "true")
                J.setVolume(1), B.setAttribute("vimeo-muted", "false");
              else
                J.setVolume(0), B.setAttribute("vimeo-muted", "true");
              break;
          }
        }, document.addEventListener("keydown", $);
        let T = false, f = 3e3, P = () => {
          if (!T)
            T = true, B.setAttribute("vimeo-hover", "true");
          if (Z)
            window.clearTimeout(Z);
          Z = window.setTimeout(() => {
            T = false, B.setAttribute("vimeo-hover", "false");
          }, f);
        };
        B.addEventListener("mousemove", P);
      }), G0(() => {
        if (J)
          J.destroy(), J = null;
        if (Z)
          window.clearTimeout(Z), Z = null;
        if (K) {
          let B = QB();
          document.removeEventListener(B, K), K = null;
        }
        if ($)
          document.removeEventListener("keydown", $), $ = null;
        if (G)
          G(), G = null;
        H = T1() ? "theater" : "normal";
      });
    }
    var LH = {};
    W0(LH, { default: () => CB });
    function jX(Q, J) {
      var Z = Q == null ? null : typeof Symbol < "u" && Q[Symbol.iterator] || Q["@@iterator"];
      if (Z != null) {
        var K, $, H, G, q = [], B = true, W = false;
        try {
          if (H = (Z = Z.call(Q)).next, J === 0) {
            if (Object(Z) !== Z)
              return;
            B = false;
          } else
            for (; !(B = (K = H.call(Z)).done) && (q.push(K.value), q.length !== J); B = true)
              ;
        } catch (U) {
          W = true, $ = U;
        } finally {
          try {
            if (!B && Z.return != null && (G = Z.return(), Object(G) !== G))
              return;
          } finally {
            if (W)
              throw $;
          }
        }
        return q;
      }
    }
    function GB(Q, J) {
      var Z = Object.keys(Q);
      if (Object.getOwnPropertySymbols) {
        var K = Object.getOwnPropertySymbols(Q);
        J && (K = K.filter(function($) {
          return Object.getOwnPropertyDescriptor(Q, $).enumerable;
        })), Z.push.apply(Z, K);
      }
      return Z;
    }
    function qB(Q) {
      for (var J = 1; J < arguments.length; J++) {
        var Z = arguments[J] != null ? arguments[J] : {};
        J % 2 ? GB(Object(Z), true).forEach(function(K) {
          LQ(Q, K, Z[K]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(Q, Object.getOwnPropertyDescriptors(Z)) : GB(Object(Z)).forEach(function(K) {
          Object.defineProperty(
            Q,
            K,
            Object.getOwnPropertyDescriptor(Z, K)
          );
        });
      }
      return Q;
    }
    function T9() {
      T9 = function() {
        return Q;
      };
      var Q = {}, J = Object.prototype, Z = J.hasOwnProperty, K = Object.defineProperty || function(I, T, f) {
        I[T] = f.value;
      }, $ = typeof Symbol == "function" ? Symbol : {}, H = $.iterator || "@@iterator", G = $.asyncIterator || "@@asyncIterator", q = $.toStringTag || "@@toStringTag";
      function B(I, T, f) {
        return Object.defineProperty(I, T, {
          value: f,
          enumerable: true,
          configurable: true,
          writable: true
        }), I[T];
      }
      try {
        B({}, "");
      } catch (I) {
        B = function(T, f, P) {
          return T[f] = P;
        };
      }
      function W(I, T, f, P) {
        var E = T && T.prototype instanceof z ? T : z, x = Object.create(E.prototype), _ = new w(P || []);
        return K(x, "_invoke", { value: M(I, f, _) }), x;
      }
      function U(I, T, f) {
        try {
          return { type: "normal", arg: I.call(T, f) };
        } catch (P) {
          return { type: "throw", arg: P };
        }
      }
      Q.wrap = W;
      var X = {};
      function z() {
      }
      function L() {
      }
      function R() {
      }
      var Y = {};
      B(Y, H, function() {
        return this;
      });
      var N = Object.getPrototypeOf, V = N && N(N(S([])));
      V && V !== J && Z.call(V, H) && (Y = V);
      var F = R.prototype = z.prototype = Object.create(Y);
      function j(I) {
        ["next", "throw", "return"].forEach(function(T) {
          B(I, T, function(f) {
            return this._invoke(T, f);
          });
        });
      }
      function D(I, T) {
        function f(E, x, _, g) {
          var C = U(I[E], I, x);
          if (C.type !== "throw") {
            var m = C.arg, l = m.value;
            return l && typeof l == "object" && Z.call(l, "__await") ? T.resolve(l.__await).then(
              function(e) {
                f("next", e, _, g);
              },
              function(e) {
                f("throw", e, _, g);
              }
            ) : T.resolve(l).then(
              function(e) {
                m.value = e, _(m);
              },
              function(e) {
                return f("throw", e, _, g);
              }
            );
          }
          g(C.arg);
        }
        var P;
        K(this, "_invoke", {
          value: function(E, x) {
            function _() {
              return new T(function(g, C) {
                f(E, x, g, C);
              });
            }
            return P = P ? P.then(_, _) : _();
          }
        });
      }
      function M(I, T, f) {
        var P = "suspendedStart";
        return function(E, x) {
          if (P === "executing")
            throw Error("Generator is already running");
          if (P === "completed") {
            if (E === "throw")
              throw x;
            return h();
          }
          for (f.method = E, f.arg = x; ; ) {
            var _ = f.delegate;
            if (_) {
              var g = O(_, f);
              if (g) {
                if (g === X)
                  continue;
                return g;
              }
            }
            if (f.method === "next")
              f.sent = f._sent = f.arg;
            else if (f.method === "throw") {
              if (P === "suspendedStart")
                throw P = "completed", f.arg;
              f.dispatchException(f.arg);
            } else
              f.method === "return" && f.abrupt("return", f.arg);
            P = "executing";
            var C = U(I, T, f);
            if (C.type === "normal") {
              if (P = f.done ? "completed" : "suspendedYield", C.arg === X)
                continue;
              return { value: C.arg, done: f.done };
            }
            C.type === "throw" && (P = "completed", f.method = "throw", f.arg = C.arg);
          }
        };
      }
      function O(I, T) {
        var f = T.method, P = I.iterator[f];
        if (P === void 0)
          return T.delegate = null, f === "throw" && I.iterator.return && (T.method = "return", T.arg = void 0, O(I, T), T.method === "throw") || f !== "return" && (T.method = "throw", T.arg = TypeError(
            "The iterator does not provide a '" + f + "' method"
          )), X;
        var E = U(P, I.iterator, T.arg);
        if (E.type === "throw")
          return T.method = "throw", T.arg = E.arg, T.delegate = null, X;
        var x = E.arg;
        return x ? x.done ? (T[I.resultName] = x.value, T.next = I.nextLoc, T.method !== "return" && (T.method = "next", T.arg = void 0), T.delegate = null, X) : x : (T.method = "throw", T.arg = TypeError("iterator result is not an object"), T.delegate = null, X);
      }
      function A(I) {
        var T = { tryLoc: I[0] };
        1 in I && (T.catchLoc = I[1]), 2 in I && (T.finallyLoc = I[2], T.afterLoc = I[3]), this.tryEntries.push(T);
      }
      function k(I) {
        var T = I.completion || {};
        T.type = "normal", delete T.arg, I.completion = T;
      }
      function w(I) {
        this.tryEntries = [{ tryLoc: "root" }], I.forEach(A, this), this.reset(true);
      }
      function S(I) {
        if (I) {
          var T = I[H];
          if (T)
            return T.call(I);
          if (typeof I.next == "function")
            return I;
          if (!isNaN(I.length)) {
            var f = -1, P = function E() {
              for (; ++f < I.length; )
                if (Z.call(I, f))
                  return E.value = I[f], E.done = false, E;
              return E.value = void 0, E.done = true, E;
            };
            return P.next = P;
          }
        }
        return { next: h };
      }
      function h() {
        return { value: void 0, done: true };
      }
      return L.prototype = R, K(F, "constructor", { value: R, configurable: true }), K(R, "constructor", { value: L, configurable: true }), L.displayName = B(R, q, "GeneratorFunction"), Q.isGeneratorFunction = function(I) {
        var T = typeof I == "function" && I.constructor;
        return !!T && (T === L || (T.displayName || T.name) === "GeneratorFunction");
      }, Q.mark = function(I) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(I, R) : (I.__proto__ = R, B(I, q, "GeneratorFunction")), I.prototype = Object.create(F), I;
      }, Q.awrap = function(I) {
        return { __await: I };
      }, j(D.prototype), B(D.prototype, G, function() {
        return this;
      }), Q.AsyncIterator = D, Q.async = function(I, T, f, P, E) {
        E === void 0 && (E = Promise);
        var x = new D(W(I, T, f, P), E);
        return Q.isGeneratorFunction(T) ? x : x.next().then(function(_) {
          return _.done ? _.value : x.next();
        });
      }, j(F), B(F, q, "Generator"), B(F, H, function() {
        return this;
      }), B(F, "toString", function() {
        return "[object Generator]";
      }), Q.keys = function(I) {
        var T = Object(I), f = [];
        for (var P in T)
          f.push(P);
        return f.reverse(), function E() {
          for (; f.length; ) {
            var x = f.pop();
            if (x in T)
              return E.value = x, E.done = false, E;
          }
          return E.done = true, E;
        };
      }, Q.values = S, w.prototype = {
        constructor: w,
        reset: function(I) {
          if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(k), !I)
            for (var T in this)
              T.charAt(0) === "t" && Z.call(this, T) && !isNaN(+T.slice(1)) && (this[T] = void 0);
        },
        stop: function() {
          this.done = true;
          var I = this.tryEntries[0].completion;
          if (I.type === "throw")
            throw I.arg;
          return this.rval;
        },
        dispatchException: function(I) {
          if (this.done)
            throw I;
          var T = this;
          function f(C, m) {
            return x.type = "throw", x.arg = I, T.next = C, m && (T.method = "next", T.arg = void 0), !!m;
          }
          for (var P = this.tryEntries.length - 1; P >= 0; --P) {
            var E = this.tryEntries[P], x = E.completion;
            if (E.tryLoc === "root")
              return f("end");
            if (E.tryLoc <= this.prev) {
              var _ = Z.call(E, "catchLoc"), g = Z.call(E, "finallyLoc");
              if (_ && g) {
                if (this.prev < E.catchLoc)
                  return f(E.catchLoc, true);
                if (this.prev < E.finallyLoc)
                  return f(E.finallyLoc);
              } else if (_) {
                if (this.prev < E.catchLoc)
                  return f(E.catchLoc, true);
              } else {
                if (!g)
                  throw Error("try statement without catch or finally");
                if (this.prev < E.finallyLoc)
                  return f(E.finallyLoc);
              }
            }
          }
        },
        abrupt: function(I, T) {
          for (var f = this.tryEntries.length - 1; f >= 0; --f) {
            var P = this.tryEntries[f];
            if (P.tryLoc <= this.prev && Z.call(P, "finallyLoc") && this.prev < P.finallyLoc) {
              var E = P;
              break;
            }
          }
          E && (I === "break" || I === "continue") && E.tryLoc <= T && T <= E.finallyLoc && (E = null);
          var x = E ? E.completion : {};
          return x.type = I, x.arg = T, E ? (this.method = "next", this.next = E.finallyLoc, X) : this.complete(x);
        },
        complete: function(I, T) {
          if (I.type === "throw")
            throw I.arg;
          return I.type === "break" || I.type === "continue" ? this.next = I.arg : I.type === "return" ? (this.rval = this.arg = I.arg, this.method = "return", this.next = "end") : I.type === "normal" && T && (this.next = T), X;
        },
        finish: function(I) {
          for (var T = this.tryEntries.length - 1; T >= 0; --T) {
            var f = this.tryEntries[T];
            if (f.finallyLoc === I)
              return this.complete(f.completion, f.afterLoc), k(f), X;
          }
        },
        catch: function(I) {
          for (var T = this.tryEntries.length - 1; T >= 0; --T) {
            var f = this.tryEntries[T];
            if (f.tryLoc === I) {
              var P = f.completion;
              if (P.type === "throw") {
                var E = P.arg;
                k(f);
              }
              return E;
            }
          }
          throw Error("illegal catch attempt");
        },
        delegateYield: function(I, T, f) {
          return this.delegate = { iterator: S(I), resultName: T, nextLoc: f }, this.method === "next" && (this.arg = void 0), X;
        }
      }, Q;
    }
    function BB(Q, J, Z, K, $, H, G) {
      try {
        var q = Q[H](G), B = q.value;
      } catch (W) {
        Z(W);
        return;
      }
      if (q.done)
        J(B);
      else
        Promise.resolve(B).then(K, $);
    }
    function a8(Q) {
      return function() {
        var J = this, Z = arguments;
        return new Promise(function(K, $) {
          var H = Q.apply(J, Z);
          function G(B) {
            BB(H, K, $, G, q, "next", B);
          }
          function q(B) {
            BB(H, K, $, G, q, "throw", B);
          }
          G(void 0);
        });
      };
    }
    function LB(Q, J) {
      if (!(Q instanceof J))
        throw TypeError("Cannot call a class as a function");
    }
    function WB(Q, J) {
      for (var Z = 0; Z < J.length; Z++) {
        var K = J[Z];
        if (K.enumerable = K.enumerable || false, K.configurable = true, "value" in K)
          K.writable = true;
        Object.defineProperty(Q, NB(K.key), K);
      }
    }
    function YB(Q, J, Z) {
      if (J)
        WB(Q.prototype, J);
      if (Z)
        WB(Q, Z);
      return Object.defineProperty(Q, "prototype", { writable: false }), Q;
    }
    function LQ(Q, J, Z) {
      if (J = NB(J), J in Q)
        Object.defineProperty(Q, J, {
          value: Z,
          enumerable: true,
          configurable: true,
          writable: true
        });
      else
        Q[J] = Z;
      return Q;
    }
    function FX(Q, J) {
      if (typeof J !== "function" && J !== null)
        throw TypeError("Super expression must either be null or a function");
      if (Q.prototype = Object.create(J && J.prototype, {
        constructor: { value: Q, writable: true, configurable: true }
      }), Object.defineProperty(Q, "prototype", { writable: false }), J)
        o1(Q, J);
    }
    function l1(Q) {
      return l1 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(Z) {
        return Z.__proto__ || Object.getPrototypeOf(Z);
      }, l1(Q);
    }
    function o1(Q, J) {
      return o1 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(K, $) {
        return K.__proto__ = $, K;
      }, o1(Q, J);
    }
    function RB() {
      if (typeof Reflect > "u" || !Reflect.construct)
        return false;
      if (Reflect.construct.sham)
        return false;
      if (typeof Proxy === "function")
        return true;
      try {
        return Boolean.prototype.valueOf.call(
          Reflect.construct(Boolean, [], function() {
          })
        ), true;
      } catch (Q) {
        return false;
      }
    }
    function YQ(Q, J, Z) {
      if (RB())
        YQ = Reflect.construct.bind();
      else
        YQ = function($, H, G) {
          var q = [null];
          q.push.apply(q, H);
          var B = Function.bind.apply($, q), W = new B();
          if (G)
            o1(W, G.prototype);
          return W;
        };
      return YQ.apply(null, arguments);
    }
    function VX(Q) {
      return Function.toString.call(Q).indexOf("[native code]") !== -1;
    }
    function UH(Q) {
      var J = typeof Map === "function" ? /* @__PURE__ */ new Map() : void 0;
      return UH = function(K) {
        if (K === null || !VX(K))
          return K;
        if (typeof K !== "function")
          throw TypeError("Super expression must either be null or a function");
        if (typeof J < "u") {
          if (J.has(K))
            return J.get(K);
          J.set(K, $);
        }
        function $() {
          return YQ(K, arguments, l1(this).constructor);
        }
        return $.prototype = Object.create(K.prototype, {
          constructor: {
            value: $,
            enumerable: false,
            writable: true,
            configurable: true
          }
        }), o1($, K);
      }, UH(Q);
    }
    function RQ(Q) {
      if (Q === void 0)
        throw ReferenceError(
          "this hasn't been initialised - super() hasn't been called"
        );
      return Q;
    }
    function DX(Q, J) {
      if (J && (typeof J === "object" || typeof J === "function"))
        return J;
      else if (J !== void 0)
        throw TypeError(
          "Derived constructors may only return object or undefined"
        );
      return RQ(Q);
    }
    function MX(Q) {
      var J = RB();
      return function() {
        var K = l1(Q), $;
        if (J) {
          var H = l1(this).constructor;
          $ = Reflect.construct(K, arguments, H);
        } else
          $ = K.apply(this, arguments);
        return DX(this, $);
      };
    }
    function OX(Q, J) {
      return EX(Q) || jX(Q, J) || AX(Q, J) || CX();
    }
    function EX(Q) {
      if (Array.isArray(Q))
        return Q;
    }
    function AX(Q, J) {
      if (!Q)
        return;
      if (typeof Q === "string")
        return UB(Q, J);
      var Z = Object.prototype.toString.call(Q).slice(8, -1);
      if (Z === "Object" && Q.constructor)
        Z = Q.constructor.name;
      if (Z === "Map" || Z === "Set")
        return Array.from(Q);
      if (Z === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Z))
        return UB(Q, J);
    }
    function UB(Q, J) {
      if (J == null || J > Q.length)
        J = Q.length;
      for (var Z = 0, K = Array(J); Z < J; Z++)
        K[Z] = Q[Z];
      return K;
    }
    function CX() {
      throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }
    function kX(Q, J) {
      if (typeof Q !== "object" || Q === null)
        return Q;
      var Z = Q[Symbol.toPrimitive];
      if (Z !== void 0) {
        var K = Z.call(Q, J || "default");
        if (typeof K !== "object")
          return K;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return (J === "string" ? String : Number)(Q);
    }
    function NB(Q) {
      var J = kX(Q, "string");
      return typeof J === "symbol" ? J : String(J);
    }
    var IX = typeof global < "u" && {}.toString.call(global) === "[object global]", PX = typeof Bun < "u", wX = typeof Deno < "u", jB = IX || PX || wX;
    function XB(Q, J) {
      if (Q.indexOf(J.toLowerCase()) === 0)
        return Q;
      return "".concat(J.toLowerCase()).concat(Q.substr(0, 1).toUpperCase()).concat(Q.substr(1));
    }
    function TX(Q) {
      return Boolean(
        Q && Q.nodeType === 1 && "nodeName" in Q && Q.ownerDocument && Q.ownerDocument.defaultView
      );
    }
    function SX(Q) {
      return !isNaN(parseFloat(Q)) && isFinite(Q) && Math.floor(Q) == Q;
    }
    function iJ(Q) {
      return /^(https?:)?\/\/((((player|www)\.)?vimeo\.com)|((player\.)?[a-zA-Z0-9-]+\.(videoji\.(hk|cn)|vimeo\.work)))(?=$|\/)/.test(
        Q
      );
    }
    function FB(Q) {
      var J = /^https:\/\/player\.((vimeo\.com)|([a-zA-Z0-9-]+\.(videoji\.(hk|cn)|vimeo\.work)))\/video\/\d+/;
      return J.test(Q);
    }
    function bX(Q) {
      var J = (Q || "").match(/^(?:https?:)?(?:\/\/)?([^/?]+)/), Z = (J && J[1] || "").replace("player.", ""), K = [".videoji.hk", ".vimeo.work", ".videoji.cn"];
      for (var $ = 0, H = K; $ < H.length; $++) {
        var G = H[$];
        if (Z.endsWith(G))
          return Z;
      }
      return "vimeo.com";
    }
    function VB() {
      var Q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, J = Q.id, Z = Q.url, K = J || Z;
      if (!K)
        throw Error(
          "An id or url must be passed, either in an options object or as a data-vimeo-id or data-vimeo-url attribute."
        );
      if (SX(K))
        return "https://vimeo.com/".concat(K);
      if (iJ(K))
        return K.replace("http:", "https:");
      if (J)
        throw TypeError("\u201C".concat(J, "\u201D is not a valid video id."));
      throw TypeError("\u201C".concat(K, "\u201D is not a vimeo.com url."));
    }
    var zB = function(J, Z, K) {
      var $ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "addEventListener", H = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : "removeEventListener", G = typeof Z === "string" ? [Z] : Z;
      return G.forEach(function(q) {
        J[$](q, K);
      }), {
        cancel: function() {
          return G.forEach(function(B) {
            return J[H](B, K);
          });
        }
      };
    };
    function FQ(Q) {
      var J = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : document;
      if (!Q || !J || typeof J.querySelectorAll !== "function")
        return null;
      var Z = J.querySelectorAll("iframe");
      for (var K = 0; K < Z.length; K++)
        if (Z[K] && Z[K].contentWindow === Q)
          return Z[K];
      return null;
    }
    var xX = typeof Array.prototype.indexOf < "u", fX = typeof window < "u" && typeof window.postMessage < "u";
    if (!jB && (!xX || !fX))
      throw Error(
        "Sorry, the Vimeo Player API is not available in this browser."
      );
    var uZ = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
    function hX(Q, J) {
      return J = { exports: {} }, Q(J, J.exports), J.exports;
    }
    (function(Q) {
      if (Q.WeakMap)
        return;
      var J = Object.prototype.hasOwnProperty, Z = Object.defineProperty && function() {
        try {
          return Object.defineProperty({}, "x", { value: 1 }).x === 1;
        } catch (H) {
        }
      }(), K = function(H, G, q) {
        if (Z)
          Object.defineProperty(H, G, {
            configurable: true,
            writable: true,
            value: q
          });
        else
          H[G] = q;
      };
      Q.WeakMap = function() {
        function H() {
          if (this === void 0)
            throw TypeError("Constructor WeakMap requires 'new'");
          if (K(this, "_id", q("_WeakMap")), arguments.length > 0)
            throw TypeError("WeakMap iterable is not supported");
        }
        K(H.prototype, "delete", function(W) {
          if (G(this, "delete"), !$(W))
            return false;
          var U = W[this._id];
          if (U && U[0] === W)
            return delete W[this._id], true;
          return false;
        }), K(H.prototype, "get", function(W) {
          if (G(this, "get"), !$(W))
            return;
          var U = W[this._id];
          if (U && U[0] === W)
            return U[1];
          return;
        }), K(H.prototype, "has", function(W) {
          if (G(this, "has"), !$(W))
            return false;
          var U = W[this._id];
          if (U && U[0] === W)
            return true;
          return false;
        }), K(H.prototype, "set", function(W, U) {
          if (G(this, "set"), !$(W))
            throw TypeError("Invalid value used as weak map key");
          var X = W[this._id];
          if (X && X[0] === W)
            return X[1] = U, this;
          return K(W, this._id, [W, U]), this;
        });
        function G(W, U) {
          if (!$(W) || !J.call(W, "_id"))
            throw TypeError(
              U + " method called on incompatible receiver " + typeof W
            );
        }
        function q(W) {
          return W + "_" + B() + "." + B();
        }
        function B() {
          return Math.random().toString().substring(2);
        }
        return K(H, "_polyfill", true), H;
      }();
      function $(H) {
        return Object(H) === H;
      }
    })(
      typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof uZ < "u" ? uZ : uZ
    );
    var KJ = hX(function(Q) {
      (function(Z, K, $) {
        if (K[Z] = K[Z] || $(), Q.exports)
          Q.exports = K[Z];
      })("Promise", typeof uZ < "u" ? uZ : uZ, function() {
        var Z, K, $, H = Object.prototype.toString, G = typeof setImmediate < "u" ? function(j) {
          return setImmediate(j);
        } : setTimeout;
        try {
          Object.defineProperty({}, "x", {}), Z = function(j, D, M, O) {
            return Object.defineProperty(j, D, {
              value: M,
              writable: true,
              configurable: O !== false
            });
          };
        } catch (F) {
          Z = function(D, M, O) {
            return D[M] = O, D;
          };
        }
        $ = /* @__PURE__ */ function() {
          var j, D, M;
          function O(A, k) {
            this.fn = A, this.self = k, this.next = void 0;
          }
          return {
            add: function(k, w) {
              if (M = new O(k, w), D)
                D.next = M;
              else
                j = M;
              D = M, M = void 0;
            },
            drain: function() {
              var k = j;
              j = D = K = void 0;
              while (k)
                k.fn.call(k.self), k = k.next;
            }
          };
        }();
        function q(F, j) {
          if ($.add(F, j), !K)
            K = G($.drain);
        }
        function B(F) {
          var j, D = typeof F;
          if (F != null && (D == "object" || D == "function"))
            j = F.then;
          return typeof j == "function" ? j : false;
        }
        function W() {
          for (var F = 0; F < this.chain.length; F++)
            U(
              this,
              this.state === 1 ? this.chain[F].success : this.chain[F].failure,
              this.chain[F]
            );
          this.chain.length = 0;
        }
        function U(F, j, D) {
          var M, O;
          try {
            if (j === false)
              D.reject(F.msg);
            else {
              if (j === true)
                M = F.msg;
              else
                M = j.call(void 0, F.msg);
              if (M === D.promise)
                D.reject(TypeError("Promise-chain cycle"));
              else if (O = B(M))
                O.call(M, D.resolve, D.reject);
              else
                D.resolve(M);
            }
          } catch (A) {
            D.reject(A);
          }
        }
        function X(F) {
          var j, D = this;
          if (D.triggered)
            return;
          if (D.triggered = true, D.def)
            D = D.def;
          try {
            if (j = B(F))
              q(function() {
                var M = new R(D);
                try {
                  j.call(
                    F,
                    function() {
                      X.apply(M, arguments);
                    },
                    function() {
                      z.apply(M, arguments);
                    }
                  );
                } catch (O) {
                  z.call(M, O);
                }
              });
            else if (D.msg = F, D.state = 1, D.chain.length > 0)
              q(W, D);
          } catch (M) {
            z.call(new R(D), M);
          }
        }
        function z(F) {
          var j = this;
          if (j.triggered)
            return;
          if (j.triggered = true, j.def)
            j = j.def;
          if (j.msg = F, j.state = 2, j.chain.length > 0)
            q(W, j);
        }
        function L(F, j, D, M) {
          for (var O = 0; O < j.length; O++)
            (function(k) {
              F.resolve(j[k]).then(function(S) {
                D(k, S);
              }, M);
            })(O);
        }
        function R(F) {
          this.def = F, this.triggered = false;
        }
        function Y(F) {
          this.promise = F, this.state = 0, this.triggered = false, this.chain = [], this.msg = void 0;
        }
        function N(F) {
          if (typeof F != "function")
            throw TypeError("Not a function");
          if (this.__NPO__ !== 0)
            throw TypeError("Not a promise");
          this.__NPO__ = 1;
          var j = new Y(this);
          this.then = function(M, O) {
            var A = {
              success: typeof M == "function" ? M : true,
              failure: typeof O == "function" ? O : false
            };
            if (A.promise = new this.constructor(function(w, S) {
              if (typeof w != "function" || typeof S != "function")
                throw TypeError("Not a function");
              A.resolve = w, A.reject = S;
            }), j.chain.push(A), j.state !== 0)
              q(W, j);
            return A.promise;
          }, this.catch = function(M) {
            return this.then(void 0, M);
          };
          try {
            F.call(
              void 0,
              function(M) {
                X.call(j, M);
              },
              function(M) {
                z.call(j, M);
              }
            );
          } catch (D) {
            z.call(j, D);
          }
        }
        var V = Z({}, "constructor", N, false);
        return N.prototype = V, Z(V, "__NPO__", 0, false), Z(N, "resolve", function(j) {
          var D = this;
          if (j && typeof j == "object" && j.__NPO__ === 1)
            return j;
          return new D(function(O, A) {
            if (typeof O != "function" || typeof A != "function")
              throw TypeError("Not a function");
            O(j);
          });
        }), Z(N, "reject", function(j) {
          return new this(function(M, O) {
            if (typeof M != "function" || typeof O != "function")
              throw TypeError("Not a function");
            O(j);
          });
        }), Z(N, "all", function(j) {
          var D = this;
          if (H.call(j) != "[object Array]")
            return D.reject(TypeError("Not an array"));
          if (j.length === 0)
            return D.resolve([]);
          return new D(function(O, A) {
            if (typeof O != "function" || typeof A != "function")
              throw TypeError("Not a function");
            var k = j.length, w = Array(k), S = 0;
            L(
              D,
              j,
              function(I, T) {
                if (w[I] = T, ++S === k)
                  O(w);
              },
              A
            );
          });
        }), Z(N, "race", function(j) {
          var D = this;
          if (H.call(j) != "[object Array]")
            return D.reject(TypeError("Not an array"));
          return new D(function(O, A) {
            if (typeof O != "function" || typeof A != "function")
              throw TypeError("Not a function");
            L(
              D,
              j,
              function(w, S) {
                O(S);
              },
              A
            );
          });
        }), N;
      });
    }), sJ = /* @__PURE__ */ new WeakMap();
    function c1(Q, J, Z) {
      var K = sJ.get(Q.element) || {};
      if (!(J in K))
        K[J] = [];
      K[J].push(Z), sJ.set(Q.element, K);
    }
    function NQ(Q, J) {
      var Z = sJ.get(Q.element) || {};
      return Z[J] || [];
    }
    function jQ(Q, J, Z) {
      var K = sJ.get(Q.element) || {};
      if (!K[J])
        return true;
      if (!Z)
        return K[J] = [], sJ.set(Q.element, K), true;
      var $ = K[J].indexOf(Z);
      if ($ !== -1)
        K[J].splice($, 1);
      return sJ.set(Q.element, K), K[J] && K[J].length === 0;
    }
    function yX(Q, J) {
      var Z = NQ(Q, J);
      if (Z.length < 1)
        return false;
      var K = Z.shift();
      return jQ(Q, J, K), K;
    }
    function _X(Q, J) {
      var Z = sJ.get(Q);
      sJ.set(J, Z), sJ.delete(Q);
    }
    function i1(Q) {
      if (typeof Q === "string")
        try {
          Q = JSON.parse(Q);
        } catch (J) {
          return console.warn(J), {};
        }
      return Q;
    }
    function r8(Q, J, Z) {
      if (!Q.element.contentWindow || !Q.element.contentWindow.postMessage)
        return;
      var K = { method: J };
      if (Z !== void 0)
        K.value = Z;
      var $ = parseFloat(
        navigator.userAgent.toLowerCase().replace(/^.*msie (\d+).*$/, "$1")
      );
      if ($ >= 8 && $ < 10)
        K = JSON.stringify(K);
      Q.element.contentWindow.postMessage(K, Q.origin);
    }
    function vX(Q, J) {
      J = i1(J);
      var Z = [], K;
      if (J.event) {
        if (J.event === "error") {
          var $ = NQ(Q, J.data.method);
          $.forEach(function(G) {
            var q = Error(J.data.message);
            q.name = J.data.name, G.reject(q), jQ(Q, J.data.method, G);
          });
        }
        Z = NQ(Q, "event:".concat(J.event)), K = J.data;
      } else if (J.method) {
        var H = yX(Q, J.method);
        if (H)
          Z.push(H), K = J.value;
      }
      Z.forEach(function(G) {
        try {
          if (typeof G === "function") {
            G.call(Q, K);
            return;
          }
          G.resolve(K);
        } catch (q) {
        }
      });
    }
    var uX = [
      "airplay",
      "audio_tracks",
      "audiotrack",
      "autopause",
      "autoplay",
      "background",
      "byline",
      "cc",
      "chapter_id",
      "chapters",
      "chromecast",
      "color",
      "colors",
      "controls",
      "dnt",
      "end_time",
      "fullscreen",
      "height",
      "id",
      "initial_quality",
      "interactive_params",
      "keyboard",
      "loop",
      "maxheight",
      "max_quality",
      "maxwidth",
      "min_quality",
      "muted",
      "play_button_position",
      "playsinline",
      "portrait",
      "preload",
      "progress_bar",
      "quality",
      "quality_selector",
      "responsive",
      "skipping_forward",
      "speed",
      "start_time",
      "texttrack",
      "thumbnail_id",
      "title",
      "transcript",
      "transparent",
      "unmute_button",
      "url",
      "vimeo_logo",
      "volume",
      "watch_full_video",
      "width"
    ];
    function DB(Q) {
      var J = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      return uX.reduce(function(Z, K) {
        var $ = Q.getAttribute("data-vimeo-".concat(K));
        if ($ || $ === "")
          Z[K] = $ === "" ? 1 : $;
        return Z;
      }, J);
    }
    function XH(Q, J) {
      var Z = Q.html;
      if (!J)
        throw TypeError("An element must be provided");
      if (J.getAttribute("data-vimeo-initialized") !== null)
        return J.querySelector("iframe");
      var K = document.createElement("div");
      return K.innerHTML = Z, J.appendChild(K.firstChild), J.setAttribute("data-vimeo-initialized", "true"), J.querySelector("iframe");
    }
    function MB(Q) {
      var J = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, Z = arguments.length > 2 ? arguments[2] : void 0;
      return new Promise(function(K, $) {
        if (!iJ(Q))
          throw TypeError("\u201C".concat(Q, "\u201D is not a vimeo.com url."));
        var H = bX(Q), G = "https://".concat(H, "/api/oembed.json?url=").concat(encodeURIComponent(Q));
        for (var q in J)
          if (J.hasOwnProperty(q))
            G += "&".concat(q, "=").concat(encodeURIComponent(J[q]));
        var B = "XDomainRequest" in window ? new XDomainRequest() : new XMLHttpRequest();
        B.open("GET", G, true), B.onload = function() {
          if (B.status === 404) {
            $(Error("\u201C".concat(Q, "\u201D was not found.")));
            return;
          }
          if (B.status === 403) {
            $(Error("\u201C".concat(Q, "\u201D is not embeddable.")));
            return;
          }
          try {
            var W = JSON.parse(B.responseText);
            if (W.domain_status_code === 403) {
              XH(W, Z), $(Error("\u201C".concat(Q, "\u201D is not embeddable.")));
              return;
            }
            K(W);
          } catch (U) {
            $(U);
          }
        }, B.onerror = function() {
          var W = B.status ? " (".concat(B.status, ")") : "";
          $(
            Error(
              "There was an error fetching the embed code from Vimeo".concat(
                W,
                "."
              )
            )
          );
        }, B.send();
      });
    }
    function gX() {
      var Q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : document, J = [].slice.call(
        Q.querySelectorAll("[data-vimeo-id], [data-vimeo-url]")
      ), Z = function($) {
        if ("console" in window && console.error)
          console.error("There was an error creating an embed: ".concat($));
      };
      J.forEach(function(K) {
        try {
          if (K.getAttribute("data-vimeo-defer") !== null)
            return;
          var $ = DB(K), H = VB($);
          MB(H, $, K).then(function(G) {
            return XH(G, K);
          }).catch(Z);
        } catch (G) {
          Z(G);
        }
      });
    }
    function dX() {
      var Q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : document;
      if (window.VimeoPlayerResizeEmbeds_)
        return;
      window.VimeoPlayerResizeEmbeds_ = true;
      var J = function(K) {
        if (!iJ(K.origin))
          return;
        if (!K.data || K.data.event !== "spacechange")
          return;
        var $ = K.source ? FQ(K.source, Q) : null;
        if ($) {
          var H = $.parentElement;
          H.style.paddingBottom = "".concat(K.data.data[0].bottom, "px");
        }
      };
      window.addEventListener("message", J);
    }
    function mX() {
      var Q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : document;
      if (window.VimeoSeoMetadataAppended)
        return;
      window.VimeoSeoMetadataAppended = true;
      var J = function(K) {
        if (!iJ(K.origin))
          return;
        var $ = i1(K.data);
        if (!$ || $.event !== "ready")
          return;
        var H = K.source ? FQ(K.source, Q) : null;
        if (H && FB(H.src)) {
          var G = new zH(H);
          G.callMethod("appendVideoMetadata", window.location.href);
        }
      };
      window.addEventListener("message", J);
    }
    function pX() {
      var Q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : document;
      if (window.VimeoCheckedUrlTimeParam)
        return;
      window.VimeoCheckedUrlTimeParam = true;
      var J = function($) {
        if ("console" in window && console.error)
          console.error("There was an error getting video Id: ".concat($));
      }, Z = function($) {
        if (!iJ($.origin))
          return;
        var H = i1($.data);
        if (!H || H.event !== "ready")
          return;
        var G = $.source ? FQ($.source, Q) : null;
        if (G && FB(G.src)) {
          var q = new zH(G);
          q.getVideoId().then(function(B) {
            var W = new RegExp("[?&]vimeo_t_".concat(B, "=([^&#]*)")).exec(
              window.location.href
            );
            if (W && W[1]) {
              var U = decodeURI(W[1]);
              q.setCurrentTime(U);
            }
            return;
          }).catch(J);
        }
      };
      window.addEventListener("message", Z);
    }
    function cX() {
      if (window.VimeoDRMEmbedsUpdated)
        return;
      window.VimeoDRMEmbedsUpdated = true;
      var Q = function(Z) {
        if (!iJ(Z.origin))
          return;
        var K = i1(Z.data);
        if (!K || K.event !== "drminitfailed")
          return;
        var $ = Z.source ? FQ(Z.source) : null;
        if (!$)
          return;
        var H = $.getAttribute("allow") || "", G = H.includes("encrypted-media");
        if (!G) {
          $.setAttribute("allow", "".concat(H, "; encrypted-media"));
          var q = new URL($.getAttribute("src"));
          q.searchParams.set("forcereload", "drm"), $.setAttribute("src", q.toString());
          return;
        }
      };
      window.addEventListener("message", Q);
    }
    function lX() {
      var Q = function() {
        var K, $ = [
          [
            "requestFullscreen",
            "exitFullscreen",
            "fullscreenElement",
            "fullscreenEnabled",
            "fullscreenchange",
            "fullscreenerror"
          ],
          [
            "webkitRequestFullscreen",
            "webkitExitFullscreen",
            "webkitFullscreenElement",
            "webkitFullscreenEnabled",
            "webkitfullscreenchange",
            "webkitfullscreenerror"
          ],
          [
            "webkitRequestFullScreen",
            "webkitCancelFullScreen",
            "webkitCurrentFullScreenElement",
            "webkitCancelFullScreen",
            "webkitfullscreenchange",
            "webkitfullscreenerror"
          ],
          [
            "mozRequestFullScreen",
            "mozCancelFullScreen",
            "mozFullScreenElement",
            "mozFullScreenEnabled",
            "mozfullscreenchange",
            "mozfullscreenerror"
          ],
          [
            "msRequestFullscreen",
            "msExitFullscreen",
            "msFullscreenElement",
            "msFullscreenEnabled",
            "MSFullscreenChange",
            "MSFullscreenError"
          ]
        ], H = 0, G = $.length, q = {};
        for (; H < G; H++)
          if (K = $[H], K && K[1] in document) {
            for (H = 0; H < K.length; H++)
              q[$[0][H]] = K[H];
            return q;
          }
        return false;
      }(), J = {
        fullscreenchange: Q.fullscreenchange,
        fullscreenerror: Q.fullscreenerror
      }, Z = {
        request: function($) {
          return new Promise(function(H, G) {
            var q = function W() {
              Z.off("fullscreenchange", W), H();
            };
            Z.on("fullscreenchange", q), $ = $ || document.documentElement;
            var B = $[Q.requestFullscreen]();
            if (B instanceof Promise)
              B.then(q).catch(G);
          });
        },
        exit: function() {
          return new Promise(function($, H) {
            if (!Z.isFullscreen) {
              $();
              return;
            }
            var G = function B() {
              Z.off("fullscreenchange", B), $();
            };
            Z.on("fullscreenchange", G);
            var q = document[Q.exitFullscreen]();
            if (q instanceof Promise)
              q.then(G).catch(H);
          });
        },
        on: function($, H) {
          var G = J[$];
          if (G)
            document.addEventListener(G, H);
        },
        off: function($, H) {
          var G = J[$];
          if (G)
            document.removeEventListener(G, H);
        }
      };
      return Object.defineProperties(Z, {
        isFullscreen: {
          get: function() {
            return Boolean(document[Q.fullscreenElement]);
          }
        },
        element: {
          enumerable: true,
          get: function() {
            return document[Q.fullscreenElement];
          }
        },
        isEnabled: {
          enumerable: true,
          get: function() {
            return Boolean(document[Q.fullscreenEnabled]);
          }
        }
      }), Z;
    }
    var oX = {
      role: "viewer",
      autoPlayMuted: true,
      allowedDrift: 0.3,
      maxAllowedDrift: 1,
      minCheckInterval: 0.1,
      maxRateAdjustment: 0.2,
      maxTimeToCatchUp: 1
    }, iX = function(Q) {
      FX(Z, Q);
      var J = MX(Z);
      function Z(K, $) {
        var H, G = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, q = arguments.length > 3 ? arguments[3] : void 0;
        return LB(this, Z), H = J.call(this), LQ(RQ(H), "logger", void 0), LQ(RQ(H), "speedAdjustment", 0), LQ(
          RQ(H),
          "adjustSpeed",
          function() {
            var B = a8(
              T9().mark(function W(U, X) {
                var z;
                return T9().wrap(function(R) {
                  while (true)
                    switch (R.prev = R.next) {
                      case 0:
                        if (H.speedAdjustment !== X) {
                          R.next = 2;
                          break;
                        }
                        return R.abrupt("return");
                      case 2:
                        return R.next = 4, U.getPlaybackRate();
                      case 4:
                        return R.t0 = R.sent, R.t1 = H.speedAdjustment, R.t2 = R.t0 - R.t1, R.t3 = X, z = R.t2 + R.t3, H.log("New playbackRate:  ".concat(z)), R.next = 12, U.setPlaybackRate(z);
                      case 12:
                        H.speedAdjustment = X;
                      case 13:
                      case "end":
                        return R.stop();
                    }
                }, W);
              })
            );
            return function(W, U) {
              return B.apply(this, arguments);
            };
          }()
        ), H.logger = q, H.init($, K, qB(qB({}, oX), G)), H;
      }
      return YB(Z, [
        {
          key: "disconnect",
          value: function() {
            this.dispatchEvent(new Event("disconnect"));
          }
        },
        {
          key: "init",
          value: function() {
            var K = a8(
              T9().mark(function H(G, q, B) {
                var W = this, U, X, z;
                return T9().wrap(
                  function(R) {
                    while (true)
                      switch (R.prev = R.next) {
                        case 0:
                          return R.next = 2, this.waitForTOReadyState(G, "open");
                        case 2:
                          if (B.role !== "viewer") {
                            R.next = 10;
                            break;
                          }
                          return R.next = 5, this.updatePlayer(G, q, B);
                        case 5:
                          U = zB(G, "change", function() {
                            return W.updatePlayer(G, q, B);
                          }), X = this.maintainPlaybackPosition(G, q, B), this.addEventListener("disconnect", function() {
                            X.cancel(), U.cancel();
                          }), R.next = 14;
                          break;
                        case 10:
                          return R.next = 12, this.updateTimingObject(G, q);
                        case 12:
                          z = zB(
                            q,
                            ["seeked", "play", "pause", "ratechange"],
                            function() {
                              return W.updateTimingObject(G, q);
                            },
                            "on",
                            "off"
                          ), this.addEventListener("disconnect", function() {
                            return z.cancel();
                          });
                        case 14:
                        case "end":
                          return R.stop();
                      }
                  },
                  H,
                  this
                );
              })
            );
            function $(H, G, q) {
              return K.apply(this, arguments);
            }
            return $;
          }()
        },
        {
          key: "updateTimingObject",
          value: function() {
            var K = a8(
              T9().mark(function H(G, q) {
                var B, W, U, X, z;
                return T9().wrap(function(R) {
                  while (true)
                    switch (R.prev = R.next) {
                      case 0:
                        return R.next = 2, Promise.all([
                          q.getCurrentTime(),
                          q.getPaused(),
                          q.getPlaybackRate()
                        ]);
                      case 2:
                        B = R.sent, W = OX(B, 3), U = W[0], X = W[1], z = W[2], G.update({ position: U, velocity: X ? 0 : z });
                      case 8:
                      case "end":
                        return R.stop();
                    }
                }, H);
              })
            );
            function $(H, G) {
              return K.apply(this, arguments);
            }
            return $;
          }()
        },
        {
          key: "updatePlayer",
          value: function() {
            var K = a8(
              T9().mark(function H(G, q, B) {
                var W, U, X;
                return T9().wrap(
                  function(L) {
                    while (true)
                      switch (L.prev = L.next) {
                        case 0:
                          if (W = G.query(), U = W.position, X = W.velocity, typeof U === "number")
                            q.setCurrentTime(U);
                          if (typeof X !== "number") {
                            L.next = 25;
                            break;
                          }
                          if (X !== 0) {
                            L.next = 11;
                            break;
                          }
                          return L.next = 6, q.getPaused();
                        case 6:
                          if (L.t0 = L.sent, L.t0 !== false) {
                            L.next = 9;
                            break;
                          }
                          q.pause();
                        case 9:
                          L.next = 25;
                          break;
                        case 11:
                          if (!(X > 0)) {
                            L.next = 25;
                            break;
                          }
                          return L.next = 14, q.getPaused();
                        case 14:
                          if (L.t1 = L.sent, L.t1 !== true) {
                            L.next = 19;
                            break;
                          }
                          return L.next = 18, q.play().catch(
                            function() {
                              var R = a8(
                                T9().mark(function Y(N) {
                                  return T9().wrap(function(F) {
                                    while (true)
                                      switch (F.prev = F.next) {
                                        case 0:
                                          if (!(N.name === "NotAllowedError" && B.autoPlayMuted)) {
                                            F.next = 5;
                                            break;
                                          }
                                          return F.next = 3, q.setMuted(true);
                                        case 3:
                                          return F.next = 5, q.play().catch(function(j) {
                                            return console.error(
                                              "Couldn't play the video from TimingSrcConnector. Error:",
                                              j
                                            );
                                          });
                                        case 5:
                                        case "end":
                                          return F.stop();
                                      }
                                  }, Y);
                                })
                              );
                              return function(Y) {
                                return R.apply(this, arguments);
                              };
                            }()
                          );
                        case 18:
                          this.updatePlayer(G, q, B);
                        case 19:
                          return L.next = 21, q.getPlaybackRate();
                        case 21:
                          if (L.t2 = L.sent, L.t3 = X, L.t2 === L.t3) {
                            L.next = 25;
                            break;
                          }
                          q.setPlaybackRate(X);
                        case 25:
                        case "end":
                          return L.stop();
                      }
                  },
                  H,
                  this
                );
              })
            );
            function $(H, G, q) {
              return K.apply(this, arguments);
            }
            return $;
          }()
        },
        {
          key: "maintainPlaybackPosition",
          value: function($, H, G) {
            var q = this, B = G.allowedDrift, W = G.maxAllowedDrift, U = G.minCheckInterval, X = G.maxRateAdjustment, z = G.maxTimeToCatchUp, L = Math.min(z, Math.max(U, W)) * 1e3, R = function() {
              var N = a8(
                T9().mark(function V() {
                  var F, j, D, M, O;
                  return T9().wrap(function(k) {
                    while (true)
                      switch (k.prev = k.next) {
                        case 0:
                          if (k.t0 = $.query().velocity === 0, k.t0) {
                            k.next = 6;
                            break;
                          }
                          return k.next = 4, H.getPaused();
                        case 4:
                          k.t1 = k.sent, k.t0 = k.t1 === true;
                        case 6:
                          if (!k.t0) {
                            k.next = 8;
                            break;
                          }
                          return k.abrupt("return");
                        case 8:
                          return k.t2 = $.query().position, k.next = 11, H.getCurrentTime();
                        case 11:
                          if (k.t3 = k.sent, F = k.t2 - k.t3, j = Math.abs(F), q.log("Drift: ".concat(F)), !(j > W)) {
                            k.next = 22;
                            break;
                          }
                          return k.next = 18, q.adjustSpeed(H, 0);
                        case 18:
                          H.setCurrentTime($.query().position), q.log("Resync by currentTime"), k.next = 29;
                          break;
                        case 22:
                          if (!(j > B)) {
                            k.next = 29;
                            break;
                          }
                          return D = j / z, M = X, O = D < M ? (M - D) / 2 : M, k.next = 28, q.adjustSpeed(H, O * Math.sign(F));
                        case 28:
                          q.log("Resync by playbackRate");
                        case 29:
                        case "end":
                          return k.stop();
                      }
                  }, V);
                })
              );
              return function() {
                return N.apply(this, arguments);
              };
            }(), Y = setInterval(function() {
              return R();
            }, L);
            return {
              cancel: function() {
                return clearInterval(Y);
              }
            };
          }
        },
        {
          key: "log",
          value: function($) {
            var H;
            (H = this.logger) === null || H === void 0 || H.call(this, "TimingSrcConnector: ".concat($));
          }
        },
        {
          key: "waitForTOReadyState",
          value: function($, H) {
            return new Promise(function(G) {
              var q = function B() {
                if ($.readyState === H)
                  G();
                else
                  $.addEventListener("readystatechange", B, { once: true });
              };
              q();
            });
          }
        }
      ]), Z;
    }(UH(EventTarget)), vZ = /* @__PURE__ */ new WeakMap(), WH = /* @__PURE__ */ new WeakMap(), v9 = {}, zH = function() {
      function Q(J) {
        var Z = this, K = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        if (LB(this, Q), window.jQuery && J instanceof jQuery) {
          if (J.length > 1 && window.console && console.warn)
            console.warn(
              "A jQuery object with multiple elements was passed, using the first element."
            );
          J = J[0];
        }
        if (typeof document < "u" && typeof J === "string")
          J = document.getElementById(J);
        if (!TX(J))
          throw TypeError(
            "You must pass either a valid element or a valid id."
          );
        if (J.nodeName !== "IFRAME") {
          var $ = J.querySelector("iframe");
          if ($)
            J = $;
        }
        if (J.nodeName === "IFRAME" && !iJ(J.getAttribute("src") || ""))
          throw Error("The player element passed isn\u2019t a Vimeo embed.");
        if (vZ.has(J))
          return vZ.get(J);
        this._window = J.ownerDocument.defaultView, this.element = J, this.origin = "*";
        var H = new KJ(function(q, B) {
          if (Z._onMessage = function(X) {
            if (!iJ(X.origin) || Z.element.contentWindow !== X.source)
              return;
            if (Z.origin === "*")
              Z.origin = X.origin;
            var z = i1(X.data), L = z && z.event === "error", R = L && z.data && z.data.method === "ready";
            if (R) {
              var Y = Error(z.data.message);
              Y.name = z.data.name, B(Y);
              return;
            }
            var N = z && z.event === "ready", V = z && z.method === "ping";
            if (N || V) {
              Z.element.setAttribute("data-ready", "true"), q();
              return;
            }
            vX(Z, z);
          }, Z._window.addEventListener("message", Z._onMessage), Z.element.nodeName !== "IFRAME") {
            var W = DB(J, K), U = VB(W);
            MB(U, W, J).then(function(X) {
              var z = XH(X, J);
              return Z.element = z, Z._originalElement = J, _X(J, z), vZ.set(Z.element, Z), X;
            }).catch(B);
          }
        });
        if (WH.set(this, H), vZ.set(this.element, this), this.element.nodeName === "IFRAME")
          r8(this, "ping");
        if (v9.isEnabled) {
          var G = function() {
            return v9.exit();
          };
          this.fullscreenchangeHandler = function() {
            if (v9.isFullscreen)
              c1(Z, "event:exitFullscreen", G);
            else
              jQ(Z, "event:exitFullscreen", G);
            Z.ready().then(function() {
              r8(Z, "fullscreenchange", v9.isFullscreen);
            });
          }, v9.on("fullscreenchange", this.fullscreenchangeHandler);
        }
        return this;
      }
      return YB(
        Q,
        [
          {
            key: "callMethod",
            value: function(Z) {
              var K = this;
              for (var $ = arguments.length, H = Array($ > 1 ? $ - 1 : 0), G = 1; G < $; G++)
                H[G - 1] = arguments[G];
              if (Z === void 0 || Z === null)
                throw TypeError("You must pass a method name.");
              return new KJ(function(q, B) {
                return K.ready().then(function() {
                  if (c1(K, Z, { resolve: q, reject: B }), H.length === 0)
                    H = {};
                  else if (H.length === 1)
                    H = H[0];
                  r8(K, Z, H);
                }).catch(B);
              });
            }
          },
          {
            key: "get",
            value: function(Z) {
              var K = this;
              return new KJ(function($, H) {
                return Z = XB(Z, "get"), K.ready().then(function() {
                  c1(K, Z, { resolve: $, reject: H }), r8(K, Z);
                }).catch(H);
              });
            }
          },
          {
            key: "set",
            value: function(Z, K) {
              var $ = this;
              return new KJ(function(H, G) {
                if (Z = XB(Z, "set"), K === void 0 || K === null)
                  throw TypeError("There must be a value to set.");
                return $.ready().then(function() {
                  c1($, Z, { resolve: H, reject: G }), r8($, Z, K);
                }).catch(G);
              });
            }
          },
          {
            key: "on",
            value: function(Z, K) {
              if (!Z)
                throw TypeError("You must pass an event name.");
              if (!K)
                throw TypeError("You must pass a callback function.");
              if (typeof K !== "function")
                throw TypeError("The callback must be a function.");
              var $ = NQ(this, "event:".concat(Z));
              if ($.length === 0)
                this.callMethod("addEventListener", Z).catch(function() {
                });
              c1(this, "event:".concat(Z), K);
            }
          },
          {
            key: "off",
            value: function(Z, K) {
              if (!Z)
                throw TypeError("You must pass an event name.");
              if (K && typeof K !== "function")
                throw TypeError("The callback must be a function.");
              var $ = jQ(this, "event:".concat(Z), K);
              if ($)
                this.callMethod("removeEventListener", Z).catch(
                  function(H) {
                  }
                );
            }
          },
          {
            key: "loadVideo",
            value: function(Z) {
              return this.callMethod("loadVideo", Z);
            }
          },
          {
            key: "ready",
            value: function() {
              var Z = WH.get(this) || new KJ(function(K, $) {
                $(Error("Unknown player. Probably unloaded."));
              });
              return KJ.resolve(Z);
            }
          },
          {
            key: "addCuePoint",
            value: function(Z) {
              var K = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
              return this.callMethod("addCuePoint", { time: Z, data: K });
            }
          },
          {
            key: "removeCuePoint",
            value: function(Z) {
              return this.callMethod("removeCuePoint", Z);
            }
          },
          {
            key: "enableTextTrack",
            value: function(Z, K) {
              if (!Z)
                throw TypeError("You must pass a language.");
              return this.callMethod("enableTextTrack", {
                language: Z,
                kind: K
              });
            }
          },
          {
            key: "disableTextTrack",
            value: function() {
              return this.callMethod("disableTextTrack");
            }
          },
          {
            key: "pause",
            value: function() {
              return this.callMethod("pause");
            }
          },
          {
            key: "play",
            value: function() {
              return this.callMethod("play");
            }
          },
          {
            key: "requestFullscreen",
            value: function() {
              if (v9.isEnabled)
                return v9.request(this.element);
              return this.callMethod("requestFullscreen");
            }
          },
          {
            key: "exitFullscreen",
            value: function() {
              if (v9.isEnabled)
                return v9.exit();
              return this.callMethod("exitFullscreen");
            }
          },
          {
            key: "getFullscreen",
            value: function() {
              if (v9.isEnabled)
                return KJ.resolve(v9.isFullscreen);
              return this.get("fullscreen");
            }
          },
          {
            key: "requestPictureInPicture",
            value: function() {
              return this.callMethod("requestPictureInPicture");
            }
          },
          {
            key: "exitPictureInPicture",
            value: function() {
              return this.callMethod("exitPictureInPicture");
            }
          },
          {
            key: "getPictureInPicture",
            value: function() {
              return this.get("pictureInPicture");
            }
          },
          {
            key: "remotePlaybackPrompt",
            value: function() {
              return this.callMethod("remotePlaybackPrompt");
            }
          },
          {
            key: "unload",
            value: function() {
              return this.callMethod("unload");
            }
          },
          {
            key: "destroy",
            value: function() {
              var Z = this;
              return new KJ(function(K) {
                if (WH.delete(Z), vZ.delete(Z.element), Z._originalElement)
                  vZ.delete(Z._originalElement), Z._originalElement.removeAttribute(
                    "data-vimeo-initialized"
                  );
                if (Z.element && Z.element.nodeName === "IFRAME" && Z.element.parentNode)
                  if (Z.element.parentNode.parentNode && Z._originalElement && Z._originalElement !== Z.element.parentNode)
                    Z.element.parentNode.parentNode.removeChild(
                      Z.element.parentNode
                    );
                  else
                    Z.element.parentNode.removeChild(Z.element);
                if (Z.element && Z.element.nodeName === "DIV" && Z.element.parentNode) {
                  Z.element.removeAttribute("data-vimeo-initialized");
                  var $ = Z.element.querySelector("iframe");
                  if ($ && $.parentNode)
                    if ($.parentNode.parentNode && Z._originalElement && Z._originalElement !== $.parentNode)
                      $.parentNode.parentNode.removeChild($.parentNode);
                    else
                      $.parentNode.removeChild($);
                }
                if (Z._window.removeEventListener("message", Z._onMessage), v9.isEnabled)
                  v9.off("fullscreenchange", Z.fullscreenchangeHandler);
                K();
              });
            }
          },
          {
            key: "getAutopause",
            value: function() {
              return this.get("autopause");
            }
          },
          {
            key: "setAutopause",
            value: function(Z) {
              return this.set("autopause", Z);
            }
          },
          {
            key: "getBuffered",
            value: function() {
              return this.get("buffered");
            }
          },
          {
            key: "getCameraProps",
            value: function() {
              return this.get("cameraProps");
            }
          },
          {
            key: "setCameraProps",
            value: function(Z) {
              return this.set("cameraProps", Z);
            }
          },
          {
            key: "getChapters",
            value: function() {
              return this.get("chapters");
            }
          },
          {
            key: "getCurrentChapter",
            value: function() {
              return this.get("currentChapter");
            }
          },
          {
            key: "getColor",
            value: function() {
              return this.get("color");
            }
          },
          {
            key: "getColors",
            value: function() {
              return KJ.all([
                this.get("colorOne"),
                this.get("colorTwo"),
                this.get("colorThree"),
                this.get("colorFour")
              ]);
            }
          },
          {
            key: "setColor",
            value: function(Z) {
              return this.set("color", Z);
            }
          },
          {
            key: "setColors",
            value: function(Z) {
              if (!Array.isArray(Z))
                return new KJ(function(H, G) {
                  return G(TypeError("Argument must be an array."));
                });
              var K = new KJ(function(H) {
                return H(null);
              }), $ = [
                Z[0] ? this.set("colorOne", Z[0]) : K,
                Z[1] ? this.set("colorTwo", Z[1]) : K,
                Z[2] ? this.set("colorThree", Z[2]) : K,
                Z[3] ? this.set("colorFour", Z[3]) : K
              ];
              return KJ.all($);
            }
          },
          {
            key: "getCuePoints",
            value: function() {
              return this.get("cuePoints");
            }
          },
          {
            key: "getCurrentTime",
            value: function() {
              return this.get("currentTime");
            }
          },
          {
            key: "setCurrentTime",
            value: function(Z) {
              return this.set("currentTime", Z);
            }
          },
          {
            key: "getDuration",
            value: function() {
              return this.get("duration");
            }
          },
          {
            key: "getEnded",
            value: function() {
              return this.get("ended");
            }
          },
          {
            key: "getLoop",
            value: function() {
              return this.get("loop");
            }
          },
          {
            key: "setLoop",
            value: function(Z) {
              return this.set("loop", Z);
            }
          },
          {
            key: "setMuted",
            value: function(Z) {
              return this.set("muted", Z);
            }
          },
          {
            key: "getMuted",
            value: function() {
              return this.get("muted");
            }
          },
          {
            key: "getPaused",
            value: function() {
              return this.get("paused");
            }
          },
          {
            key: "getPlaybackRate",
            value: function() {
              return this.get("playbackRate");
            }
          },
          {
            key: "setPlaybackRate",
            value: function(Z) {
              return this.set("playbackRate", Z);
            }
          },
          {
            key: "getPlayed",
            value: function() {
              return this.get("played");
            }
          },
          {
            key: "getQualities",
            value: function() {
              return this.get("qualities");
            }
          },
          {
            key: "getQuality",
            value: function() {
              return this.get("quality");
            }
          },
          {
            key: "setQuality",
            value: function(Z) {
              return this.set("quality", Z);
            }
          },
          {
            key: "getRemotePlaybackAvailability",
            value: function() {
              return this.get("remotePlaybackAvailability");
            }
          },
          {
            key: "getRemotePlaybackState",
            value: function() {
              return this.get("remotePlaybackState");
            }
          },
          {
            key: "getSeekable",
            value: function() {
              return this.get("seekable");
            }
          },
          {
            key: "getSeeking",
            value: function() {
              return this.get("seeking");
            }
          },
          {
            key: "getTextTracks",
            value: function() {
              return this.get("textTracks");
            }
          },
          {
            key: "getVideoEmbedCode",
            value: function() {
              return this.get("videoEmbedCode");
            }
          },
          {
            key: "getVideoId",
            value: function() {
              return this.get("videoId");
            }
          },
          {
            key: "getVideoTitle",
            value: function() {
              return this.get("videoTitle");
            }
          },
          {
            key: "getVideoWidth",
            value: function() {
              return this.get("videoWidth");
            }
          },
          {
            key: "getVideoHeight",
            value: function() {
              return this.get("videoHeight");
            }
          },
          {
            key: "getVideoUrl",
            value: function() {
              return this.get("videoUrl");
            }
          },
          {
            key: "getVolume",
            value: function() {
              return this.get("volume");
            }
          },
          {
            key: "setVolume",
            value: function(Z) {
              return this.set("volume", Z);
            }
          },
          {
            key: "setTimingSrc",
            value: function() {
              var J = a8(
                T9().mark(function K($, H) {
                  var G = this, q;
                  return T9().wrap(
                    function(W) {
                      while (true)
                        switch (W.prev = W.next) {
                          case 0:
                            if ($) {
                              W.next = 2;
                              break;
                            }
                            throw TypeError(
                              "A Timing Object must be provided."
                            );
                          case 2:
                            return W.next = 4, this.ready();
                          case 4:
                            return q = new iX(this, $, H), r8(this, "notifyTimingObjectConnect"), q.addEventListener("disconnect", function() {
                              return r8(G, "notifyTimingObjectDisconnect");
                            }), W.abrupt("return", q);
                          case 8:
                          case "end":
                            return W.stop();
                        }
                    },
                    K,
                    this
                  );
                })
              );
              function Z(K, $) {
                return J.apply(this, arguments);
              }
              return Z;
            }()
          }
        ],
        [
          {
            key: "isVimeoUrl",
            value: function(Z) {
              return iJ(Z);
            }
          }
        ]
      ), Q;
    }();
    if (!jB)
      v9 = lX(), gX(), dX(), mX(), pX(), cX();
    var OB = zH;
    function sX() {
      return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled || document.mozFullScreenEnabled || document.msFullscreenEnabled);
    }
    function nX(Q) {
      if (Q.requestFullscreen)
        Q.requestFullscreen();
      else if (Q.webkitRequestFullscreen)
        Q.webkitRequestFullscreen();
      else if (Q.mozRequestFullScreen)
        Q.mozRequestFullScreen();
      else if (Q.msRequestFullscreen)
        Q.msRequestFullscreen();
    }
    function rX() {
      if (document.exitFullscreen)
        document.exitFullscreen();
      else if (document.webkitExitFullscreen)
        document.webkitExitFullscreen();
      else if (document.mozCancelFullScreen)
        document.mozCancelFullScreen();
      else if (document.msExitFullscreen)
        document.msExitFullscreen();
    }
    function EB() {
      return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
    }
    function AB() {
      if (document.fullscreenEnabled)
        return "fullscreenchange";
      if (document.webkitFullscreenEnabled)
        return "webkitfullscreenchange";
      if (document.mozFullScreenEnabled)
        return "mozfullscreenchange";
      if (document.msFullscreenEnabled)
        return "MSFullscreenChange";
      return "fullscreenchange";
    }
    function CB(Q) {
      let J = null, Z = null, K = null, $ = null, H = "Full Screen", G = "Minimize";
      K0(() => {
        let q = Q.querySelector("[vimeo-player-init]");
        if (!q)
          return;
        let B = q.getAttribute("vimeo-video-id");
        if (!B)
          return;
        let W = `https://player.vimeo.com/video/${B}?api=1&background=1&autoplay=0&loop=0&muted=0`, U = q.querySelector("[vimeo-player='iframe']");
        if (!U)
          return;
        U.setAttribute("src", W);
        let X = `vimeo-player-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
        if (q.setAttribute("id", X), J = new OB(X), q.getAttribute("vimeo-update-size") === "true")
          J.getVideoWidth().then((h) => {
            J.getVideoHeight().then((I) => {
              let T = I / h * 100;
              console.log("Video aspect ratio:", T + "%");
            });
          });
        async function z() {
          q.setAttribute("vimeo-activated", "true"), q.setAttribute("vimeo-playing", "true");
          try {
            await J.play();
          } catch (h) {
            console.warn("Vimeo play failed, user interaction required:", h), q.setAttribute("vimeo-playing", "false");
          }
        }
        function L() {
          J.pause();
        }
        function R(h) {
          let I = Math.floor(h / 60), T = Math.floor(h % 60);
          return `${I}:${T.toString().padStart(2, "0")}`;
        }
        let Y = q.getAttribute("vimeo-autoplay") === "true";
        if (!Y)
          J.setVolume(1), J.pause();
        else if (J.setVolume(0), q.setAttribute("vimeo-muted", "true"), q.getAttribute("vimeo-paused-by-user") === "false")
          kJ(q, {
            threshold: 0.1,
            autoStart: true,
            callback: ({ isIn: h }) => {
              h ? z() : L();
            }
          });
        J.on("play", () => {
          q.setAttribute("vimeo-loaded", "true"), q.setAttribute("vimeo-playing", "true");
        }), J.on("pause", () => {
          q.setAttribute("vimeo-playing", "false");
        }), J.on("ended", () => {
          if (Y)
            J.play().catch((h) => {
              console.warn("Auto-replay failed:", h);
            });
          else
            q.setAttribute("vimeo-activated", "false"), q.setAttribute("vimeo-playing", "false"), J.unload();
        });
        let N = q.querySelector('[vimeo-control="timeline"]'), V = q.querySelector("progress"), F = q.querySelector("[vimeo-duration]");
        J.getDuration().then((h) => {
          if (F)
            F.textContent = R(h);
          if (N)
            N.setAttribute("max", h.toString());
          if (V)
            V.setAttribute("max", h.toString());
        }), $ = _9.add(() => {
          if (J)
            J.getCurrentTime().then((h) => {
              if (N)
                N.value = h.toString();
              if (V)
                V.value = h;
              if (F)
                F.textContent = R(Math.trunc(h));
            }).catch(() => {
            });
        }), J.on("timeupdate", (h) => {
          if (!$) {
            if (N)
              N.value = h.seconds.toString();
            if (V)
              V.value = h.seconds;
            if (F)
              F.textContent = R(Math.trunc(h.seconds));
          }
        });
        let j = q.querySelector('[vimeo-control="play"]');
        if (j)
          j.addEventListener("click", () => {
            z().then(() => {
              if (q.getAttribute("vimeo-muted") === "true")
                J.setVolume(0);
              else
                J.setVolume(1);
            });
          });
        let D = q.querySelector('[vimeo-control="pause"]');
        if (D)
          D.addEventListener("click", () => {
            if (L(), Y)
              q.setAttribute("vimeo-paused-by-user", "true");
          });
        if (N) {
          let h = () => {
            let I = parseFloat(N.value);
            if (J.setCurrentTime(I), V)
              V.value = I;
          };
          N.addEventListener("input", h), N.addEventListener("change", h);
        }
        let M = q.querySelector('[vimeo-control="mute"]');
        if (M)
          M.addEventListener("click", () => {
            if (q.getAttribute("vimeo-muted") === "true")
              J.setVolume(1), q.setAttribute("vimeo-muted", "false");
            else
              J.setVolume(0), q.setAttribute("vimeo-muted", "true");
          });
        let O = q.querySelector('[vimeo-control="fullscreen"]');
        if (O && sX())
          O.addEventListener("click", () => {
            if (EB() !== null)
              q.setAttribute("vimeo-fullscreen", "false"), rX();
            else
              q.setAttribute("vimeo-fullscreen", "true"), nX(q);
          });
        K = () => {
          let h = EB() !== null;
          if (q.setAttribute("vimeo-fullscreen", h.toString()), O) {
            let I = O.querySelector("p");
            if (I)
              I.textContent = h ? G : H;
          }
        };
        let A = AB();
        document.addEventListener(A, K);
        let k = false, w = 3e3, S = () => {
          if (!k)
            k = true, q.setAttribute("vimeo-hover", "true");
          if (Z)
            window.clearTimeout(Z);
          Z = window.setTimeout(() => {
            k = false, q.setAttribute("vimeo-hover", "false");
          }, w);
        };
        q.addEventListener("mousemove", S);
      }), G0(() => {
        if (J)
          J.destroy(), J = null;
        if (Z)
          window.clearTimeout(Z), Z = null;
        if (K) {
          let q = AB();
          document.removeEventListener(q, K), K = null;
        }
        if ($)
          $(), $ = null;
      });
    }
    var YH = {};
    W0(YH, { default: () => kB });
    O0();
    function kB(Q, J) {
      let Z = Q.querySelectorAll("[work-cms-page=intro-heading] .line"), K = Q.querySelectorAll("[work-cms-page=intro-sub] .line"), $ = Q.querySelector("[work-cms-page=next-item]"), H = Q.querySelector("[work-cms-page=visual-wrap]"), G = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let q = y.timeline();
        q.from(
          H,
          {
            scale: 1.3,
            filter: "grayscale(100%) blur(10px)",
            rotate: 4,
            ease: "expo.out",
            duration: 2
          },
          G
        ), q.from(
          Z,
          {
            y: "110%",
            rotateX: -30,
            stagger: 0.06,
            ease: "expo.out",
            duration: 1.4
          },
          "<"
        ), q.from(K, { y: "110%", ease: "expo.out", duration: 1.4 }, "<=0.2"), q.from(
          $,
          { y: "110%", rotate: 6, ease: "expo.out", duration: 1.4 },
          "<=0.3"
        );
      });
    }
    var RH = {};
    W0(RH, { default: () => IB });
    O0();
    function IB(Q, J) {
      K0(() => {
        let Z = Q.querySelector("[work-item=img-wrap]"), K = Q.querySelector("[work-item=vid-wrap]"), $ = Q.querySelector("[work-item=vid]"), H = Q.querySelector("[work-item=visual-wrap]"), G = Q.querySelector("[work-item=header]");
        if (!Z || !K || !H || !$ || !G) {
          console.warn("work-item: Required elements not found", {
            imgWrap: !!Z,
            vidWrap: !!K,
            visualWrap: !!H,
            vid: !!$,
            header: !!G
          });
          return;
        }
        let q = document.querySelectorAll("[work-item=header]");
        y.set(Z, { willChange: "filter, autoAlpha" }), y.set(K, { willChange: "clip-path" }), y.set(H, { willChange: "filter, autoAlpha, clip-path" }), y.set($, { willChange: "transform", scale: 1.1 }), y.set(G, { willChange: "opacity" });
        let B = () => {
          y.to(q, { duration: 0.8, ease: "expo.out", opacity: 0.4 }), y.to(G, { duration: 0.8, ease: "expo.out", opacity: 1 }), y.to(Z, {
            duration: 0.6,
            ease: "expo.out",
            autoAlpha: 0.6,
            filter: "grayscale(100%)"
          }), y.to(K, {
            duration: 0.8,
            ease: "expo.out",
            clipPath: "inset(0% round 3px)"
          }), y.to($, { duration: 0.8, ease: "expo.out", scale: 1 });
        }, W = () => {
          y.to(q, { duration: 0.8, ease: "expo.out", opacity: 1 }), y.to(Z, {
            duration: 0.6,
            ease: "expo.out",
            autoAlpha: 1,
            filter: "grayscale(0%)"
          }), y.to(K, {
            duration: 0.8,
            ease: "expo.out",
            clipPath: "inset(50% round 0px)"
          }), y.to($, { duration: 0.8, ease: "expo.out", scale: 1.1 });
        };
        H.addEventListener("mouseenter", B), H.addEventListener("mouseleave", W);
        let U = [
          { element: H, type: "mouseenter", handler: B },
          { element: H, type: "mouseleave", handler: W }
        ];
        G0(() => {
          U.forEach(({ element: X, type: z, handler: L }) => {
            X.removeEventListener(z, L);
          });
        });
      }), w0(async () => {
      }), fZ(async () => {
      });
    }
    var NH = {};
    W0(NH, { default: () => PB });
    O0();
    function PB(Q, J) {
      let Z = Q.querySelectorAll("[work-page=intro-text] .line"), K = Q.querySelectorAll("[work-item=visual-wrap]"), $ = Q.querySelectorAll("[work-item=img-wrap]"), H = Z0.firstSession && !Z0.isTransition ? "<=1.3" : !Z0.isTransition ? "<=1.3" : "<=0.55";
      w0(async () => {
        let G = y.timeline();
        G.from(
          Z,
          { y: "100%", stagger: 0.08, ease: "expo.out", duration: 1.6 },
          H
        ), G.to(
          K,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.1
          },
          "<"
        ), G.from(
          $,
          { scale: 1.5, ease: "expo.out", duration: 1.8, stagger: 0.1 },
          "<"
        );
      });
    }
    var jH = {
      "./../about-page.ts": w7,
      "./../ai-page.ts": T7,
      "./../bts-cms-page.ts": S7,
      "./../bts-page.ts": b7,
      "./../bts-slider.ts": x7,
      "./../bts-thumb.ts": f7,
      "./../bts-trail.ts": h7,
      "./../contact-page.ts": y7,
      "./../cursor.ts": _7,
      "./../cycle.ts": I6,
      "./../footer.ts": v7,
      "./../form.ts": u7,
      "./../home-page.ts": g7,
      "./../logo-marquee.ts": d7,
      "./../menu-link.ts": m7,
      "./../menu.ts": p7,
      "./../nav-btn.ts": c7,
      "./../nav-link.ts": l7,
      "./../nav.ts": o7,
      "./../parallax-gsap.ts": n7,
      "./../parallax-observer.ts": r7,
      "./../parallax-viewport.ts": a7,
      "./../parallax.ts": VH,
      "./../primary-btn.ts": t7,
      "./../reel-modal.ts": e7,
      "./../reel-page.ts": JH,
      "./../section-header.ts": ZH,
      "./../service-item.ts": KH,
      "./../service-list.ts": i6,
      "./../service-page.ts": QH,
      "./../service-slider.ts": $H,
      "./../split.ts": HH,
      "./../test.ts": GH,
      "./../video-cycle.ts": qH,
      "./../video-player.ts": BH,
      "./../vimeo-player.ts": LH,
      "./../work-cms-page.ts": YH,
      "./../work-item.ts": RH,
      "./../work-page.ts": NH
    };
    function FH(Q = "module", J) {
      return Array.from((J || document).querySelectorAll(`[data-${Q}]`)).map((K) => {
        let $ = K.dataset[Q], H = jH[`./../${$}.ts`] ? `./../${$}.ts` : `./../${$}.js`;
        if (jH[H]) {
          let G = jH[H].default;
          if (typeof G === "function")
            try {
              let q = K;
              if (q.hasAttribute("data-initialized"))
                return null;
              J6(q);
              let B = G(q, q.dataset);
              return q.setAttribute("data-initialized", "true"), C7(), B;
            } catch (q) {
              return C7(), K.removeAttribute("data-initialized"), console.warn(
                `Failed to call default function for ${Q} "${$}":`,
                q
              ), null;
            }
          else
            return console.warn(`Default export is not a function for ${Q} "${$}"`), null;
        } else
          return console.warn(`${Q} not found: "${$}"`), null;
      }).filter((K) => K !== null);
    }
    const _t8 = class _t8 {
      constructor() {
        __publicField(this, "groups", []);
      }
      static getInstance() {
        if (!_t8.instance)
          _t8.instance = new _t8();
        return _t8.instance;
      }
      configsMatch(Q, J) {
        return Q.root === J.root && Q.rootMargin === J.rootMargin && Q.threshold === J.threshold;
      }
      handleIntersection(Q) {
        Q.forEach((J) => {
          let Z = this.groups.find((U) => {
            return Array.from(U.elements.keys()).includes(J.target);
          });
          if (!Z)
            return;
          let K = J.target, $ = Z.elements.get(K);
          if (!$)
            return;
          let {
            isIntersecting: H,
            intersectionRatio: G,
            boundingClientRect: q
          } = J, B = Z.config.threshold || 0.1, W = -1;
          if ($.lastDirection !== void 0)
            W = H ? q.top > 0 ? 1 : -1 : q.top > 0 ? -1 : 1;
          if ($.lastDirection = W, G === 0)
            $.callbacks.isOut?.({ entry: J, direction: W, isIn: false }), $.callbacks.callback?.({ entry: J, direction: W, isIn: false });
          else if (G >= B) {
            if ($.callbacks.isIn?.({ entry: J, direction: W, isIn: true }), $.callbacks.callback?.({ entry: J, direction: W, isIn: true }), $.once)
              this.removeElement(K);
          }
        });
      }
      addElement(Q, J, Z) {
        this.removeElement(Q);
        let K = this.groups.find(($) => this.configsMatch($.config, J));
        if (!K) {
          let $ = new IntersectionObserver((H) => this.handleIntersection(H), {
            ...J,
            threshold: [0, J.threshold || 0.1]
          });
          K = { config: J, observer: $, elements: /* @__PURE__ */ new Map() }, this.groups.push(K);
        }
        return K.elements.set(Q, {
          callbacks: Z,
          once: J.once || false,
          lastDirection: void 0
        }), K.observer.observe(Q), K;
      }
      removeElement(Q) {
        let J = this.groups.find((Z) => Z.elements.has(Q));
        if (!J)
          return;
        if (J.observer.unobserve(Q), J.elements.delete(Q), J.elements.size === 0)
          J.observer.disconnect(), this.groups = this.groups.filter((Z) => Z !== J);
      }
    };
    __publicField(_t8, "instance");
    let t8 = _t8;
    class p1 {
      constructor(Q, J = {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
        autoStart: false,
        once: false,
        callback: void 0
      }) {
        __publicField(this, "element");
        __privateAdd(this, _J6, void 0);
        __privateAdd(this, _Q5, void 0);
        __publicField(this, "inView");
        __publicField(this, "callback");
        __privateAdd(this, _Z5, null);
        __privateAdd(this, _K4, null);
        if (this.element = Q, __privateSet(this, _J6, J), this.inView = false, this.callback = J.callback || (() => {
        }), J.autoStart)
          this.start();
      }
      isIn(Q) {
      }
      isOut(Q) {
      }
      start() {
        __privateSet(this, _Q5, t8.getInstance().addElement(this.element, __privateGet(this, _J6), {
          isIn: (Q) => {
            this.inView = true, this.isIn?.(Q);
          },
          isOut: (Q) => {
            this.inView = false, this.isOut?.(Q);
          },
          callback: this.callback
        }));
      }
      stop() {
        t8.getInstance().removeElement(this.element);
      }
      destroy() {
        this.stop(), __privateSet(this, _Z5, null), __privateSet(this, _K4, null);
      }
    }
    _J6 = new WeakMap();
    _Q5 = new WeakMap();
    _Z5 = new WeakMap();
    _K4 = new WeakMap();
    var wB = (Q) => {
      let J = Q.getBoundingClientRect();
      return {
        top: J.top + z0.scroll,
        bottom: J.bottom + z0.scroll,
        width: J.width,
        height: J.height,
        left: J.left,
        right: J.right,
        wh: J9.height,
        ww: J9.width,
        offset: J.top + z0.scroll,
        centery: J9.height / 2 - J.height / 2 - J.top - z0.scroll,
        centerx: -J9.width / 2 + J.left + J.width / 2
      };
    };
    function TB(Q, J) {
      let Z;
      return function(...K) {
        let $ = this;
        clearTimeout(Z), Z = setTimeout(() => {
          Z = void 0, Q.apply($, K);
        }, J);
      };
    }
    var aX = { bounds: [0, 1], top: "bottom", bottom: "top", callback: void 0 };
    class P7 extends p1 {
      constructor(Q, J = {}) {
        super(Q, { autoStart: true, once: false, threshold: 0 });
        __privateAdd(this, _K5);
        __publicField(this, "value", 0);
        __publicField(this, "init", false);
        __publicField(this, "bounds");
        __publicField(this, "config");
        __publicField(this, "resize");
        __publicField(this, "handleScroll");
        __publicField(this, "debouncedResize");
        __publicField(this, "resizeObserver");
        __privateAdd(this, _J7, void 0);
        __privateAdd(this, _Q6, void 0);
        __privateAdd(this, _Z6, () => {
          this.bounds = tX(this.element, this.config), this.resize?.(this.bounds), __privateMethod(this, _K5, K_fn).call(this);
        });
        this.element = Q, this.config = { ...aX, ...J }, this.debouncedResize = TB(__privateGet(this, _Z6).bind(this), 250), this.resizeObserver = new ResizeObserver(this.debouncedResize), this.resizeObserver.observe(document.documentElement), __privateGet(this, _Z6).call(this), __privateSet(this, _J7, z0.add(__privateMethod(this, _K5, K_fn).bind(this))), __privateSet(this, _Q6, J9.add(__privateGet(this, _Z6).bind(this))), this.init = true, __privateMethod(this, _K5, K_fn).call(this);
      }
      isIn() {
        __privateMethod(this, _K5, K_fn).call(this);
      }
      isOut() {
      }
      destroy() {
        this.config.callback = void 0, __privateGet(this, _J7).call(this), __privateGet(this, _Q6).call(this), this.resizeObserver.disconnect(), super.destroy();
      }
    }
    _J7 = new WeakMap();
    _Q6 = new WeakMap();
    _Z6 = new WeakMap();
    _K5 = new WeakSet();
    K_fn = function() {
      if (!this.inView || !this.init)
        return;
      this.value = E6(
        0,
        1,
        O6(
          z0.scroll,
          this.bounds.top,
          this.bounds.bottom,
          this.config.bounds[0],
          this.config.bounds[1]
        )
      ), this.handleScroll?.(this.value), this.config.callback?.(this.value);
    };
    function tX(Q, J) {
      let Z = wB(Q), { top: K, bottom: $, wh: H } = Z, G = H / 2;
      return Z.top = K - (J.top === "center" ? G : J.top === "bottom" ? H : 0), Z.bottom = $ - (J.bottom === "center" ? G : J.bottom === "bottom" ? H : 0), Z;
    }
    var e8 = [];
    function bB(Q) {
      let J = null;
      K0(() => {
        let Z = Q.getAttribute("data-parallax");
        if (!Z)
          return;
        let K = eX(Z), $ = Q.style.transform || "", H = Q.style.opacity || "", G = Q.style.clipPath || "", q = getComputedStyle(Q), B = q.transform || "", W = q.opacity || "";
        Q.style.willChange = "transform, opacity, clip-path";
        let U = Q.getBoundingClientRect(), X = U.height, z = U.width, L = Q.getAttribute("data-parallax-hero") === "true", R, Y;
        if (L)
          Y = z0.add((M) => {
            if (J && !J.isFrozen)
              N8(J, 0, M?.scroll);
          });
        else
          R = Q6(Q, {
            bounds: K.bounds || [0, 1],
            top: K.top || "bottom",
            bottom: K.bottom || "top",
            callback: (M) => {
              if (J && !J.isFrozen)
                N8(J, M);
            }
          });
        let N = q.clipPath || G || "", V = SB(N, z, X), F = z0.scroll ?? window.scrollY, j = R ? R.value : 0;
        if (J = {
          element: Q,
          config: K,
          track: R,
          scrollUnsubscribe: Y,
          initialTransform: $,
          computedBaseTransform: B,
          initialOpacity: H,
          computedBaseOpacity: W,
          initialClipPath: G,
          elementHeight: X,
          elementWidth: z,
          isHero: L,
          initialClipSides: V,
          baselineScroll: L ? F : void 0,
          baselineProgress: !L ? j : void 0
        }, e8.push(J), J) {
          if (L)
            N8(J, 0);
          else if (R)
            N8(J, R.value);
        }
        let D = J9.add(() => {
          if (J && !J.isFrozen) {
            let M = Q.getBoundingClientRect();
            J.elementHeight = M.height, J.elementWidth = M.width;
            let O = getComputedStyle(Q);
            J.computedBaseTransform = O.transform || "", J.computedBaseOpacity = O.opacity || "";
            let A = O.clipPath || J.initialClipPath || "";
            if (J.initialClipSides = SB(A, J.elementWidth, J.elementHeight), J.isHero)
              J.baselineScroll = z0.scroll ?? window.scrollY;
            else if (J.track)
              J.baselineProgress = J.track.value;
            if (J.isHero)
              N8(J, 0);
            else if (J.track)
              N8(J, J.track.value);
          }
        });
        J.resizeUnsubscribe = D;
      }), G0(() => {
        if (J) {
          let Z = e8.findIndex((K) => K === J);
          if (Z > -1)
            e8.splice(Z, 1);
          if (Q.style.willChange = "", Q.style.transform = J.initialTransform, Q.style.opacity = J.initialOpacity, Q.style.clipPath = J.initialClipPath, J.resizeUnsubscribe)
            J.resizeUnsubscribe();
          if (J.scrollUnsubscribe)
            J.scrollUnsubscribe();
          J = null;
        }
      });
    }
    function DH() {
      if (e8.length < 1)
        return;
      e8.forEach((Q) => {
        if (Q.isFrozen)
          return;
        Q.isFrozen = true, Q.frozenTransform = Q.element.style.transform, Q.frozenOpacity = Q.element.style.opacity, Q.frozenClipPath = Q.element.style.clipPath;
      });
    }
    function MH() {
      if (e8.length < 1)
        return;
      e8.forEach((Q) => {
        if (!Q.isFrozen)
          return;
        Q.isFrozen = false;
        let J = getComputedStyle(Q.element);
        if (Q.computedBaseTransform = J.transform || Q.computedBaseTransform || "", Q.computedBaseOpacity = J.opacity || Q.computedBaseOpacity || "", Q.isHero)
          Q.baselineScroll = z0.scroll ?? window.scrollY, N8(Q, 0);
        else if (Q.track)
          Q.baselineProgress = Q.track.value, N8(Q, Q.track.value);
      });
    }
    function eX(Q) {
      let J = {};
      if (/^-?\d*\.?\d+$/.test(Q.trim()))
        return J.y = parseFloat(Q.trim()), J;
      return Q.split(",").map((K) => K.trim()).forEach((K) => {
        let [$, H] = K.split(":").map((q) => q.trim()), G = parseFloat(H);
        switch ($.toLowerCase()) {
          case "x":
            if (!isNaN(G))
              J.x = G;
            break;
          case "y":
            if (!isNaN(G))
              J.y = G;
            break;
          case "scale":
            if (!isNaN(G))
              J.scale = G;
            break;
          case "rotate":
            if (!isNaN(G))
              J.rotate = G;
            break;
          case "opacity":
            if (!isNaN(G))
              J.opacity = G;
            break;
          case "clip":
            if (!isNaN(G))
              J.clip = G;
            break;
          case "cliptop":
          case "clip-top":
            if (!isNaN(G))
              J.clipTop = G;
            break;
          case "clipright":
          case "clip-right":
            if (!isNaN(G))
              J.clipRight = G;
            break;
          case "clipbottom":
          case "clip-bottom":
            if (!isNaN(G))
              J.clipBottom = G;
            break;
          case "clipleft":
          case "clip-left":
            if (!isNaN(G))
              J.clipLeft = G;
            break;
          case "clipfrominitial":
          case "clip-from-initial":
            J.clipFromInitial = H === "true";
            break;
          case "start": {
            if (!isNaN(G))
              J.bounds = [G, J.bounds?.[1] ?? 1];
            break;
          }
          case "end": {
            if (!isNaN(G))
              J.bounds = [J.bounds?.[0] ?? 0, G];
            break;
          }
        }
      }), J;
    }
    function N8(Q, J, Z) {
      let {
        element: K,
        config: $,
        computedBaseTransform: H,
        elementHeight: G,
        elementWidth: q,
        computedBaseOpacity: B,
        initialClipPath: W
      } = Q, U = K.getAttribute("data-parallax-hero") === "true", X;
      if (U) {
        let D = Q.baselineScroll ?? 0;
        X = (Z ?? z0.scroll ?? window.scrollY) - D;
      } else {
        let M = window.innerHeight + G, O = Q.baselineProgress ?? 0;
        X = (J - O) * M;
      }
      let z = 0, L = 0, R = 0, Y = 1, N = 0, V, F;
      if (H) {
        let D = Jz(H);
        z += D.x || 0, L += D.y || 0, R += D.z || 0, Y *= D.scale || 1, N += D.rotate || 0;
      }
      if ($.x !== void 0)
        z += $.x * X;
      if ($.y !== void 0)
        L += $.y * X;
      if ($.scale !== void 0) {
        let D = U ? (Z ?? z0.scroll ?? window.scrollY) / window.innerHeight : J;
        Y *= 1 + $.scale * D;
      }
      if ($.rotate !== void 0) {
        let D = U ? (Z ?? z0.scroll ?? window.scrollY) / window.innerHeight : J;
        N += $.rotate * D * 360;
      }
      let j = `translate3d(${z.toFixed(2)}px, ${L.toFixed(2)}px, ${R}px) scale(${Y.toFixed(4)}) rotate(${N.toFixed(2)}deg)`;
      if (Q.lastTransform !== j)
        K.style.transform = j, Q.lastTransform = j;
      if ($.opacity !== void 0) {
        let D = B === "" ? 1 : parseFloat(B), M = U ? (z0.scroll || window.scrollY) / window.innerHeight : J;
        V = Math.max(0, Math.min(1, D + $.opacity * M));
        let O = String(V);
        if (Q.lastOpacity !== O)
          K.style.opacity = O, Q.lastOpacity = O;
      }
      if ($.clip !== void 0 || $.clipTop !== void 0 || $.clipRight !== void 0 || $.clipBottom !== void 0 || $.clipLeft !== void 0 || $.clipFromInitial) {
        let D = U ? (Z ?? z0.scroll ?? window.scrollY) / window.innerHeight : J;
        if ($.clipFromInitial && Q.initialClipSides) {
          let M = Q.initialClipSides, O = (M.top * (1 - D)).toFixed(2), A = (M.right * (1 - D)).toFixed(2), k = (M.bottom * (1 - D)).toFixed(2), w = (M.left * (1 - D)).toFixed(2);
          F = `inset(${O}% ${A}% ${k}% ${w}%)`;
        } else {
          let M = (($.clipTop ?? $.clip ?? 0) * D).toFixed(2), O = (($.clipRight ?? $.clip ?? 0) * D).toFixed(2), A = (($.clipBottom ?? $.clip ?? 0) * D).toFixed(2), k = (($.clipLeft ?? $.clip ?? 0) * D).toFixed(2);
          F = `inset(${M}% ${O}% ${A}% ${k}%)`;
        }
        if (Q.lastClipPath !== F)
          K.style.clipPath = F, Q.lastClipPath = F;
      }
    }
    function Jz(Q) {
      let J = {};
      if (!Q || Q === "none")
        return J;
      let Z = Q.match(/translate3d\(([^)]+)\)/);
      if (Z) {
        let q = Z[1].split(",").map((B) => parseFloat(B.trim()));
        J.x = q[0] || 0, J.y = q[1] || 0, J.z = q[2] || 0;
      } else {
        let q = Q.match(/translateX\(([^)]+)\)/);
        if (q)
          J.x = parseFloat(q[1]);
        let B = Q.match(/translateY\(([^)]+)\)/);
        if (B)
          J.y = parseFloat(B[1]);
      }
      let K = Q.match(/scale\(([^)]+)\)/);
      if (K)
        J.scale = parseFloat(K[1]);
      let $ = Q.match(/rotate\(([^)]+)deg\)/);
      if ($)
        J.rotate = parseFloat($[1]);
      let H = Q.match(/matrix\(([^)]+)\)/);
      if (H) {
        let [q, B, W, U, X, z] = H[1].split(",").map((N) => parseFloat(N.trim()));
        J.x = J.x ?? X, J.y = J.y ?? z;
        let L = Math.hypot(q, B), R = Math.hypot(W, U);
        J.scale = J.scale ?? Math.max(L, R);
        let Y = Math.atan2(B, q) * (180 / Math.PI);
        J.rotate = J.rotate ?? Y;
      }
      let G = Q.match(/matrix3d\(([^)]+)\)/);
      if (G) {
        let q = G[1].split(",").map((Y) => parseFloat(Y.trim())), B = q[12], W = q[13], U = q[14];
        J.x = J.x ?? B, J.y = J.y ?? W, J.z = J.z ?? U;
        let X = Math.hypot(q[0], q[1], q[2]), z = Math.hypot(q[4], q[5], q[6]), L = Math.max(X, z);
        if (!Number.isNaN(L) && L > 0)
          J.scale = J.scale ?? L;
        let R = Math.atan2(q[1], q[0]) * (180 / Math.PI);
        if (!Number.isNaN(R))
          J.rotate = J.rotate ?? R;
      }
      return J;
    }
    function SB(Q, J, Z) {
      if (!Q)
        return;
      let K = Q.match(/inset\(([^)]+)\)/i);
      if (!K)
        return;
      let $ = K[1].split(/[\s]+/).map((U) => U.trim()).filter(Boolean);
      if ($.length < 1)
        return;
      let H = Zz($), [G, q, B, W] = H.map((U, X) => {
        if (U.endsWith("%"))
          return parseFloat(U);
        if (U.endsWith("px")) {
          let R = parseFloat(U), Y = X % 2 === 0 ? Z : J;
          return R / (Y || 1) * 100;
        }
        let z = parseFloat(U), L = X % 2 === 0 ? Z : J;
        return z / (L || 1) * 100;
      });
      return { top: G, right: q, bottom: B, left: W };
    }
    function Zz(Q) {
      let J = Q;
      if (J.length === 1)
        return [J[0], J[0], J[0], J[0]];
      if (J.length === 2)
        return [J[0], J[1], J[0], J[1]];
      if (J.length === 3)
        return [J[0], J[1], J[2], J[1]];
      return [J[0], J[1], J[2], J[3]];
    }
    var Kz = () => {
      DH(), i7();
    }, Qz = () => {
      MH(), s7();
    };
    class OH extends oJ {
      constructor() {
        super(...arguments);
        __publicField(this, "oldContainer", null);
        __publicField(this, "transitionStartTime", 0);
        __publicField(this, "pageVisibleTime", 0);
        __publicField(this, "pageTaxi", document.querySelector("[data-taxi]"));
      }
      async onLeave({ from: Q, trigger: J, done: Z }) {
        zQ.closeMenu();
        let K = Q.querySelector(".page_view_inner"), $ = z0.currentScroll;
        this.transitionStartTime = performance.now(), this.oldContainer = Q, Kz(), y.set(Q, {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          zIndex: 2
        }), y.set(K, {
          position: "absolute",
          top: -$,
          left: 0,
          width: "100%",
          height: "100%"
        }), z0.stop(), m1.transitionLeaveDone = false, this.pendingCleanup = { from: Q, trigger: J }, Z();
      }
      async onEnter({ to: Q, trigger: J, done: Z }) {
        z0.start(), z0.toTop(), this.pageVisibleTime = performance.now();
        let K = VQ.pages.transitionIn({ to: Q, trigger: J });
        if (this.oldContainer) {
          let $ = this.oldContainer.querySelector(".page_view_inner"), H = this.oldContainer.querySelector(".page_overlay"), G = y.timeline();
          G.to(H, { opacity: 1, duration: 1.1, ease: "expo.inOut" }, "<"), G.to($, { y: -125, duration: 1.1, ease: "expo.inOut" }, "<"), G.to(
            this.oldContainer,
            {
              duration: 1,
              clipPath: "inset(0% 0% 100%)",
              ease: "expo.inOut",
              onComplete: () => {
                K.then(() => {
                  y.set(this.oldContainer, {
                    position: "relative",
                    top: "auto",
                    left: "auto",
                    width: "auto",
                    height: "auto"
                  }), Qz();
                  let q = this.pendingCleanup;
                  if (q)
                    VQ.pages.transitionOut(q, true).then(() => {
                      if (this.pendingCleanup = null, m1.transitionLeaveDone = true, this.oldContainer && this.oldContainer.parentNode)
                        this.oldContainer.parentNode.removeChild(
                          this.oldContainer
                        ), this.oldContainer = null;
                    });
                });
              }
            },
            "<"
          );
        }
        HQ({ root: document }), GQ({ container: Q }), Z();
      }
    }
    async function EH(Q) {
      let Z = (Q || document).querySelectorAll("[data-split]");
      if (Z.length === 0)
        return;
      let K = Array.from(Z).map(($) => {
        let H = $.getAttribute("data-split") || "lines", G = { type: H };
        if (H === "lines")
          G.linesClass = "line", G.mask = "lines";
        else if (H === "words")
          G.wordsClass = "word", G.mask = "words";
        else if (H === "chars")
          G.charsClass = "char", G.mask = "chars";
        return { element: $, options: G };
      });
      try {
        await XQ(K), Z.forEach(($) => {
          $.style.visibility = "visible";
        });
      } catch ($) {
        console.warn("SplitText setup failed:", $);
      }
    }
    O0();
    var xB = () => {
      let Q = document.querySelector("[data-loader=main]"), J = document.querySelectorAll("[main-loader=icon]"), Z = document.querySelector("[main-loader=title]"), K = document.querySelectorAll("[main-loader=title] .word"), $ = document.querySelector("[main-loader=brand]"), H = document.querySelector("[main-loader=progress]"), G = false, q = () => {
        G = true, y.set(Q, { display: "none" });
      }, B = (L) => {
        G = false, y.set(L, { display: "block" });
      };
      z0.start(), z0.toTop();
      let W = y.timeline({ paused: true });
      W.fromTo(
        J,
        { scale: 0, rotate: 270, opacity: 0 },
        {
          scale: 1,
          rotate: 0,
          opacity: 1,
          ease: "expo.out",
          duration: 1.5,
          stagger: 0.08
        }
      ), W.to($, { y: "0%", opacity: 1, ease: "expo.out", duration: 1.4 }, "<");
      let U = y.timeline({ paused: true });
      U.to(
        H,
        {
          scaleX: 1,
          duration: 1.5,
          ease: "expo.inOut",
          onComplete: () => {
            y.to(H, { x: "100%", scaleX: 0.5, duration: 1, ease: "expo.inOut" });
          }
        },
        "-=0.5"
      ), U.to(
        $,
        { y: "-110%", opacity: 0, ease: "expo.out", duration: 1.4 },
        "<=1.2"
      ), U.to(
        J,
        {
          scale: 0,
          rotate: 270,
          opacity: 0,
          ease: "expo.out",
          duration: 1.5,
          stagger: 0.08
        },
        "<=0.1"
      ), U.to(
        Q,
        { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "expo.inOut" },
        "<"
      );
      let X = () => {
        W.play(), U.play();
      }, z = () => {
        W.play(), U.play();
      };
      if (Z0.firstSession)
        console.log("firstSession"), X();
      else
        console.log("not firstSession"), z();
    };
    var $z = {
      links: "a:not([target='_blank']):not([target='_self']):not([target='_parent']):not([target='_top']):not([href^=\\#]):not([data-taxi-ignore])",
      removeOldContent: false,
      allowInterruption: false,
      bypassCache: false
    };
    class fB extends g1 {
      constructor() {
        super({ ...$z, transitions: { default: OH } });
        this.init();
      }
      async init() {
        await EH(), Z0.setTransitionState(false), xB(), FH(), I7(), k7(), HQ(), GQ();
      }
      async transitionOut({ from: Q, trigger: J }, Z = false) {
        if (await Promise.allSettled([await K6(Q)]), Z6(Q), !Z)
          z0.toTop();
      }
      async transitionIn({ to: Q, trigger: J }) {
        Z0.setTransitionState(true), await EH(Q), FH("module", Q), await Promise.allSettled([await I7()]), k7(), z0.resize();
      }
    }
    var hB = new fB();
    var AH = () => {
      if (history.scrollRestoration = "manual", window.scrollTo(0, 0), document.documentElement.scrollTop = 0, document.body.scrollTop = 0, z0)
        z0.toTop(), setTimeout(() => {
          if (window.scrollY > 0)
            z0.toTop(), window.scrollTo(0, 0);
        }, 10);
    };
    AH();
    window.addEventListener("load", AH);
    window.addEventListener("pageshow", (Q) => {
      if (Q.persisted)
        AH();
    });
    class yB {
      constructor() {
        __publicField(this, "pages", hB);
      }
    }
    var VQ = new yB();
  })();
})();