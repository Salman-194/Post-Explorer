
// Get the results container
const resultsContainer = document.getElementById("results");

// Store all posts
let allPosts = [];

// Display Posts
function displayPosts(posts) {
    resultsContainer.innerHTML = "";

    posts.slice(0, 12).forEach(post => {
        const postCard = document.createElement("div");
        postCard.classList.add("post-card");

        const isFavourite = getFavourites().includes(post.id);

        postCard.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.body}</p>
            <button class="favourite-btn" data-id="${post.id}">
                ${isFavourite ? "Remove from Favourites" : "Add to Favourites"}
            </button>
        `;

        const favouriteButton = postCard.querySelector(".favourite-btn");

        favouriteButton.addEventListener("click", () => {
            const currentFavourites = getFavourites();

            if (currentFavourites.includes(post.id)) {
                removeFavourite(post.id);

                // Remove the card immediately on the Favourites page
                if (window.location.pathname.includes("favorites.html")) {
                    loadFavouritePosts();
                    return;
                }

                favouriteButton.textContent = "Add to Favourites";
            } else {
                saveFavourite(post.id);
                favouriteButton.textContent = "Remove from Favourites";
            }
        });

        resultsContainer.appendChild(postCard);
    });
}

// Load Posts
async function loadPosts() {
    allPosts = await fetchPosts();
    displayPosts(allPosts);
}

// Search Posts
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase();

        const filteredPosts = allPosts.filter(post =>
            post.title.toLowerCase().includes(searchText)
        );

        displayPosts(filteredPosts);
    });
}

// Load Favourite Posts
async function loadFavouritePosts() {
    const favouriteIds = getFavourites();
    const posts = await fetchPosts();

    const favouritePosts = posts.filter(post =>
        favouriteIds.includes(post.id)
    );

    displayPosts(favouritePosts);
}

// Start Application
if (window.location.pathname.includes("favorites.html")) {
    loadFavouritePosts();
} else if (resultsContainer) {
    loadPosts();
}
