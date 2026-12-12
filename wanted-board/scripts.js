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
console.log("Listings:", listings);
// ELEMENTS

const listingsContainer =
  document.getElementById("listings");

const searchInput =
  document.getElementById("search");

const categoryFilter =
  document.getElementById("category-filter");

const typeFilter =
  document.getElementById("type-filter");

const statusFilter =
  document.getElementById("status-filter");

const sortFilter =
  document.getElementById("sort-filter");

const dialog =
  document.getElementById("listing-dialog");

const dialogContent =
  document.getElementById("dialog-content");


// CATEGORIES

function loadCategories() {

  const categories = [
    ...new Set(
      listings.map(item => item.category)
    )
  ].sort();

  categories.forEach(category => {

    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);

  });

}


// STATISTICS

function updateStats() {

  document.getElementById("total-count").textContent =
    listings.length;

  document.getElementById("open-count").textContent =
    listings.filter(item =>
      item.status === "open"
    ).length;

  document.getElementById("fulfilled-count").textContent =
    listings.filter(item =>
      item.status === "fulfilled"
    ).length;

}


// IMAGE HELPER

function createImage(url, title) {

  if (!url) return null;

  try {

    const parsed = new URL(url);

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
  img.className = "listing-image";

  img.onerror = () => {

    const placeholder = document.createElement("div");

    placeholder.className = "image-placeholder";
    placeholder.textContent = "Image unavailable";

    img.replaceWith(placeholder);

  };

  return img;

}


// CREATE LISTING CARD

function createCard(item) {

  const card = document.createElement("article");

  card.className = "listing-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View ${item.title}`);

  // IMAGE

  const image = createImage(item.image, item.title);

  if (image) {

    card.appendChild(image);

  } else {

    const placeholder = document.createElement("div");

    placeholder.className = "image-placeholder";
    placeholder.textContent = "No image available";

    card.appendChild(placeholder);

  }

  // CONTENT

  const content = document.createElement("div");

  content.className = "listing-content";

  // LABELS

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

  // TITLE

  const title = document.createElement("h3");

  title.textContent = item.title;

  // DESCRIPTION

  const description = document.createElement("p");

  description.textContent = item.description;

  // FOOTER

  const footer = document.createElement("div");

  footer.className = "listing-footer";
  footer.textContent = `Posted: ${item.date}`;

  content.append(labels, title, description, footer);

  card.appendChild(content);

  // OPEN DETAILS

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

  const image = createImage(item.image, item.title);

  if (image) {

    image.className = "dialog-image";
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

  body.append(
    labels,
    title,
    category,
    description,
    meta
  );

  dialogContent.appendChild(body);

  dialog.showModal();

}


// CLOSE DETAILS

document.getElementById("close-dialog")
  .addEventListener("click", () => {

    dialog.close();

  });

dialog.addEventListener("click", event => {

  if (event.target === dialog) {
    dialog.close();
  }

});


// RENDER LISTINGS

function renderListings() {

  const search = searchInput.value
    .toLowerCase()
    .trim();

  const category = categoryFilter.value;
  const type = typeFilter.value;
  const status = statusFilter.value;
  const sort = sortFilter.value;

  let filtered = listings.filter(item => {

    const searchableText = [
      item.title,
      item.description,
      item.category
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchableText.includes(search);

    const matchesCategory =
      category === "all" ||
      item.category === category;

    const matchesType =
      type === "all" ||
      item.type === type;

    const matchesStatus =
      status === "all" ||
      item.status === status;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesType &&
      matchesStatus
    );

  });

  // SORTING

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
    `${filtered.length} listing${filtered.length === 1 ? "" : "s"}`;

  document.getElementById("empty-message").hidden =
    filtered.length !== 0;

}


// EVENT LISTENERS

searchInput.addEventListener("input", renderListings);

categoryFilter.addEventListener("change", renderListings);

typeFilter.addEventListener("change", renderListings);

statusFilter.addEventListener("change", renderListings);

sortFilter.addEventListener("change", renderListings);


// INITIALIZE

loadCategories();

updateStats();

renderListings();
