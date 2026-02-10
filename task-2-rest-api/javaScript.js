import { secretkey } from "./api.js";

const form = document.querySelector("form");
const input = document.getElementById("input-search");
const resultsContainer = document.querySelector(".main");
const showMoreBtn = document.getElementById("show_more");
const errorText = document.getElementById("displayError");
const loadingText = document.getElementById("loading");

let page = 1;
let debounceTimer;

// Fetch images
async function searchImages() {
    const query = input.value.trim();

    if (!query) {
        errorText.textContent = "Please enter a search term.";
        errorText.style.display = "block";
        return;
    }

    errorText.style.display = "none";
    loadingText.style.display = "block";

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${query}&client_id=${secretkey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (page === 1) resultsContainer.innerHTML = "";

        data.results.forEach(item => {
            const div = document.createElement("div");
            div.className = "images";

            div.innerHTML = `
                <img src="${item.urls.small}" alt="${item.alt_description}">
                <a href="${item.links.html}" target="_blank">
                    ${item.description || "View Image"}
                </a>
            `;

            resultsContainer.appendChild(div);
        });

        showMoreBtn.style.display = data.results.length ? "block" : "none";
        page++;

    } catch (error) {
        errorText.textContent = "Something went wrong. Try again later.";
        errorText.style.display = "block";
    } finally {
        loadingText.style.display = "none";
    }
}

// Debounced search
function debounceSearch() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        page = 1;
        searchImages();
    }, 500);
}

// Events
form.addEventListener("submit", e => {
    e.preventDefault();
    page = 1;
    searchImages();
});

input.addEventListener("input", debounceSearch);

showMoreBtn.addEventListener("click", searchImages);