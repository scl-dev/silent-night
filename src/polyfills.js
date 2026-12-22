// Small gaps in the browsers built into older TVs.
if (!Object.entries) Object.entries = function (o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); };
if (!String.prototype.padStart) String.prototype.padStart = function (n, c) { var s = String(this); while (s.length < n) s = c + s; return s; };
if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = Array.prototype.forEach;
if (!Array.prototype.includes) Array.prototype.includes = function (x) { return this.indexOf(x) >= 0; };
if (!window.URLSearchParams) window.URLSearchParams = function (s) {
  var m = {}; String(s).replace(/^\?/, '').split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) m[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')); });
  this.get = function (k) { return k in m ? m[k] : null; }; this.set = function (k, v) { m[k] = String(v); }; this['delete'] = function (k) { delete m[k]; };
};
