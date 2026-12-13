// DOM Elements
const websiteList = document.getElementById("website-list");
const websiteName = document.getElementById("websiteName");
const websiteUrl = document.getElementById("websiteUrl");
const listForm = document.getElementById("listForm");
const errText = document.getElementById("error");

// Website Data
let websites = [];
let isMonitoring = false;

// Create Website Card
function createWebsiteCard(website) {
  const li = document.createElement("li");
  const name = document.createElement("span");
  const url = document.createElement("span");
  const status = document.createElement("span");
  const responseTime = document.createElement("span");
  const deleteBtn = document.createElement("button");
  const checkingBtn = document.createElement("button");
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
  checkingBtn.className = "checking-btn";

  // Content

  name.textContent = website.name;
  url.textContent = website.url;
  responseTime.textContent = "—";
  status.textContent = "Checking";
  deleteBtn.textContent = "Delete";
  deleteBtn.type = "button";
  checkingBtn.textContent = "Check now";
  checkingBtn.type = "button";
  checkingBtn.disabled = website.checking;
  checkingBtn.textContent = website.checking ? "Checking..." : "Check now";
  checkingBtn.style.cursor = website.checking ? "not-allowed" : "pointer";

  if (website.checking === true) {
    status.textContent = "checking";
    status.style.color = "var(--checking)";
    status.classList.add("checking");
  } else if (website.online === true) {
    status.textContent = "online";
    status.classList.add("online");
    status.style.color = "var(--online)";
  } else if (website.online === false) {
    status.textContent = "offline";
    status.style.color = "var(--offline)";
    status.classList.add("offline");
  } else {
    status.textContent = "Not checked";
    status.style.color = "var(--text-muted)";
  }

  if (website.responseTime === null) {
    responseTime.textContent = "-";
  } else {
    responseTime.textContent = `${website.responseTime}ms`;
  }
  // Delete Website
  deleteBtn.addEventListener("click", async () => {
    try {
      const result = await window.pulseDesk.deleteWebsite(website.id);
      if (result.success) {
        websites = websites.filter((item) => item.id !== website.id);
        renderWebsites();
      } else {
        errText.textContent = result.message || "Failed to delete website!";
      }
    } catch (error) {
      console.error(error);
      errText.textContent = "Failed to delete website!";
    }
    websites = websites.filter((item) => item.id !== website.id);

    renderWebsites();
  });

  // checking Website

  // Checking Website
  checkingBtn.addEventListener("click", async () => {
    if (website.checking) return;

    try {
      website.checking = true;
      renderWebsites();

      const result = await window.pulseDesk.checkWebsite(
        website.url,
        website.id,
      );

      website.online = result.online;
      website.responseTime = result.responseTime;
      website.status = result.status;
    } catch (error) {
      console.error("Website check failed:", error);
    } finally {
      website.checking = false;
      renderWebsites();
    }
  });

  // Append Elements
  websiteInfo.append(name, url);
  websiteDetails.append(status, responseTime);

  li.append(websiteInfo, websiteDetails, deleteBtn, checkingBtn);
  return li;
}

async function checkAllWebsites() {
  if (isMonitoring) {
    return;
  }
  isMonitoring = true;
  try {
    for (const website of websites) {
      if (website.checking === true) {
        continue;
      }

      website.checking = true;
      renderWebsites();

      try {
        const result = await window.pulseDesk.checkWebsite(
          website.url,
          website.id,
        );

        website.online = result.online;
        website.status = result.status;
        website.responseTime = result.responseTime;
      } catch (error) {
        console.error(error);
      } finally {
        website.checking = false;
        renderWebsites();
      }
    }
  } finally {
    isMonitoring = false;
  }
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
listForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Url Validation

  const newWebsite = {
    id: crypto.randomUUID(),
    name: websiteName.value.trim(),
    url: websiteUrl.value.trim(),
    online: null,
    responseTime: null,
    checking: false,
    status: null,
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
  } catch (error) {
    errText.textContent = "Invalid URL!";
    return;
  }

  try {
    const result = await window.pulseDesk.addWebsite(newWebsite);
    if (!result.success) {
      errText.textContent = result.message || "Failed to add website!";
      return;
    }
    websites.push(newWebsite);

    listForm.reset();
    renderWebsites();
  } catch (error) {
    errText.textContent = "Failed to save website!";
    console.error(error);
  }
});

async function loadWebsites() {
  try {
    const result = await window.pulseDesk.getWebsites();

    websites = result.map((website) => {
      return {
        ...website,
        checking: false,
        online: website.online === null ? null : website.online === 1,
      };
    });

    renderWebsites();
  } catch (error) {
    errText.textContent = "Failed to load websites!";
    console.error(error);
  }
}

// Initial Render
setInterval(checkAllWebsites, 10000);
loadWebsites();
