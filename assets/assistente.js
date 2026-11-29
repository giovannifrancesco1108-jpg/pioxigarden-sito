/* Assistente laterale del sito.
   - Con l'AI (POST /api/assistente) risponde in ogni lingua, solo con i fatti veri della casa.
   - Senza AI (chiave assente, tetto del giorno, rete giù) diventa un assistente a tocchi: usa le domande frequenti della pagina stessa.
   - La conversazione non viene salvata: si salva solo il contatto, se l'ospite lo lascia (pannello → Richieste). */
(function () {
  "use strict";
  if (window.__pxAss) return; window.__pxAss = 1;
  var D = document, H = D.documentElement, LANG = (H.lang || "it").slice(0, 2);
  var T = {
    it: { open: "Assistente", title: "Assistente Pio XI", sub: "Risposte automatiche con l'intelligenza artificiale: per conferme scrive Giovanni.", subOff: "Domande frequenti. Per tutto il resto lasciate un contatto: vi risponde Giovanni.", ph: "Scrivete una domanda…", send: "Invia", hi: "Ciao! Posso aiutarvi con prezzi, come arrivare, animali, parcheggio e prenotazione. Cosa vi serve?", book: "Scegli le date", contact: "Lascia un contatto", name: "Nome", phone: "Telefono o WhatsApp", consent: "Ho letto l'informativa privacy", go: "Invia a Giovanni", ok: "Fatto! Giovanni vi scrive appena possibile.", err: "Non è partito. Riprovate o scrivete su WhatsApp: +39 349 002 1589.", dunno: "Questo non lo so con certezza. Lasciate un contatto e vi risponde Giovanni.", wait: "Sto scrivendo…", close: "Chiudi", need: "Scrivete nome e telefono e spuntate la casella." },
    en: { open: "Assistant", title: "Pio XI assistant", sub: "Automatic answers by artificial intelligence: Giovanni confirms the details.", subOff: "Frequent questions. For anything else leave a contact: Giovanni will reply.", ph: "Type a question…", send: "Send", hi: "Hi! I can help with prices, getting here, pets, parking and booking. What do you need?", book: "Choose dates", contact: "Leave a contact", name: "Name", phone: "Phone or WhatsApp", consent: "I have read the privacy notice", go: "Send to Giovanni", ok: "Done! Giovanni will write to you as soon as possible.", err: "It didn't go through. Try again or write on WhatsApp: +39 349 002 1589.", dunno: "I'm not sure about this. Leave a contact and Giovanni will reply.", wait: "Typing…", close: "Close", need: "Write your name and phone and tick the box." },
    fr: { open: "Assistant", title: "Assistant Pio XI", sub: "Réponses automatiques par intelligence artificielle : Giovanni confirme les détails.", subOff: "Questions fréquentes. Pour le reste, laissez un contact : Giovanni vous répondra.", ph: "Écrivez une question…", send: "Envoyer", hi: "Bonjour ! Je peux vous aider pour les prix, l'accès, les animaux, le parking et la réservation. De quoi avez-vous besoin ?", book: "Choisir les dates", contact: "Laisser un contact", name: "Nom", phone: "Téléphone ou WhatsApp", consent: "J'ai lu la politique de confidentialité", go: "Envoyer à Giovanni", ok: "C'est fait ! Giovanni vous écrira dès que possible.", err: "L'envoi a échoué. Réessayez ou écrivez sur WhatsApp : +39 349 002 1589.", dunno: "Je n'en suis pas sûr. Laissez un contact et Giovanni vous répondra.", wait: "J'écris…", close: "Fermer", need: "Indiquez votre nom et votre téléphone et cochez la case." },
    de: { open: "Assistent", title: "Pio XI Assistent", sub: "Automatische Antworten mit künstlicher Intelligenz: Details bestätigt Giovanni.", subOff: "Häufige Fragen. Für alles andere hinterlassen Sie einen Kontakt: Giovanni antwortet.", ph: "Frage eingeben…", send: "Senden", hi: "Hallo! Ich helfe bei Preisen, Anreise, Haustieren, Parken und Buchung. Was brauchen Sie?", book: "Daten wählen", contact: "Kontakt hinterlassen", name: "Name", phone: "Telefon oder WhatsApp", consent: "Ich habe die Datenschutzerklärung gelesen", go: "An Giovanni senden", ok: "Erledigt! Giovanni schreibt Ihnen so bald wie möglich.", err: "Das hat nicht geklappt. Bitte erneut versuchen oder per WhatsApp schreiben: +39 349 002 1589.", dunno: "Das weiß ich nicht sicher. Hinterlassen Sie einen Kontakt, Giovanni antwortet.", wait: "Schreibt…", close: "Schließen", need: "Bitte Name und Telefon eingeben und das Kästchen ankreuzen." },
    es: { open: "Asistente", title: "Asistente Pio XI", sub: "Respuestas automáticas con inteligencia artificial: Giovanni confirma los detalles.", subOff: "Preguntas frecuentes. Para lo demás deja un contacto: te responde Giovanni.", ph: "Escribe una pregunta…", send: "Enviar", hi: "¡Hola! Puedo ayudarte con precios, cómo llegar, mascotas, aparcamiento y reservas. ¿Qué necesitas?", book: "Elegir fechas", contact: "Dejar un contacto", name: "Nombre", phone: "Teléfono o WhatsApp", consent: "He leído la política de privacidad", go: "Enviar a Giovanni", ok: "¡Listo! Giovanni te escribirá lo antes posible.", err: "No se ha enviado. Inténtalo de nuevo o escribe por WhatsApp: +39 349 002 1589.", dunno: "No lo sé con seguridad. Deja un contacto y te responde Giovanni.", wait: "Escribiendo…", close: "Cerrar", need: "Escribe nombre y teléfono y marca la casilla." },
    pt: { open: "Assistente", title: "Assistente Pio XI", sub: "Respostas automáticas com inteligência artificial: o Giovanni confirma os detalhes.", subOff: "Perguntas frequentes. Para o resto, deixe um contacto: o Giovanni responde.", ph: "Escreva uma pergunta…", send: "Enviar", hi: "Olá! Posso ajudar com preços, como chegar, animais, estacionamento e reservas. Do que precisa?", book: "Escolher datas", contact: "Deixar um contacto", name: "Nome", phone: "Telefone ou WhatsApp", consent: "Li a política de privacidade", go: "Enviar ao Giovanni", ok: "Pronto! O Giovanni vai escrever-lhe o mais depressa possível.", err: "Não foi enviado. Tente de novo ou escreva no WhatsApp: +39 349 002 1589.", dunno: "Não tenho a certeza. Deixe um contacto e o Giovanni responde.", wait: "A escrever…", close: "Fechar", need: "Escreva nome e telefone e marque a caixa." },
    pl: { open: "Asystent", title: "Asystent Pio XI", sub: "Automatyczne odpowiedzi sztucznej inteligencji: szczegóły potwierdza Giovanni.", subOff: "Częste pytania. W innych sprawach zostaw kontakt: odpowie Giovanni.", ph: "Napisz pytanie…", send: "Wyślij", hi: "Dzień dobry! Pomogę w sprawie cen, dojazdu, zwierząt, parkingu i rezerwacji. W czym mogę pomóc?", book: "Wybierz daty", contact: "Zostaw kontakt", name: "Imię", phone: "Telefon lub WhatsApp", consent: "Zapoznałem(-am) się z polityką prywatności", go: "Wyślij do Giovanniego", ok: "Gotowe! Giovanni odezwie się najszybciej, jak to możliwe.", err: "Nie udało się wysłać. Spróbuj ponownie lub napisz na WhatsApp: +39 349 002 1589.", dunno: "Nie wiem tego na pewno. Zostaw kontakt, a Giovanni odpowie.", wait: "Piszę…", close: "Zamknij", need: "Podaj imię i telefon oraz zaznacz pole." },
    nl: { open: "Assistent", title: "Pio XI assistent", sub: "Automatische antwoorden met kunstmatige intelligentie: Giovanni bevestigt de details.", subOff: "Veelgestelde vragen. Voor de rest laat u een contact achter: Giovanni antwoordt.", ph: "Typ een vraag…", send: "Versturen", hi: "Hallo! Ik help met prijzen, de route, huisdieren, parkeren en boeken. Waarmee kan ik helpen?", book: "Data kiezen", contact: "Contact achterlaten", name: "Naam", phone: "Telefoon of WhatsApp", consent: "Ik heb de privacyverklaring gelezen", go: "Naar Giovanni sturen", ok: "Klaar! Giovanni schrijft u zo snel mogelijk.", err: "Verzenden is mislukt. Probeer opnieuw of schrijf via WhatsApp: +39 349 002 1589.", dunno: "Dat weet ik niet zeker. Laat een contact achter en Giovanni antwoordt.", wait: "Aan het typen…", close: "Sluiten", need: "Vul naam en telefoon in en vink het vakje aan." },
    zh: { open: "助手", title: "Pio XI 助手", sub: "由人工智能自动回答，具体细节由 Giovanni 确认。", subOff: "常见问题。其他问题请留下联系方式，Giovanni 会回复您。", ph: "请输入问题…", send: "发送", hi: "您好！我可以解答价格、交通、宠物、停车和预订等问题。请问需要什么帮助？", book: "选择日期", contact: "留下联系方式", name: "姓名", phone: "电话或 WhatsApp", consent: "我已阅读隐私政策", go: "发送给 Giovanni", ok: "已发送！Giovanni 会尽快联系您。", err: "发送失败。请重试，或通过 WhatsApp 联系：+39 349 002 1589。", dunno: "这个我不确定。请留下联系方式，Giovanni 会回复您。", wait: "正在输入…", close: "关闭", need: "请填写姓名和电话，并勾选复选框。" },
    ja: { open: "アシスタント", title: "Pio XI アシスタント", sub: "AI による自動回答です。詳細は Giovanni が確認します。", subOff: "よくある質問です。その他はご連絡先を残してください。Giovanni が返信します。", ph: "質問を入力…", send: "送信", hi: "こんにちは！料金、アクセス、ペット、駐車場、ご予約についてお手伝いします。何をお探しですか？", book: "日付を選ぶ", contact: "連絡先を残す", name: "お名前", phone: "電話番号または WhatsApp", consent: "プライバシーポリシーを読みました", go: "Giovanni に送信", ok: "送信しました！Giovanni ができるだけ早くご連絡します。", err: "送信できませんでした。もう一度お試しいただくか、WhatsApp でご連絡ください：+39 349 002 1589。", dunno: "確かなことは分かりません。ご連絡先を残していただければ Giovanni が返信します。", wait: "入力中…", close: "閉じる", need: "お名前と電話番号を入力し、チェックを入れてください。" },
    ko: { open: "도우미", title: "Pio XI 도우미", sub: "인공지능의 자동 답변입니다. 자세한 내용은 Giovanni가 확인합니다.", subOff: "자주 묻는 질문입니다. 그 밖의 문의는 연락처를 남겨 주시면 Giovanni가 답변드립니다.", ph: "질문을 입력하세요…", send: "보내기", hi: "안녕하세요! 요금, 오시는 길, 반려동물, 주차, 예약에 대해 도와드릴게요. 무엇이 필요하신가요?", book: "날짜 선택", contact: "연락처 남기기", name: "이름", phone: "전화 또는 WhatsApp", consent: "개인정보 처리방침을 읽었습니다", go: "Giovanni에게 보내기", ok: "완료! Giovanni가 최대한 빨리 연락드립니다.", err: "전송하지 못했습니다. 다시 시도하거나 WhatsApp으로 연락해 주세요: +39 349 002 1589.", dunno: "확실히 알지 못합니다. 연락처를 남겨 주시면 Giovanni가 답변드립니다.", wait: "입력 중…", close: "닫기", need: "이름과 전화번호를 입력하고 체크해 주세요." },
    ru: { open: "Помощник", title: "Помощник Pio XI", sub: "Автоматические ответы искусственного интеллекта: детали подтверждает Джованни.", subOff: "Частые вопросы. По остальным оставьте контакт — Джованни ответит.", ph: "Напишите вопрос…", send: "Отправить", hi: "Здравствуйте! Помогу с ценами, дорогой, животными, парковкой и бронированием. Что вас интересует?", book: "Выбрать даты", contact: "Оставить контакт", name: "Имя", phone: "Телефон или WhatsApp", consent: "Я прочитал(а) политику конфиденциальности", go: "Отправить Джованни", ok: "Готово! Джованни напишет вам как можно скорее.", err: "Не удалось отправить. Попробуйте ещё раз или напишите в WhatsApp: +39 349 002 1589.", dunno: "Точно не знаю. Оставьте контакт, и Джованни ответит.", wait: "Печатаю…", close: "Закрыть", need: "Укажите имя и телефон и отметьте галочку." },
    uk: { open: "Помічник", title: "Помічник Pio XI", sub: "Автоматичні відповіді штучного інтелекту: деталі підтверджує Джованні.", subOff: "Часті запитання. Щодо решти залиште контакт — Джованні відповість.", ph: "Напишіть запитання…", send: "Надіслати", hi: "Вітаю! Допоможу з цінами, дорогою, тваринами, паркуванням і бронюванням. Що вас цікавить?", book: "Обрати дати", contact: "Залишити контакт", name: "Ім'я", phone: "Телефон або WhatsApp", consent: "Я прочитав(-ла) політику конфіденційності", go: "Надіслати Джованні", ok: "Готово! Джованні напише вам якнайшвидше.", err: "Не вдалося надіслати. Спробуйте ще раз або напишіть у WhatsApp: +39 349 002 1589.", dunno: "Точно не знаю. Залиште контакт, і Джованні відповість.", wait: "Пишу…", close: "Закрити", need: "Вкажіть ім'я і телефон та поставте позначку." }
  };
  var t = T[LANG] || T.en;
  var PRIV = LANG === "it" ? "/it/termini/#privacy" : "/en/terms/#privacy";
  var BOOK = D.getElementById("contatti") ? "#prenota" : "../#prenota";

  /* domande frequenti della pagina (già tradotte): servono all'assistente a tocchi */
  var FAQ = [];
  [].forEach.call(D.querySelectorAll('script[type="application/ld+json"]'), function (s) {
    try { var j = JSON.parse(s.textContent); (j["@graph"] || [j]).forEach(function (n) { if (n["@type"] === "FAQPage") (n.mainEntity || []).forEach(function (q) { if (q.name && q.acceptedAnswer) FAQ.push({ q: q.name, a: q.acceptedAnswer.text }) }) }) } catch (e) {}
  });

  var AI = true, busy = false, hist = [], root, log, inp, form, chips;
  function el(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var fab = el("button", "as-fab"); fab.type = "button"; fab.setAttribute("aria-haspopup", "dialog");
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>';
  fab.appendChild(el("span", "", t.open));
  D.body.appendChild(fab);

  function build() {
    root = el("aside", "as"); root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "false"); root.setAttribute("aria-label", t.title);
    var hd = el("div", "as-hd"), h = el("div", ""), x = el("button", "as-x"); x.type = "button"; x.setAttribute("aria-label", t.close); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    h.appendChild(el("b", "", t.title)); var sub = el("small", "as-sub", t.sub); h.appendChild(sub); hd.appendChild(h); hd.appendChild(x);
    log = el("div", "as-log"); log.setAttribute("aria-live", "polite");
    chips = el("div", "as-chips");
    FAQ.slice(0, 6).forEach(function (f) { var c = el("button", "as-chip", f.q); c.type = "button"; c.onclick = function () { ask(f.q); }; chips.appendChild(c); });
    var cc = el("button", "as-chip as-chip-c", t.contact); cc.type = "button"; cc.onclick = function () { contatto(); }; chips.appendChild(cc);
    form = el("form", "as-in"); inp = el("textarea", ""); inp.rows = 1; inp.placeholder = t.ph; inp.maxLength = 600; inp.setAttribute("aria-label", t.ph);
    var sb = el("button", "as-send"); sb.type = "submit"; sb.setAttribute("aria-label", t.send); sb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2-6z"/></svg>';
    form.appendChild(inp); form.appendChild(sb);
    root.appendChild(hd); root.appendChild(log); root.appendChild(chips); root.appendChild(form);
    D.body.appendChild(root);
    x.onclick = chiudi;
    form.onsubmit = function (e) { e.preventDefault(); var v = inp.value.trim(); if (v) ask(v); };
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.onsubmit(e); } });
    inp.addEventListener("input", function () { inp.style.height = "auto"; inp.style.height = Math.min(120, inp.scrollHeight) + "px"; });
    D.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("on")) chiudi(); });
    say("a", t.hi);
    root.__sub = sub;
  }
  function apri() { if (!root) build(); root.classList.add("on"); fab.classList.add("hid"); fab.setAttribute("aria-expanded", "true"); setTimeout(function () { if (matchMedia("(min-width:700px)").matches) inp.focus(); }, 250);
    try { (window.dataLayer = window.dataLayer || []).push({ event: "assistant_open" }); } catch (e) {} }
  function chiudi() { root.classList.remove("on"); fab.classList.remove("hid"); fab.setAttribute("aria-expanded", "false"); fab.focus(); }
  fab.onclick = apri;

  function say(who, text, extra) {
    var m = el("div", "as-m as-" + who);
    var book = /\[\[PRENOTA\]\]/.test(text), cont = /\[\[CONTATTO\]\]/.test(text);
    m.appendChild(el("p", "", text.replace(/\[\[[A-Z]+\]\]/g, "").trim()));
    if (who === "a" && (book || cont)) {
      var r = el("div", "as-acts");
      if (book) { var a = el("a", "as-btn", t.book); a.href = BOOK; a.onclick = function () { chiudi(); }; r.appendChild(a); }
      if (cont) { var b = el("button", "as-btn as-g", t.contact); b.type = "button"; b.onclick = contatto; r.appendChild(b); }
      m.appendChild(r);
    }
    if (extra) m.appendChild(extra);
    log.appendChild(m); log.scrollTop = log.scrollHeight;
    return m;
  }
  function offline() {
    AI = false; if (root && root.__sub) root.__sub.textContent = t.subOff;
  }
  function cerca(q) {
    var w = q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/[^\p{L}\p{N}]+/u).filter(function (x) { return x.length > 2; });
    var best = null, bs = 0;
    FAQ.forEach(function (f) { var s = 0, hay = (f.q + " " + f.q + " " + f.a).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      w.forEach(function (x) { if (hay.indexOf(x) >= 0) s += x.length > 4 ? 2 : 1; });
      if (/[぀-鿿가-힯]/.test(q)) { for (var i = 0; i < q.length - 1; i++) if (hay.indexOf(q.substr(i, 2)) >= 0) s += 1; }
      if (q === f.q) s += 100; if (s > bs) { bs = s; best = f; } });
    return bs >= 2 ? best : null;
  }
  function ask(q) {
    if (busy) return; inp.value = ""; inp.style.height = "auto";
    say("u", q); hist.push({ r: "u", t: q });
    if (!AI) { var f = cerca(q); say("a", f ? f.a + " [[PRENOTA]]" : t.dunno + " [[CONTATTO]]"); return; }
    busy = true; var w = say("a", t.wait); w.classList.add("as-w");
    fetch("/api/assistente", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang: LANG, msgs: hist.slice(-12) }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.text) throw new Error(j.error || r.status); return j; }); })
      .then(function (j) { w.remove(); hist.push({ r: "a", t: j.text }); say("a", j.text); })
      .catch(function () { w.remove(); offline(); var f = cerca(q); say("a", f ? f.a + " [[PRENOTA]]" : t.dunno + " [[CONTATTO]]"); })
      .then(function () { busy = false; });
  }
  function contatto() {
    if (root.querySelector(".as-f")) { root.querySelector(".as-f input").focus(); return; }
    var f = el("form", "as-f"); f.noValidate = true;
    var n = el("input", ""); n.placeholder = t.name; n.autocomplete = "name"; n.setAttribute("aria-label", t.name);
    var p = el("input", ""); p.type = "tel"; p.placeholder = t.phone; p.autocomplete = "tel"; p.inputMode = "tel"; p.setAttribute("aria-label", t.phone);
    var hp = el("input", "hp"); hp.tabIndex = -1; hp.setAttribute("aria-hidden", "true"); hp.autocomplete = "off";
    var lb = el("label", "as-ck"), ck = el("input", ""); ck.type = "checkbox"; var a = el("a", "", t.consent); a.href = PRIV; a.target = "_blank"; a.rel = "noopener"; lb.appendChild(ck); lb.appendChild(a);
    var go = el("button", "as-btn", t.go); go.type = "submit"; var ms = el("small", "as-ms");
    [n, p, hp, lb, go, ms].forEach(function (x) { f.appendChild(x); });
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!n.value.trim() || p.value.replace(/\D/g, "").length < 6 || !ck.checked) { ms.textContent = t.need; return; }
      go.disabled = true;
      var domande = hist.filter(function (h) { return h.r === "u"; }).slice(-3).map(function (h) { return h.t; }).join(" / ");
      fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nome: n.value, tel: p.value, messaggio: domande, nicchia: "assistente", lang: LANG, consenso: true, sito: hp.value, fonte: (location.pathname + " " + (window.PXsrc ? window.PXsrc() : location.search)).slice(0, 120) }) })
        .then(function (r) { if (!r.ok) throw 0; f.replaceWith(el("p", "as-okm", t.ok));
          try { (window.dataLayer = window.dataLayer || []).push({ event: "generate_lead", method: "assistant" }); if (window.PXconv) window.PXconv("generate_lead", { method: "assistant" }); } catch (x) {} })
        .catch(function () { ms.textContent = t.err; go.disabled = false; });
    };
    say("a", "", f).querySelector("p").remove();
    n.focus();
  }
})();
