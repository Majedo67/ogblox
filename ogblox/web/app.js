const API = "https://ogblox.hmwhaalhrbyy.workers.dev";
const welcomeScreen = document.querySelector("#welcome-screen");
const discoverScreen = document.querySelector("#discover-screen");
const statusLine = document.querySelector("#connection-status");
const gamesGrid = document.querySelector("#games-grid");

async function checkApi() {
  try {
    const response = await fetch(API + "/", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Server unavailable");
    const data = await response.json();
    statusLine.textContent = data.status === "online"
      ? "● OGBLOX servers are online"
      : "Server responded, but is not ready.";
    statusLine.classList.add("is-online");
  } catch {
    statusLine.textContent = "○ Can't reach OGBLOX right now. Try again in a moment.";
    statusLine.classList.remove("is-online");
  }
}

async function loadGames() {
  gamesGrid.innerHTML = '<div class="empty-state">Looking for community games…</div>';
  try {
    const response = await fetch(API + "/games", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Games service unavailable");
    const data = await response.json();
    const games = Array.isArray(data.games) ? data.games : [];
    if (!games.length) {
      gamesGrid.innerHTML = '<div class="empty-state"><span class="empty-icon">▧</span><strong>No games published yet</strong><span>Be one of the first creators when OGBLOX Studio launches.</span></div>';
      return;
    }
    gamesGrid.replaceChildren();
    for (const game of games) {
      const card = document.createElement("article");
      card.className = "game-card";
      const art = document.createElement("div");
      art.className = "game-art";
      art.textContent = "O";
      const title = document.createElement("h4");
      title.textContent = game.name || "Untitled experience";
      const creator = document.createElement("p");
      creator.textContent = "by " + (game.creator || "Unknown creator");
      card.append(art, title, creator);
      gamesGrid.append(card);
    }
  } catch {
    gamesGrid.innerHTML = '<div class="empty-state">The game catalogue could not load. Please try again later.</div>';
  }
}

document.querySelector("#guest-button").addEventListener("click", async () => {
  sessionStorage.setItem("ogblox_guest", "true");
  welcomeScreen.classList.add("hidden");
  discoverScreen.classList.remove("hidden");
  await loadGames();
});

document.querySelector("#home-button").addEventListener("click", () => {
  discoverScreen.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
});

document.querySelector("#create-button").addEventListener("click", () => {
  statusLine.textContent = "Account registration is the next development milestone. It is not enabled yet.";
});
document.querySelector("#signin-button").addEventListener("click", () => {
  statusLine.textContent = "Sign-in is the next development milestone. It is not enabled yet.";
});

checkApi();