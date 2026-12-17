// Fresh Greens – nastavení pro majitele.
// Změny v tomto souboru se po publikování na GitHub Pages projeví všem hráčům.
window.FRESH_GREENS = {
  // Doplň e-mail nebo neveřejný token získaný od FormSubmit.
  orderRecipient: "freshgreens37@gmail.com",
  // Volitelné provozní informace. Prázdné hodnoty se na webu nezobrazují.
  location: "",
  hours: "Na vyřizení objednávky si vyhrazujeme 3 dny, v případě komplikací zasíláme post.",
  updated: "17.12.2026 v 17:00",
  // UKÁZKOVÝ SORTIMENT – uprav podle skutečných zásob.
  // status: "available" = Skladem, "limited" = Omezené množství,
  // "unavailable" = Vyprodáno, "unknown" = Dostupnost nepotvrzena.
  // category: "Ovoce", "Zelenina", "Bylinky" nebo vlastní kategorie.
  // price: null = cena na dotaz; číslo = cena v Kč za uvedenou jednotku.
  products: [
    { id: "radish", name: "Ředkvičky", category: "Zelenina", unit: "ks", status: "unavailable", price: 500, icon: "🌱" },
    { id: "lettuce", name: "Salát", category: "Zelenina", unit: "ks", status: "unavailable", price: 500, icon: "🥬" },
    { id: "cabbage", name: "Zelí", category: "Zelenina", unit: "ks", status: "unavailable", price: 500, icon: "🥬" },
    { id: "tomato", name: "Rajčata", category: "Zelenina", unit: "ks", status: "unavailable", price: 500, icon: "🍅" },
    { id: "pepper", name: "Papriky", category: "Zelenina", unit: "ks", status: "unavailable", price: 500, icon: "🫑" },
    { id: "cucumber", name: "Okurky", category: "Zelenina", unit: "ks", status: "unavailable", price: 500, icon: "🥒" },
    { id: "carrot", name: "Mrkev", category: "Zelenina", unit: "ks", status: "unavailable", price: 500, icon: "🥕" },
    { id: "strawberry", name: "Jahody", category: "Ovoce", unit: "ks", status: "unavailable", price: 500, icon: "🍓" },
    { id: "grapes", name: "Hrozny", category: "Ovoce", unit: "ks", status: "unavailable", price: 800, icon: "🍇" },
    { id: "eggplant", name: "Lilky", category: "Zelenina", unit: "ks", status: "unavailable", price: 800, icon: "🍆" },
    { id: "watermelon", name: "Melouny", category: "Ovoce", unit: "ks", status: "unavailable", price: 2000, icon: "🍉" },
    { id: "pumpkin", name: "Dýně", category: "Zelenina", unit: "ks", status: "unavailable", price: 2000, icon: "🎃" },
  ],
  demo: false // Před zveřejněním skutečné nabídky změň na false.
};
