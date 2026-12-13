/*
  WANTED BOARD - VERSION 2

  Manage all listings in this file.

  type: wanted | offered
  status: open | fulfilled
  image: public image URL or empty string
*/
console.log("WANTED BOARD SCRIPT LOADED");

const listings = [
  {
    id: 1,
    title: "Looking for a handheld console",
    description: "Looking for an older handheld gaming device in good condition. Cosmetic wear is fine as long as it works.",
    category: "Games",
    type: "wanted",
    status: "open",
    image: "",
    date: "2026-12-10"
  },

  {
    id: 2,
    title: "Desk lamp available",
    description: "Have an extra desk lamp available for someone who needs one.",
    category: "Home",
    type: "offered",
    status: "open",
    image: "",
    date: "2026-12-09"
  },

  {
    id: 3,
    title: "Looking for art supplies",
    description: "Interested in spare sketchbooks, pencils, markers, or other art materials.",
    category: "Art",
    type: "wanted",
    status: "fulfilled",
    image: "",
    date: "2026-12-05"
  },
  {
    id: 4,
    title: "Test Listing",
    description: "Listing to test this feature",
    category: "Test",
    type: "wanted",
    status: "open",
    image: "https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:urtd2vii7l42fny3pnun7sih/bafkreib44wpftzeag6x4hbtsmpiqcoowpts36jn6nyt4ni7pe2k7oxvmqa",
    date: "2026-12-12"
  }
];

/*
  WANTED BOARD - CATEGORY VERSION

  Manage all listings in this array.

  type: wanted | offered
  status: open | fulfilled
  image: public image URL or empty string
*/

