/* Modulo di richiesta delle pagine di nicchia: salva la richiesta (pannello → Richieste) e poi propone WhatsApp con il messaggio pronto.
   Le caselle «mi interesserebbe anche» misurano la domanda di servizi che oggi non ci sono: sono scritte come tali. */
(function () {
  "use strict";
  var f = document.querySelector("form.ld");
  if (!f) return;
  var $ = function (s) { return f.querySelector(s); };
  var msg = $(".ld-msg"), btn = $("button[type=submit]");
  var oggi = new Date(), iso = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  $("[name=arrivo]").min = iso(oggi); $("[name=partenza]").min = iso(oggi);
  $("[name=arrivo]").addEventListener("change", function () { var p = $("[name=partenza]"); p.min = this.value; if (p.value && p.value <= this.value) p.value = ""; });
  function dt(s) { if (!s) return "…"; var p = s.split("-"); return p[2] + "/" + p[1]; }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = function (n) { var el = f.elements[n]; return el ? String(el.value || "").trim() : ""; };
    var extra = [].map.call(f.querySelectorAll("[name=extra]:checked"), function (x) { return x.value; });
    msg.className = "ld-msg";
    if (!v("nome") || (v("tel").replace(/\D/g, "").length < 6 && !/@/.test(v("email")))) { msg.textContent = f.dataset.errContatto; msg.className = "ld-msg ko"; return; }
    if (v("arrivo") && v("partenza") && v("partenza") <= v("arrivo")) { msg.textContent = f.dataset.errDate; msg.className = "ld-msg ko"; return; }
    if (!f.elements.consenso.checked) { msg.textContent = f.dataset.errConsenso; msg.className = "ld-msg ko"; return; }
    btn.disabled = true;
    var body = { nome: v("nome"), tel: v("tel"), email: v("email"), arrivo: v("arrivo"), partenza: v("partenza"), ospiti: v("ospiti"), messaggio: v("messaggio"),
      extra: extra, nicchia: f.dataset.nicchia, lang: document.documentElement.lang, consenso: true, offerte: !!(f.elements.offerte && f.elements.offerte.checked), sito: v("sito"), fonte: window.PXsrc ? window.PXsrc() : (location.search || "").slice(0, 100) };
    fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); })
      .then(function () {
        try { (window.dataLayer = window.dataLayer || []).push({ event: "generate_lead", method: "form", nicchia: f.dataset.nicchia }); } catch (x) {}
        try { if (window.PXconv) window.PXconv("generate_lead", { method: "form" }); } catch (x) {}
        var t = f.dataset.wa.replace("{a}", dt(body.arrivo)).replace("{p}", dt(body.partenza)).replace("{n}", body.ospiti || "…").replace("{nome}", body.nome);
        f.innerHTML = '<p class="ld-ok"></p><p><a class="btn" rel="noopener"></a></p>';
        f.querySelector(".ld-ok").textContent = f.dataset.ok;
        var a = f.querySelector("a.btn"); a.textContent = f.dataset.waBtn; a.href = "https://wa.me/393490021589?text=" + encodeURIComponent(t);
      })
      .catch(function () { msg.textContent = f.dataset.errRete; msg.className = "ld-msg ko"; btn.disabled = false; });
  });
})();
