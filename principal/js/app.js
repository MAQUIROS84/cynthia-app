import { tabInicio } from "./tabs/inicio.js";
import { tabImportada } from "./tabs/extra.js";

// Registro central de pestañas: añadir una nueva es solo meterla en este array
const TABS = [tabInicio, tabImportada];

const tg = window.Telegram?.WebApp;
const tabContent = document.getElementById("tab-content");
const tabBar = document.getElementById("tab-bar");
const userBadge = document.getElementById("user-badge");

function initTelegram() {
  if (!tg) {
    userBadge.textContent = "Modo Web";
    return;
  }
  tg.ready();
  tg.expand();

  const user = tg.initDataUnsafe?.user;
  userBadge.textContent = user ? `Hola, ${user.first_name}` : "Telegram OK";
}

function renderTabBar(activeId) {
  tabBar.innerHTML = TABS.map(
    (tab) => `
      <button class="tab-btn ${tab.id === activeId ? "active" : ""}" data-tab="${tab.id}">
        <span class="icon">${tab.icon}</span>
        <span>${tab.label}</span>
      </button>
    `
  ).join("");

  tabBar.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tabId) {
  const tab = TABS.find((t) => t.id === tabId) || TABS[0];
  renderTabBar(tab.id);
  tabContent.innerHTML = tab.render();
  if (typeof tab.onMount === "function") {
    tab.onMount();
  }
}

initTelegram();
switchTab(TABS[0].id);
