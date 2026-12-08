// DOM Elements
const websiteList = document.getElementById("website-list");
const websiteName = document.getElementById("websiteName");
const websiteUrl = document.getElementById("websiteUrl");
const listForm = document.getElementById("listForm");
const errText = document.getElementById("error");

// Website Data
let websites = [];

// Create Website Card
function createWebsiteCard(website) {
  const li = document.createElement("li");
  const name = document.createElement("span");
  const url = document.createElement("span");
  const status = document.createElement("span");
  const responseTime = document.createElement("span");
  const deleteBtn = document.createElement("button");
  const websiteInfo = document.createElement("div");
  const websiteDetails = document.createElement("div");

  websiteInfo.className = "website-info";
  websiteDetails.className = "website-details";

  // CSS Classes
  li.className = "website-card";
  name.className = "website-name";
  url.className = "website-url";
  status.className = "website-status";
  responseTime.className = "response-time";
  deleteBtn.className = "delete-btn";

  // Content
  name.textContent = website.name;
  url.textContent = website.url;
  status.textContent = "Checking";
  responseTime.textContent = "—";
  deleteBtn.textContent = "Delete";
  deleteBtn.type = "button";

  // Delete Website
  deleteBtn.addEventListener("click", () => {
    websites = websites.filter((item) => item.id !== website.id);

    renderWebsites();
  });

  // Append Elements
  websiteInfo.append(name, url);
  websiteDetails.append(status, responseTime);

  li.append(websiteInfo, websiteDetails, deleteBtn);
  return li;
}

// Render Websites
function renderWebsites() {
  websiteList.replaceChildren();

  websites.forEach((website) => {
    const card = createWebsiteCard(website);
    websiteList.appendChild(card);
  });
}

// Add Website
listForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Url Validation

  const newWebsite = {
    id: crypto.randomUUID(),
    name: websiteName.value.trim(),
    url: websiteUrl.value.trim(),
  };

  // Validation
  if (!newWebsite.name || !newWebsite.url) {
    errText.textContent = "Fields cannot be empty!";
    return;
  }

  errText.textContent = "";
  try {
    const url = new URL(websiteUrl.value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      errText.textContent = "Invalid protocol!";
      websiteUrl.style.borderColor = "var(--offline)";
      return;
    } else {
      websiteUrl.style.borderColor = "var(--border)";
    }
    url.hash = "";
    newWebsite.url = url.href;
    const isDuplicate = websites.some(
      (record) => record.url === newWebsite.url,
    );

    if (isDuplicate) {
      errText.textContent = "Duplicates are not allowed!";
      websiteUrl.style.borderColor = "var(--offline)";

      return;
    } else {
      websiteUrl.style.borderColor = "var(--border)";
    }
    console.log(url);
  } catch (error) {
    errText.textContent = "Invalid URL!";
    return;
  }

  websites.push(newWebsite);

  listForm.reset();
  renderWebsites();
});

// Initial Render
renderWebsites();
