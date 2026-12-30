(() => {
  const C = window.CONFIG;
  const T = {
    fr: {
      autre: "عربي", demo: "Démonstration : restaurant, plats et prix fictifs", ouvert: "Ouvert", ferme: "Fermé",
      infos: "Nous trouver", carte: "Ouvrir dans Google Maps", appel: "Appeler", dispo: "Fermé", alerte: "Fermé pour le moment. Réponse à l’ouverture.",
      note: "Nom, livraison ou remarque", commander: "Commander sur WhatsApp",
      articles: n => `Voir le panier (${n})`, ajouter: "Ajouter", retirer: "Retirer",
      bonjour: "Bonjour, je voudrais commander :", total: "Total", remarque: "Remarque",
      jours: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"]
    },
    ar: {
      autre: "Français", demo: "هادي démo برك: الريسطورون، الماكلة والسومة ماشي حقيقيين", ouvert: "محلول دروك", ferme: "مغلوق دروك",
      infos: "وين تلقانا", carte: "حل في Google Maps", appel: "عيطلنا", dispo: "مغلوق", alerte: "رانا مغلقين دروك، نجاوبوك كي نحلو.",
      note: "الاسم، التوصيل ولا ملاحظة", commander: "كوموندي في WhatsApp",
      articles: n => `شوف الكوموند (${n})`, ajouter: "زيد", retirer: "نقص",
      bonjour: "السلام عليكم، نحب نكوموندي:", total: "المجموع", remarque: "ملاحظة",
      jours: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"]
    }
  };
  const $ = id => document.getElementById(id);
  const el = (tag, texte, classe) => {
    const e = document.createElement(tag);
    if (texte != null) e.textContent = texte;
    if (classe) e.className = classe;
    return e;
  };
  const plats = C.menu.flatMap(c => c.plats);
  const panier = {};
  let L = "fr";
  try { if (localStorage.getItem("langue") === "ar") L = "ar"; } catch {}

  const prix = n => n.toLocaleString("fr-FR").replace(/\s/g, "\u00a0") + (L === "ar" ? " دج" : " DA");

  // L'heure d'Alger, quel que soit le réglage du téléphone.
  function maintenant() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Algiers", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { jour: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: +p.hour * 60 + +p.minute };
  }
  const minutes = h => { const [a, b] = h.split(":"); return a * 60 + +b; };
  function estOuvert({ jour, min }) {
    const h = C.horaires[jour], veille = C.horaires[(jour + 6) % 7];
    if (h) {
      const [o, f] = h.map(minutes);
      if (f > o ? min >= o && min < f : min >= o) return true;
    }
    // Service de la veille qui se termine après minuit.
    if (veille) { const [o, f] = veille.map(minutes); if (f <= o && min < f) return true; }
    return false;
  }

  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  // Petit retour visuel : le chiffre qui vient de changer réagit.
  function reagir(e) {
    if (!calme.matches) e.animate([{ transform: "scale(1.22)" }, { transform: "scale(1)" }],
      { duration: 200, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
  }
  function changer(plat, delta) {
    panier[plat.id] = Math.max(0, (panier[plat.id] || 0) + delta);
    afficherQuantite(plat);
    afficherPanier();
    if (panier[plat.id]) { reagir($("q-" + plat.id).querySelector("output")); }
    $("annonce").textContent = plat.nom[L] + " : " + panier[plat.id];
  }
  function afficherQuantite(plat) {
    const n = panier[plat.id] || 0, z = $("q-" + plat.id);
    z.querySelector("output").textContent = n;
    z.querySelector("output").hidden = z.querySelector(".moins").hidden = n === 0;
  }
  function afficherPanier() {
    const t = T[L], choisis = plats.filter(p => panier[p.id]);
    const n = choisis.reduce((s, p) => s + panier[p.id], 0);
    const total = choisis.reduce((s, p) => s + panier[p.id] * p.prix, 0);
    $("panier").hidden = n === 0;
    if (!n) return;
    $("resume").textContent = t.articles(n);
    $("total").textContent = prix(total);
    $("lignes").replaceChildren(...choisis.map(p => {
      const li = el("li");
      li.append(el("span", panier[p.id] + " × " + p.nom[L]), el("span", prix(panier[p.id] * p.prix)));
      return li;
    }));
    const note = $("note").value.trim();
    const message = [t.bonjour, ...choisis.map(p => `- ${panier[p.id]} × ${p.nom[L]} : ${prix(panier[p.id] * p.prix)}`),
      `${t.total} : ${prix(total)}`, ...(note ? [`${t.remarque} : ${note}`] : [])].join("\n");
    $("commander").href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(message)}`;
  }

  function afficherStatut() {
    const t = T[L], now = maintenant(), ouvert = estOuvert(now);
    document.documentElement.classList.toggle("nuit", now.min < 7 * 60 || now.min >= 19 * 60);
    $("statut").textContent = ouvert ? t.ouvert : t.ferme;
    $("statut").classList.toggle("ouvert", ouvert);
    $("alerte").hidden = ouvert;
    $("alerte").textContent = t.alerte;
  }

  // Souligne dans la barre la partie du menu que l’on est en train de lire.
  let veilleur;
  function suivreSections() {
    veilleur?.disconnect();
    veilleur = new IntersectionObserver(es => es.forEach(e => {
      const a = $("nav").querySelector(`[href="#${e.target.id}"]`);
      if (!a) return;
      if (e.isIntersecting) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    }), { rootMargin: "-25% 0px -74% 0px" });
    $("menu").querySelectorAll("section").forEach(s => veilleur.observe(s));
  }

  function afficher() {
    const t = T[L], now = maintenant();
    document.documentElement.lang = L;
    document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
    document.title = C.nom[L];
    $("bandeau").hidden = !C.demo;
    $("bandeau").textContent = t.demo;
    $("langue").textContent = t.autre;
    $("langue").lang = L === "ar" ? "fr" : "ar";
    $("nom").textContent = C.nom[L];
    $("accroche").textContent = C.accroche[L];
    afficherStatut();

    $("nav").replaceChildren(...C.menu.map(c => { const a = el("a", c.titre[L]); a.href = "#" + c.id; return a; }));
    $("menu").replaceChildren(...C.menu.map(c => {
      const s = el("section"); s.id = c.id;
      s.append(el("h2", c.titre[L]), ...c.plats.map(p => {
        const art = el("article", null, "plat"), q = el("div", null, "qte");
        q.id = "q-" + p.id;
        const moins = el("button", "−", "moins"), plus = el("button", "+", "plus");
        moins.type = plus.type = "button";
        moins.setAttribute("aria-label", t.retirer + " " + p.nom[L]);
        plus.setAttribute("aria-label", t.ajouter + " " + p.nom[L]);
        moins.onclick = () => { changer(p, -1); if (!panier[p.id]) plus.focus(); };
        plus.onclick = () => changer(p, 1);
        q.append(moins, el("output"), plus);
        if (p.photo) {
          const img = el("img"); img.src = p.photo; img.alt = p.nom[L]; img.loading = "lazy";
          art.classList.add("image"); art.append(img);
        }
        art.append(el("h3", p.nom[L]), el("p", p.desc[L]), el("p", prix(p.prix), "prix"), q);
        return art;
      }));
      return s;
    }));
    plats.forEach(afficherQuantite);
    suivreSections();

    $("t-infos").textContent = t.infos;
    $("adresse").textContent = C.adresse[L];
    $("carte").textContent = t.carte;
    $("carte").href = C.carte;
    $("appel").hidden = !C.telephone;
    $("appel").textContent = t.appel;
    if (C.telephone) $("appel").href = "tel:" + C.telephone.replace(/\s/g, "");
    $("horaires").replaceChildren(...[6, 0, 1, 2, 3, 4, 5].flatMap(j => {
      const h = C.horaires[j], classe = j === now.jour ? "jour" : "";
      return [el("dt", t.jours[j], classe), el("dd", h ? h.join(" – ") : t.dispo, classe)];
    }));
    $("horaires").querySelectorAll("dd").forEach(d => { if (/\d/.test(d.textContent)) { const b = el("bdi", d.textContent); b.dir = "ltr"; d.replaceChildren(b); } });
    $("l-note").textContent = t.note;
    $("commander").textContent = t.commander;
    afficherPanier();
  }

  $("langue").onclick = () => {
    L = L === "fr" ? "ar" : "fr";
    try { localStorage.setItem("langue", L); } catch {}
    if (document.startViewTransition && !calme.matches) document.startViewTransition(afficher); else afficher();
  };
  $("note").oninput = afficherPanier;
  afficher();
  setInterval(afficherStatut, 60000);
})();
