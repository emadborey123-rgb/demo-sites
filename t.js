/* صفحات: عدّاد زوار خفيف بدون كوكيز. data-site على الـ script = اسم الموقع */
(function(){
  "use strict";
  var EP = "https://safahat-stats.pages.dev/api/t";
  var sc = document.currentScript, site = (sc && sc.getAttribute("data-site")) || "showcase";
  var q; try { q = new URLSearchParams(location.search); } catch (e) { q = { get: function(){ return null; } }; }
  var off = false;
  try {
    if (q.get("notrack") === "1") localStorage.setItem("sf_nt", "1");
    if (q.get("track") === "1") localStorage.removeItem("sf_nt");
    off = localStorage.getItem("sf_nt") === "1";
  } catch (e) {}
  if (/localhost|127\.0\.0\.1|^$/.test(location.hostname) && !q.get("sftest")) off = true;
  var fr = 0; try { fr = window.top !== window.self ? 1 : 0; } catch (e) { fr = 1; }
  var nv = 0; try { if (!localStorage.getItem("sf_seen")) { nv = 1; localStorage.setItem("sf_seen", String(Date.now())); } } catch (e) {}
  var lang = function(){ return (document.documentElement.lang || "ar").slice(0, 2); };
  function send(t, l, i, extra) {
    if (off) return;
    var b = { s: site, t: t, l: l || "", i: i || "", fr: fr, lg: lang(), p: location.pathname };
    if (extra) for (var k in extra) b[k] = extra[k];
    var body = JSON.stringify(b);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(EP, new Blob([body], { type: "text/plain" }))) return;
    } catch (e) {}
    try { fetch(EP, { method: "POST", body: body, keepalive: true, mode: "cors", headers: { "content-type": "text/plain" } }).catch(function(){}); } catch (e) {}
  }
  window.sfT = send;
  var src = q.get("src") || q.get("utm_source") || (q.get("fbclid") ? "fbclid" : (q.get("gclid") ? "gclid" : ""));
  send("view", "", "", { nv: nv, src: src || "", ref: document.referrer || "" });

  // ضغطات واتساب والاتصال (اللينكات)
  document.addEventListener("click", function(e){
    var a = e.target && e.target.closest && e.target.closest("a[href]"); if (!a) return;
    var h = a.getAttribute("href") || "";
    var tag = a.getAttribute("data-t") || "";
    if (/wa\.me|whatsapp\.com/i.test(a.href || h)) {
      var p = tag.split(":"); send("wa", p[0] || (site === "showcase" ? "link" : "contact"), p[1] || "");
    } else if (/^tel:/i.test(h)) send("call", tag || "", "");
  }, true);
  // طلبات واتساب اللي بتتفتح بـ window.open (سلة الطلب في الديموهات)
  var wo = window.open;
  window.open = function(u){ try { if (/wa\.me|whatsapp\.com/i.test(String(u))) send("wa", site === "showcase" ? "link" : "order", ""); } catch (e) {} return wo.apply(window, arguments); };
})();
