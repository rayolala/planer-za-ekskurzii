lucide.createIcons();

const formCard = document.getElementById("formCard");
const results = document.getElementById("results");

document.getElementById("generateBtn").addEventListener("click", () => {
  const days = Number(document.getElementById("days").value) || 3;
  const tourists = document.getElementById("tourists").value;

  const hasChildren = document.querySelector(
    'input[name="children"]:checked'
  ).value;

  const physical = document.querySelector(
    'input[name="physical"]:checked'
  ).value;

  /* ---------------- FILTER DESTINATIONS ---------------- */
  const filtered = destinations.filter((d) => {
    if (hasChildren === "yes" && !d.familyFriendly) return false;
    if (physical !== "high" && d.difficulty === "difficult") return false;
    return true;
  });

  const count = Math.min(Math.max(2, days), filtered.length);

  const popular = filtered.filter((d) => d.popular);
  const hidden = filtered.filter((d) => !d.popular);

  const selected = [];
  const popularCount = Math.ceil(count * 0.7);

  selected.push(
    ...popular.sort(() => Math.random() - 0.5).slice(0, popularCount)
  );
  selected.push(
    ...hidden.sort(() => Math.random() - 0.5).slice(0, count - popularCount)
  );

  /* ---------------- MATCH ROUTES ---------------- */
  const suggestedRoutes = routes
    .filter((r) => {
      if (physical !== "high" && r.difficulty === "difficult") return false;
      return r.destinations.some((id) => selected.find((d) => d.id === id));
    })
    .slice(0, 2);

  /* ---------------- GENERATE TIPS ---------------- */
  const tips = [];

  if (hasChildren === "yes") {
    tips.push(
      "Всички препоръчани дестинации са подходящи за семейства и имат удобства наблизо."
    );
    tips.push("Обмислете по-къси преходи и редовни почивки.");
  }

  if (physical === "low") {
    tips.push("Тези дестинации изискват минимално физическо усилие.");
  } else if (physical === "high") {
    tips.push("Започвайте преходите рано и носете достатъчно вода.");
  }

  tips.push(
    `Планирайте по ${Math.ceil(
      days / selected.length
    )} ден(дни) на дестинация за по-спокойно темпо.`
  );

  /* ---------------- RENDER ---------------- */
  formCard.classList.add("hidden");
  results.classList.remove("hidden");

  results.innerHTML = `
    <!-- HEADER CARD -->
    <div class="card card-primary">
      <h2>Вашият персонализиран маршрут</h2>
      <p>
        На база ${days} ден(дни) за ${tourists} пътуващ(и)
        ${hasChildren === "yes" ? " с деца" : ""}
      </p>
    </div>

    <!-- TIPS -->
    ${
      tips.length
        ? `
      <div class="card">
        <h3>Съвети за пътуване</h3>
        <ul class="tips-list">
          ${tips
            .map(
              (t) => `
            <li>
              <i data-lucide="arrow-right"></i>
              <span>${t}</span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    `
        : ""
    }

    <!-- DESTINATIONS -->
    <div class="card">
      <h3>Препоръчани дестинации</h3>
      <p class="muted">Подбрахме ${
        selected.length
      } идеални дестинации за вашето пътуване</p>

      <div class="destination-grid">
        ${selected
          .map(
            (d) => `
          <a href="/pages/destination.html?id=${d.id}" class="destination-card">
            <div class="image-wrap">
              <img src="${d.imageUrl}" />
              ${d.popular ? `<span class="badge popular">Популярно</span>` : ""}
            </div>
            <div class="content">
              <h4>${d.name}</h4>
              <p class="muted">${d.city}</p>
              <div class="badges">
                <span class="badge ${d.difficulty}">${d.difficulty}</span>
                ${
                  d.familyFriendly
                    ? `<span class="badge outline">Подходящо за семейства</span>`
                    : ""
                }
              </div>
            </div>
          </a>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- ROUTES -->
    ${
      suggestedRoutes.length
        ? `
      <div class="card">
        <h3>Предложени маршрути</h3>
        <p class="muted">Предварително планирани маршрути, отговарящи на вашите критерии</p>

        <div class="routes-list">
          ${suggestedRoutes
            .map(
              (r) => `
            <div class="route-card">
              <div class="route-header">
                <div>
                  <h4>${r.name}</h4>
                  <p class="muted">${r.description}</p>
                </div>
              </div>
              <div class="badges">
                <span class="badge secondary">${r.duration}</span>
                <span class="badge ${r.difficulty}">${r.difficulty}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
        : ""
    }

    <div class="actions">
      <button class="btn outline large" onclick="location.reload()">
        Генерирай нов маршрут
      </button>
    </div>
  `;

  lucide.createIcons();
});