const listings = [

  {
    id: 1,
    title: "Looking for a handheld console",
    description: "Looking for an older handheld gaming device in good condition.",
    category: "Games",
    type: "wanted",
    status: "open",
    image: "",
    date: "2026-12-10"
  },

  {
    id: 2,
    title: "Desk lamp available",
    description: "Have an extra desk lamp available for someone who needs one.",
    category: "Home",
    type: "offered",
    status: "open",
    image: "",
    date: "2026-12-09"
  },

  {
    id: 3,
    title: "Looking for art supplies",
    description: "Interested in spare sketchbooks, pencils, markers, or other art materials.",
    category: "Art",
    type: "wanted",
    status: "fulfilled",
    image: "",
    date: "2026-12-05"
  },

  {
    id: 4,
    title: "Old video games",
    description: "Looking for older games to add to a collection.",
    category: "Games",
    type: "wanted",
    status: "open",
    image: "",
    date: "2026-12-12"
  }, 
  {
    id: 5,
    title: "Test Listing",
    description: "Listing to test this feature",
    category: "Test",
    type: "wanted",
    status: "open",
    image: "https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:urtd2vii7l42fny3pnun7sih/bafkreib44wpftzeag6x4hbtsmpiqcoowpts36jn6nyt4ni7pe2k7oxvmqa",
    date: "2026-12-12"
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


// STATISTICS

function updateStats() {

  document.getElementById("total-count").textContent =
    listings.length;

  document.getElementById("open-count").textContent =
    listings.filter(item => item.status === "open").length;

  document.getElementById("fulfilled-count").textContent =
    listings.filter(item => item.status === "fulfilled").length;

}


// CATEGORY DATA

function getCategories() {

  return [...new Set(
    listings.map(item => item.category)
  )].sort((a, b) => a.localeCompare(b));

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

function createCategoryPreview(categoryListings) {

  const preview = document.createElement("div");

  preview.className = "category-preview";

  // Only show the first four listings that have images.
  const images = categoryListings
    .filter(item => item.image)
    .slice(0, 4);

  if (images.length === 0) {

    const placeholder = document.createElement("div");

    placeholder.className = "category-preview-placeholder";
    placeholder.textContent = "No images yet";

    placeholder.style.gridColumn = "1 / -1";
    placeholder.style.gridRow = "1 / -1";

    preview.appendChild(placeholder);

    return preview;

  }

  images.forEach(item => {

    const img = createImage(
      item.image,
      item.title,
      "category-preview-image"
    );

    if (img) {
      preview.appendChild(img);
    }

  });

  return preview;

}


// CREATE CATEGORY CARD

function createCategoryCard(category) {

  const categoryListings = listings.filter(
    item => item.category === category
  );

  const card = document.createElement("article");

  card.className = "category-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Browse ${category}`);

  // Preview images

  card.appendChild(
    createCategoryPreview(categoryListings)
  );

  // Information

  const info = document.createElement("div");

  info.className = "category-info";

  const title = document.createElement("h3");
  title.textContent = category;

  const description = document.createElement("p");

  const openCount = categoryListings.filter(
    item => item.status === "open"
  ).length;

  description.textContent =
    `${openCount} open listing${openCount === 1 ? "" : "s"}`;

  const bottom = document.createElement("div");

  bottom.className = "category-info-bottom";

  const count = document.createElement("span");

  count.className = "category-count";
  count.textContent =
    `${categoryListings.length} total listing${categoryListings.length === 1 ? "" : "s"}`;

  const arrow = document.createElement("span");

  arrow.className = "category-arrow";
  arrow.textContent = "→";

  bottom.append(count, arrow);

  info.append(title, description, bottom);

  card.appendChild(info);

  // Open category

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


// RENDER CATEGORY OVERVIEW

function renderCategories() {

  const search = searchInput.value
    .toLowerCase()
    .trim();

  const categories = getCategories().filter(category => {

    const categoryListings = listings.filter(
      item => item.category === category
    );

    const matchesCategory =
      category.toLowerCase().includes(search);

    const matchesListing = categoryListings.some(item =>
      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(search)
    );

    return matchesCategory || matchesListing;

  });

  categoryContainer.replaceChildren();

  categories.forEach(category => {

    categoryContainer.appendChild(
      createCategoryCard(category)
    );

  });

  document.getElementById("category-count").textContent =
    `${categories.length} categor${categories.length === 1 ? "y" : "ies"}`;

  document.getElementById("category-empty").hidden =
    categories.length !== 0;

}


// OPEN A CATEGORY

function openCategory(category) {

  activeCategory = category;

  categoryView.hidden = true;
  listingView.hidden = false;

  document.getElementById("active-category-title")
    .textContent = category;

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


// RETURN TO CATEGORIES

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


// CREATE LISTING CARD

function createCard(item) {

  const card = document.createElement("article");

  card.className = "listing-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View ${item.title}`);

  const image = createImage(item.image, item.title);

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

  card.addEventListener("click", () => {
    openDetails(item);
  });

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


// LISTING DETAILS

function openDetails(item) {

  dialogContent.replaceChildren();

  const image = createImage(
    item.image,
    item.title,
    "dialog-image"
  );

  if (image) {
    image.loading = "eager";
    dialogContent.appendChild(image);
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
  meta.textContent = `Posted on ${item.date}`;

  body.append(labels, title, category, description, meta);

  dialogContent.appendChild(body);

  dialog.showModal();

}


// RENDER CATEGORY LISTINGS

function renderListings() {

  const search = listingSearch.value
    .toLowerCase()
    .trim();

  const type = typeFilter.value;
  const status = statusFilter.value;
  const sort = sortFilter.value;

  let filtered = listings.filter(item => {

    const matchesCategory =
      item.category === activeCategory;

    const searchableText =
      `${item.title} ${item.description} ${item.category}`
        .toLowerCase();

    const matchesSearch =
      searchableText.includes(search);

    const matchesType =
      type === "all" || item.type === type;

    const matchesStatus =
      status === "all" || item.status === status;

    return (
      matchesCategory &&
      matchesSearch &&
      matchesType &&
      matchesStatus
    );

  });

  // SORT

  if (sort === "newest") {

    filtered.sort((a, b) =>
      b.date.localeCompare(a.date)
    );

  }

  if (sort === "oldest") {

    filtered.sort((a, b) =>
      a.date.localeCompare(b.date)
    );

  }

  if (sort === "alphabetical") {

    filtered.sort((a, b) =>
      a.title.localeCompare(b.title)
    );

  }

  // DISPLAY

  listingsContainer.replaceChildren();

  filtered.forEach(item => {

    listingsContainer.appendChild(
      createCard(item)
    );

  });

  document.getElementById("results-count").textContent =
    `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;

  document.getElementById("active-category-count")
    .textContent =
      `${listings.filter(item =>
        item.category === activeCategory
      ).length} total listings in this category`;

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

