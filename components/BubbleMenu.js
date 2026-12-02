// Generated from components\BubbleMenu.jsx by build.js - do not edit directly.
'use client';

function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e["return"] && (a = e["return"](), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
var _React = React,
  useState = _React.useState,
  useRef = _React.useRef,
  useEffect = _React.useEffect;
var _window = window,
  gsap = _window.gsap;
var DEFAULT_ITEMS = [{
  label: 'home',
  href: '#',
  ariaLabel: 'Home',
  rotation: -8,
  hoverStyles: {
    bgColor: '#3b82f6',
    textColor: '#ffffff'
  }
}, {
  label: 'about',
  href: '#',
  ariaLabel: 'About',
  rotation: 8,
  hoverStyles: {
    bgColor: '#10b981',
    textColor: '#ffffff'
  }
}, {
  label: 'projects',
  href: '#',
  ariaLabel: 'Documentation',
  rotation: 8,
  hoverStyles: {
    bgColor: '#f59e0b',
    textColor: '#ffffff'
  }
}, {
  label: 'blog',
  href: '#',
  ariaLabel: 'Blog',
  rotation: 8,
  hoverStyles: {
    bgColor: '#ef4444',
    textColor: '#ffffff'
  }
}, {
  label: 'contact',
  href: '#',
  ariaLabel: 'Contact',
  rotation: -8,
  hoverStyles: {
    bgColor: '#8b5cf6',
    textColor: '#ffffff'
  }
}];
function BubbleMenu(_ref) {
  var logo = _ref.logo,
    onMenuClick = _ref.onMenuClick,
    className = _ref.className,
    style = _ref.style,
    _ref$menuAriaLabel = _ref.menuAriaLabel,
    menuAriaLabel = _ref$menuAriaLabel === void 0 ? 'Toggle menu' : _ref$menuAriaLabel,
    _ref$menuBg = _ref.menuBg,
    menuBg = _ref$menuBg === void 0 ? '#fff' : _ref$menuBg,
    _ref$menuContentColor = _ref.menuContentColor,
    menuContentColor = _ref$menuContentColor === void 0 ? '#111' : _ref$menuContentColor,
    _ref$useFixedPosition = _ref.useFixedPosition,
    useFixedPosition = _ref$useFixedPosition === void 0 ? false : _ref$useFixedPosition,
    items = _ref.items,
    _ref$animationEase = _ref.animationEase,
    animationEase = _ref$animationEase === void 0 ? 'back.out(1.5)' : _ref$animationEase,
    _ref$animationDuratio = _ref.animationDuration,
    animationDuration = _ref$animationDuratio === void 0 ? 0.5 : _ref$animationDuratio,
    _ref$staggerDelay = _ref.staggerDelay,
    staggerDelay = _ref$staggerDelay === void 0 ? 0.12 : _ref$staggerDelay;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    isMenuOpen = _useState2[0],
    setIsMenuOpen = _useState2[1];
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    showOverlay = _useState4[0],
    setShowOverlay = _useState4[1];
  var overlayRef = useRef(null);
  var bubblesRef = useRef([]);
  var labelRefs = useRef([]);
  var menuItems = items !== null && items !== void 0 && items.length ? items : DEFAULT_ITEMS;
  var containerClassName = ['bubble-menu', useFixedPosition ? 'fixed' : 'absolute', className].filter(Boolean).join(' ');
  var handleToggle = function handleToggle() {
    var nextState = !isMenuOpen;
    if (nextState) setShowOverlay(true);
    setIsMenuOpen(nextState);
    onMenuClick === null || onMenuClick === void 0 || onMenuClick(nextState);
  };
  var handleItemClick = function handleItemClick() {
    if (!isMenuOpen) return;
    setIsMenuOpen(false);
    onMenuClick === null || onMenuClick === void 0 || onMenuClick(false);
  };
  useEffect(function () {
    var overlay = overlayRef.current;
    var bubbles = bubblesRef.current.filter(Boolean);
    var labels = labelRefs.current.filter(Boolean);
    if (!overlay || !bubbles.length) return;
    var closeTimer = 0;
    if (isMenuOpen) {
      gsap.set(overlay, {
        display: 'flex'
      });
      gsap.killTweensOf([].concat(_toConsumableArray(bubbles), _toConsumableArray(labels)));
      gsap.set(bubbles, {
        scale: 0,
        transformOrigin: '50% 50%'
      });
      gsap.set(labels, {
        y: 24,
        autoAlpha: 0
      });
      bubbles.forEach(function (bubble, i) {
        var delay = i * staggerDelay + gsap.utils.random(-0.05, 0.05);
        var tl = gsap.timeline({
          delay: delay
        });
        tl.to(bubble, {
          scale: 1,
          duration: animationDuration,
          ease: animationEase
        });
        if (labels[i]) {
          tl.to(labels[i], {
            y: 0,
            autoAlpha: 1,
            duration: animationDuration,
            ease: 'power3.out'
          }, "-=".concat(animationDuration * 0.9));
        }
      });
    } else if (showOverlay) {
      gsap.killTweensOf([].concat(_toConsumableArray(bubbles), _toConsumableArray(labels)));
      gsap.to(labels, {
        y: 24,
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power3.in'
      });
      gsap.to(bubbles, {
        scale: 0,
        duration: 0.2,
        ease: 'power3.in',
        onComplete: function onComplete() {
          gsap.set(overlay, {
            display: 'none'
          });
          setShowOverlay(false);
        }
      });
      // Fallback in case the animation ticker is throttled (background tab).
      closeTimer = setTimeout(function () {
        gsap.set(overlay, {
          display: 'none'
        });
        setShowOverlay(false);
      }, 320);
    }
    return function () {
      return clearTimeout(closeTimer);
    };
  }, [isMenuOpen, showOverlay, animationEase, animationDuration, staggerDelay]);
  useEffect(function () {
    var handleResize = function handleResize() {
      if (isMenuOpen) {
        var bubbles = bubblesRef.current.filter(Boolean);
        var isDesktop = window.innerWidth >= 900;
        bubbles.forEach(function (bubble, i) {
          var item = menuItems[i];
          if (bubble && item) {
            var _item$rotation;
            var rotation = isDesktop ? (_item$rotation = item.rotation) !== null && _item$rotation !== void 0 ? _item$rotation : 0 : 0;
            gsap.set(bubble, {
              rotation: rotation
            });
          }
        });
      }
    };
    window.addEventListener('resize', handleResize);
    return function () {
      return window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen, menuItems]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    className: containerClassName,
    style: style,
    "aria-label": "Main navigation"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble logo-bubble",
    "aria-label": "Logo",
    style: {
      background: menuBg
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "logo-content"
  }, typeof logo === 'string' ? /*#__PURE__*/React.createElement("img", {
    src: logo,
    alt: "Logo",
    className: "bubble-logo"
  }) : logo)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "bubble toggle-bubble menu-btn ".concat(isMenuOpen ? 'open' : ''),
    onClick: handleToggle,
    "aria-label": menuAriaLabel,
    "aria-pressed": isMenuOpen,
    style: {
      background: menuBg
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "menu-line",
    style: {
      background: menuContentColor
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "menu-line short",
    style: {
      background: menuContentColor
    }
  }))), showOverlay && /*#__PURE__*/React.createElement("div", {
    ref: overlayRef,
    className: "bubble-menu-items ".concat(useFixedPosition ? 'fixed' : 'absolute'),
    "aria-hidden": !isMenuOpen
  }, /*#__PURE__*/React.createElement("ul", {
    className: "pill-list",
    role: "menu",
    "aria-label": "Menu links"
  }, menuItems.map(function (item, idx) {
    var _item$rotation2, _item$hoverStyles, _item$hoverStyles2;
    return /*#__PURE__*/React.createElement("li", {
      key: idx,
      role: "none",
      className: "pill-col"
    }, /*#__PURE__*/React.createElement("a", {
      role: "menuitem",
      href: item.href,
      "aria-label": item.ariaLabel || item.label,
      className: "pill-link",
      onClick: handleItemClick,
      style: {
        '--item-rot': "".concat((_item$rotation2 = item.rotation) !== null && _item$rotation2 !== void 0 ? _item$rotation2 : 0, "deg"),
        '--pill-bg': menuBg,
        '--pill-color': menuContentColor,
        '--hover-bg': ((_item$hoverStyles = item.hoverStyles) === null || _item$hoverStyles === void 0 ? void 0 : _item$hoverStyles.bgColor) || '#f3f4f6',
        '--hover-color': ((_item$hoverStyles2 = item.hoverStyles) === null || _item$hoverStyles2 === void 0 ? void 0 : _item$hoverStyles2.textColor) || menuContentColor
      },
      ref: function ref(el) {
        if (el) bubblesRef.current[idx] = el;
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "pill-label",
      ref: function ref(el) {
        if (el) labelRefs.current[idx] = el;
      }
    }, item.label)));
  }))));
}

// CDN build: expose the component on window instead of using an ES module export.
window.BubbleMenu = BubbleMenu;
