// Detect which page you're on
const page = window.location.pathname;

// =======================
// FETCH CHARACTERS
// =======================
if (page.includes("characters.html")) {
    fetch("https://rickandmortyapi.com/api/character")
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("character-list");
            container.innerHTML = "";

            data.results.forEach(character => {
                const card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <img src="${character.image}" alt="${character.name}">
                    <h3>${character.name}</h3>
                    <p>Species: ${character.species}</p>
                    <p>Status: ${character.status}</p>
                `;

                container.appendChild(card);
            });
        })
        .catch(err => console.log("Error loading characters:", err));
}

// =======================
// FETCH EPISODES
// =======================
if (page.includes("episodes.html")) {
    fetch("https://rickandmortyapi.com/api/episode")
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("episode-list");
            container.innerHTML = "";

            data.results.forEach(episode => {
                const card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <h3>${episode.name}</h3>
                    <p>Episode: ${episode.episode}</p>
                    <p>Air Date: ${episode.air_date}</p>
                `;

                container.appendChild(card);
            });
        })
        .catch(err => console.log("Error loading episodes:", err));
}

/* ---------------------------
   LOCATIONS PAGE
---------------------------- */
if (document.body.dataset.page === "locations") {
  const select = document.getElementById("location-select");
  const residentsGrid = document.getElementById("location-residents");
  const status = document.getElementById("locations-status");

  // 1. Load all locations into dropdown
  async function loadLocations() {
    try {
      const res = await fetch("https://rickandmortyapi.com/api/location");
      const data = await res.json();

      select.innerHTML = `<option value="">Select a location...</option>`;

      data.results.forEach(loc => {
        const opt = document.createElement("option");
        opt.value = loc.id;
        opt.textContent = loc.name;
        select.appendChild(opt);
      });
    } catch (err) {
      status.textContent = "Failed to load locations.";
      console.error(err);
    }
  }

  // 2. Load residents when a location is selected
  async function loadResidents(locationId) {
    residentsGrid.innerHTML = "";
    if (!locationId) return;

    status.textContent = "Loading residents...";

    try {
      const res = await fetch(`https://rickandmortyapi.com/api/location/${locationId}`);
      const loc = await res.json();

      if (loc.residents.length === 0) {
        status.textContent = "No residents found.";
        return;
      }

      status.textContent = `Found ${loc.residents.length} residents`;

      for (const url of loc.residents) {
        const r = await fetch(url);
        const character = await r.json();

        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${character.image}" alt="${character.name}">
          <h3>${character.name}</h3>
          <p>${character.species} — ${character.status}</p>
        `;
        residentsGrid.appendChild(card);
      }
    } catch (err) {
      status.textContent = "Could not load residents.";
      console.error(err);
    }
  }

  // Event listener
  select.addEventListener("change", () => {
    loadResidents(select.value);
  });

  loadLocations();
}
document.querySelectorAll(".nav-link").forEach(link => {
  if (link.href.includes(window.location.pathname)) {
    link.classList.add("active");
  }
});



