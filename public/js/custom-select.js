import { setIconUrl as setAssetIconUrl } from "./set-icons.js";

const labeledSelects = new WeakSet();

function prepareCustomSelect(select) {
  select.classList.add("native-flag-select");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  if (labeledSelects.has(select)) return;
  labeledSelects.add(select);
  for (const label of select.labels || []) {
    label.addEventListener("click", (event) => {
      if (event.target.closest(".platform-logo-select, input, select, textarea, button, a")) return;
      const button = select.nextElementSibling?.querySelector(".platform-logo-button");
      if (!button || select.disabled) return;
      event.preventDefault();
      event.stopPropagation();
      button.focus();
      button.click();
    });
  }
}

export function syncFlagSelect(select, languages) {
  if (!select) return;
  prepareCustomSelect(select);
  let control = select.nextElementSibling;
  if (!control?.classList?.contains("platform-logo-select")) {
    control = document.createElement("div");
    control.className = "platform-logo-select flag-logo-select";
    select.insertAdjacentElement("afterend", control);
  }

  const options = [...select.options]
    .filter((option) => !option.disabled && !option.hidden)
    .map((option) => ({
      value: option.value,
      label: option.textContent.trim(),
      selected: option.selected,
    }));
  const selected = options.find((option) => option.selected) || options[0] || { value: "", label: "" };

  control.innerHTML = `
    <button class="platform-logo-button" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="${escapeHtml(selected.label)}">
      ${choiceMarkup(selected, languages)}
    </button>
    <div class="platform-logo-menu" role="listbox">
      ${options.map((option) => `
        <button class="platform-logo-option ${option.selected ? "is-selected" : ""}" type="button" role="option" aria-selected="${option.selected ? "true" : "false"}" data-value="${escapeHtml(option.value)}">
          ${choiceMarkup(option, languages)}
        </button>
      `).join("")}
    </div>
  `;

  const button = control.querySelector(".platform-logo-button");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const shouldOpen = !control.classList.contains("is-open");
    closeFlagSelects(control);
    control.classList.toggle("is-open", shouldOpen);
    button.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  });

  control.querySelectorAll(".platform-logo-option").forEach((option) => {
    option.addEventListener("click", (event) => {
      event.stopPropagation();
      select.value = option.dataset.value || "";
      closeFlagSelects();
      select.dispatchEvent(new Event("change", { bubbles: true }));
      requestAnimationFrame(() => syncFlagSelect(select, languages));
    });
  });

  control.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeFlagSelects();
    button.focus();
  });
}

export function syncSetSelect(select) {
  if (!select) return;
  prepareCustomSelect(select);
  let control = select.nextElementSibling;
  if (!control?.classList?.contains("platform-logo-select")) {
    control = document.createElement("div");
    control.className = "platform-logo-select set-logo-select";
    select.insertAdjacentElement("afterend", control);
  }

  const options = [...select.options]
    .filter((option) => !option.disabled && !option.hidden)
    .map((option) => ({
      value: option.value,
      label: option.textContent.trim(),
      icon: option.dataset.icon || "",
      selected: option.selected,
    }));
  const selected = options.find((option) => option.selected) || options[0] || { value: "", label: "All sets", icon: "" };

  control.innerHTML = `
    <button class="platform-logo-button" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="${escapeHtml(selected.label)}">
      ${setChoiceMarkup(selected)}
    </button>
    <div class="platform-logo-menu" role="listbox">
      ${options.map((option) => `
        <button class="platform-logo-option ${option.selected ? "is-selected" : ""}" type="button" role="option" aria-selected="${option.selected ? "true" : "false"}" data-value="${escapeHtml(option.value)}">
          ${setChoiceMarkup(option)}
        </button>
      `).join("")}
    </div>
  `;

  const button = control.querySelector(".platform-logo-button");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const shouldOpen = !control.classList.contains("is-open");
    closeFlagSelects(control);
    control.classList.toggle("is-open", shouldOpen);
    button.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  });

  control.querySelectorAll(".platform-logo-option").forEach((option) => {
    option.addEventListener("click", (event) => {
      event.stopPropagation();
      select.value = option.dataset.value || "";
      closeFlagSelects();
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
      requestAnimationFrame(() => syncSetSelect(select));
    });
  });

  control.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeFlagSelects();
    button.focus();
  });
}

