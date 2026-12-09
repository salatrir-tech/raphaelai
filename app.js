/* raphaelai.xyz - free AI image generator. No accounts, no server-side storage. */
(function () {
  "use strict";

  // Filled in at deploy time with the Cloudflare Worker endpoint. When empty the
  // page talks to the keyless fallback engine directly.
  var API = "https://raphaelai-api.salatrir.workers.dev/";

  var I18N = {
    ar: {
      dir: "rtl",
      title: "حوّل جملة إلى صورة",
      lede: "مولّد صور بالذكاء الاصطناعي، مجاني. بدون تسجيل ولا حساب ولا تطبيق. اكتب ما تريد رؤيته، اختر الستايل والمقاس، وحمّل الصورة.",
      placeholder: "زقاق مضاء بالفوانيس في مدينة مراكش العتيقة عند الغروب، ضوء دافئ، عمق ميدان ضيق",
      size: "المقاس", surprise: "فكرة عشوائية", generate: "أنشئ الصورة",
      ready: "", working: "جاري إنشاء الصورة…", placeholderResult: "ستظهر صورتك هنا.",
      download: "تحميل", variation: "نسخة أخرى", copy: "نسخ الوصف", copied: "تم النسخ",
      recent: "صور حديثة (محفوظة في متصفحك فقط)", faq: "أسئلة",
      q1: "هل هو مجاني فعلا؟", a1: "نعم. الموقع يعمل بقدرة مجانية مشتركة بين كل الزوار، لذلك هناك سقف يومي. إذا انتهى، يتوقف المولّد حتى اليوم التالي.",
      q2: "هل أحتاج حسابا؟", a2: "لا. لا يوجد تسجيل. وصفك يذهب إلى محرك الصور وتعود الصورة فقط، ولا يُحفظ شيء على أي سيرفر.",
      q3: "هل أستطيع استعمال الصور تجاريا؟", a3: "نموذج التوليد يسمح بالاستعمال التجاري للمخرجات. أنت مسؤول عما تطلبه: لا تولّد صور أشخاص معروفين أو علامات مسجلة أو محتوى مخالفا للقانون.",
      q4: "كم صورة أستطيع إنشاءها؟", a4: "صورة واحدة في المرة مع توقف قصير بين الطلبات حتى تُقسَّم القدرة المجانية بعدل. لا توجد نسخة مدفوعة ولا شيء للشراء.",
      foot: "raphaelai.xyz — أداة مجانية بدون حساب.", q: "للتواصل:",
      err: "تعذر إنشاء الصورة الآن. أعد المحاولة بعد قليل.",
      wait: "المحرك المجاني مشغول. أعد المحاولة بعد",
      sec: "ثانية", needPrompt: "اكتب وصفا أولا.",
      styles: ["واقعي","سينمائي","أنمي","ثلاثي الأبعاد","ألوان مائية","منتج","شعار","رسم توضيحي"]
    },
    en: {
      dir: "ltr",
      title: "Turn a sentence into an image",
      lede: "Free AI image generator. No sign-up, no account, no app to install. Write what you want to see, choose a style and a size, and download the picture.",
      placeholder: "A lantern-lit alley in the Marrakech medina at dusk, warm light, shallow depth of field",
      size: "Size", surprise: "Surprise me", generate: "Generate",
      ready: "", working: "Generating…", placeholderResult: "Your image will appear here.",
      download: "Download", variation: "New variation", copy: "Copy prompt", copied: "Copied",
      recent: "Recent images (kept in this browser only)", faq: "Questions",
      q1: "Is it really free?", a1: "Yes. The site runs on free image-generation capacity shared by all visitors, so there is a daily limit. When the allowance is used up for the day the generator pauses and you can come back later.",
      q2: "Do I need an account?", a2: "No. There is nothing to sign up for. Your prompt goes to the image engine and the picture comes back; nothing is stored on a server and no history is kept for you.",
      q3: "Can I use the images commercially?", a3: "The generator's model allows commercial use of its output. You are responsible for what you ask for: do not generate other people's likenesses, trademarks or anything unlawful.",
      q4: "How many images can I make?", a4: "One at a time, with a short pause between requests so the free capacity is shared fairly. There is no paid tier and nothing to buy.",
      foot: "raphaelai.xyz — a free tool, no account needed.", q: "Questions:",
      err: "Could not create the image right now. Try again in a moment.",
      wait: "The free engine is busy. Try again in", sec: "s", needPrompt: "Write a prompt first.",
      styles: ["Photo","Cinematic","Anime","3D","Watercolour","Product","Logo","Illustration"]
    },
    fr: {
      dir: "ltr",
      title: "Transformez une phrase en image",
      lede: "Générateur d'images par IA, gratuit. Sans inscription, sans compte, sans application. Écrivez ce que vous voulez voir, choisissez un style et un format, téléchargez l'image.",
      placeholder: "Une ruelle éclairée de lanternes dans la médina de Marrakech au crépuscule, lumière chaude, faible profondeur de champ",
      size: "Format", surprise: "Idée au hasard", generate: "Générer",
      ready: "", working: "Génération…", placeholderResult: "Votre image apparaîtra ici.",
      download: "Télécharger", variation: "Nouvelle variante", copy: "Copier le texte", copied: "Copié",
      recent: "Images récentes (gardées dans ce navigateur)", faq: "Questions",
      q1: "C'est vraiment gratuit ?", a1: "Oui. Le site tourne sur une capacité de génération gratuite partagée par tous les visiteurs, donc il y a une limite quotidienne. Quand elle est épuisée pour la journée, le générateur se met en pause et vous pouvez revenir plus tard.",
      q2: "Faut-il un compte ?", a2: "Non. Votre texte part vers le moteur d'images et l'image revient ; rien n'est stocké sur un serveur.",
      q3: "Puis-je utiliser les images commercialement ?", a3: "Le modèle autorise l'usage commercial de ses sorties. Vous restez responsable de ce que vous demandez : pas de visages de personnes réelles, de marques déposées ni de contenu illégal.",
      q4: "Combien d'images puis-je créer ?", a4: "Une à la fois, avec une courte pause entre les demandes pour partager la capacité gratuite. Aucune formule payante.",
      foot: "raphaelai.xyz — un outil gratuit, sans compte.", q: "Contact :",
      err: "Impossible de créer l'image maintenant. Réessayez dans un instant.",
      wait: "Le moteur gratuit est occupé. Réessayez dans", sec: "s", needPrompt: "Écrivez d'abord un texte.",
      styles: ["Photo","Cinématique","Anime","3D","Aquarelle","Produit","Logo","Illustration"]
    }
  };

  var STYLE_PROMPTS = [
    "photorealistic, natural light, sharp focus, 35mm photo",
    "cinematic still, dramatic lighting, film grain, wide shot",
    "anime illustration, clean line art, vivid colours",
    "3D render, soft studio light, octane render, detailed",
    "watercolour painting, soft washes, textured paper",
    "product photo, seamless background, studio lighting, high detail",
    "minimal vector logo, flat shapes, centred, plain background",
    "digital illustration, bold shapes, editorial style"
  ];

  var IDEAS = [
    "a lantern-lit alley in the Marrakech medina at dusk, warm light",
    "a blue door in Chefchaouen with bougainvillea, morning sun",
    "a camel caravan crossing Sahara dunes at golden hour",
    "a cosy bookshop cat asleep between old books",
    "a futuristic tram gliding through Casablanca at night",
    "a bowl of harira soup on a wooden table, steam rising",
    "a paper boat on a rain puddle reflecting city lights",
    "an old riad courtyard with orange trees and a fountain"
  ];

  var SIZES = { "1:1": [1024,1024], "4:3": [1024,768], "3:4": [768,1024], "16:9": [1024,576], "9:16": [576,1024] };

  var lang = "en", styleIdx = -1, lastUrl = null, busy = false, cooldownUntil = 0, timer = null;
  var $ = function (id) { return document.getElementById(id); };

  function t(key) { return I18N[lang][key]; }

  function applyLang(code) {
    lang = I18N[code] ? code : "en";
    var L = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = L.dir;
    $("h1").textContent = L.title;
    $("lede").textContent = L.lede;
    $("prompt").placeholder = L.placeholder;
    $("ratioLabel").textContent = L.size;
    $("surprise").textContent = L.surprise;
    $("generate").textContent = L.generate;
    $("placeholder").textContent = L.placeholderResult;
    $("download").textContent = L.download;
    $("variation").textContent = L.variation;
    $("copyPrompt").textContent = L.copy;
    $("recentTitle").textContent = L.recent;
    $("faqTitle").textContent = L.faq;
    ["q1","q2","q3","q4"].forEach(function (k, i) { $("q" + (i + 1)).textContent = L[k]; $("a" + (i + 1)).textContent = L["a" + (i + 1)]; });
    $("footLeft").textContent = L.foot;
    $("footRight").innerHTML = L.q + ' <a href="https://wa.me/212612605737">WhatsApp</a>';
    renderStyles();
    try { localStorage.setItem("rl_lang", lang); } catch (e) {}
  }

  function renderStyles() {
    var box = $("styles"); box.innerHTML = "";
    I18N[lang].styles.forEach(function (label, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = label;
      b.setAttribute("aria-pressed", styleIdx === i ? "true" : "false");
      b.onclick = function () { styleIdx = (styleIdx === i ? -1 : i); renderStyles(); };
      box.appendChild(b);
    });
  }

  function setStatus(msg) { $("status").textContent = msg || ""; }

  function startCooldown(sec) {
    cooldownUntil = Date.now() + sec * 1000;
    if (timer) clearInterval(timer);
    tick();
    timer = setInterval(tick, 500);
  }
  function tick() {
    var left = Math.ceil((cooldownUntil - Date.now()) / 1000);
    if (left > 0) { setStatus(t("wait") + " " + left + " " + t("sec")); $("generate").disabled = true; }
    else { clearInterval(timer); timer = null; setStatus(""); $("generate").disabled = busy; }
  }

  function fullPrompt() {
    var p = $("prompt").value.trim();
    if (styleIdx >= 0) p += ", " + STYLE_PROMPTS[styleIdx];
    return p;
  }

  function showImage(url) {
    lastUrl = url;
    var r = $("result"); r.innerHTML = "";
    var img = document.createElement("img");
    img.alt = $("prompt").value.trim().slice(0, 160) || "generated image";
    img.onload = function () { $("download").href = url; };
    img.src = url;
    r.appendChild(img);
    $("tools").hidden = false;
    addToGallery(url);
  }

  function addToGallery(url) {
    var items = [];
    try { items = JSON.parse(localStorage.getItem("rl_recent") || "[]"); } catch (e) {}
    items.unshift(url);
    items = items.slice(0, 8);
    try { localStorage.setItem("rl_recent", JSON.stringify(items)); } catch (e) {}
    renderGallery(items);
  }
  function renderGallery(items) {
    var g = $("gallery"); g.innerHTML = "";
    if (!items || !items.length) { $("galleryWrap").hidden = true; return; }
    items.forEach(function (u) {
      var a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener";
      var i = document.createElement("img"); i.src = u; i.loading = "lazy"; i.alt = "generated image";
      a.appendChild(i); g.appendChild(a);
    });
    $("galleryWrap").hidden = false;
  }

  function generate(seedOverride) {
    var prompt = fullPrompt();
    if (!prompt) { setStatus(t("needPrompt")); $("prompt").focus(); return; }
    if (busy) return;
    busy = true; $("generate").disabled = true;
    setStatus(t("working"));
    var size = SIZES[$("ratio").value] || SIZES["1:1"];
    var seed = seedOverride || Math.floor(Math.random() * 1000000);
    var r = $("result"); r.innerHTML = '<div class="spinner" aria-hidden="true"></div>';

    function done() { busy = false; $("generate").disabled = false; if (!timer) setStatus(""); }
    function fail() {
      r.innerHTML = '<div class="placeholder">' + t("err") + "</div>";
      setStatus(t("err")); done();
    }

    fetch(API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ prompt: prompt, width: size[0], height: size[1], seed: seed })
    }).then(function (res) {
      if (!res.ok) throw new Error("http " + res.status);
      return res.blob();
    }).then(function (blob) {
      showImage(URL.createObjectURL(blob));
      startCooldown(20);
      done();
    }).catch(function () { fail(); });
  }

  $("generate").onclick = function () { generate(); };
  $("variation").onclick = function () { generate(); };
  $("surprise").onclick = function () { $("prompt").value = IDEAS[Math.floor(Math.random() * IDEAS.length)]; $("prompt").focus(); };
  $("copyPrompt").onclick = function () {
    var p = fullPrompt();
    if (navigator.clipboard) navigator.clipboard.writeText(p);
    $("copyPrompt").textContent = t("copied");
    setTimeout(function () { $("copyPrompt").textContent = t("copy"); }, 1400);
  };
  $("lang").onchange = function () { applyLang(this.value); };
  $("theme").onclick = function () {
    var cur = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", cur);
    try { localStorage.setItem("rl_theme", cur); } catch (e) {}
  };

  var saved = null, savedTheme = null;
  try { saved = localStorage.getItem("rl_lang"); savedTheme = localStorage.getItem("rl_theme"); } catch (e) {}
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
  // English is the official default. A visitor's own choice is the only thing that overrides it.
  if (!saved) saved = "en";
  $("lang").value = saved;
  applyLang(saved);
  try { renderGallery(JSON.parse(localStorage.getItem("rl_recent") || "[]")); } catch (e) {}
})();
