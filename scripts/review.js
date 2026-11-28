let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// Count only visits that come from a form submission
if (new URLSearchParams(window.location.search).has("productName")) {
    reviewCount += 1;
    localStorage.setItem("reviewCount", reviewCount);
}

document.querySelector("#review-count").textContent = reviewCount;
