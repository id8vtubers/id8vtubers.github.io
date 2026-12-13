
/*
  WANTED BOARD V4
  Organize listings inside categories.

  type: wanted | offered
  status: open | fulfilled
  images: array of image URLs
*/

const categories = [

  {
    id: "games",
    name: "Games",

    listings: [
      {
        title: "Looking for a handheld console",
        description: "Looking for an older handheld gaming device in good condition.",

        type: "wanted",
        status: "open",
        date: "2026-12-12",

        images: [
          "assets/console-1.jpg",
          "assets/console-2.jpg"
        ]
      },

      {
        title: "Old games available",
        description: "Some older games available for someone who wants them.",

        type: "offered",
        status: "open",
        date: "2026-12-11",

        images: [
          "assets/games-1.jpg"
        ]
      }
    ]
  },

  {
    id: "home",
    name: "Home",

    listings: [
      {
        title: "Desk lamp available",
        description: "Extra desk lamp in good condition.",

        type: "offered",
        status: "open",
        date: "2026-12-10",

        images: [
          "assets/lamp.jpg"
        ]
      }
    ]
  },

  {
    id: "art",
    name: "Art",

    listings: [
      {
        title: "Looking for art supplies",
        description: "Interested in spare sketchbooks, pencils, markers, or other art materials.",

        type: "wanted",
        status: "fulfilled",
        date: "2026-12-05",

        images: []
      }
    ]
  },

  {
    id: "vtuber",
    name: "Vtuber",

    listings: [
      {
        title: "Pipkin Pippa",
        description: "This rabbit needs to get it.",

        type: "wanted",
        status: "open",
        date: "2026-12-05",

        images: [
          "https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:vpnk2jcvw56t4jr4xbfeih5y/bafkreicktgiglb72ddcaizbnd2gk7g7kwei574jgldlxql3exbgzaaovwu"
        ]
      }
    ]
  }

];


// ELEMENTS

const categoryView = document.getElementById("category-view");
const listingView = document.getElementById("listing-view");

const categoryContainer = document.getElementById("categories");
const listingsContainer = document.getElementById("listings");

const searchInput = document.getElementById("search");
const listingSearch = document.getElementById("listing-search");

const typeFilter = document.getElementById("type-filter");
const statusFilter = document.getElementById("status-filter");
const sortFilter = document.getElementById("sort-filter");

const dialog = document.getElementById("listing-dialog");
const dialogContent = document.getElementById("dialog-content");

let activeCategory = null;


// RANDOM PREVIEW SELECTION
// Generated once so previews don't change while searching.

const categoryPreviews = new Map();

function shuffle(items) {

  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];

  }

  return result;

}

categories.forEach(category => {

  categoryPreviews.set(
    category.id,
    shuffle(category.listings).slice(0, 4)
  );

});


// ALL LISTINGS HELPER

function getAllListings() {

  return categories.flatMap(category =>

    category.listings.map(item => ({
      ...item,
      category: category.name,
      categoryId: category.id
    }))

  );

}


// STATISTICS

function updateStats() {

  const allListings = getAllListings();

  document.getElementById("total-count").textContent =
    allListings.length;

  document.getElementById("open-count").textContent =
    allListings.filter(item => item.status === "open").length;

  document.getElementById("fulfilled-count").textContent =
    allListings.filter(item => item.status === "fulfilled").length;

}


// IMAGE HELPER

function createImage(url, title, className = "listing-image") {

  if (!url) return null;

  try {

    const parsed = new URL(url, document.baseURI);

    if (!["https:", "http:"].includes(parsed.protocol)) {
      return null;
    }

  } catch {
    return null;
  }

  const img = document.createElement("img");

  img.src = url;
  img.alt = title;
  img.loading = "lazy";
  img.className = className;

  img.onerror = () => {

    const placeholder = document.createElement("div");

    placeholder.className = "image-placeholder";
    placeholder.textContent = "Image unavailable";

    img.replaceWith(placeholder);

  };

  return img;

}


// CATEGORY PREVIEW

