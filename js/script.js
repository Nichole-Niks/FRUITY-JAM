// PAGE: flavor buttons, colours and Facebook buttons (the banner is in banner.js)
const $ = (s) => document.querySelector(s);
function theme(i) {
  const f = FLAVORS[i],
    s = document.documentElement.style;
  s.setProperty("--c", f.color);
  s.setProperty("--t", f.text);
  s.setProperty("--ink", f.ink);
  document
    .querySelectorAll("[data-i]")
    .forEach((el) =>
      el.setAttribute(
        "aria-pressed",
        +el.dataset.i === i
      )
    );
}

FLAVORS.forEach((f, i) => {
  $("#picker").insertAdjacentHTML(
    "beforeend",
    `<button data-i="${i}"><span><img src="assets/website-images/${f.id}-fruit.png" alt=""></span>${f.name}</button>`
  );
  $("#arches").insertAdjacentHTML(
    "beforeend",
    `<button class="arch" data-i="${i}" style="background:${f.color};color:${f.text}">
    <img class="jar" src="assets/website-images/${f.id}-jar.png" alt="${f.name} jam jar"><img class="fruit" src="assets/website-images/${f.id}-fruit.png" alt="">
    <strong>${f.name}</strong><span>${f.about}</span></button>`
  );
  $("#lineup").insertAdjacentHTML(
    "beforeend",
    `<img src="assets/website-images/${f.id}-jar.png" alt="${f.name} jam">`
  );
});
document
  .querySelectorAll("[data-i]")
  .forEach(
    (el) =>
      (el.onclick = () => theme(+el.dataset.i))
  );
document.querySelectorAll(".fb").forEach((a) => {
  a.href = FACEBOOK_URL;
  a.target = "_blank";
  a.rel = "noopener";
});
theme(0);

// Reminds you if the Facebook link is still the placeholder
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (
    a &&
    a.href.includes("YOUR_FACEBOOK_PAGE_URL")
  ) {
    e.preventDefault();
    alert(
      "Add your Facebook page link in js/config.js"
    );
  }
});
