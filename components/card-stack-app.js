// Generated from components\card-stack-app.jsx by build.js - do not edit directly.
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
// Adapted from the CardStack demo for the CDN build.
// Compiled by build.js to card-stack-app.js; no Babel is used at runtime.

// Unsplash stock images (coffee / beans).
var coffeeItems = [{
  id: 1,
  title: "Arabica",
  description: "Smooth, floral notes from high-altitude plantations",
  imageSrc: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80"
}, {
  id: 2,
  title: "Robusta",
  description: "Bold intensity with a rich, lingering crema",
  imageSrc: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80"
}, {
  id: 3,
  title: "Liberica",
  description: "A rare bean with a distinctive fruity finish",
  imageSrc: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
}, {
  id: 4,
  title: "Signature Roast",
  description: "Our house blend, roasted to order for maximum freshness",
  imageSrc: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80"
}, {
  id: 5,
  title: "Cold Brew",
  description: "Slow-steeped for a naturally sweet, mellow cup",
  imageSrc: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80"
}];

// CardStack uses fixed pixel sizes, so scale the fan down on smaller screens.
function responsiveLayout() {
  var width = window.innerWidth;
  if (width < 480) {
    return {
      cardWidth: Math.max(230, Math.min(300, width - 56)),
      cardHeight: 190,
      maxVisible: 3,
      overlap: 0.58,
      spreadDeg: 32,
      depthPx: 80,
      activeLiftPx: 12,
      stageMinHeight: 260
    };
  }
  if (width < 768) {
    return {
      cardWidth: 340,
      cardHeight: 225,
      maxVisible: 5,
      overlap: 0.52,
      spreadDeg: 40,
      depthPx: 110,
      activeLiftPx: 16,
      stageMinHeight: 320
    };
  }
  return {
    cardWidth: 520,
    cardHeight: 320,
    maxVisible: 7,
    overlap: 0.48,
    spreadDeg: 48,
    depthPx: 140,
    activeLiftPx: 22,
    stageMinHeight: 380
  };
}
function ResponsiveCardStack() {
  var _React$useState = React.useState(responsiveLayout),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    layout = _React$useState2[0],
    setLayout = _React$useState2[1];
  React.useEffect(function () {
    var onResize = function onResize() {
      return setLayout(responsiveLayout());
    };
    window.addEventListener("resize", onResize);
    return function () {
      return window.removeEventListener("resize", onResize);
    };
  }, []);
  return /*#__PURE__*/React.createElement(CardStack, _objectSpread(_objectSpread({
    items: coffeeItems,
    initialIndex: 0
  }, layout), {}, {
    autoAdvance: true,
    intervalMs: 2000,
    pauseOnHover: true,
    showDots: true
  }));
}
var cardStackRoot = document.getElementById("beans-card-stack");
if (cardStackRoot) {
  ReactDOM.createRoot(cardStackRoot).render(/*#__PURE__*/React.createElement(ResponsiveCardStack, null));
}
