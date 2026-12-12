/* =====================================================================
   FOOD ZAIQA  —  WEBSITE SETTINGS
   ---------------------------------------------------------------------
   Sirf YEH file edit karein. Naam, WhatsApp number, address, timings,
   menu items aur prices sab yahin hain. Baaki files ko haath na lagayein.
   Har cheez "double quotes" ke andar likhein aur har line ke aakhir mein
   comma (,) rehne dein.
   ===================================================================== */

window.SITE = {
  name: "Food Zaiqa",
  logo: "images/logo.png",
  heroImage: "images/hero.jpg",          // hero ki bari photo
  aboutImages: ["images/about-1.jpg", "images/about-2.jpg"],  // kitchen / restaurant ki photos
  tagline: "Fresh fast food, made to order and delivered hot.",

  // WhatsApp number: country code ke sath, + aur spaces ke baghair (92 = Pakistan)
  whatsapp: "923216740220",
  // Website par dikhne wala phone number
  phone: "+92 321 6740220",

  // EDITABLE: client ka address yahan likhein
  address: "Main Boulevard, Gulberg, Lahore",
  // Google Maps mein search hone wala text (aam taur par address hi)
  mapsQuery: "Main Boulevard Gulberg Lahore",
  // Optional: Google Maps > Share > Embed a map > sirf src="..." wala link yahan paste karein
  mapEmbed: "",

  // Timings (24-hour format). Close time agar raat 12 ke baad ho, jaise "02:00", to bhi theek hai.
  hours: {
    Monday:    ["12:00", "02:00"],
    Tuesday:   ["12:00", "02:00"],
    Wednesday: ["12:00", "02:00"],
    Thursday:  ["12:00", "02:00"],
    Friday:    ["14:00", "02:00"],   // Jumma ke baad
    Saturday:  ["12:00", "03:00"],
    Sunday:    ["12:00", "03:00"]
  },

  currency: "Rs",
  deliveryFee: 150,          // delivery charges
  freeDeliveryAbove: 2500,   // is se zyada order par delivery free (0 = kabhi free nahi)
  minOrder: 500,             // kam se kam order
  deliveryTime: "30 to 45 minutes",
  payment: "Cash on Delivery",

  // Social links (khali chhor dein to button nahi dikhega)
  facebook: "",
  instagram: "",
  tiktok: "",

  about: "Food Zaiqa started with one simple promise: food that is cooked fresh when you order it, never kept waiting under a lamp. Our zinger is marinated overnight in our own masala, our pizza dough is made every morning, and our biryani is cooked in small batches through the day so every plate tastes like the first.",
  highlights: [
    ["Fresh every day", "Dough, sauces and marinades are prepared in our kitchen each morning."],
    ["Made to order", "Nothing sits ready. Your order goes on the fire when you place it."],
    ["Hot to your door", "Packed sealed and sent out fast so it arrives the way it left."]
  ]
};

/* ---------------------------------------------------------------------
   MENU
   price: ek hi price ho to number likhein, jaise  price: 590
   sizes: alag sizes hon to  sizes: { "Small": 650, "Medium": 1250 }
   tag:   chhota label jaise "Best seller" ya "Spicy" (khali "" bhi chalega)
   img:   item ki photo. Photo "images" folder mein isi naam se rakhein.
           Photo na mile to website khud drawing dikha degi.
   art:   drawing ki qism (burger, pizza, fries, nuggets, wings, roll, biryani, drink, shake, mint)
   --------------------------------------------------------------------- */