export function syncCustomSelect(select) {
  if (!select) return;
  prepareCustomSelect(select);
  let control = select.nextElementSibling;
  if (!control?.classList?.contains("platform-logo-select")) {
    control = document.createElement("div");
    control.className = "platform-logo-select basic-logo-select";
    select.insertAdjacentElement("afterend", control);
  }

  const options = [...select.options]
    .filter((option) => !option.disabled && !option.hidden)
    .map((option) => ({
      value: option.value,
      label: option.textContent.trim(),
      image: option.dataset.image || "",
      used: option.dataset.used === "true",
      usedLabel: option.dataset.usedLabel || "",
      selected: option.selected,
    }));
  const selected = options.find((option) => option.selected) || options[0] || { value: "", label: "" };

  control.innerHTML = `
    <button class="platform-logo-button" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="${escapeHtml(selected.label)}">
      ${basicChoiceMarkup(selected)}
    </button>
    <div class="platform-logo-menu" role="listbox">
      ${options.map((option) => `
        <button class="platform-logo-option ${option.selected ? "is-selected" : ""} ${option.used ? "is-used" : ""}" type="button" role="option" aria-selected="${option.selected ? "true" : "false"}" data-value="${escapeHtml(option.value)}" title="${escapeHtml(option.usedLabel)}">
          ${basicChoiceMarkup(option)}
        </button>
      `).join("")}
    </div>
  `;

  bindCustomControl(select, control, () => syncCustomSelect(select));
}

export function closeFlagSelects(except = null) {
  document.querySelectorAll(".platform-logo-select.is-open").forEach((control) => {
    if (except && control === except) return;
    control.classList.remove("is-open");
    control.querySelector(".platform-logo-button")?.setAttribute("aria-expanded", "false");
  });
}

function choiceMarkup(option, languages) {
  const language = languages.find((item) => item.value === option.value);
  const flag = language ? language.flag : "us";
  const label = option.label || language?.label || option.value;
  return `
    <span class="platform-logo-choice">
      <span class="platform-logo-choice-icon">${flag ? `<img src="assets/flags/${escapeHtml(flag)}.svg" alt="">` : ""}</span>
      <span class="platform-logo-choice-label">${escapeHtml(label)}</span>
    </span>
  `;
}

function setChoiceMarkup(option) {
  const icon = setIconUrl(option.icon);
  return `
    <span class="platform-logo-choice">
      <span class="platform-logo-choice-icon">${icon ? `<img src="${escapeHtml(icon)}" alt="">` : ""}</span>
      <span class="platform-logo-choice-label">${escapeHtml(option.label || option.value || "All sets")}</span>
    </span>
  `;
}

function basicChoiceMarkup(option) {
  return `
    <span class="platform-logo-choice">
      ${option.image ? `<span class="platform-logo-choice-thumb"><img src="${escapeHtml(option.image)}" alt=""></span>` : ""}
      <span class="platform-logo-choice-label">${escapeHtml(option.label || option.value)}</span>
      ${option.used ? `<span class="platform-logo-choice-used" aria-label="${escapeHtml(option.usedLabel || "Already in use")}">&#10003;</span>` : ""}
    </span>
  `;
}

function bindCustomControl(select, control, sync) {
  const button = control.querySelector(".platform-logo-button");
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const shouldOpen = !control.classList.contains("is-open");
    closeFlagSelects(control);
    control.classList.toggle("is-open", shouldOpen);
    button.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  });

  control.querySelectorAll(".platform-logo-option").forEach((option) => {
    option.addEventListener("click", (event) => {
      event.stopPropagation();
      select.value = option.dataset.value || "";
      closeFlagSelects();
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
      requestAnimationFrame(sync);
    });
  });

  control.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeFlagSelects();
    button.focus();
  });
}

function setIconUrl(code) {
  return setAssetIconUrl(code);
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
