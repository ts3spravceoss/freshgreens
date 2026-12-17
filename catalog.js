// Fresh Greens – nastavení pro majitele.
// Změny v tomto souboru se po publikování na GitHub Pages projeví všem hráčům.
window.FRESH_GREENS = {
  // Doplň e-mail nebo neveřejný token získaný od FormSubmit.
  orderRecipient: "freshgreens37@gmail.com",
  // Volitelné provozní informace. Prázdné hodnoty se na webu nezobrazují.
  location: "",
  hours: "",
  updated: "",
  // UKÁZKOVÝ SORTIMENT – uprav podle skutečných zásob.
  // status: "available" = Skladem, "limited" = Omezené množství,
  // "unavailable" = Vyprodáno, "unknown" = Dostupnost nepotvrzena.
  // category: "Ovoce", "Zelenina", "Bylinky" nebo vlastní kategorie.
  // price: null = cena na dotaz; číslo = cena v Kč za uvedenou jednotku.
  products: [
    { id: "apple", name: "Jablka", category: "Ovoce", unit: "kg", status: "available", price: null, icon: "🍎" },
    { id: "banana", name: "Banány", category: "Ovoce", unit: "kg", status: "available", price: null, icon: "🍌" },
    { id: "strawberry", name: "Jahody", category: "Ovoce", unit: "kg", status: "limited", price: null, icon: "🍓" },
    { id: "orange", name: "Pomeranče", category: "Ovoce", unit: "kg", status: "unavailable", price: null, icon: "🍊" },
    { id: "tomato", name: "Rajčata", category: "Zelenina", unit: "kg", status: "available", price: null, icon: "🍅" },
    { id: "carrot", name: "Mrkev", category: "Zelenina", unit: "kg", status: "available", price: null, icon: "🥕" },
    { id: "lettuce", name: "Hlávkový salát", category: "Zelenina", unit: "ks", status: "available", price: null, icon: "🥬" },
    { id: "cucumber", name: "Okurky", category: "Zelenina", unit: "ks", status: "limited", price: null, icon: "🥒" },
    { id: "broccoli", name: "Brokolice", category: "Zelenina", unit: "ks", status: "unavailable", price: null, icon: "🥦" },
    { id: "basil", name: "Bazalka", category: "Bylinky", unit: "ks", status: "available", price: null, icon: "🌿" }
  ],
  demo: true // Před zveřejněním skutečné nabídky změň na false.
};
