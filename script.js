const $ = id => document.getElementById(id);
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
  phone: "M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  camera: "M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7",
  work: "M3 8h18v12H3zM9 8V4h6v4M3 13h18",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"
};
const show = n => n.replace(/^\+880(\d{2})(\d{4})(\d{4})$/, "0$1 $2 $3");

$("name").textContent = ME.name;
$("headline").textContent = ME.headline;
$("call").href = "tel:" + ME.mobile;
$("msg").href = "sms:" + ME.mobile;

const social = (label, ic, user, base) =>
  [label, ic, user || "Add your username in config.js", user && base + user];

$("links").innerHTML = [
  social("Instagram", I.camera, ME.instagram, "https://instagram.com/"),
  social("LinkedIn", I.work, ME.linkedin, "https://linkedin.com/in/"),
  social("GitHub", I.code, ME.github, "https://github.com/"),
  ME.email && ["Email", I.mail, ME.email, "mailto:" + ME.email],
  ME.university && ["University email", I.mail, ME.university, "mailto:" + ME.university],
  ME.mobile && ["Mobile", I.phone, show(ME.mobile), "tel:" + ME.mobile],
  ME.home && ["Home", I.phone, show(ME.home), "tel:" + ME.home]
].filter(Boolean).map(([label, ic, text, href]) => {
  const tag = href ? "a" : "div";
  const attr = href ? `href="${href}"` + (href.startsWith("http") ? ' target="_blank" rel="noopener"' : "") : "";
  return `<li><${tag} ${attr}>${icon(ic)}<span><strong>${label}</strong><small>${text}</small></span></${tag}></li>`;
}).join("");

$("save").onclick = () => {
  const url = (site, u) => u ? `URL:${site}${u}` : "";
  const vcf = [
    "BEGIN:VCARD", "VERSION:3.0",
    `N:;${ME.name};;;`, `FN:${ME.name}`,
    ME.mobile && `TEL;TYPE=CELL:${ME.mobile}`,
    ME.home && `TEL;TYPE=HOME:${ME.home}`,
    ME.email && `EMAIL;TYPE=HOME:${ME.email}`,
    ME.university && `EMAIL;TYPE=WORK:${ME.university}`,
    url("https://instagram.com/", ME.instagram),
    url("https://linkedin.com/in/", ME.linkedin),
    url("https://github.com/", ME.github),
    "END:VCARD"
  ].filter(Boolean).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([vcf], { type: "text/vcard" }));
  a.download = ME.name.replace(/\s+/g, "-") + ".vcf";
  a.click();
};

// Animation
let i = 0;
$("name").setAttribute("aria-label", ME.name);
$("name").innerHTML = ME.name.split(" ").map(word =>
  `<b aria-hidden="true">${[...word].map(c => `<span style="--i:${i++}">${c}</span>`).join("")}</b>`
).join(" ");
document.querySelectorAll("#links li").forEach((li, n) => li.style.setProperty("--i", n));

// Drifting city lights on the banner
const banner = document.querySelector(".banner");
const rand = (a, b) => a + Math.random() * (b - a);
for (let n = 0; n < 16; n++) {
  const dot = banner.appendChild(document.createElement("i"));
  const size = rand(8, 34);
  dot.style.cssText = `width:${size}px;height:${size}px;left:${rand(5, 95)}%;top:${rand(5, 60)}%;--t:${rand(5, 11)}s;--d:${rand(0, 6)}s`;
}

// Gentle 3D tilt for mouse users
const card = document.querySelector(".card");
if (matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) {
  card.onpointermove = e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(1200px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
  };
  card.onpointerleave = () => card.style.transform = "";
}