function createCategoryPreview(category) {

  const preview = document.createElement("div");

  preview.className = "category-preview";

  const selected = categoryPreviews.get(category.id) || [];

  preview.dataset.count = selected.length;

  if (selected.length === 0) {

    const placeholder = document.createElement("div");

    placeholder.className = "category-preview-placeholder";
    placeholder.textContent = "No listings yet";

    preview.appendChild(placeholder);

    return preview;

  }

  selected.forEach(item => {

    const tile = document.createElement("div");

    tile.className = "category-preview-tile";

    const firstImage = item.images?.[0];

    if (firstImage) {

      const img = createImage(
        firstImage,
        item.title,
        "category-preview-image"
      );

      if (img) {
        tile.appendChild(img);
      } else {
        tile.textContent = "No image";
      }

    } else {

      tile.textContent = "No image";

    }

    preview.appendChild(tile);

  });

  return preview;

}


// CATEGORY CARD

function createCategoryCard(category) {

  const items = category.listings;

  const card = document.createElement("article");

  card.className = "category-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Browse ${category.name}`);

  card.appendChild(createCategoryPreview(category));

  const info = document.createElement("div");

  info.className = "category-info";

  const title = document.createElement("h3");
  title.textContent = category.name;

  const openCount = items.filter(
    item => item.status === "open"
  ).length;

  const description = document.createElement("p");

  description.textContent =
    `${openCount} open listing${openCount === 1 ? "" : "s"}`;

  const bottom = document.createElement("div");

  bottom.className = "category-info-bottom";

  const count = document.createElement("span");

  count.className = "category-count";

  count.textContent =
    `${items.length} total listing${items.length === 1 ? "" : "s"}`;

  const arrow = document.createElement("span");

  arrow.className = "category-arrow";
  arrow.textContent = "→";

  bottom.append(count, arrow);

  info.append(title, description, bottom);

  card.appendChild(info);

  card.addEventListener("click", () => {
    openCategory(category);
  });

  card.addEventListener("keydown", event => {

    if (
      event.target === card &&
      (event.key === "Enter" || event.key === " ")
    ) {

      event.preventDefault();
      openCategory(category);

    }

  });

  return card;

}


// CATEGORY OVERVIEW

function renderCategories() {

  const search = searchInput.value.toLowerCase().trim();

  const filtered = categories.filter(category => {

    const categoryMatches =
      category.name.toLowerCase().includes(search);

    const listingMatches = category.listings.some(item =>

      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(search)

    );

    return categoryMatches || listingMatches;

  });

  categoryContainer.replaceChildren();

  filtered.forEach(category => {

    categoryContainer.appendChild(
      createCategoryCard(category)
    );

  });

  document.getElementById("category-count").textContent =
    `${filtered.length} categor${filtered.length === 1 ? "y" : "ies"}`;

  document.getElementById("category-empty").hidden =
    filtered.length !== 0;

}


// OPEN CATEGORY

function openCategory(category) {

  activeCategory = category;

  categoryView.hidden = true;
  listingView.hidden = false;

  document.getElementById("active-category-title")
    .textContent = category.name;

  listingSearch.value = "";
  typeFilter.value = "all";
  statusFilter.value = "all";
  sortFilter.value = "newest";

  renderListings();

  window.scrollTo({
    top: document.querySelector(".board").offsetTop,
    behavior: "smooth"
  });

}


// BACK TO CATEGORIES

function showCategories() {

  activeCategory = null;

  listingView.hidden = true;
  categoryView.hidden = false;

  searchInput.value = "";

  renderCategories();

  window.scrollTo({
    top: document.querySelector(".board").offsetTop,
    behavior: "smooth"
  });

}


// LISTING CARD

