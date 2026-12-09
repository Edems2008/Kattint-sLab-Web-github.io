(function () {
  // A magyar szövegek az index.html-ben vannak, azokat betöltéskor elmentjük.
  // Itt csak az angol fordítás kell.
  var EN = {
    "title": "Websites that actually work",
    "nav.services": "Services",
    "nav.process": "Process",
    "nav.work": "Work",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",

    "hero.eyebrow": "Custom development",
    "hero.title": "Websites that <em>actually work</em>",
    "hero.lead": "Fast, responsive websites and web apps — from the first idea to the finished solution.",
    "hero.quote": "Get a quote",
    "hero.work": "My work",
    "hero.t1": "Fast turnaround",
    "hero.t2": "Mobile-friendly",
    "hero.t3": "Transparent pricing",

    "services.label": "Services",
    "services.title": "How I can help",
    "services.sub": "Three main areas where I can offer the most value.",

    "s1.title": "Business websites",
    "s1.desc": "One-page or small multi-page websites for businesses.",
    "s1.l1": "Responsive design",
    "s1.l2": "Contact form",
    "s1.l3": "Basic SEO setup",
    "s1.for": "<strong>Recommended for:</strong> startups and sole proprietors.",
    "s.once": "One-time payment",

    "s2.title": "Web shops",
    "s2.desc": "Custom online store with product management and an admin panel.",
    "s2.l1": "Product and order management",
    "s2.l2": "Admin panel",
    "s2.l3": "Custom design",
    "s2.for": "<strong>Recommended for:</strong> small shops that want their own solution.",

    "s3.title": "Ad management + websites",
    "s3.desc": "A monthly plan that includes building your website or web shop alongside ad management — depending on what you need.",
    "s3.l1": "Ad management on the platforms of your choice (Facebook, TikTok, YouTube, Instagram)",
    "s3.l2": "Website or web shop development included in the monthly price",
    "s3.l3": "Ongoing ad creation with carefully written copy and the best-chosen images",
    "s3.l4": "Improving your website's position in Google search results",
    "s3.for": "<strong>Recommended for:</strong> those who want to win customers and become more visible on a regular, monthly basis.",
    "s.monthly": "Monthly payment",

    "process.label": "Process",
    "process.title": "How we work together",
    "process.sub": "Simple, transparent steps from the first conversation to the finished site.",
    "p1.title": "Discovery",
    "p1.desc": "We talk through what you need and what the goal is.",
    "p2.title": "Development",
    "p2.desc": "I build the site, and you can follow its progress along the way.",
    "p3.title": "Handover",
    "p3.desc": "We fine-tune it, test it, and then take the site live.",

    "work.label": "Work",
    "work.title": "Selected projects",
    "work.sub": "Click any card and I'll take you to the project's page.",
    "w1.title": "Landing page",
    "w1.desc": "A one-page site with a featured offer, quick navigation and a contact block.",
    "w1.t1": "Website",
    "w1.t2": "Responsive",
    "w2.title": "Web shop",
    "w2.desc": "Product pages, cart and an admin panel for a small online store.",

    "faq.label": "FAQ",
    "faq.title": "Frequently asked questions",
    "faq.q1": "How long does it take to build a site?",
    "faq.a1": "A simple business site usually takes 1–2 weeks; more complex projects take longer.",
    "faq.q2": "Will it work well on mobile?",
    "faq.a2": "Yes — I make sure my websites work well on phones, tablets, laptops, desktops and any other device.",
    "faq.q3": "Can it be modified later?",
    "faq.a3": "Of course, we can change or extend the site after handover too — especially if the client also orders ad management. That already includes website maintenance: modifications and fixes, plus monitoring and checking the database, customer service or AI, if there is any.",

    "cta.title": "Let's get started",
    "cta.text": "Send me a few lines about your idea and I'll get back to you soon.",
    "cta.send": "Send a message",
    "cta.see": "See my work",

    "footer.rights": "All rights reserved"
  };

  var els = document.querySelectorAll("[data-i18n]");
  var HU = { "title": document.title };
  els.forEach(function (el) { HU[el.getAttribute("data-i18n")] = el.innerHTML; });
  var DICT = { hu: HU, en: EN };

  function detect() {
    try {
      var saved = localStorage.getItem("lang");
      if (saved === "hu" || saved === "en") return saved;
    } catch (e) {}
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    return String(langs[0]).toLowerCase().indexOf("hu") === 0 ? "hu" : "en";
  }

  function apply(lang) {
    var d = DICT[lang];
    els.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (d[key] !== undefined) el.innerHTML = d[key];
    });
    document.documentElement.lang = lang;
    document.title = d["title"];
    document.querySelectorAll("#langSwitch [data-lang]").forEach(function (s) {
      s.classList.toggle("active", s.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  var current = detect();
  apply(current);

  document.getElementById("langSwitch").addEventListener("click", function () {
    current = current === "hu" ? "en" : "hu";
    apply(current);
  });
})();
