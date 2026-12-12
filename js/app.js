/* Food Zaiqa — site logic. Settings live in js/config.js, not here. */
{
  const S = window.SITE, MENU = window.MENU, DEALS = window.DEALS, $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => `${S.currency} ${Number(n).toLocaleString("en-PK")}`;
  const waNum = String(S.whatsapp).replace(/\D/g, "");
  const waLink = (text) => `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem("fz_" + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem("fz_" + k, JSON.stringify(v)); } catch {} } };
  const ICON = {
    leaf: '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15M5 19l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    fire: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-1 1-4 1-9Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    bike: '<circle cx="6" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 17l4-7h5l3 7M13 6h3l2 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    wa: '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    pin: '<path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  /* ---------- photos, with drawing fallback ---------- */
  const photo = (src, art, alt, extra = "") => `<div class="ph">${extra}${src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" data-art="${esc(art)}">` : ART.get(art)}</div>`;
  document.addEventListener("error", (e) => {
    const im = e.target; if (im.tagName !== "IMG" || !im.dataset.art) return;
    if (im.dataset.art === "hero") { const box = im.parentElement; box.classList.add("art"); box.innerHTML = ART.hero(); return; }
    im.outerHTML = ART.get(im.dataset.art);
  }, true);

  /* ---------- catalogue ---------- */
  const items = {};
  MENU.forEach((c) => c.items.forEach((it) => (items[it.id] = { ...it, cat: c.title, catId: c.id })));
  DEALS.forEach((d) => (items[d.id] = { ...d, cat: "Deals" }));
  const variants = (it) => (it.sizes ? Object.keys(it.sizes) : [""]);
  const priceOf = (it, v) => (it.sizes ? it.sizes[v] : it.price);
  const chosen = {};
  let cart = store.get("cart", {});
  for (const k of Object.keys(cart)) { const [id, v = ""] = k.split("|"); if (!items[id] || priceOf(items[id], v) == null) delete cart[k]; }

  /* ---------- site text ---------- */
  document.querySelectorAll("[data-site]").forEach((el) => (el.textContent = S[el.dataset.site] || ""));
  document.title = S.name;
  $("year").textContent = new Date().getFullYear();
  $("heroPhoto").innerHTML = S.heroImage ? `<img src="${esc(S.heroImage)}" alt="" data-art="hero" fetchpriority="high">` : "";
  if (!S.heroImage) { $("heroPhoto").classList.add("art"); $("heroPhoto").innerHTML = ART.hero(); }
  const ab = S.aboutImages || [];
  $("aboutPics").innerHTML = photo(ab[0], "biryani", "Our kitchen") + photo(ab[1], "pizza-tikka", "Fresh food");
  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapsQuery || S.address);
  $("mapLink").href = maps;
  if (S.mapEmbed) $("mapBox").innerHTML = `<iframe src="${esc(S.mapEmbed)}" loading="lazy" title="Map" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  $("highlights").innerHTML = S.highlights.map(([t, d], i) => `<div class="why-item">${svg(["leaf", "fire", "bike"][i % 3])}<div><b>${esc(t)}</b><span>${esc(d)}</span></div></div>`).join("");
  const free = S.freeDeliveryAbove > 0 ? `Free delivery above ${money(S.freeDeliveryAbove)}. ` : "";
  $("deliveryNote").textContent = `Delivery in ${S.deliveryTime}, charges ${money(S.deliveryFee)}. ${free}Minimum order ${money(S.minOrder)}. Payment: ${S.payment}.`;
  $("stripDelivery").textContent = S.freeDeliveryAbove > 0 ? `Free delivery on orders above ${money(S.freeDeliveryAbove)}` : `Delivery in ${S.deliveryTime}`;
  $("stripCall").href = "tel:+" + waNum; $("stripCall").textContent = "Call " + S.phone;
  $("waFloat").href = waLink(`Assalam o Alaikum ${S.name}, I want to place an order.`);
  const social = [["facebook", "Facebook"], ["instagram", "Instagram"], ["tiktok", "TikTok"]].filter(([k]) => S[k]);
  $("contactLinks").innerHTML = `<a href="${waLink(`Assalam o Alaikum ${S.name}`)}" target="_blank" rel="noopener">${svg("wa")}<span>WhatsApp<small>${esc(S.phone)}</small></span></a>
    <a href="tel:+${waNum}">${svg("phone")}<span>Call us<small>${esc(S.phone)}</small></span></a>
    <a href="${maps}" target="_blank" rel="noopener">${svg("pin")}<span>Visit us<small>${esc(S.address)}</small></span></a>` +
    social.map(([k, n]) => `<a href="${esc(S[k])}" target="_blank" rel="noopener">${svg("link")}<span>${n}<small>Follow us</small></span></a>`).join("");

  /* ---------- timings ---------- */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const ampm = (t) => { let [h, m] = t.split(":").map(Number); const s = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${h}${m ? ":" + String(m).padStart(2, "0") : ""} ${s}`; };
  function openNow() {
    const d = new Date(), now = d.getHours() * 60 + d.getMinutes(), today = DAYS[d.getDay()], yest = DAYS[(d.getDay() + 6) % 7];
    const [o, c] = S.hours[today] || [], [yo, yc] = S.hours[yest] || [];
    if (yo && mins(yc) < mins(yo) && now < mins(yc)) return { open: true, until: yc };
    if (o) { const a = mins(o), b = mins(c); if (b > a ? now >= a && now < b : now >= a) return { open: true, until: c }; if (now < a) return { open: false, at: o }; }
    return { open: false, at: S.hours[DAYS[(d.getDay() + 1) % 7]]?.[0] };
  }
  function renderHours() {
    const t = DAYS[new Date().getDay()], tdy = S.hours[t], range = tdy ? `${ampm(tdy[0])} to ${ampm(tdy[1])}` : "Closed";
    $("hours").innerHTML = Object.entries(S.hours).map(([day, [o, c]]) => `<tr class="${day === t ? "today" : ""}"><td>${esc(day)}${day === t ? " (today)" : ""}</td><td>${ampm(o)} to ${ampm(c)}</td></tr>`).join("");
    const st = openNow(), el = $("openStatus");
    el.className = "status " + (st.open ? "open" : "closed");
    el.querySelector("span").textContent = st.open ? `Open now, until ${ampm(st.until)}` : `Closed now${st.at ? `, opens at ${ampm(st.at)}` : ""}`;
    $("stripHours").textContent = `Open today ${range}`; $("footHours").textContent = range;
    $("heroFacts").innerHTML = [["Open today", range], ["Delivery", S.deliveryTime.replace(" to ", "–").replace("minutes", "min")], ["Payment", S.payment]]
      .map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
  }
  renderHours(); setInterval(renderHours, 60000);

  /* ---------- controls ---------- */
  function control(id) {
    const it = items[id], v = chosen[id] ?? variants(it)[0], q = cart[id + "|" + v] || 0;
    return q ? `<div class="step"><button data-dec="${id}" aria-label="Remove one">−</button><b>${q}</b><button data-inc="${id}" aria-label="Add one">+</button></div>`
      : `<button class="add" data-inc="${id}">Add</button>`;
  }
  const refreshCtl = (id) => document.querySelectorAll(`[data-ctl="${id}"]`).forEach((el) => (el.innerHTML = control(id)));

  /* ---------- categories + menu ---------- */
  $("catCircles").innerHTML = MENU.map((c) => `<button class="cat" data-tab="${c.id}">${photo(c.items[0].img, c.items[0].art, c.title)}<span>${esc(c.title)}</span></button>`).join("");
  $("tabs").innerHTML = [`<button class="tab on" data-tab="all" role="tab">All</button>`, ...MENU.map((c) => `<button class="tab" data-tab="${c.id}" role="tab">${esc(c.title)}</button>`)].join("");
  let tab = "all";
  function card(it) {
    const v = chosen[it.id] ?? variants(it)[0];
    const sizes = it.sizes ? `<div class="sizes">${variants(it).map((s) => `<button class="size${s === v ? " on" : ""}" data-size="${esc(s)}" data-id="${it.id}">${esc(s)}</button>`).join("")}</div>` : "";
    return `<article class="item">${photo(it.img, it.art, it.name, it.tag ? `<span class="tag">${esc(it.tag)}</span>` : "")}
      <div class="item-body">${tab === "all" ? `<span class="cat-name">${esc(it.cat)}</span>` : ""}<h4>${esc(it.name)}</h4><p>${esc(it.desc)}</p>${sizes}
      <div class="row"><span class="price" data-price="${it.id}">${money(priceOf(it, v))}</span><span data-ctl="${it.id}">${control(it.id)}</span></div></div></article>`;
  }
  function renderMenu() {
    const q = $("search").value.trim().toLowerCase();
    const list = Object.values(items).filter((it) => it.catId && (tab === "all" || it.catId === tab) && (!q || (it.name + " " + it.desc + " " + it.cat).toLowerCase().includes(q)));
    $("menuGrid").innerHTML = list.map(card).join("");
    $("noResults").hidden = list.length > 0;
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  }
  $("search").addEventListener("input", () => { if ($("search").value) tab = "all"; renderMenu(); });

  /* ---------- deals ---------- */
  $("dealGrid").innerHTML = DEALS.map((d, i) => `<article class="deal${i === 0 ? " feature" : ""}">${photo(d.img, d.art, d.name, `<span class="tag">${esc(d.tag)}</span>${d.was > d.price ? `<span class="save">Save ${money(d.was - d.price)}</span>` : ""}`)}
    <div class="deal-body"><h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p><div class="row"><span class="price">${money(d.price)}${d.was ? `<s>${money(d.was)}</s>` : ""}</span><span data-ctl="${d.id}">${control(d.id)}</span></div></div></article>`).join("");

  function setQty(id, v, delta) {
    const k = id + "|" + v, q = Math.max(0, (cart[k] || 0) + delta);
    if (q) cart[k] = q; else delete cart[k];
    store.set("cart", cart); refreshCtl(id); renderCart();
    if (delta > 0) { toast(`${items[id].name}${v ? " (" + v + ")" : ""} added`); const b = $("cartOpen"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    const d = t.dataset;
    if (d.size) { chosen[d.id] = d.size; t.parentElement.querySelectorAll(".size").forEach((b) => b.classList.toggle("on", b === t)); document.querySelector(`[data-price="${d.id}"]`).textContent = money(priceOf(items[d.id], d.size)); refreshCtl(d.id); }
    if (d.inc || d.dec) { const id = d.inc || d.dec; const v = d.v ?? chosen[id] ?? variants(items[id])[0]; setQty(id, v, d.inc ? 1 : -1); }
    if (d.tab) { tab = d.tab; $("search").value = ""; renderMenu(); if (t.classList.contains("cat")) $("menu").scrollIntoView({ behavior: "smooth" }); }
  });

  /* ---------- cart ---------- */
  const lines = () => Object.entries(cart).map(([k, q]) => { const [id, v = ""] = k.split("|"); const it = items[id]; return { id, v, q, it, each: priceOf(it, v) }; });
  function totals() {
    const L = lines(), sub = L.reduce((s, l) => s + l.each * l.q, 0), type = document.querySelector("[name=otype]:checked").value;
    const fee = type === "Takeaway" || !sub || (S.freeDeliveryAbove > 0 && sub >= S.freeDeliveryAbove) ? 0 : S.deliveryFee;
    return { sub, fee, total: sub + fee, type, count: L.reduce((s, l) => s + l.q, 0) };
  }
  function renderCart() {
    const L = lines(), T = totals();
    $("cartCount").textContent = T.count; $("cartLabel").textContent = money(T.sub);
    $("cartBar").hidden = !T.count; $("barItems").textContent = `${T.count} item${T.count === 1 ? "" : "s"}`; $("barTotal").textContent = money(T.total);
    $("cartEmpty").hidden = !!L.length; $("checkout").hidden = !L.length; $("drawerFoot").hidden = !L.length;
    $("cartLines").innerHTML = L.map((l) => `<div class="line">${photo(l.it.img, l.it.art, l.it.name)}<div><b>${esc(l.it.name)}</b><small>${l.v ? esc(l.v) + " · " : ""}${money(l.each)}</small></div>
      <div class="step"><button data-dec="${l.id}" data-v="${esc(l.v)}" aria-label="Remove one">−</button><b>${l.q}</b><button data-inc="${l.id}" data-v="${esc(l.v)}" aria-label="Add one">+</button></div></div>`).join("");
    const need = S.freeDeliveryAbove > 0 && T.type === "Delivery" && T.sub < S.freeDeliveryAbove ? `<dd class="hint">Add ${money(S.freeDeliveryAbove - T.sub)} more for free delivery</dd>` : "";
    $("sum").innerHTML = `<dt>Subtotal</dt><dd>${money(T.sub)}</dd><dt>Delivery</dt><dd>${T.type === "Takeaway" ? "Pickup" : T.fee ? money(T.fee) : "Free"}</dd>${need}<dt class="total">Total</dt><dd class="total">${money(T.total)}</dd>`;
    $("sendTotal").textContent = money(T.total);
    $("addrWrap").hidden = T.type === "Takeaway";
    $("coErr").hidden = true;
    updateOrderLink();
  }
  const F = { name: $("cName"), phone: $("cPhone"), addr: $("cAddr"), note: $("cNote") };
  const saved = store.get("customer", {});
  for (const k in F) { F[k].value = saved[k] || ""; F[k].addEventListener("input", () => { store.set("customer", Object.fromEntries(Object.entries(F).map(([a, b]) => [a, b.value]))); updateOrderLink(); }); }
  document.querySelectorAll("[name=otype]").forEach((r) => r.addEventListener("change", renderCart));
  function problem() {
    const T = totals(), ph = F.phone.value.replace(/[\s-]/g, "");
    if (T.sub < S.minOrder) return `Minimum order is ${money(S.minOrder)}. Add ${money(S.minOrder - T.sub)} more.`;
    if (F.name.value.trim().length < 2) return "Please enter your name.";
    if (!/^(\+?92|0)?3\d{9}$/.test(ph)) return "Please enter a valid mobile number, like 0321 1234567.";
    if (T.type === "Delivery" && F.addr.value.trim().length < 6) return "Please enter your full delivery address.";
    return "";
  }
  function message() {
    const T = totals(), L = lines();
    return [`*New Order: ${S.name}*`, "", ...L.map((l, i) => `${i + 1}. ${l.it.name}${l.v ? " (" + l.v + ")" : ""} x ${l.q} = ${money(l.each * l.q)}`), "",
      `Subtotal: ${money(T.sub)}`, `Delivery: ${T.type === "Takeaway" ? "Takeaway" : T.fee ? money(T.fee) : "Free"}`, `*Total: ${money(T.total)}*`, "",
      `Name: ${F.name.value.trim()}`, `Phone: ${F.phone.value.trim()}`, `Order type: ${T.type}`, ...(T.type === "Delivery" ? [`Address: ${F.addr.value.trim()}`] : []),
      ...(F.note.value.trim() ? [`Note: ${F.note.value.trim()}`] : []), `Payment: ${S.payment}`].join("\n");
  }
  function updateOrderLink() { const a = $("sendOrder"), p = problem(); a.href = p ? "#" : waLink(message()); a.setAttribute("aria-disabled", p ? "true" : "false"); }
  $("sendOrder").addEventListener("click", (e) => {
    const p = problem();
    if (p) { e.preventDefault(); const er = $("coErr"); er.textContent = p; er.hidden = false; er.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    toast("Opening WhatsApp with your order");
  });
  $("clearCart").onclick = () => { cart = {}; store.set("cart", cart); Object.keys(items).forEach(refreshCtl); renderCart(); };
  const drawer = $("drawer"), scrim = $("scrim");
  const openCart = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); scrim.hidden = false; document.body.style.overflow = "hidden"; $("cartClose").focus(); };
  const closeCart = () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; document.body.style.overflow = ""; };
  $("cartOpen").onclick = openCart; $("cartBar").onclick = openCart; $("cartClose").onclick = closeCart; scrim.onclick = closeCart; $("browse").onclick = closeCart;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
  $("heroOrder").addEventListener("click", (e) => { if (totals().count) { e.preventDefault(); openCart(); } });

  /* ---------- nav + contact ---------- */
  $("navToggle").onclick = () => { const o = $("nav").classList.toggle("open"); $("navToggle").setAttribute("aria-expanded", o); };
  $("nav").addEventListener("click", (e) => { if (e.target.closest("a")) $("nav").classList.remove("open"); });
  const mLink = () => { const n = $("mName").value.trim(), t = $("mText").value.trim(); $("mSend").href = n && t ? waLink(`Assalam o Alaikum ${S.name},\n\n${t}\n\n${n}`) : "#"; };
  ["mName", "mText"].forEach((id) => $(id).addEventListener("input", () => { mLink(); $("mErr").hidden = true; }));
  $("mSend").addEventListener("click", (e) => { if ($("mSend").getAttribute("href") === "#") { e.preventDefault(); $("mErr").textContent = "Please write your name and message."; $("mErr").hidden = false; } });

  let tt; function toast(t) { const el = $("toast"); el.textContent = t; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 1800); }
  renderMenu(); renderCart();
}
