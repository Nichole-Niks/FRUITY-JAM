const FLAVORS = [
  { id:"mango", name:"Mango", color:"#F4B929", text:"#3D2200", ink:"#8A5A00",
    about:"Golden and mellow, like a sunny afternoon on a spoon." },
  { id:"strawberry", name:"Strawberry", color:"#DF1427", text:"#fff", ink:"#DF1427",
    about:"Bright, sweet and a little tart. The classic for warm toast." },
  { id:"orange", name:"Orange", color:"#F26F1B", text:"#2B0F00", ink:"#A84300",
    about:"Zesty citrus with a lively bite. Made for slow breakfasts." },
  { id:"blueberry", name:"Blueberry", color:"#4F32C8", text:"#fff", ink:"#4F32C8",
    about:"Deep and juicy. Swirl it into yogurt or stack it on pancakes." }
];

// PAGE: flavor buttons, colours and Facebook buttons (the banner is in banner.js)
const $ = s => document.querySelector(s);
function theme(i) {
  const f = FLAVORS[i], s = document.documentElement.style;
  s.setProperty("--c", f.color); s.setProperty("--t", f.text); s.setProperty("--ink", f.ink);
  document.querySelectorAll("[data-i]").forEach(el => el.setAttribute("aria-pressed", +el.dataset.i === i));
}

FLAVORS.forEach((f, i) => {
  $("#picker").insertAdjacentHTML("beforeend", `<button data-i="${i}"><span><img src="assets/website-images/${f.id}-fruit.png" alt=""></span>${f.name}</button>`);
  $("#arches").insertAdjacentHTML("beforeend", `<button class="arch" data-i="${i}" style="background:${f.color};color:${f.text}">
    <img class="jar" src="assets/website-images/${f.id}-jar.png" alt="${f.name} jam jar"><img class="fruit" src="assets/website-images/${f.id}-fruit.png" alt="">
    <strong>${f.name}</strong><span>${f.about}</span></button>`);
  $("#lineup").insertAdjacentHTML("beforeend", `<img src="assets/website-images/${f.id}-jar.png" alt="${f.name} jam">`);
});
document.querySelectorAll("[data-i]").forEach(el => el.onclick = () => theme(+el.dataset.i));
theme(0);

