// Basic terminal logic (no wallet). Assumes glossary.js loaded first.

const $ = (id) => document.getElementById(id);
const output = $("output");
const input = $("commandInput");
const boot = $("boot-screen");
const terminalWrap = $("terminal");
const popup = $("glossary-popup");
const closeBtn = $("closePopup");
const termTitle = $("term-title");
const termDesc = $("term-desc");
const windowCard = $("windowCard");
const minEl = $("minWin");
const closeEl = $("closeWin");

const airdropPopup = $("airdrop-popup");
const btnShowAirdrop = $("btnShowAirdrop");
const closeAirdrop = $("closeAirdrop");

let isMinimized = false;

// Load saved minimized state
if (localStorage.getItem("zkpass_minimized") === "true") {
  minimizeWindow(true);
} else {
  showBootAndTerminal();
}

function showBootAndTerminal() {
  if (boot) boot.style.display = "block";
  terminalWrap.style.display = "none";
  setTimeout(() => {
    if (boot) boot.style.display = "none";
    terminalWrap.style.display = "flex";
    input.focus();
    print("Welcome to EthOS terminal demo. Type 'help' for commands.");
  }, 1000);
}

// Print helper
function print(text, opts = {}) {
  const el = document.createElement("div");
  if (opts.html) el.innerHTML = text;
  else el.textContent = text;
  output.appendChild(el);
  output.scrollTop = output.scrollHeight;
  return el;
}
function printCmd(cmd) {
  print(`$ ${cmd}`);
}

// Commands
function showHelp() {
  print("Available commands:");
  print(" help — show this help");
  print(" about — explanation of terminal use cases");
  print(" glossary — list glossary terms");
  print(" glossary <TERM> — show specific term (case-insensitive)");
  print(" clear — clear the terminal");
}

function doZK() {
  print(
    " Explore key Ethereum OS and Web3 terms in a sleek, terminal-inspired interface.. EthOS Glossary brings blockchain concepts to your fingertips with a simple, focused experience."
  );
}

function listGlossary() {
  if (!window.glossary) {
    print("Error: glossary not loaded.");
    return;
  }
  print("Glossary:");
  const wrap = document.createElement("div");
  Object.keys(window.glossary).forEach((k) => {
    const btn = document.createElement("button");
    btn.textContent = k;
    btn.style.margin = "6px 6px 6px 0";
    btn.addEventListener("click", () => openPopup(k, window.glossary[k]));
    wrap.appendChild(btn);
  });
  output.appendChild(wrap);
  output.scrollTop = output.scrollHeight;
}

function showTerm(term) {
  if (!window.glossary) {
    print("Error: glossary not loaded.");
    return;
  }
  const exact = window.glossary[term];
  if (exact) {
    openPopup(term, exact);
    return;
  }
  const found = Object.keys(window.glossary).find(
    (k) => k.toLowerCase() === term.toLowerCase()
  );
  if (found) openPopup(found, window.glossary[found]);
  else print(`No glossary entry for "${term}".`);
}

function openPopup(title, desc) {
  termTitle.textContent = title;
  termDesc.textContent = desc;
  popup.classList.remove("hidden");
  popup.setAttribute("aria-hidden", "false");
  closeBtn.focus();
}
function closePopup() {
  popup.classList.add("hidden");
  popup.setAttribute("aria-hidden", "true");
  input.focus();
}

// Input handling
input.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const raw = input.value.trim();
  if (!raw) return;
  printCmd(raw);
  const parts = raw.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ");
  switch (cmd) {
    case "help":
      showHelp();
      break;
    case "about":
      doZK();
      break;
    case "glossary":
      if (!arg) listGlossary();
      else showTerm(arg);
      break;
    case "clear":
      output.innerHTML = "";
      break;
    default:
      print(`Command not found: ${raw}`);
  }
  input.value = "";
});

// Glossary popup events
closeBtn.addEventListener("click", closePopup);
popup.addEventListener("click", (e) => {
  if (e.target === popup) closePopup();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !popup.classList.contains("hidden")) closePopup();
});

// Minimize/maximize with smooth transition
function minimizeWindow(skipAnimation = false) {
  if (isMinimized) return; // already minimized
  isMinimized = true;
  localStorage.setItem("zkpass_minimized", "true");

  if (skipAnimation) {
    windowCard.style.height = "48px";
    windowCard.style.width = "320px";
    windowCard.style.borderRadius = "14px";
    windowCard.style.overflow = "hidden";
    windowCard.querySelector(".window-body").style.display = "none";
    windowCard.classList.add("minimized");
  } else {
    windowCard.style.transition = "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)";
    windowCard.style.height = "48px";
    windowCard.style.width = "320px";
    windowCard.style.borderRadius = "14px";
    setTimeout(() => {
      windowCard.querySelector(".window-body").style.display = "none";
      windowCard.classList.add("minimized");
    }, 500);
  }
  minEl.textContent = "▢"; // maximize icon
}

function maximizeWindow() {
  if (!isMinimized) return; // already maximized
  isMinimized = false;
  localStorage.setItem("zkpass_minimized", "false");

  windowCard.querySelector(".window-body").style.display = "flex";
  windowCard.classList.remove("minimized");
  windowCard.style.transition = "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)";
  windowCard.style.height = "540px";
  windowCard.style.width = "980px";
  windowCard.style.borderRadius = "8px";
  minEl.textContent = "_"; // minimize icon
}

// Minimize button click
minEl.addEventListener("click", () => {
  if (isMinimized) maximizeWindow();
  else minimizeWindow();
});

// Close button hides window
closeEl.addEventListener("click", () => {
  windowCard.style.display = "none";
});

// Reopen window when dock item clicked
document.querySelectorAll("#dock .dock-item").forEach((a) => {
  a.addEventListener("click", () => {
    windowCard.style.display = "flex";
    // Restore maximize if minimized
    if (isMinimized) maximizeWindow();
    // focus input after a short delay (if terminal open)
    setTimeout(() => {
      const cmdInput = document.getElementById("commandInput");
      if (cmdInput) cmdInput.focus();
    }, 150);
  });
});

// Airdrop popup open/close
btnShowAirdrop.addEventListener("click", () => {
  airdropPopup.classList.remove("hidden");
  airdropPopup.setAttribute("aria-hidden", "false");
  closeAirdrop.focus();
});
closeAirdrop.addEventListener("click", () => {
  airdropPopup.classList.add("hidden");
  airdropPopup.setAttribute("aria-hidden", "true");
  input.focus();
});
airdropPopup.addEventListener("click", (e) => {
  if (e.target === airdropPopup) {
    airdropPopup.classList.add("hidden");
    airdropPopup.setAttribute("aria-hidden", "true");
    input.focus();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !airdropPopup.classList.contains("hidden")) {
    airdropPopup.classList.add("hidden");
    airdropPopup.setAttribute("aria-hidden", "true");
    input.focus();
  }
});
