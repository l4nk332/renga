/*
 * renga v1.0.4 (https://github.com/l4nk332/renga)
 * Copyright (c) 2019 Ian Jabour
 * Licensed under MIT (https://github.com/l4nk332/renga/blob/master/LICENSE)
*/
var renga = (function (exports) {
  'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function _iterableToArray(r) {
    var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
    if (null != e) {
      for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value);
      return o;
    }
  }
  function _iterableToArrayLimit(r, t) {
    var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
    if (null != e) {
      var l,
        n,
        i,
        a,
        u = [],
        o = !0,
        f = !1;
      try {
        if (i = (e = e.call(r)).next, 0 === t) {
          if (Object(e) !== e) return;
          o = !1;
        } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0);
      } catch (r) {
        f = !0, n = r;
      } finally {
        try {
          if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return;
        } finally {
          if (f) throw n;
        }
      }
      return u;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _slicedToArray(r, e) {
    return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _toArray(r) {
    return _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest();
  }
  function _toPrimitive(t, e) {
    if ("object" != typeof t && "function" != typeof t || !t) return t;
    for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
    throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }
  function _objectSpread(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? Object(arguments[r]) : {},
        o = Object.keys(t);
      "function" == typeof Object.getOwnPropertySymbols && o.push.apply(o, Object.getOwnPropertySymbols(t).filter(function (e) {
        return Object.getOwnPropertyDescriptor(t, e).enumerable;
      })), o.forEach(function (r) {
        _defineProperty(e, r, t[r]);
      });
    }
    return e;
  }

  // TODO: Possibly need to remove the ^ and $ to make less strict
  var KABOB_CASE = /^[a-z]+(-+[a-z]+)+$/i;
  var CAMEL_CASE = /^[a-z]+([A-Z][a-z]*)+$/;
  var CAPITALIZED_WORD = /([A-Z][a-z]*)/g;

  function isValidKabobCase(string) {
    return KABOB_CASE.test(string);
  }
  function kabob2Camel(string) {
    if (!isValidKabobCase(string)) return string;
    var _string$split = string.split('-'),
      _string$split2 = _toArray(_string$split),
      head = _string$split2[0],
      tail = _string$split2.slice(1);
    var capitalizedTail = tail.filter(function (word) {
      return word.length;
    }).map(function (word) {
      return "".concat(word[0].toUpperCase()).concat(word.slice(1).toLowerCase());
    }).join('');
    return "".concat(head).concat(capitalizedTail);
  }
  function isValidCamelCase(string) {
    return CAMEL_CASE.test(string);
  }
  function camel2Kabob(string) {
    return isValidCamelCase(string) ? string.split(CAPITALIZED_WORD).filter(function (v) {
      return v.length;
    }).map(function (v) {
      return v.toLowerCase();
    }).join('-') : string;
  }

  function scopeStyles(module, styles) {
    var hash = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var classNames = {};
    var scopedStyles = styles.replace(/\.([a-z-_]+)/gi, function (_, rawClassName) {
      var normalizedName = kabob2Camel(rawClassName);
      var hashFragment = hash ? "__".concat(hash) : hash;
      var scopedName = "".concat(module, "__").concat(normalizedName).concat(hashFragment);
      classNames[normalizedName] = scopedName;
      return ".".concat(scopedName);
    });
    return {
      classNames: classNames,
      styles: scopedStyles
    };
  }

  var FRAGMENT = "fragment";
  var TEXT = "text";
  var ELEMENT_TYPES = ["a", "abbr", "address", "area", "article", "aside", "audio", "base", "bdi", "bdo", "blockquote", "body", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "pre", "progress", "q", "rb", "rp", "rt", "rtc", "ruby", "s", "samp", "script", "section", "select", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", TEXT, "textarea", "tfoot", "th", "thead", "time", "tr", "track", "u", "ul", "var", "video", FRAGMENT, "b", "br", "figcaption", "picture", "search", "slot", "title", "wbr"];

  function coerceTrue(value) {
    return value && typeof value === "boolean" ? "" : value;
  }
  function shouldNullify(child) {
    return child === null || child === false || child === undefined;
  }
  function isValidChild(child) {
    return isOneOfType(["string", "number"], child) || child === false || child === null || isPlainObject(child) && "nodeName" in child && "nodeType" in child;
  }
  function areValidChildren(children) {
    return Array.isArray(children) ? children.every(isValidChild) : isValidChild(children);
  }
  function isPlainObject(value) {
    return _typeof(value) === "object" && !Array.isArray(value) && value !== null;
  }
  function isOneOfType(types, value) {
    return types.some(function (type) {
      return _typeof(value) === type;
    });
  }

  function setEventHandlers(node, handlers) {
    Object.entries(handlers).forEach(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        eventName = _ref2[0],
        eventHandler = _ref2[1];
      node.addEventListener(eventName, eventHandler);
    });
  }
  function setStyles(node, styles) {
    Object.entries(styles).forEach(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2),
        styleProp = _ref4[0],
        styleValue = _ref4[1];
      node.style[camel2Kabob(styleProp)] = styleValue;
    });
  }
  function setAttributes(node, attributes) {
    Object.entries(attributes).filter(function (_ref5) {
      var _ref6 = _slicedToArray(_ref5, 2),
        _ = _ref6[0],
        attrValue = _ref6[1];
      return attrValue !== false;
    }).map(function (_ref7) {
      var _ref8 = _slicedToArray(_ref7, 2),
        attrName = _ref8[0],
        attrValue = _ref8[1];
      return [camel2Kabob(attrName), coerceTrue(attrValue)];
    }).forEach(function (_ref9) {
      var _ref0 = _slicedToArray(_ref9, 2),
        attrName = _ref0[0],
        attrValue = _ref0[1];
      attrName === "events" && isPlainObject(attrValue) ? setEventHandlers(node, attrValue) : attrName === "style" && isPlainObject(attrValue) ? setStyles(node, attrValue) : node.setAttribute(attrName, attrValue);
    });
  }
  function appendChild(node, child) {
    if (!shouldNullify(child)) {
      node.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
    }
  }
  function appendChildren(node, children) {
    Array.isArray(children) ? children.forEach(function (child) {
      return appendChild(node, child);
    }) : appendChild(node, children);
  }

  function template(type) {
    return function element() {
      var attributes = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      var children = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      if (areValidChildren(attributes)) {
        children = attributes;
        attributes = null;
      }
      var node = type === FRAGMENT ? document.createDocumentFragment() : type === TEXT ? document.createTextNode(shouldNullify(children) ? "" : children) : document.createElement(type);
      if (![FRAGMENT, TEXT].includes(type) && attributes) setAttributes(node, attributes);
      if (type !== TEXT && !shouldNullify(children)) appendChildren(node, children);
      return node;
    };
  }
  var element = ELEMENT_TYPES.reduce(function (collection, type) {
    return _objectSpread({}, collection, _defineProperty({}, type, template(type)));
  }, {});

  exports.element = element;
  exports.scopeStyles = scopeStyles;

  return exports;

}({}));
