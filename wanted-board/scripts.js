
/*
  WANTED BOARD
  Add, edit, or remove listings in the array below.

  type: wanted or offered
  status: open or fulfilled
  image: paste an image URL, or leave empty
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
    description: "Interested in spare sketchbooks, pencils, or other art materials.",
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

// Get page elements
const listingsContainer = document.getElementById("listings");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const typeFilter = document.getElementById("type-filter");
const statusFilter = document.getElementById("status-filter");

// Create category filters automatically
function loadCategories() {
  const categories = [
    ...new Set(listings.map(item => item.category))
  ].sort();

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

// Update statistics
function updateStats() {
  document.getElementById("total-count").textContent =
    listings.length;

  document.getElementById("open-count").textContent =
    listings.filter(item => item.status === "open").length;

  document.getElementById("fulfilled-count").textContent =
    listings.filter(item => item.status === "fulfilled").length;
}

// Create a listing card
function createCard(item) {
  const card = document.createElement("article");
  card.className = "listing-card";

  // Image
  if (item.image) {
    const img = document.createElement("img");
    img.className = "listing-image";
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";

    img.onerror = () => {
      const placeholder = document.createElement("div");
      placeholder.className = "image-placeholder";
      placeholder.textContent = "Image unavailable";
      img.replaceWith(placeholder);
    };

    card.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "image-placeholder";
    placeholder.textContent = "No image provided";
    card.appendChild(placeholder);
  }

  const content = document.createElement("div");
  content.className = "listing-content";

  // Labels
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

  // Title
  const title = document.createElement("h3");
  title.textContent = item.title;

  // Description
  const description = document.createElement("p");
  description.textContent = item.description;

  // Date
  const footer = document.createElement("div");
  footer.className = "listing-footer";
  footer.textContent = `Posted: ${item.date}`;

  content.append(labels, title, description, footer);
  card.appendChild(content);

  return card;
}

// Filter and display listings
function renderListings() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const type = typeFilter.value;
  const status = statusFilter.value;

  const filtered = listings.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || item.category === category;

    const matchesType =
      type === "all" || item.type === type;

    const matchesStatus =
      status === "all" || item.status === status;

    return matchesSearch &&
      matchesCategory &&
      matchesType &&
      matchesStatus;
  });

  listingsContainer.replaceChildren();

  filtered.forEach(item => {
    listingsContainer.appendChild(createCard(item));
  });

  document.getElementById("results-count").textContent =
    `${filtered.length} listing${filtered.length === 1 ? "" : "s"}`;

  document.getElementById("empty-message").hidden =
    filtered.length !== 0;
}

// Listen for filter changes
searchInput.addEventListener("input", renderListings);
categoryFilter.addEventListener("change", renderListings);
typeFilter.addEventListener("change", renderListings);
statusFilter.addEventListener("change", renderListings);

// Start the board
loadCategories();
updateStats();
renderListings();
