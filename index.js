import { Projects } from "./data.js";

// Auto-generates project cards from the Projects array using Oat UI grid and card classes
function renderProjectCards() {
  const projectBox = document.querySelector(".project-box");
  projectBox.innerHTML = "";

  Projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "col-4 card";
    card.setAttribute("data-theme", "dark");

    card.innerHTML = `
      <div class="row items-center">
        <div class="col-5">
          <div class="project-emoji" role="img" aria-label="${project.title}">${project.emoji}</div>
        </div>
        <div class="col-7">
          <h3>${project.title}</h3>
          <p class="text-light">${project.summary}</p>
          ${project.githubLink ? `<a class="button outline small" href="${project.githubLink}" target="_blank" rel="noreferrer">Check it out here</a>` : ""}
        </div>
      </div>
    `;

    projectBox.appendChild(card);
  });
}

renderProjectCards();

let currentProjectId = 1;

const titleEl = document.getElementById("title");
const videoEl = document.getElementById("video");
const videoPlaceholderEl = document.getElementById("videoPlaceholder");
const descriptionEl = document.getElementById("description");
const featuresEl = document.getElementById("features");
const techStackEl = document.getElementById("techStack");
const navButtons = document.querySelectorAll(".project-nav-list button");

function renderList(listEl, items) {
  listEl.replaceChildren(
    ...items.map((text) => {
      const li = document.createElement("li");
      li.innerText = text;
      return li;
    })
  );
}

function viewProject(id, updateUrl = true) {
  if (!id || id < 1 || id > Projects.length) id = 1;
  currentProjectId = id;

  const project = Projects[id - 1];

  navButtons.forEach((button, index) => {
    const isActive = index === id - 1;
    button.classList.toggle("outline", !isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  titleEl.innerText = project.title;
  if (project.video) {
    videoEl.src = `./src/vids/${project.video}`;
    videoEl.hidden = false;
    videoPlaceholderEl.hidden = true;
  } else {
    videoEl.pause();
    videoEl.removeAttribute("src");
    videoEl.load();
    videoEl.hidden = true;
    videoPlaceholderEl.hidden = false;
  }
  descriptionEl.innerText = project.description;
  renderList(featuresEl, project.features);
  renderList(techStackEl, project.techStack);

  if (updateUrl && window.history && window.history.replaceState) {
    const newUrl = `${window.location.pathname}?project=${id}#view-engine`;
    window.history.replaceState({ project: id }, "", newUrl);
  }
}

function shareCurrentProject() {
  const shareUrl = `${window.location.origin}${window.location.pathname}?project=${currentProjectId}#view-engine`;
  const shareBtnText = document.getElementById("shareBtnText");

  const copyToClipboard = (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      return new Promise((resolve, reject) => {
        document.execCommand("copy") ? resolve() : reject();
        textArea.remove();
      });
    }
  };

  copyToClipboard(shareUrl)
    .then(() => {
      if (shareBtnText) shareBtnText.innerText = "Copied!";
      const toastEl = window.ot?.toast("Link copied to clipboard!", "Copied", {
        variant: "success",
        duration: 2000,
      });
      toastEl?.setAttribute("data-theme", "dark");
      toastEl?.closest(".toast-container")?.setAttribute("data-theme", "dark");
      setTimeout(() => {
        if (shareBtnText) shareBtnText.innerText = "Share Project";
      }, 2000);
    })
    .catch((err) => {
      console.error("Failed to copy share link:", err);
      prompt("Copy project share link:", shareUrl);
    });
}

window.viewProject = viewProject;
window.shareCurrentProject = shareCurrentProject;

// Initialize project view from URL parameters if present
const params = new URLSearchParams(window.location.search);
const projectParam = params.get("project");
let initialId = 1;
let hasValidProjectParam = false;
if (projectParam) {
  const parsed = parseInt(projectParam, 10);
  if (!isNaN(parsed) && parsed >= 1 && parsed <= Projects.length) {
    initialId = parsed;
    hasValidProjectParam = true;
  }
}
viewProject(initialId, false);

if (hasValidProjectParam && window.location.hash === "#view-engine") {
  const projectViewer = document.getElementById("view-engine");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => projectViewer.scrollIntoView({ block: "start" }));
  });
}
