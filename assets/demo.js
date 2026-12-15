// Tickerbird-Demo: Nachbau des App-Fensters (ContentView/DetailView/News) mit Demo-Daten, keine echten Abrufe.
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // ---------- Symbole (SF-Symbol-ähnlich) ----------
  var P = {
    sidebar: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M9 5v14M5.5 8.5h1.5M5.5 11h1.5"/>',
    grow: '<path d="M4.5 4.5l6 6M4.5 4.5h5M4.5 4.5v5M19.5 19.5l-6-6M19.5 19.5h-5M19.5 19.5v-5"/>',
    shrink: '<path d="M10.5 10.5l-6-6M10.5 10.5h-5M10.5 10.5v-5M13.5 13.5l6 6M13.5 13.5h5M13.5 13.5v5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3l5 5"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.1C1.6 7.6 3.7 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.3 0 5.4 3.1 4.2 6.4C19.5 15.4 12 20 12 20z"/>',
    pin: '<path d="M8 3.5h8M9.5 3.5v6L7 13h10l-2.5-3.5v-6M12 13v7.5"/>',
    pinf: '<path d="M8 3.5h8l-1.5 1v5L17 13H7l2.5-3.5v-5zM12 13v7.5" stroke-linejoin="round"/>',
    bell: '<path d="M12 3a5.5 5.5 0 0 0-5.5 5.5v4L4.5 16v1h15v-1l-2-3.5v-4A5.5 5.5 0 0 0 12 3zM9.8 19a2.3 2.3 0 0 0 4.4 0z"/>',
    bank: '<path d="M3 9.5L12 4l9 5.5zM5 11v6.5M8.5 11v6.5M12 11v6.5M15.5 11v6.5M19 11v6.5M3.5 20h17"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    news: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M7.5 8h4v3.5h-4zM14 8.5h3M14 11h3M7.5 14.5h9M7.5 17h9"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.6 2.3 2.7-.8.6 2.7 2.7.6-.8 2.7 2.3 1.6-2.3 1.6.8 2.7-2.7.6-.6 2.7-2.7-.8L12 21.2l-1.6-2.3-2.7.8-.6-2.7-2.7-.6.8-2.7L2.8 12l2.3-1.6-.8-2.7 2.7-.6.6-2.7 2.7.8z"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>',
    trash: '<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 13.5h9l1-13.5M10 10v7M14 10v7"/>',
    reload: '<path d="M19 12a7 7 0 1 1-2-4.9M19 4v4h-4"/>'
  };
  var FILLED = { heart: 1, bell: 1 };
  function ico(n, fill) { return '<svg class="i' + (fill && FILLED[n] ? " f" : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + P[n === "pin" && fill ? "pinf" : n] + "</svg>"; }

  // ---------- Demo-Daten (Stand der App-Screenshots) ----------
  // Kürzel, Name, Langname, Kurs, Tages-%, Währung, Art, Börse
  var D = {};
  [["AAPL", "Apple", "Apple Inc.", 354.05, 1.31, "$", "st", "NasdaqGS"], ["MSFT", "Microsoft", "Microsoft Corporation", 476.88, 3.99, "$", "st", "NasdaqGS"],
   ["NVDA", "NVIDIA", "NVIDIA Corporation", 129.86, -0.77, "$", "st", "NasdaqGS"], ["AMZN", "Amazon", "Amazon.com, Inc.", 259.43, 1.63, "$", "st", "NasdaqGS"],
   ["GOOGL", "Alphabet", "Alphabet Inc.", 284.55, -1.11, "$", "st", "NasdaqGS"], ["TSLA", "Tesla", "Tesla, Inc.", 364.70, -0.93, "$", "st", "NasdaqGS"],
   ["EUNL.DE", "iShares Core MSCI World ETF", "iShares Core MSCI World UCITS ETF", 138.38, -0.13, "$", "etf", "XETRA"], ["VOO", "Vanguard S&P 500 ETF", "Vanguard S&P 500 ETF", 665.88, 0.45, "$", "etf", "NYSEArca"],
   ["URTH", "iShares MSCI World ETF", "iShares MSCI World ETF", 197.58, 0.42, "$", "etf", "NYSEArca"],
   ["BTC-USD", "Bitcoin", "Bitcoin USD", 47417.45, 0.03, "$", "cr", "CCC"], ["ETH-USD", "Ethereum", "Ethereum USD", 1433.18, -0.61, "$", "cr", "CCC"],
   ["^GSPC", "S&P 500", "S&P 500", 7257.08, 0.48, "", "idx", "SNP"], ["^NDX", "Nasdaq 100", "NASDAQ 100", 26691.38, 0.90, "", "idx", "NasdaqGIDS"],
   ["^DJI", "Dow Jones", "Dow Jones Industrial Average", 50738.80, 0.63, "", "idx", "DJI"], ["^GDAXI", "DAX", "DAX", 25758.99, -0.16, "", "idx", "XETRA"],
   ["EURUSD=X", "EUR/USD", "EUR/USD", 1.087, -0.05, "", "fx", "CCY"], ["GC=F", "Gold", "Gold", 3783.60, -0.03, "$", "cm", "COMEX"]
  ].forEach(function (a) { D[a[0]] = { s: a[0], n: a[1], ln: a[2], p: a[3], c: a[4], cur: a[5], k: a[6], ex: a[7], p0: a[3] / (1 + a[4] / 100) }; });
  var KIND = { st: "Stock", etf: "ETF", cr: "Crypto", idx: "Index", fx: "Currency", cm: "Future" };

  var S = {
    tab: "fav", fav: ["AAPL", "MSFT", "NVDA", "AMZN", "GOOGL", "TSLA", "EUNL.DE", "BTC-USD"],
    pins: ["AAPL", "BTC-USD"], alerts: { AAPL: [["above", 368], ["below", 336]], NVDA: [["move", 3]] },
    pf: { AAPL: [12, 281.4], NVDA: [40, 96.2], "EUNL.DE": [55, 98.1], "BTC-USD": [0.15, 38120] },
    hide: false, chip: "all", side: null, last: null, big: false, range: "1D", metric: 0, mkt: true,
    newsOn: true, newsTab: "pf", q: "", broker: "Trade Republic", posForm: false, moreStats: false, moreNews: false
  };
  var CARDS = ["^GSPC", "^NDX", "^DJI", "^GDAXI", "EURUSD=X", "BTC-USD", "ETH-USD", "GC=F"];
  var BROKERS = ["Trade Republic", "Scalable Capital", "ING", "comdirect", "flatex"];

  // ---------- Hilfen ----------
  function fmt(v, d) { return v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function dec(x) { return x.p < 10 ? 3 : 2; }
  function price(x) { return x.cur + fmt(x.p, dec(x)); }
  function pct(c) { return (c >= 0 ? "+" : "-") + fmt(Math.abs(c), 2) + "%"; }
  function num(v, d) { return (v >= 0 ? "+" : "-") + fmt(Math.abs(v), d === undefined ? 2 : d); }
  function money(v, c) { return (c === undefined ? "$" : c) + fmt(v, 2); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function seed(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function hm(d) { return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); }
  function hm24(d) { return d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }); }
  function bells(s) { return (S.alerts[s] || []).length > 0; }
  // Zufallsweg von 1 bis genau 1+ch/100
  function walk(key, n, ch, vol) {
    var r = seed(key), v = [0];
    for (var i = 1; i < n; i++) v.push(v[i - 1] + (r() - .5) * vol);
    var end = v[n - 1];
    return v.map(function (y, i) { return 1 + (y - end * i / (n - 1)) / 100 + ch / 100 * i / (n - 1); });
  }
  var RANGE = { "1D": [78, 1, 0.5], "1W": [70, 2.6, 1.2], "1M": [60, 6, 2.4], "1Y": [52, 24, 6], "Max": [60, 160, 14] };
  var RLBL = { "1D": "today", "1W": "1 week", "1M": "1 month", "1Y": "1 year", "Max": "all time" };
  function rch(x, r) { return r === "1D" ? x.c : (seed(x.s + r)() - .35) * RANGE[r][1]; }
  function series(x, r) {
    var ch = rch(x, r), base = r === "1D" ? x.p0 : x.p / (1 + ch / 100);
    return { v: walk(x.s + r, RANGE[r][0], ch, RANGE[r][2]).map(function (k) { return base * k; }), ch: ch, base: base };
  }
  function line(v, w, h, lo, hi) {
    var span = hi - lo || 1;
    return v.map(function (y, i) { return (i ? "L" : "M") + (i * w / (v.length - 1)).toFixed(1) + " " + ((hi - y) / span * h).toFixed(1); }).join("");
  }
  function spark(x) {
    var v = series(x, "1D").v, lo = Math.min.apply(0, v), hi = Math.max.apply(0, v);
    return '<svg class="spk" viewBox="0 0 54 22" preserveAspectRatio="none"><path d="' + line(v, 54, 22, lo, hi) + '" fill="none" stroke="' + (x.c >= 0 ? "var(--w-up)" : "var(--w-down)") + '" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>';
  }

  // Prozent-Pille: Klick wechselt den Wert (wie in der App)
  function badge(s) {
    var x = D[s], q = S.tab === "pf" && !S.q ? S.pf[s] : null, m = S.metric % (q ? 4 : 2), v, t;
    if (m === 0) { v = x.c; t = pct(x.c); }
    else if (m === 1) { v = x.p - x.p0; t = num(v); }
    else if (m === 2) { v = x.p / q[1] - 1; t = pct(v * 100); }
    else { v = (x.p - q[1]) * q[0]; t = S.hide ? "•••" : num(v); }
    return '<button class="pill ' + (v >= 0 ? "u" : "d") + '" data-a="metric" data-ch="' + s + '" title="' + ["Today", "Today", "Total gain", "Total gain"][m] + ' – Click to switch the value">' + t + "</button>";
  }

  // ---------- Liste ----------
  var list = $("#list");
  function hb(a, s, icon, on, label) { return '<button class="hb' + (on ? " on" : "") + '" data-a="' + a + '" data-s="' + s + '" title="' + label + '" aria-label="' + label + '">' + ico(icon, on) + "</button>"; }
  function row(s) {
    var x = D[s], fav = S.fav.indexOf(s) > -1, pin = S.pins.indexOf(s) > -1, inPf = S.tab === "pf" && !S.q, q = S.pf[s];
    var sub = S.q ? s + " · " + x.ex + " · " + KIND[x.k] : inPf ? fmt(q[0], q[0] < 1 ? 2 : 0) + " sh. · " + s : s;
    var right = S.q ? hb("fav", s, "heart", fav, fav ? "Remove from favorites" : "Add to favorites")
      : '<div class="px" data-px="' + s + '"' + (inPf ? ' data-q="' + q[0] + '"' : "") + ">" + (inPf ? (S.hide ? "•••" : money(q[0] * x.p, x.cur)) : price(x)) + "</div>" + badge(s);
    return '<div class="row' + (S.side === s ? " sel" : "") + '" data-open="' + s + '" tabindex="0">' +
      '<div class="l"><div class="nm">' + (pin ? ico("pin", true) : "") + "<span>" + esc(x.n) + "</span>" + (bells(s) ? ico("bell", true) : "") + '</div><div class="sy">' + esc(sub) + "</div></div>" +
      (S.q ? "" : '<span class="ha">' + hb("fav", s, "heart", fav, fav ? "Remove from favorites" : "Add to favorites") + hb("pin", s, "pin", pin, pin ? "Unpin" : "Pin") + "</span>" + spark(x)) +
      '<div class="r">' + right + "</div></div>";
  }
  function pfTotals() {
    var v = 0, b = 0, d = 0;
    Object.keys(S.pf).forEach(function (s) { var x = D[s], q = S.pf[s]; v += q[0] * x.p; b += q[0] * q[1]; d += q[0] * (x.p - x.p0); });
    return { v: v, g: v - b, gp: (v - b) / b * 100, d: d, dp: d / (v - d) * 100 };
  }
  function renderList() {
    var h;
    $("#tabs").hidden = !!S.q;
    if (S.q) {
      var q = S.q.toLowerCase(), hits = Object.keys(D).filter(function (s) { return (s + " " + D[s].n + " " + D[s].ln + " " + KIND[D[s].k]).toLowerCase().indexOf(q) > -1; });
      h = hits.length ? hits.map(row).join("") : '<div class="empty">No results for “' + esc(S.q) + '”.<br>Try “ETF”, “Bitcoin” or “VOO”.</div>';
    } else if (S.tab === "fav") {
      h = S.fav.length ? S.fav.map(row).join("") : '<div class="empty">No favorites yet.<br>Search a stock and click the heart.</div>';
    } else {
      var t = pfTotals();
      h = '<div class="total"><div><div class="lbl">Portfolio value</div><div class="val"><span data-total>' + (S.hide ? "••••••" : money(t.v)) + "</span>" +
        '<button data-a="eye" title="' + (S.hide ? "Show" : "Hide") + ' portfolio value" aria-label="' + (S.hide ? "Show" : "Hide") + ' portfolio value">' + ico(S.hide ? "eyeoff" : "eye") + "</button></div></div>" +
        '<div class="gl"><span class="' + (t.d >= 0 ? "u-t" : "d-t") + '">' + (S.hide ? "••••" : num(t.d)) + " (" + pct(t.dp) + ')</span><small>Today</small>' +
        '<span class="' + (t.g >= 0 ? "u-t" : "d-t") + '">' + (S.hide ? "••••" : num(t.g)) + " (" + pct(t.gp) + ")</span><small>Total</small></div></div>";
      h += Object.keys(S.pf).map(row).join("");
    }
    list.innerHTML = h;
  }

  // ---------- Markt-Kacheln ----------
  function renderCards() {
    $("#cards").innerHTML = CARDS.filter(function (s) { return S.chip === "all" || D[s].k === S.chip; }).map(function (s) {
      var x = D[s];
      return '<button data-open="' + s + '"><b>' + esc(x.n) + '</b><span data-px="' + s + '">' + price(x) + '</span><span class="' + (x.c >= 0 ? "u-t" : "d-t") + '" data-chs="' + s + '">' + pct(x.c) + "</span></button>";
    }).join("");
  }

  // ---------- Menüleiste ----------
  function mbText(x) { return esc(x.n) + " " + fmt(x.p, dec(x)) + " " + pct(x.c); }
  function renderBar() {
    $("#mbt").innerHTML = S.pins.map(function (s) { return '<span class="mt" data-mb="' + s + '">' + mbText(D[s]) + "</span>"; }).join(" · ");
  }

  // ---------- Seitenleiste ----------
  var side = $("#side");
  function closeBtn() { return '<button class="hb" data-a="close" title="Close" aria-label="Close">' + ico("x") + "</button>"; }
  function ticks(lo, hi) {
    var raw = (hi - lo) / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), st = [1, 2, 2.5, 5, 10].map(function (k) { return k * mag; }).filter(function (k) { return k >= raw; })[0] || raw;
    var out = []; for (var v = Math.ceil(lo / st) * st; v <= hi; v += st) out.push(v); return { v: out, d: st < 1 ? (st < .01 ? 3 : 2) : 0 };
  }
  function xLabels(x, r) {
    var now = new Date();
    if (r === "1D") return x.k === "cr" || x.k === "fx" ? ["12:00 AM", hm(now)] : x.ex === "XETRA" ? ["9:00 AM", "5:30 PM"] : ["9:30 AM", "4:00 PM"];
    var back = { "1W": 7, "1M": 30, "1Y": 365, "Max": 3650 }[r], d0 = new Date(now - back * 864e5);
    var o = r === "1Y" || r === "Max" ? { month: "short", year: "numeric" } : { month: "short", day: "numeric" };
    return [d0.toLocaleDateString("en-US", o), now.toLocaleDateString("en-US", o)];
  }
  function chart(x, w) {
    var sr = series(x, S.range), v = sr.v, hgt = 220, pw = w - 40, up = sr.ch >= 0, col = up ? "var(--w-up)" : "var(--w-down)";
    var lo = Math.min.apply(0, v.concat(S.range === "1D" ? [sr.base] : [])), hi = Math.max.apply(0, v.concat(S.range === "1D" ? [sr.base] : []));
    var pad = (hi - lo) * .08 || 1; lo -= pad; hi += pad;
    var d = line(v, pw, hgt, lo, hi), tk = ticks(lo, hi), y = function (p) { return ((hi - p) / (hi - lo) * hgt).toFixed(1); };
    var h = '<svg class="chart" viewBox="0 0 ' + w + " " + hgt + '" style="height:' + hgt + 'px" aria-label="Price chart"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".28"/><stop offset="1" stop-color="' + col + '" stop-opacity=".02"/></linearGradient></defs>';
    tk.v.forEach(function (t) { h += '<line x1="0" x2="' + pw + '" y1="' + y(t) + '" y2="' + y(t) + '" stroke="var(--w-line)"/><text x="' + (pw + 8) + '" y="' + y(t) + '" dy="4">' + fmt(t, tk.d) + "</text>"; });
    h += '<path d="' + d + "L" + pw + " " + hgt + "L0 " + hgt + 'Z" fill="url(#cg)"/>';
    if (S.range === "1D") h += '<line x1="0" x2="' + pw + '" y1="' + y(sr.base) + '" y2="' + y(sr.base) + '" stroke="var(--w-mut)" stroke-dasharray="3 3" opacity=".7"/>';
    (S.alerts[x.s] || []).forEach(function (a) { if (a[0] !== "move" && a[1] > lo && a[1] < hi) h += '<line x1="0" x2="' + pw + '" y1="' + y(a[1]) + '" y2="' + y(a[1]) + '" stroke="var(--w-ink)" stroke-width=".8" stroke-dasharray="1 3"/>'; });
    h += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linejoin="round"/></svg>';
    var xl = xLabels(x, S.range);
    return { svg: h + '<div class="xl" style="width:' + pw + 'px"><span>' + xl[0] + "</span><span>" + xl[1] + "</span></div>", ch: sr.ch, base: sr.base };
  }
  function alertText(a, x) { return a[0] === "move" ? "Daily move ±% " + fmt(a[1], 2) : (a[0] === "above" ? "Price above " : "Price below ") + x.cur + fmt(a[1], 2); }
  function detail(s, w) {
    var x = D[s], fav = S.fav.indexOf(s) > -1, pin = S.pins.indexOf(s) > -1, q = S.pf[s], c = chart(x, w);
    var crypto = x.k === "cr" || x.k === "fx", r = seed(s + "52");
    var h = '<div class="s-body"><div class="s-head"><div><h3>' + esc(x.ln) + '</h3><div class="sub2">' + esc(s + " · " + x.ex + (x.cur || x.k === "idx" ? " · " + (x.ex === "XETRA" && x.k === "idx" ? "EUR" : "USD") : "") + " · " + KIND[x.k]) + "</div></div>" +
      '<span class="sp"></span><div class="ic">' + hb("fav", s, "heart", fav, fav ? "Remove from favorites" : "Add to favorites") + hb("pin", s, "pin", pin, pin ? "Unpin" : "Pin") +
      '<button class="hb" data-a="broker" title="Open in ' + esc(S.broker) + '" aria-label="Open in ' + esc(S.broker) + '">' + ico("bank") + "</button>" + closeBtn() + "</div></div>";
    var chV = x.p - c.base;
    h += '<div class="pxl"><span class="big" data-px="' + s + '">' + price(x) + '</span><span class="badge"><span class="dot"></span>Market open</span></div>' +
      '<div class="chg"><span class="' + (chV >= 0 ? "u-t" : "d-t") + '">' + num(chV) + " (" + pct(c.ch) + ')</span><span class="m">' + RLBL[S.range] + '</span><span class="t">· as of ' + hm24(new Date()) + "</span></div>";
    h += '<div class="rng" role="group" aria-label="Range">' + Object.keys(RANGE).map(function (k) { return '<button data-r="' + k + '" aria-pressed="' + (k === S.range) + '">' + k + "</button>"; }).join("") + "</div>" + c.svg;
    // Meine Position
    h += '<div class="box"><h4>My position<button data-a="posForm">' + (S.posForm ? "Cancel" : q ? "Edit" : "Add") + "</button></h4>";
    if (S.posForm) h += '<div class="af" style="padding:0"><input id="pfSh" type="number" min="0" step="any" placeholder="Shares" value="' + (q ? q[0] : "") + '" aria-label="Shares"><input id="pfBuy" type="number" min="0" step="any" placeholder="Buy price" value="' + (q ? q[1] : fmt(x.p, 2).replace(/,/g, "")) + '" aria-label="Buy price"><button data-a="posSave" data-s="' + s + '">Save</button></div>';
    else if (q) h += '<div class="kv"><span>Shares</span><b>' + fmt(q[0], q[0] < 1 ? 2 : 0) + "</b><span>Buy price</span><b>" + x.cur + fmt(q[1], 2) + "</b><span>Value</span><b>" + (S.hide ? "•••" : money(q[0] * x.p, x.cur)) +
      '</b><span>Gain</span><b class="' + (x.p >= q[1] ? "u-t" : "d-t") + '">' + pct((x.p / q[1] - 1) * 100) + "</b></div>";
    else h += '<div class="note">You don’t hold this yet. Use “Add” to enter shares or an amount.</div>';
    h += "</div>";
    // Preisalarme
    h += '<div class="box"><h4>Price alerts</h4>' + (S.alerts[s] || []).map(function (a, i) {
      return '<div class="al">' + ico("bell", true) + "<span>" + alertText(a, x) + '</span><button class="hb" data-a="delAlert" data-s="' + s + '" data-i="' + i + '" title="Delete" aria-label="Delete alert">' + ico("trash") + "</button></div>";
    }).join("") + '<div class="af"><select id="alT" aria-label="Alert type"><option value="above">Price above</option><option value="below">Price below</option><option value="move">Daily move ±%</option></select>' +
      '<input id="alV" type="number" step="any" value="' + fmt(x.p, 2).replace(/,/g, "") + '" aria-label="Alert value"><button data-a="addAlert" data-s="' + s + '">Add</button></div>' +
      '<div class="hint">You’ll get a notification once when the alert triggers.</div></div>';
    // Performance
    h += '<div class="box"><h4>Performance</h4><div class="pf4">' + [["1 month", 8], ["YTD", 30], ["1 year", 35], ["5 years", 260]].map(function (p) {
      var v = (r() - .4) * p[1] * (crypto ? 2 : 1); return "<div>" + p[0] + '<b class="' + (v >= 0 ? "u-t" : "d-t") + '">' + pct(v) + "</b></div>";
    }).join("") + "</div></div>";
    // Kennzahlen
    var lo52 = x.p * (0.62 + r() * 0.2), hi52 = x.p * (1.04 + r() * 0.18), dl = Math.min(x.p, x.p0) * .994, dh = Math.max(x.p, x.p0) * 1.004;
    h += '<div class="box"><h4>Key statistics<button data-a="moreStats">' + (S.moreStats ? "Less" : "More") + '</button></h4><div class="kv">' +
      "<span>Prev. close</span><b>" + x.cur + fmt(x.p0, dec(x)) + "</b><span>Day high</span><b>" + x.cur + fmt(dh, dec(x)) + "</b>" +
      "<span>Day low</span><b>" + x.cur + fmt(dl, dec(x)) + "</b><span>52W high</span><b>" + x.cur + fmt(hi52, dec(x)) + "</b>" +
      "<span>52W low</span><b>" + x.cur + fmt(lo52, dec(x)) + "</b>" +
      (S.moreStats ? "<span>Volume</span><b>" + fmt(5 + r() * 60, 1) + "M</b>" : "") + "</div></div>";
    h += '<div class="box"><h4>News</h4>' + (NEWS.filter(function (n) { return n[0] === s; }).map(nw).join("") || '<div class="note">No headlines in this demo.</div>') + "</div>";
    return h + '<div class="demo-note">Demo data. In the app: live quotes and real charts.</div></div>';
  }

  // Nachrichten: erfundene Schlagzeilen und Quellen, keine Links nach außen
  var NEWS = [["AAPL", "What to watch in Apple’s next quarterly report", "Market Daily", "12 min"], ["NVDA", "NVIDIA: how analysts read the latest chip demand", "Chip Weekly", "36 min"],
    ["MSFT", "Microsoft dividend: the key dates for shareholders", "Income Letter", "1 hr"], ["", "Index funds or single stocks? A simple comparison", "Plain Finance", "2 hr"],
    ["AAPL", "Three charts that explain Apple’s services business", "Tech Ledger", "3 hr"], ["BTC-USD", "Bitcoin volatility explained in five minutes", "Coin Journal", "4 hr"],
    ["NVDA", "NVIDIA and its suppliers: who depends on whom", "Chip Weekly", "6 hr"], ["", "How exchange rates change the value of your portfolio", "Plain Finance", "7 hr"],
    ["EUNL.DE", "World ETFs: what is inside the MSCI World", "Plain Finance", "9 hr"]];
  function nw(n) { return '<div class="nl"><div class="t">' + esc(n[1]) + '</div><div class="m">' + (n[0] ? n[0] + " · " : "") + esc(n[2]) + " · " + n[3] + " ago</div></div>"; }
  function newsPanel() {
    var hits = NEWS.filter(function (n) {
      var own = !!S.pf[n[0]], fav = S.fav.indexOf(n[0]) > -1;
      return S.newsTab === "mk" ? !n[0] : S.newsTab === "pf" ? own : S.newsTab === "fav" ? fav && !own : own || fav;
    });
    var h = '<div class="s-body"><div class="s-head"><h3>News</h3><span class="sp"></span><div class="ic">' + closeBtn() + "</div></div>";
    h += '<div class="nscope"><div class="seg" role="group" aria-label="News">' + [["fav", "Favorites"], ["pf", "Portfolio"], ["all", "All"], ["mk", "Market"]].map(function (t) {
      return '<button data-nt="' + t[0] + '" aria-pressed="' + (S.newsTab === t[0]) + '">' + t[1] + "</button>"; }).join("") + '</div></div><div class="ng">';
    return h + (hits.map(nw).join("") || '<div class="empty">No headlines here.</div>') + '</div><div class="demo-note">Made-up headlines. The app shows real ones.</div></div>';
  }
  function settings() {
    return '<div class="s-body"><div class="s-head"><h3>Settings</h3><span class="sp"></span><div class="ic">' + closeBtn() + "</div></div>" +
      '<div class="set"><div>Market news<small>News button and panel. Off = no fetching.</small></div><button class="tgl" role="switch" data-a="newsOn" aria-checked="' + S.newsOn + '" aria-label="Market news"></button></div>' +
      '<div class="set"><div>Hide portfolio value<small>Same as the eye next to the total.</small></div><button class="tgl" role="switch" data-a="eye" aria-checked="' + S.hide + '" aria-label="Hide portfolio value"></button></div>' +
      '<div class="set"><div>In the menu bar<small>' + (S.pins.map(function (s) { return esc(D[s].n); }).join(", ") || "Only the icon") + "</small></div></div>" +
      '<div class="demo-note">The app has more: language, currency, refresh interval, news sources, backup, launch at login.</div></div>';
  }
  function renderSide() {
    var sb = $("#sbBtn");
    if (S.big && !S.side) S.side = S.last || S.fav[0] || "AAPL";
    if (!S.side) { side.hidden = true; side.innerHTML = ""; }
    else {
      side.hidden = false;
      var st = side.querySelector(".s-body"), keep = st && side.dataset.v === S.side ? st.scrollTop : 0;
      side.innerHTML = S.side === "news" ? newsPanel() : S.side === "set" ? settings() : detail(S.side, Math.max(260, side.clientWidth - 40));
      side.dataset.v = S.side;
      if (keep) $(".s-body", side).scrollTop = keep;
    }
    sb.classList.toggle("acc", !!S.side); sb.setAttribute("aria-pressed", !!S.side); sb.title = S.side ? "Hide sidebar" : "Show sidebar";
    $("#newsBtn").classList.toggle("on", S.side === "news"); $("#newsBtn").setAttribute("aria-pressed", S.side === "news");
    $("#gear").classList.toggle("on", S.side === "set"); $("#gear").setAttribute("aria-pressed", S.side === "set");
  }
  function renderAll() { renderList(); renderCards(); renderBar(); renderSide(); $("#newsBtn").hidden = !S.newsOn; }

  // ---------- Bedienung ----------
  function toggle(arr, s) { var i = arr.indexOf(s); if (i > -1) arr.splice(i, 1); else arr.push(s); }
  function openSide(v) { if (D[v]) { if (S.side === v && !S.big) { S.side = null; } else { S.side = v; S.last = v; S.range = "1D"; S.posForm = S.moreStats = S.moreNews = false; } } else S.side = S.side === v ? null : v; renderList(); renderSide(); }
  var sim = $("#sim"), menu = $("#menu");
  sim.addEventListener("click", function (e) {
    if (!e.target.closest("#menu,#brokerMenu")) menu.hidden = true, $("#brokerMenu").setAttribute("aria-expanded", "false");
    var b = e.target.closest("[data-a],[data-open],[data-r],[data-nt],[data-more],[data-tab],[data-k],[data-b]");
    if (!b) return;
    var a = b.dataset.a, s = b.dataset.s;
    if (a) {
      e.stopPropagation();
      if (a === "fav") toggle(S.fav, s);
      else if (a === "pin") toggle(S.pins, s);
      else if (a === "metric") S.metric++;
      else if (a === "eye") S.hide = !S.hide;
      else if (a === "close") S.side = S.big ? S.side : null;
      else if (a === "newsOn") { S.newsOn = !S.newsOn; if (!S.newsOn && S.side === "news") S.side = null; }
      else if (a === "posForm") S.posForm = !S.posForm;
      else if (a === "posSave") { var sh = parseFloat($("#pfSh").value), bp = parseFloat($("#pfBuy").value); if (sh > 0 && bp > 0) S.pf[s] = [sh, bp]; else delete S.pf[s]; S.posForm = false; }
      else if (a === "addAlert") { var v = parseFloat($("#alV").value); if (v > 0) (S.alerts[s] = S.alerts[s] || []).push([$("#alT").value, v]); }
      else if (a === "delAlert") S.alerts[s].splice(+b.dataset.i, 1);
      else if (a === "moreStats") S.moreStats = !S.moreStats;
      else if (a === "moreNews") S.moreNews = !S.moreNews;
      else if (a === "broker" || a === "read" || a === "reload") return;
      if (a === "close" && S.big) { S.big = false; sim.classList.remove("big"); S.side = null; setBig(); }
      renderAll(); return;
    }
    if (b.dataset.tab) { S.tab = b.dataset.tab; $$("#tabs button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); renderList(); return; }
    if (b.dataset.k) { S.chip = b.dataset.k; $$("#chips button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); renderCards(); return; }
    if (b.dataset.r) { S.range = b.dataset.r; renderSide(); return; }
    if (b.dataset.nt) { S.newsTab = b.dataset.nt; renderSide(); return; }
    if (b.dataset.b) { S.broker = b.dataset.b; $("#brokerName").textContent = S.broker; menu.hidden = true; renderSide(); return; }
    if (b.dataset.open) openSide(b.dataset.open);
  });
  list.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.dataset.open) e.target.click(); });
  $("#newsBtn").addEventListener("click", function (e) { e.stopPropagation(); openSide("news"); });
  $("#gear").addEventListener("click", function (e) { e.stopPropagation(); openSide("set"); });
  $("#sbBtn").addEventListener("click", function (e) { e.stopPropagation(); if (S.side) S.side = null; else S.side = S.last || S.fav[0] || "AAPL"; renderList(); renderSide(); });
  function setBig() {
    var bb = $("#bigBtn"); sim.classList.toggle("big", S.big);
    bb.innerHTML = ico(S.big ? "shrink" : "grow"); bb.title = S.big ? "Shrink" : "Enlarge"; bb.setAttribute("aria-pressed", S.big);
  }
  $("#bigBtn").addEventListener("click", function (e) { e.stopPropagation(); S.big = !S.big; setBig(); renderList(); renderSide(); });
  $("#fold").addEventListener("click", function () { S.mkt = !S.mkt; $("#mkt").hidden = !S.mkt; this.classList.toggle("up", !S.mkt); this.setAttribute("aria-expanded", S.mkt); });
  $("#brokerMenu").addEventListener("click", function (e) {
    e.stopPropagation();
    menu.innerHTML = BROKERS.map(function (n) { return '<button data-b="' + n + '"><i>' + (n === S.broker ? "✓" : "") + "</i>" + n + "</button>"; }).join("");
    menu.hidden = !menu.hidden; this.setAttribute("aria-expanded", !menu.hidden);
  });
  $("#q").addEventListener("input", function () { S.q = this.value.trim(); renderList(); });
  $("#q").addEventListener("keydown", function (e) { if (e.key === "Escape") { this.value = ""; S.q = ""; renderList(); } });
  var tb = $("#tb");
  tb.addEventListener("click", function () { var o = tb.getAttribute("aria-expanded") === "true"; tb.setAttribute("aria-expanded", !o); sim.classList.toggle("closed", o); });
  var on = $("#openNews");
  if (on) on.addEventListener("click", function () { S.newsOn = true; S.side = "news"; tb.setAttribute("aria-expanded", "true"); sim.classList.remove("closed"); renderAll(); });
  addEventListener("resize", function () { if (S.side && D[S.side]) renderSide(); });

  $("#sbBtn").innerHTML = ico("sidebar"); $("#newsBtn").innerHTML = ico("news"); $("#gear").innerHTML = ico("gear"); $("#sIco").innerHTML = ico("search");
  $("#bank").innerHTML = ico("bank"); $("#brokerMenu").innerHTML = '<svg class="i" viewBox="0 0 24 24" style="width:10px;height:10px;stroke-width:2.6" aria-hidden="true">' + P.down + "</svg>";
  $("#fold").innerHTML = ico("down");
  setBig(); renderAll();

  // ---------- Live: Kurse ticken, Uhr, neue Schlagzeilen ----------
  function clock() {
    var d = new Date();
    $("#clock").textContent = d.toLocaleDateString("en-US", { weekday: "short" }) + " " + d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " + hm(d); $("#wtime").textContent = hm(d);
  }
  clock(); setInterval(clock, 20000);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(function () {
    Object.keys(D).forEach(function (s) {
      var x = D[s], old = x.p; x.p = x.p * (1 + (Math.random() - .5) * (x.k === "cr" ? .0016 : .0008)); x.c = (x.p / x.p0 - 1) * 100;
      $$('[data-px="' + s + '"]').forEach(function (el) { el.textContent = el.dataset.q ? (S.hide ? "•••" : money(el.dataset.q * x.p, x.cur)) : price(x); });
      $$('[data-ch="' + s + '"]').forEach(function (el) { el.outerHTML = badge(s); });
      $$('[data-chs="' + s + '"]').forEach(function (el) { el.textContent = pct(x.c); el.classList.toggle("u-t", x.c >= 0); el.classList.toggle("d-t", x.c < 0); });
      $$('[data-mb="' + s + '"]').forEach(function (el) { el.innerHTML = mbText(x); el.className = "mt " + (x.p >= old ? "fu" : "fd"); });
    });
    if (S.tab === "pf" && !S.q && !S.hide) { var t = pfTotals(), el = $("[data-total]"); if (el) el.textContent = money(t.v); }
  }, 2000);
})();

// Scroll-Einblenden und Zähler
(function () {
  var els = [].slice.call(document.querySelectorAll(".rv"));
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io.unobserve(e.target);
      var n = e.target.querySelector("[data-count]");
      if (n && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var to = +n.dataset.count, t0 = performance.now();
        (function f(t) { var k = Math.min(1, (t - t0) / 900); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
      }
    });
  }, { threshold: .15 });
  els.forEach(function (e) { io.observe(e); });
})();

// Installationsbefehl kopieren
document.querySelectorAll(".copy").forEach(function (b) {
  var c = b.parentNode.querySelector("code");
  function done() { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); }
  function mark() { getSelection().selectAllChildren(c); b.textContent = "Press ⌘C"; }
  b.addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(c.textContent).then(done, mark); else mark(); });
});
