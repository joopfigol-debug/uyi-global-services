(() => {
  const data = window.UYI_SITE || { serviceModules: [], contactLinks: [] };
  const grid = document.querySelector("#service-grid");
  grid.innerHTML = data.serviceModules.map(item => `
    <article class="service-card">
      <div class="card-top"><span class="card-no">${item.number}</span><span class="card-icon" aria-hidden="true">${item.icon}</span></div>
      <h3>${item.title}</h3><p>${item.description}</p><span class="tagline">${item.detail}</span>
    </article>`).join("");
  document.querySelector("#contact-links").innerHTML = data.contactLinks.map(item =>
    `<a class="contact-chip" href="${item.href}" target="_blank" rel="noopener">${item.label} ↗</a>`
  ).join("");
  const settlement = data.settlement || { currencies: [], channels: [], operations: [] };
  document.querySelector("#settlement-currencies").innerHTML = settlement.currencies.map(item => `<span class="settlement-chip">${item}</span>`).join("");
  document.querySelector("#settlement-channels").innerHTML = settlement.channels.map(item => `<span class="settlement-chip">${item}</span>`).join("");
  document.querySelector("#settlement-operations").innerHTML = settlement.operations.map(item => `<span>${item}</span>`).join("");

  const floating = document.querySelector(".floating-contact");
  const positions = ["float-bottom-right", "float-bottom-left", "float-mid-right"];
  floating.classList.add(positions[Math.floor(Math.random() * positions.length)]);
  const contactTrigger = floating.querySelector(".floating-trigger");
  const contactPanel = floating.querySelector(".floating-panel");
  const setContactOpen = (open) => {
    contactPanel.hidden = !open;
    contactTrigger.hidden = open;
    contactTrigger.setAttribute("aria-expanded", String(open));
  };
  contactTrigger.addEventListener("click", () => setContactOpen(true));
  floating.querySelector(".floating-close").addEventListener("click", () => setContactOpen(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !contactPanel.hidden) setContactOpen(false);
  });

  const toggle = document.querySelector(".menu-toggle");
  toggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "关闭导航" : "打开导航");
  });
  document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
})();