window.MENU = [
  { id: "burgers", title: "Burgers", items: [
    { id: "zinger",  name: "Zinger Burger", price: 590, tag: "Best seller", art: "burger", desc: "Crispy spicy fillet, iceberg, signature mayo, toasted sesame bun.", img: "images/zinger-burger.jpg" },
    { id: "chkburger", name: "Chicken Burger", price: 450, tag: "", art: "burger-chicken", desc: "Grilled chicken patty, lettuce, tomato and garlic sauce.", img: "images/chicken-burger.jpg" },
    { id: "beef",    name: "Beef Burger", price: 650, tag: "", art: "burger-beef", desc: "Juicy smashed beef patty, cheddar, pickles and smoky sauce.", img: "images/beef-burger.jpg" },
    { id: "double",  name: "Double Patty Burger", price: 890, tag: "", art: "burger2", desc: "Two beef patties, double cheese, caramelised onions.", img: "images/double-patty-burger.jpg" },
    { id: "tower",   name: "Tower Burger", price: 990, tag: "Loaded", art: "burger3", desc: "Zinger fillet, hash brown, cheese and jalapeños stacked high.", img: "images/tower-burger.jpg" }
  ]},
  { id: "pizza", title: "Pizza", items: [
    { id: "tikka",   name: "Chicken Tikka Pizza", sizes: { "Small": 650, "Medium": 1250, "Large": 1750 }, tag: "Best seller", art: "pizza-tikka", desc: "Tandoori tikka chunks, onions, green chillies, mozzarella.", img: "images/pizza-chicken-tikka.jpg" },
    { id: "fajita",  name: "Chicken Fajita Pizza", sizes: { "Small": 650, "Medium": 1250, "Large": 1750 }, tag: "", art: "pizza-fajita", desc: "Fajita chicken, capsicum, onions, olives and sweet corn.", img: "images/pizza-fajita.jpg" },
    { id: "cheese",  name: "Cheese Lover Pizza", sizes: { "Small": 700, "Medium": 1350, "Large": 1850 }, tag: "Extra cheese", art: "pizza-cheese", desc: "Mozzarella, cheddar and parmesan on our house tomato sauce.", img: "images/pizza-cheese-lover.jpg" }
  ]},
  { id: "sides", title: "Sides", items: [
    { id: "fries",   name: "Plain Fries", price: 250, tag: "", art: "fries", desc: "Golden, crispy, lightly salted.", img: "images/fries.jpg" },
    { id: "masala",  name: "Masala Fries", price: 300, tag: "Spicy", art: "fries-masala", desc: "Tossed in our chatpata masala.", img: "images/masala-fries.jpg" },
    { id: "loaded",  name: "Loaded Fries", price: 550, tag: "", art: "fries-loaded", desc: "Cheese sauce, chicken chunks, jalapeños and garlic mayo.", img: "images/loaded-fries.jpg" },
    { id: "nuggets", name: "Chicken Nuggets (6 pcs)", price: 450, tag: "", art: "nuggets", desc: "Tender breaded nuggets with dip.", img: "images/nuggets.jpg" },
    { id: "wings",   name: "Hot Wings (6 pcs)", price: 550, tag: "Spicy", art: "wings", desc: "Crispy wings in fiery glaze.", img: "images/hot-wings.jpg" }
  ]},
  { id: "rolls", title: "Rolls & Shawarma", items: [
    { id: "shawarma", name: "Chicken Shawarma", price: 350, tag: "Best seller", art: "roll", desc: "Pita, spiced chicken, garlic sauce, pickles and fries.", img: "images/chicken-shawarma.jpg" },
    { id: "zroll",    name: "Zinger Roll", price: 450, tag: "", art: "roll-zinger", desc: "Crispy zinger strips wrapped with lettuce and mayo.", img: "images/zinger-roll.jpg" },
    { id: "paratha",  name: "Chicken Paratha Roll", price: 380, tag: "", art: "roll-paratha", desc: "Flaky paratha, chicken tikka, chutney and onions.", img: "images/paratha-roll.jpg" }
  ]},
  { id: "biryani", title: "Biryani", items: [
    { id: "cbiryani", name: "Chicken Biryani", sizes: { "Single": 450, "Full plate": 750 }, tag: "", art: "biryani", desc: "Aromatic basmati, tender chicken, raita and salad.", img: "images/chicken-biryani.jpg" },
    { id: "abiryani", name: "Aloo Biryani", sizes: { "Single": 300, "Full plate": 520 }, tag: "", art: "biryani-aloo", desc: "Spiced potato biryani with raita.", img: "images/aloo-biryani.jpg" }
  ]},
  { id: "drinks", title: "Drinks", items: [
    { id: "soft",    name: "Soft Drink", sizes: { "345 ml": 120, "1.5 litre": 280 }, tag: "", art: "drink", desc: "Chilled cola, lemon-lime or orange.", img: "images/soft-drink.jpg" },
    { id: "mint",    name: "Mint Margarita", price: 350, tag: "", art: "mint", desc: "Fresh mint, lemon and crushed ice.", img: "images/mint-margarita.jpg" },
    { id: "shake",   name: "Shake", sizes: { "Chocolate": 450, "Strawberry": 450, "Mango": 450 }, tag: "", art: "shake", desc: "Thick shakes made with real ice cream.", img: "images/shake.jpg" }
  ]}
];

/* ---------------------------------------------------------------------
   DEALS (family deals aur combo meals)
   was: asal qeemat (kati hui dikhegi). Na dikhani ho to was: 0
   --------------------------------------------------------------------- */
window.DEALS = [
  { id: "d1", name: "Solo Zinger Combo", price: 850, was: 960, tag: "Combo", art: "deal-solo", desc: "Zinger Burger, regular fries and a 345 ml drink.", img: "images/deal-solo-zinger.jpg" },
  { id: "d2", name: "Shawarma Duo", price: 1050, was: 1190, tag: "Combo", art: "deal-roll", desc: "2 Chicken Shawarma, 1 masala fries and 2 drinks.", img: "images/deal-shawarma-duo.jpg" },
  { id: "d3", name: "Pizza Night", price: 2190, was: 2530, tag: "For 3 to 4", art: "deal-pizza", desc: "1 Large pizza of your choice, 6 hot wings and a 1.5 litre drink.", img: "images/deal-pizza-night.jpg" },
  { id: "d4", name: "Family Feast", price: 3490, was: 4040, tag: "Family deal", art: "deal-family", desc: "4 Zinger Burgers, 2 plain fries, 6 nuggets and a 1.5 litre drink.", img: "images/deal-family-feast.jpg" },
  { id: "d5", name: "Mega Family Deal", price: 4990, was: 5780, tag: "For 6 to 8", art: "deal-mega", desc: "2 Large pizzas, 4 Zinger Burgers, 2 loaded fries and two 1.5 litre drinks.", img: "images/deal-mega-family.jpg" }
];
