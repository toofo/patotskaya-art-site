const email = "y.pototskaya@gmail.com";
const collections = [
  {
    id: "planant",
    title: "Planant",
    subtitle: "A breath suspended in mist",
    description: "Branching forms, light and colour drift through a dreamlike fog. These paintings hold the tender, weightless feeling of love just as it begins to surface.",
    cover: "thrill-in-the-fog.webp",
    works: [
      { title: "Thrill in the Fog", image: "thrill-in-the-fog.webp", details: "Oil on canvas · 100 × 100 cm" },
      { title: "Lilac Bush", image: "lilac-bush.webp", details: "Original painting" },
      { title: "Artwork 03", image: "planant-03.webp", details: "Original painting" },
      { title: "Artwork 04", image: "planant-04.webp", details: "Original painting" },
      { title: "Artwork 05", image: "planant-05.webp", details: "Original painting" },
      { title: "Artwork 06", image: "planant-06.webp", details: "Original painting" }
    ]
  },
  {
    id: "prana",
    title: "PRANA",
    subtitle: "The breath within the landscape",
    description: "A series of imagined landscapes where colour carries a living pulse. The paintings move between atmosphere and organic form, inviting a quiet inward attention.",
    cover: "prana-01.webp",
    works: [
      { title: "Artwork 01", image: "prana-01.webp", details: "Original painting" },
      { title: "Artwork 02", image: "prana-02.webp", details: "Original painting" },
      { title: "Artwork 03", image: "prana-03.webp", details: "Original painting" },
      { title: "Artwork 04", image: "prana-04.jpg", details: "Original painting" }
    ]
  },
  {
    id: "horizon-obsession",
    title: "Horizon Obsession",
    subtitle: "The horizon as a threshold",
    description: "Land and sky, the material and the spiritual, the hidden and the visible meet along a shifting horizon. Each painting explores the fragile balance between opposing forces.",
    cover: "horizon-obsession-part-8.webp",
    works: [
      { title: "Horizon Obsession · Part 6", image: "horizon-obsession-part-6.webp", details: "Oil on canvas · size on request" },
      { title: "Horizon Obsession · Part 7 (Shiva Rising)", image: "horizon-obsession-part-7.webp", details: "Oil on canvas · size on request" },
      { title: "Horizon Obsession · Part 8", image: "horizon-obsession-part-8.webp", details: "Oil on canvas · 140 × 100 cm" },
      { title: "Heavy Sky · Etude 2", image: "heavy-sky-etude.webp", details: "Original painting" },
      { title: "Artwork 5", image: "horizon-obsession-05.webp", details: "Original painting" },
      { title: "Artwork 9", image: "011-2.webp", details: "Original painting" },
      { title: "Artwork 10", image: "20240930_212053(1).webp", details: "Original painting" },
      { title: "Artwork 11", image: "horizon-obsession-03.webp", details: "Original painting" },
      { title: "Artwork 12", image: "horizon-obsession-04.webp", details: "Original painting" }
    ]
  },
  {
    id: "espaces-connexions",
    title: "/ESPACES/CONNEXIONS/",
    subtitle: "Organic forms as conduits",
    description: "Rootlike and floral motifs become characters, carrying energy between colour fields. A movement of feeling passes through each imagined space.",
    cover: "espaces-connexions-02.webp",
    works: [
      { title: "/Espaces/Connexions/ · Part 1", image: "espaces-connexions-02.webp", details: "Oil on canvas · 80 × 80 cm" },
      { title: "/Espaces/Connexions/ · Part 2", image: "espaces-connexions-03.webp", details: "Oil on canvas · 80 × 80 cm" },
      { title: "Artwork 03", image: "espaces-connexions-01.webp", details: "Original painting" },
      { title: "Artwork 04", image: "espaces-connexions-04.webp", details: "Original painting" },
      { title: "Artwork 05", image: "espaces-connexions-05.webp", details: "Original painting" }
    ]
  },
  {
    id: "there",
    title: "There",
    subtitle: "Presence, distance, connection",
    description: "An intimate group of works that gives shape to the felt distance between places, forms and states of mind.",
    cover: "there-part-3.webp",
    works: [
      { title: "There · Part 3", image: "there-part-3.webp", details: "Original painting" },
      { title: "There · Parts 3–4", image: "there-parts-3-4.webp", details: "Original paintings" },
      { title: "Artwork 03", image: "there-01.webp", details: "Original painting" }
    ]
  },
  {
    id: "embodiment",
    title: "Embodiment",
    subtitle: "Forms made present",
    description: "Colour and texture give abstract forms a vivid, almost physical presence. These works hold a tension between the familiar body and an imagined landscape.",
    cover: "leviathan.webp",
    works: [
      { title: "Leviathan", image: "leviathan.webp", details: "Original painting" },
      { title: "Luna", image: "luna.webp", details: "Original painting" },
      { title: "Mars", image: "mars.webp", details: "Original painting" }
    ]
  }
];

const links = document.getElementById("collection-links");
const sections = document.getElementById("collection-sections");
const dialog = document.getElementById("art-dialog");
const dialogImage = document.getElementById("dialog-art-image");

function artworkCard(work, collection, featured = false) {
  const card = document.createElement("article");
  card.className = "art-card" + (featured ? " art-card-featured" : "");
  const alt = work.title + ", a painting from " + collection.title;
  const subject = encodeURIComponent("Enquiry about " + work.title + " — " + collection.title);
  card.innerHTML = '<button class="art-open" aria-label="View ' + alt + '"><img src="' + work.image + '" alt="' + alt + '" loading="lazy"><span class="view-mark">View ↗</span></button>' +
    '<div class="art-card-copy"><div><h3>' + work.title + '</h3><p>' + work.details + '</p></div><a class="enquire-link" href="mailto:' + email + '?subject=' + subject + '">Enquire ↗</a></div>' +
    '<p class="availability">Price and availability on request</p>';
  card.querySelector(".art-open").addEventListener("click", () => {
    dialogImage.src = work.image;
    dialogImage.alt = alt;
    document.getElementById("dialog-collection").textContent = collection.title;
    document.getElementById("dialog-title").textContent = work.title;
    document.getElementById("dialog-meta").textContent = work.details;
    document.getElementById("dialog-enquire").href = "mailto:" + email + "?subject=" + subject;
    dialog.showModal();
  });
  return card;
}

collections.forEach((collection, index) => {
  const link = document.createElement("a");
  link.href = "#collection-" + collection.id;
  link.className = "collection-link";
  link.innerHTML = '<span class="collection-number">0' + (index + 1) + '</span><span>' + collection.title + '</span><span class="arrow">↗</span>';
  links.append(link);

  const section = document.createElement("section");
  section.className = "collection-section";
  section.id = "collection-" + collection.id;
  section.innerHTML = '<div class="collection-intro"><div><p class="eyebrow">Collection 0' + (index + 1) + ' · ' + collection.works.length + ' works</p><h2>' + collection.title + '</h2><p class="collection-subtitle">' + collection.subtitle + '</p></div><p class="collection-description">' + collection.description + '</p></div><div class="collection-featured"></div><div class="art-grid"></div>';

  const featuredWork = collection.works.find(work => work.image === collection.cover) || collection.works[0];
  const featuredSlot = section.querySelector(".collection-featured");
  const grid = section.querySelector(".art-grid");
  featuredSlot.append(artworkCard(featuredWork, collection, true));
  collection.works.filter(work => work !== featuredWork).forEach(work => grid.append(artworkCard(work, collection)));
  sections.append(section);
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.getElementById("year").textContent = new Date().getFullYear();

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("is-open");
}));
