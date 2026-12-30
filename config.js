// Tout ce qui change d'un client à l'autre se trouve dans ce fichier.
// Chaque texte existe en français (fr) et en darija (ar).
window.CONFIG = {
  demo: true, // false pour un vrai client : retire le bandeau de démonstration
  nom: { fr: "Dar El Bahdja", ar: "دار البهجة" },
  accroche: { fr: "Poisson, grillades et paella, face à la baie.", ar: "حوت، شوا وباييلا، قدام البحر." },
  // Format international sans + ni 0 : "213XXXXXXXXX".
  // Vide = WhatsApp demande à qui envoyer (pratique pour la démonstration).
  whatsapp: "",
  telephone: "", // exemple : "0550 00 00 00" ; vide = bouton d'appel masqué
  adresse: { fr: "Adresse du restaurant, Alger", ar: "العنوان تاع الريسطورون، الجزائر العاصمة" },
  carte: "https://www.google.com/maps/search/?api=1&query=Alger",
  // 0 = dimanche … 6 = samedi. null = fermé.
  horaires: {
    0: ["11:00", "23:00"], 1: ["11:00", "23:00"], 2: ["11:00", "23:00"], 3: ["11:00", "23:00"],
    4: ["11:00", "23:00"], 5: ["13:00", "23:30"], 6: ["11:00", "23:00"]
  },
  // Photo facultative par plat : ajouter photo: "photos/paella.jpg"
  menu: [
    { id: "entrees", titre: { fr: "Entrées", ar: "المقبلات" }, plats: [
      { id: "chorba", nom: { fr: "Chorba frik", ar: "شربة فريك" }, desc: { fr: "Agneau, frik, coriandre", ar: "لحم خروف، فريك وقصبر" }, prix: 350 },
      { id: "bourek", nom: { fr: "Bourek à la viande", ar: "بوراك باللحم" }, desc: { fr: "Deux pièces, citron", ar: "زوج حبات مع القارص" }, prix: 300 },
      { id: "salade", nom: { fr: "Salade variée", ar: "سلاطة مشكلة" }, desc: { fr: "Légumes du jour, olives", ar: "خضرة تاع اليوم وزيتون" }, prix: 400 }
    ]},
    { id: "mer", titre: { fr: "De la mer", ar: "الحوت" }, plats: [
      { id: "dorade", nom: { fr: "Dorade grillée", ar: "دوراد مشوية" }, desc: { fr: "Entière, riz et légumes", ar: "حبة كاملة مع الروز والخضرة" }, prix: 1900 },
      { id: "paella", nom: { fr: "Paella", ar: "باييلا" }, desc: { fr: "Crevettes, moules, poulet", ar: "كروفات، مول ودجاج" }, prix: 1800 },
      { id: "sardines", nom: { fr: "Sardines frites", ar: "سردين مقلي" }, desc: { fr: "Ail, cumin, citron", ar: "ثوم، كمون وقارص" }, prix: 800 }
    ]},
    { id: "grillades", titre: { fr: "Grillades", ar: "الشوا" }, plats: [
      { id: "brochettes", nom: { fr: "Brochettes d’agneau", ar: "بروشات تاع الخروف" }, desc: { fr: "Quatre pièces, frites", ar: "ربع حبات مع الفريت" }, prix: 1500 },
      { id: "poulet", nom: { fr: "Demi-poulet grillé", ar: "نص دجاجة مشوية" }, desc: { fr: "Frites et salade", ar: "مع الفريت والسلاطة" }, prix: 1000 }
    ]},
    { id: "desserts", titre: { fr: "Desserts et boissons", ar: "الديسير والمشروبات" }, plats: [
      { id: "kalb", nom: { fr: "Kalb el louz", ar: "قلب اللوز" }, desc: { fr: "Semoule, amande, fleur d’oranger", ar: "سميد، لوز وماء الزهر" }, prix: 200 },
      { id: "citronnade", nom: { fr: "Citronnade maison", ar: "شاربات تاع الدار" }, desc: { fr: "Pressée le jour même", ar: "معصورة نهارها" }, prix: 250 }
    ]}
  ]
};
