const form = document.querySelector("#suggest-form");
const message = document.querySelector("#message");
const list = document.querySelector("#saved-list");
const countText = document.querySelector("#saved-count");

function getSaved() {
    return JSON.parse(localStorage.getItem("suggestedSpots")) || [];
}

function showSaved() {
    const saved = getSaved();
    countText.textContent = saved.length;
    list.innerHTML = saved.length
        ? saved.map(spot => `<li><strong>${spot.name}</strong> (${spot.area})</li>`).join("")
        : "<li>No suggestions saved yet.</li>";
}

form.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    // Store as plain text; the directory escapes nothing, so strip angle brackets
    Object.keys(data).forEach(key => data[key] = data[key].trim().replace(/[<>]/g, ""));
    const saved = getSaved();
    saved.push(data);
    localStorage.setItem("suggestedSpots", JSON.stringify(saved));
    message.textContent = `Thanks! "${data.name}" was saved and will appear in the directory.`;
    form.reset();
    showSaved();
});

document.querySelector("#clear-saved").addEventListener("click", () => {
    localStorage.removeItem("suggestedSpots");
    message.textContent = "Your suggestions were cleared.";
    showSaved();
});

showSaved();
