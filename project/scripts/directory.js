const areaSelect = document.querySelector("#area");
const cardsBox = document.querySelector("#cards");
const countText = document.querySelector("#result-count");
const wifiSelect = document.querySelector("#wifi");
const noiseSelect = document.querySelector("#noise");
const powerBox = document.querySelector("#power");

function getSavedSpots() {
    return JSON.parse(localStorage.getItem("suggestedSpots")) || [];
}

const allSpots = [...baseSpots, ...getSavedSpots()];
const isHome = !wifiSelect; // the home page only has the neighborhood filter

function fillAreas() {
    const areas = [...new Set(allSpots.map(spot => spot.area))].sort();
    areaSelect.innerHTML = '<option value="all">All neighborhoods</option>' +
        areas.map(area => `<option>${area}</option>`).join("");
}

function matches(spot) {
    if (areaSelect.value !== "all" && spot.area !== areaSelect.value) return false;
    if (isHome) return true;
    if (wifiSelect.value === "Excellent" && spot.wifi !== "Excellent") return false;
    if (wifiSelect.value === "Good" && !["Excellent", "Good"].includes(spot.wifi)) return false;
    if (noiseSelect.value !== "all" && spot.noise !== noiseSelect.value) return false;
    if (powerBox.checked && spot.power !== "Plenty") return false;
    return true;
}

function cardHTML(spot) {
    const notes = spot.notes ? `<p class="notes">${spot.notes}</p>` : "";
    return `<article class="card">
        <h3>${spot.name}</h3>
        <p class="area">${spot.area}</p>
        <dl>
            <dt>Wi-Fi</dt><dd>${spot.wifi}</dd>
            <dt>Power outlets</dt><dd>${spot.power}</dd>
            <dt>Noise</dt><dd>${spot.noise}</dd>
            <dt>Seating</dt><dd>${spot.seating}</dd>
        </dl>
        ${notes}
    </article>`;
}

function render() {
    let list = allSpots.filter(matches);
    if (isHome && areaSelect.value === "all") list = list.slice(0, 3);
    cardsBox.innerHTML = list.map(cardHTML).join("");
    countText.textContent = list.length
        ? `Showing ${list.length} spot${list.length === 1 ? "" : "s"}.`
        : "No spots match these filters. Try widening your search.";
}

fillAreas();
document.querySelector("#filters")?.addEventListener("submit", event => event.preventDefault());
[areaSelect, wifiSelect, noiseSelect, powerBox].forEach(control => control?.addEventListener("change", render));
render();
