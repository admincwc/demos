"use strict";

const menuButton = document.querySelector(".menu-button");
const navigation = document.getElementById("site-nav");
const mobileWidth = window.matchMedia("(max-width: 780px)");

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

navigation.classList.add("enhanced");
menuButton.hidden = false;
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
mobileWidth.addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll(".quote-form").forEach(form => {
  const submit = form.querySelector("button[type=submit]");
  const feedback = form.querySelector("[role=status]");
  form.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("input", () => {
      feedback.textContent = "";
      field.setCustomValidity(field.value && !field.value.trim() ? "Please enter a value." : "");
    });
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    feedback.textContent = "Demo complete. Your enquiry has not been sent.";
  });
  form.querySelector("fieldset").disabled = false;
  submit.disabled = false;
});

const machineTools = document.querySelector(".machine-tools");
if (machineTools) {
  const search = document.getElementById("machine-search");
  const process = document.getElementById("machine-process");
  const rows = Array.from(document.querySelectorAll("[data-machine]"));
  const machineCount = document.getElementById("machine-count");
  const noResults = document.getElementById("no-machines");
  function updateList() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const row of rows) {
      const sameProcess = process.value === "All processes" || row.cells[0].textContent === process.value;
      const searchable = Array.from(row.cells, cell => cell.textContent.toLowerCase()).join(" ");
      row.hidden = !(sameProcess && searchable.includes(query));
      if (!row.hidden) visible++;
    }
    machineCount.textContent = visible + (visible === 1 ? " equipment listing" : " equipment listings");
    noResults.hidden = visible !== 0;
  }
  machineTools.hidden = false;
  search.addEventListener("input", updateList);
  process.addEventListener("change", updateList);
  updateList();
}

const viewer = document.querySelector(".viewer");
if (viewer && typeof viewer.showModal === "function") {
  const filters = document.querySelector(".filters");
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const photo = document.getElementById("viewer-image");
  let visibleItems = items.slice();
  let current = 0;
  let opener;

  function showPhoto(index) {
    current = (index + visibleItems.length) % visibleItems.length;
    const link = visibleItems[current].querySelector(".zoom");
    photo.src = link.href;
    photo.alt = link.dataset.title;
    document.getElementById("viewer-title").textContent = link.dataset.title;
    document.getElementById("viewer-caption").textContent = link.dataset.caption + ".";
    document.getElementById("viewer-index").textContent = (current + 1) + " of " + visibleItems.length;
  }

  filters.hidden = false;
  filters.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      filters.querySelectorAll("button").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
      items.forEach(item => { item.hidden = category !== "All parts" && item.dataset.category !== category; });
      visibleItems = items.filter(item => !item.hidden);
      document.querySelector(".gallery-count").textContent = visibleItems.length + " parts shown.";
    });
  });
  items.forEach(item => {
    const link = item.querySelector(".zoom");
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(visibleItems.indexOf(item));
      viewer.showModal();
      viewer.querySelector("[data-close]").focus();
    });
  });
  viewer.querySelector("[data-prev]").addEventListener("click", () => showPhoto(current - 1));
  viewer.querySelector("[data-next]").addEventListener("click", () => showPhoto(current + 1));
  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  });
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });
  viewer.addEventListener("close", () => opener?.focus());
}
