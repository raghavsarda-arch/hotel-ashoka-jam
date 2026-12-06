/* ===== Business details: edit here, used across all pages ===== */
const BIZ = {
  name: "Hotel Ashoka Jam",
  phone: "+91 97641 61452",
  phoneDigits: "919764161452",
  email: "", // add owner's email if they want one (enables the email option on contact form)
  address: "Jamb (Samudrapur), Nagpur–Chandrapur Road (NH7), Maharashtra 442301",
  hours: "7:00 AM – 12:00 AM (midnight), every day"
};

document.querySelectorAll("[data-biz]").forEach(el => { el.textContent = BIZ[el.dataset.biz]; });
document.querySelectorAll("[data-call]").forEach(el => { el.href = "tel:+" + BIZ.phoneDigits; });
document.querySelectorAll("[data-wa]").forEach(el => { el.href = "https://wa.me/" + BIZ.phoneDigits; });
document.getElementById("year") && (document.getElementById("year").textContent = new Date().getFullYear());

/* mobile menu */
const burger = document.querySelector(".burger"), menu = document.querySelector("nav ul");
if (burger) {
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

/* scroll reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* open/closed badge */
const st = document.getElementById("openStatus");
if (st) {
  const h = new Date().getHours(); // open 7:00 to 24:00
  const open = h >= 7;
  st.textContent = open ? "● Open now (until 12 AM)" : "● Closed now (opens 7 AM)";
  st.style.color = open ? "#7CFC9A" : "#ff8a80";
}

/* menu filter + search */
const items = document.querySelectorAll(".item");
if (items.length) {
  let cat = "all", q = "";
  const apply = () => items.forEach(i => {
    const ok = (cat === "all" || i.dataset.cat === cat) && i.textContent.toLowerCase().includes(q);
    i.classList.toggle("hide", !ok);
  });
  document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(x => x.classList.remove("on"));
    b.classList.add("on"); cat = b.dataset.cat; apply();
  }));
  document.getElementById("menuSearch").addEventListener("input", e => { q = e.target.value.toLowerCase().trim(); apply(); });
}

/* reservation / enquiry form: opens WhatsApp with the details pre-filled */
const form = document.getElementById("enquiry");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim() || !/^[0-9+\s-]{8,15}$/.test(d.phone.trim())) {
      document.getElementById("formMsg").textContent = "Please enter your name and a valid phone number.";
      document.getElementById("formMsg").style.color = "#c0392b";
      return;
    }
    const text = `Hello ${BIZ.name}!%0A*${d.type}*%0AName: ${encodeURIComponent(d.name)}%0APhone: ${encodeURIComponent(d.phone)}`
      + (d.date ? `%0ADate: ${d.date}` : "") + (d.people ? `%0AGuests: ${d.people}` : "")
      + (d.message ? `%0AMessage: ${encodeURIComponent(d.message)}` : "");
    document.getElementById("formMsg").style.color = "#2e7d32";
    document.getElementById("formMsg").textContent = "Opening WhatsApp to send your message…";
    window.open(`https://wa.me/${BIZ.phoneDigits}?text=${text}`, "_blank", "noopener");
    form.reset();
  });
  const dt = form.querySelector('input[type=date]'); if (dt) dt.min = new Date().toISOString().split("T")[0];
}

/* sticky header style + scroll progress */
const hdr = document.querySelector("header"), bar = document.getElementById("progress");
const onScroll = () => {
  const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
  hdr && hdr.classList.toggle("solid", y > 40);
  if (bar) bar.style.width = (max > 0 ? y / max * 100 : 0) + "%";
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
if (!document.querySelector(".hero")) hdr && hdr.classList.add("solid");

/* gallery lightbox */
const lb = document.getElementById("lightbox");
if (lb) {
  document.querySelectorAll(".gallery figure").forEach(f => f.addEventListener("click", () => {
    const img = f.querySelector("img"); if (!img) return;
    lb.querySelector("img").src = img.src; lb.querySelector("img").alt = img.alt;
    lb.querySelector("p").textContent = f.querySelector("figcaption").textContent.trim();
    lb.classList.add("open");
  }));
  lb.addEventListener("click", () => lb.classList.remove("open"));
  addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });
}
