// Generated from components\ui\card-stack.jsx by build.js - do not edit directly.
"use client";

// UMD/CDN adaptation of components/ui/card-stack.tsx.
// Requires the following globals (loaded in INDEX.HTML):
//   React, Motion (framer-motion), LucideReact (lucide-react)
// Compiled by build.js to card-stack.js; no Babel is used at runtime.
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e["return"] && (a = e["return"](), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
var _Motion = Motion,
  motion = _Motion.motion,
  AnimatePresence = _Motion.AnimatePresence,
  useReducedMotion = _Motion.useReducedMotion;
var _LucideReact = LucideReact,
  SquareArrowOutUpRight = _LucideReact.SquareArrowOutUpRight;
function cn() {
  for (var _len = arguments.length, classes = new Array(_len), _key = 0; _key < _len; _key++) {
    classes[_key] = arguments[_key];
  }
  return classes.filter(Boolean).join(" ");
}
function wrapIndex(n, len) {
  if (len <= 0) return 0;
  return (n % len + len) % len;
}

/** Minimal signed offset from active index to i, with wrapping (for loop behavior). */
function signedOffset(i, active, len, loop) {
  var raw = i - active;
  if (!loop || len <= 1) return raw;

  // consider wrapped alternative
  var alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}
function CardStack(_ref) {
  var items = _ref.items,
    _ref$initialIndex = _ref.initialIndex,
    initialIndex = _ref$initialIndex === void 0 ? 0 : _ref$initialIndex,
    _ref$maxVisible = _ref.maxVisible,
    maxVisible = _ref$maxVisible === void 0 ? 7 : _ref$maxVisible,
    _ref$cardWidth = _ref.cardWidth,
    cardWidth = _ref$cardWidth === void 0 ? 520 : _ref$cardWidth,
    _ref$cardHeight = _ref.cardHeight,
    cardHeight = _ref$cardHeight === void 0 ? 320 : _ref$cardHeight,
    _ref$stageMinHeight = _ref.stageMinHeight,
    stageMinHeight = _ref$stageMinHeight === void 0 ? 380 : _ref$stageMinHeight,
    _ref$overlap = _ref.overlap,
    overlap = _ref$overlap === void 0 ? 0.48 : _ref$overlap,
    _ref$spreadDeg = _ref.spreadDeg,
    spreadDeg = _ref$spreadDeg === void 0 ? 48 : _ref$spreadDeg,
    _ref$perspectivePx = _ref.perspectivePx,
    perspectivePx = _ref$perspectivePx === void 0 ? 1100 : _ref$perspectivePx,
    _ref$depthPx = _ref.depthPx,
    depthPx = _ref$depthPx === void 0 ? 140 : _ref$depthPx,
    _ref$tiltXDeg = _ref.tiltXDeg,
    tiltXDeg = _ref$tiltXDeg === void 0 ? 12 : _ref$tiltXDeg,
    _ref$activeLiftPx = _ref.activeLiftPx,
    activeLiftPx = _ref$activeLiftPx === void 0 ? 22 : _ref$activeLiftPx,
    _ref$activeScale = _ref.activeScale,
    activeScale = _ref$activeScale === void 0 ? 1.03 : _ref$activeScale,
    _ref$inactiveScale = _ref.inactiveScale,
    inactiveScale = _ref$inactiveScale === void 0 ? 0.94 : _ref$inactiveScale,
    _ref$springStiffness = _ref.springStiffness,
    springStiffness = _ref$springStiffness === void 0 ? 280 : _ref$springStiffness,
    _ref$springDamping = _ref.springDamping,
    springDamping = _ref$springDamping === void 0 ? 28 : _ref$springDamping,
    _ref$loop = _ref.loop,
    loop = _ref$loop === void 0 ? true : _ref$loop,
    _ref$autoAdvance = _ref.autoAdvance,
    autoAdvance = _ref$autoAdvance === void 0 ? false : _ref$autoAdvance,
    _ref$intervalMs = _ref.intervalMs,
    intervalMs = _ref$intervalMs === void 0 ? 2800 : _ref$intervalMs,
    _ref$pauseOnHover = _ref.pauseOnHover,
    pauseOnHover = _ref$pauseOnHover === void 0 ? true : _ref$pauseOnHover,
    _ref$showDots = _ref.showDots,
    showDots = _ref$showDots === void 0 ? true : _ref$showDots,
    className = _ref.className,
    onChangeIndex = _ref.onChangeIndex,
    renderCard = _ref.renderCard;
  var reduceMotion = useReducedMotion();
  var len = items.length;
  var _React$useState = React.useState(function () {
      return wrapIndex(initialIndex, len);
    }),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    active = _React$useState2[0],
    setActive = _React$useState2[1];
  var _React$useState3 = React.useState(false),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    hovering = _React$useState4[0],
    setHovering = _React$useState4[1];

  // keep active in bounds if items change
  React.useEffect(function () {
    setActive(function (a) {
      return wrapIndex(a, len);
    });
  }, [len]);
  React.useEffect(function () {
    if (!len) return;
    onChangeIndex === null || onChangeIndex === void 0 || onChangeIndex(active, items[active]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  var maxOffset = Math.max(0, Math.floor(maxVisible / 2));
  var cardSpacing = Math.max(10, Math.round(cardWidth * (1 - overlap)));
  var stepDeg = maxOffset > 0 ? spreadDeg / maxOffset : 0;
  var canGoPrev = loop || active > 0;
  var canGoNext = loop || active < len - 1;
  var prev = React.useCallback(function () {
    if (!len) return;
    if (!canGoPrev) return;
    setActive(function (a) {
      return wrapIndex(a - 1, len);
    });
  }, [canGoPrev, len]);
  var next = React.useCallback(function () {
    if (!len) return;
    if (!canGoNext) return;
    setActive(function (a) {
      return wrapIndex(a + 1, len);
    });
  }, [canGoNext, len]);

  // keyboard navigation (when container focused)
  var onKeyDown = function onKeyDown(e) {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  // autoplay
  React.useEffect(function () {
    if (!autoAdvance) return;
    if (reduceMotion) return;
    if (!len) return;
    if (pauseOnHover && hovering) return;
    var id = window.setInterval(function () {
      if (loop || active < len - 1) next();
    }, Math.max(700, intervalMs));
    return function () {
      return window.clearInterval(id);
    };
  }, [autoAdvance, intervalMs, hovering, pauseOnHover, reduceMotion, len, loop, active, next]);
  if (!len) return null;
  var activeItem = items[active];
  return /*#__PURE__*/React.createElement("div", {
    className: cn("w-full", className),
    onMouseEnter: function onMouseEnter() {
      return setHovering(true);
    },
    onMouseLeave: function onMouseLeave() {
      return setHovering(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative w-full",
    style: {
      height: Math.max(stageMinHeight, cardHeight + 80)
    },
    tabIndex: 0,
    onKeyDown: onKeyDown
  }, /*#__PURE__*/React.createElement("div", {
    className: "pointer-events-none absolute inset-x-0 top-6 mx-auto h-48 w-[70%] rounded-full bg-black/5 blur-3xl dark:bg-white/5",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-[76%] rounded-full bg-black/10 blur-3xl dark:bg-black/30",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 flex items-end justify-center",
    style: {
      perspective: "".concat(perspectivePx, "px")
    }
  }, /*#__PURE__*/React.createElement(AnimatePresence, {
    initial: false
  }, items.map(function (item, i) {
    var off = signedOffset(i, active, len, loop);
    var abs = Math.abs(off);
    var visible = abs <= maxOffset;

    // hide far-away cards cleanly
    if (!visible) return null;

    // fan geometry
    var rotateZ = off * stepDeg;
    var x = off * cardSpacing;
    var y = abs * 10; // subtle arc-down feel
    var z = -abs * depthPx;
    var isActive = off === 0;
    var scale = isActive ? activeScale : inactiveScale;
    var lift = isActive ? -activeLiftPx : 0;
    var rotateX = isActive ? 0 : tiltXDeg;
    var zIndex = 100 - abs;

    // drag only on the active card
    var dragProps = isActive ? {
      drag: "x",
      dragConstraints: {
        left: 0,
        right: 0
      },
      dragElastic: 0.18,
      onDragEnd: function onDragEnd(_e, info) {
        if (reduceMotion) return;
        var travel = info.offset.x;
        var v = info.velocity.x;
        var threshold = Math.min(160, cardWidth * 0.22);

        // swipe logic
        if (travel > threshold || v > 650) prev();else if (travel < -threshold || v < -650) next();
      }
    } : {};
    return /*#__PURE__*/React.createElement(motion.div, _objectSpread({
      key: item.id,
      className: cn("absolute bottom-0 overflow-hidden rounded-2xl border-4 border-black/10 shadow-xl dark:border-white/10", "will-change-transform select-none", isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"),
      style: {
        width: cardWidth,
        height: cardHeight,
        zIndex: zIndex,
        transformStyle: "preserve-3d"
      },
      initial: reduceMotion ? false : {
        opacity: 0,
        y: y + 40,
        x: x,
        rotateZ: rotateZ,
        rotateX: rotateX,
        scale: scale
      },
      animate: {
        opacity: 1,
        x: x,
        y: y + lift,
        rotateZ: rotateZ,
        rotateX: rotateX,
        // framer doesn't support translateZ directly in animate on all setups,
        // so we use a custom transform via style below.
        scale: scale
      },
      transition: {
        type: "spring",
        stiffness: springStiffness,
        damping: springDamping
      }
      // translateZ via style transform (kept stable w/ motion values above)
      // We apply translateZ by using a CSS transform in a child wrapper.
      ,
      onClick: function onClick() {
        return setActive(i);
      }
    }, dragProps), /*#__PURE__*/React.createElement("div", {
      className: "h-full w-full",
      style: {
        transform: "translateZ(".concat(z, "px)"),
        transformStyle: "preserve-3d"
      }
    }, renderCard ? renderCard(item, {
      active: isActive
    }) : /*#__PURE__*/React.createElement(DefaultFanCard, {
      item: item,
      active: isActive
    })));
  })))), showDots ? /*#__PURE__*/React.createElement("div", {
    className: "mt-6 flex items-center justify-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, items.map(function (it, idx) {
    var on = idx === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: function onClick() {
        return setActive(idx);
      },
      className: cn("h-2 w-2 rounded-full transition", on ? "bg-foreground" : "bg-foreground/30 hover:bg-foreground/50"),
      "aria-label": "Go to ".concat(it.title)
    });
  })), activeItem.href ? /*#__PURE__*/React.createElement("a", {
    href: activeItem.href,
    target: "_blank",
    rel: "noreferrer",
    className: "text-muted-foreground hover:text-foreground transition",
    "aria-label": "Open link"
  }, /*#__PURE__*/React.createElement(SquareArrowOutUpRight, {
    className: "h-4 w-4"
  })) : null) : null);
}
function DefaultFanCard(_ref2) {
  var item = _ref2.item;
  return /*#__PURE__*/React.createElement("div", {
    className: "relative h-full w-full"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0"
  }, item.imageSrc ? /*#__PURE__*/React.createElement("img", {
    src: item.imageSrc,
    alt: item.title,
    className: "h-full w-full object-cover",
    draggable: false,
    loading: "eager"
  }) : /*#__PURE__*/React.createElement("div", {
    className: "flex h-full w-full items-center justify-center bg-secondary text-sm text-muted-foreground"
  }, "No image")), /*#__PURE__*/React.createElement("div", {
    className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
  }), /*#__PURE__*/React.createElement("div", {
    className: "relative z-10 flex h-full flex-col justify-end p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "truncate text-lg font-semibold text-white"
  }, item.title), item.description ? /*#__PURE__*/React.createElement("div", {
    className: "mt-1 line-clamp-2 text-sm text-white/80"
  }, item.description) : null));
}

// CDN build: expose the component on window instead of using an ES module export.
window.CardStack = CardStack;
