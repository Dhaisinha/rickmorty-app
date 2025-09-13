const API_URL = "https://rickandmortyapi.com/api/character";

const splash = document.getElementById("splash");
const app = document.getElementById("app");
const playBtn = document.getElementById("play-btn");

const searchInput = document.getElementById("search-input");
const suggestionsBox = document.getElementById("suggestions");
const charactersContainer = document.getElementById("characters");

let allCharacters = [];

playBtn.addEventListener("click", () => {
  splash.classList.add("hidden");
  app.classList.remove("hidden");
  fetchCharacters();
});

async function fetchCharacters() {
  try {
    let nextPage = API_URL;
    while (nextPage) {
      const res = await fetch(nextPage);
      const data = await res.json();
      allCharacters = [...allCharacters, ...data.results];
      nextPage = data.info.next;
    }
    renderCharacters(allCharacters);
  } catch (err) {
    console.error("Erro ao buscar personagens:", err);
  }
}

function renderCharacters(characters) {
  charactersContainer.innerHTML = "";
  characters.forEach(c => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">
          <img src="${c.image}" alt="${c.name}" class="char-image">
          <div class="char-info">
            <span class="char-name">${c.name}</span>
            <div class="char-meta">
              <span>${c.species}</span>
              <span class="status-pill ${
                c.status === "Alive" ? "status-alive" :
                c.status === "Dead" ? "status-dead" : "status-unknown"
              }">${c.status}</span>
            </div>
          </div>
        </div>
        <div class="card-face card-back">
          <h3>${c.name}</h3>
          <p><strong>Gênero:</strong> ${c.gender}</p>
          <p><strong>Origem:</strong> ${c.origin.name}</p>
          <p><strong>Localização:</strong> ${c.location.name}</p>
          <p><strong>Episódios:</strong> ${c.episode.length}</p>
        </div>
      </div>
    `;

    // Flip
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });

    charactersContainer.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase();
  if (!q) {
    suggestionsBox.style.display = "none";
    renderCharacters(allCharacters);
    return;
  }

  const filtered = allCharacters.filter(c => c.name.toLowerCase().includes(q));
  renderCharacters(filtered);

  suggestionsBox.innerHTML = "";
  filtered.slice(0, 6).forEach(c => {
    const li = document.createElement("li");
    li.textContent = c.name;
    li.addEventListener("click", () => {
      searchInput.value = c.name;
      renderCharacters([c]);
      suggestionsBox.style.display = "none";
    });
    suggestionsBox.appendChild(li);
  });

  suggestionsBox.style.display = filtered.length ? "block" : "none";
});
