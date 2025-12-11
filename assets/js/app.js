document.addEventListener("DOMContentLoaded", () => {
  setYear();
  setActiveNav();
  loadCaseStudies();
});

function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav-links a");

  links.forEach((link) => {
    const href = link.getAttribute("href");
    // mark as active if matches path
    if (href === path || (path === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

function loadCaseStudies() {
  const container = document.getElementById("case-studies");
  if (!container) return;

  fetch("assets/data/case-studies.json")
    .then((res) => res.json())
    .then((items) => {
      container.innerHTML = items
        .map(
          (item) => `
          <article class="card">
            <h3>${item.name}</h3>
            <p style="font-size:0.85rem;color:var(--ts-accent-blue);margin-bottom:0.4rem;">
              ${item.type}
            </p>
            <p style="font-size:0.9rem;color:var(--ts-text-muted);margin-bottom:0.6rem;">
              ${item.summary}
            </p>
            <ul class="price-list">
              ${item.outcomes.map((o) => `<li>${o}</li>`).join("")}
            </ul>
            <p style="margin-top:0.8rem;">
              <a href="${item.url}" target="_blank" rel="noreferrer">View live site →</a>
            </p>
          </article>
        `
        )
        .join("");
    })
    .catch((err) => {
      console.error("Failed to load case studies", err);
      container.innerHTML = `<p style="color:var(--ts-text-muted);font-size:0.9rem;">Case studies will be added shortly.</p>`;
    });
}