function createCard(item) {

  const card = document.createElement("article");

  card.className = "listing-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View ${item.title}`);

  const firstImage = item.images?.[0];

  const image = createImage(firstImage, item.title);

  if (image) {

    card.appendChild(image);

  } else {

    const placeholder = document.createElement("div");

    placeholder.className = "image-placeholder";
    placeholder.textContent = "No image available";

    card.appendChild(placeholder);

  }

  const content = document.createElement("div");

  content.className = "listing-content";

  const labels = document.createElement("div");

  labels.className = "listing-labels";

  const type = document.createElement("span");

  type.className = `pill ${item.type}`;
  type.textContent = item.type.toUpperCase();

  const status = document.createElement("span");

  status.className = `pill ${item.status}`;
  status.textContent = item.status.toUpperCase();

  const category = document.createElement("span");

  category.className = "listing-category";
  category.textContent = item.category;

  labels.append(type, status, category);

  const title = document.createElement("h3");
  title.textContent = item.title;

  const description = document.createElement("p");
  description.textContent = item.description;

  const footer = document.createElement("div");

  footer.className = "listing-footer";
  footer.textContent = `Posted: ${item.date}`;

  content.append(labels, title, description, footer);

  card.appendChild(content);

  card.addEventListener("click", () => openDetails(item));

  card.addEventListener("keydown", event => {

    if (
      event.target === card &&
      (event.key === "Enter" || event.key === " ")
    ) {

      event.preventDefault();
      openDetails(item);

    }

  });

  return card;

}


// LISTING DETAILS AND IMAGE GALLERY

function openDetails(item) {

  dialogContent.replaceChildren();

  const images = item.images || [];

  if (images.length > 0) {

    const gallery = document.createElement("div");

    gallery.className = "dialog-gallery";

    images.forEach((url, index) => {

      const img = createImage(
        url,
        `${item.title} - image ${index + 1}`,
        "dialog-image"
      );

      if (img) {
        gallery.appendChild(img);
      }

    });

    dialogContent.appendChild(gallery);

  }

  const body = document.createElement("div");

  body.className = "dialog-body";

  const labels = document.createElement("div");

  labels.className = "listing-labels";

  const type = document.createElement("span");

  type.className = `pill ${item.type}`;
  type.textContent = item.type.toUpperCase();

  const status = document.createElement("span");

  status.className = `pill ${item.status}`;
  status.textContent = item.status.toUpperCase();

  labels.append(type, status);

  const title = document.createElement("h2");
  title.textContent = item.title;

  const category = document.createElement("p");

  category.className = "listing-category";
  category.textContent = `Category: ${item.category}`;

  const description = document.createElement("p");

  description.className = "dialog-description";
  description.textContent = item.description;

  const meta = document.createElement("div");

  meta.className = "dialog-meta";

  meta.textContent =
    `Posted on ${item.date} · ${images.length} image${images.length === 1 ? "" : "s"}`;

  body.append(labels, title, category, description, meta);

  dialogContent.appendChild(body);

  dialog.showModal();

}


// RENDER LISTINGS

function renderListings() {

  if (!activeCategory) return;

  const search = listingSearch.value.toLowerCase().trim();

  const type = typeFilter.value;
  const status = statusFilter.value;
  const sort = sortFilter.value;

  let filtered = activeCategory.listings
    .map(item => ({
      ...item,
      category: activeCategory.name,
      categoryId: activeCategory.id
    }))
    .filter(item => {

      const searchableText =
        `${item.title} ${item.description}`.toLowerCase();

      return (
        searchableText.includes(search) &&
        (type === "all" || item.type === type) &&
        (status === "all" || item.status === status)
      );

    });

  if (sort === "newest") {
    filtered.sort((a, b) => b.date.localeCompare(a.date));
  }

  if (sort === "oldest") {
    filtered.sort((a, b) => a.date.localeCompare(b.date));
  }

  if (sort === "alphabetical") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  listingsContainer.replaceChildren();

  filtered.forEach(item => {
    listingsContainer.appendChild(createCard(item));
  });

  document.getElementById("results-count").textContent =
    `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;

  document.getElementById("active-category-count")
    .textContent =
      `${activeCategory.listings.length} total listings in this category`;

  document.getElementById("empty-message").hidden =
    filtered.length !== 0;

}


// EVENT LISTENERS

searchInput.addEventListener("input", renderCategories);

listingSearch.addEventListener("input", renderListings);

typeFilter.addEventListener("change", renderListings);

statusFilter.addEventListener("change", renderListings);

sortFilter.addEventListener("change", renderListings);

document.getElementById("back-categories")
  .addEventListener("click", showCategories);

document.getElementById("close-dialog")
  .addEventListener("click", () => dialog.close());

dialog.addEventListener("click", event => {

  if (event.target === dialog) {
    dialog.close();
  }

});


// INITIALIZE

updateStats();
renderCategories();
