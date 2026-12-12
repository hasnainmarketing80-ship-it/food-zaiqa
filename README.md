# Food Zaiqa Website — Kaise use karein

Yeh website sirf HTML, CSS aur JavaScript hai. Koi software install karne ki zaroorat nahi.

## Files
- `index.html` — website ka page
- `js/config.js` — **SIRF YEH FILE EDIT KAREIN** (naam, WhatsApp number, address, timings, menu, prices, deals)
- `css/style.css` — design/colors
- `js/art.js` — khaane ki drawings
- `js/app.js` — cart aur WhatsApp order ka system
- `images/logo.png` — logo

## Naye client ke liye website kaise banayein
1. Poora `food-zaiqa` folder copy karein.
2. `images/logo.png` ko client ke logo se replace karein (same naam rakhein).
3. `js/config.js` Notepad mein kholein aur yeh badlein:
   - `name` — restaurant ka naam
   - `whatsapp` — number 92 se shuru, bina + aur space ke (jaise `923001234567`)
   - `phone` — jaisa website par dikhana ho
   - `address` aur `mapsQuery`
   - `hours` — har din ki timing (24-hour format, jaise `"12:00"`, `"02:00"`)
   - `deliveryFee`, `freeDeliveryAbove`, `minOrder`
   - `MENU` aur `DEALS` mein items, prices aur sizes
4. Save karein. Bas.

## Asli photos lagani hon
Photo `images` folder mein daalein (jaise `images/zinger.jpg`) aur config mein us item ka `img: "images/zinger.jpg"` likh dein. Photo 800px chauri aur 150KB se kam rakhein taake site tez chale.

## Website online kaise karein (free)
- **Netlify Drop**: app.netlify.com/drop par poora folder drag karein.
- Ya **GitHub Pages** / **Vercel** / kisi bhi hosting par folder upload kar dein.

## Order kaise aata hai
Customer items add karta hai, naam, phone aur address likhta hai, phir "Order Now on WhatsApp" dabata hai. WhatsApp khul jata hai aur poora order (items, quantity, total, naam, address) pehle se likha hota hai. Customer sirf Send dabata hai.

## Photos ki list (images folder mein, bilkul isi naam se)
Photo na ho to website us jagah drawing dikhati hai. JPG rakhein, 800px chauri, 150KB se kam.

| File ka naam | Kya dikhe |
|---|---|
| hero.jpg | Bari wide photo (1600x900): burger/fries ki dark background wali photo |
| about-1.jpg, about-2.jpg | Kitchen / chef / restaurant ki photos |
| zinger-burger.jpg, chicken-burger.jpg, beef-burger.jpg, double-patty-burger.jpg, tower-burger.jpg | Burgers |
| pizza-chicken-tikka.jpg, pizza-fajita.jpg, pizza-cheese-lover.jpg | Pizzas |
| fries.jpg, masala-fries.jpg, loaded-fries.jpg, nuggets.jpg, hot-wings.jpg | Sides |
| chicken-shawarma.jpg, zinger-roll.jpg, paratha-roll.jpg | Rolls |
| chicken-biryani.jpg, aloo-biryani.jpg | Biryani |
| soft-drink.jpg, mint-margarita.jpg, shake.jpg | Drinks |
| deal-solo-zinger.jpg, deal-shawarma-duo.jpg, deal-pizza-night.jpg, deal-family-feast.jpg, deal-mega-family.jpg | Deals (combo ki photo) |

Free photos: unsplash.com ya pexels.com (dono commercial use ke liye free hain).
