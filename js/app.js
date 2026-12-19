
// Get the results container
const resultsContainer = document.getElementById("results");

// Store all posts
let allPosts = [];

// Create a Post Card
function createPostCard(post) {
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
        handleFavouriteClick(post, favouriteButton);
    });

    return postCard;
}

// Handle Favourite Button
function handleFavouriteClick(post, button) {
    const currentFavourites = getFavourites();

    if (currentFavourites.includes(post.id)) {
        removeFavourite(post.id);

        if (window.location.pathname.includes("favorites.html")) {
            loadFavouritePosts();
            return;
        }

        button.textContent = "Add to Favourites";
    } else {
        saveFavourite(post.id);
        button.textContent = "Remove from Favourites";
    }
}

// Display Posts
function displayPosts(posts) {
    resultsContainer.innerHTML = "";

    posts.slice(0, 12).forEach(post => {
        const postCard = createPostCard(post);
        resultsContainer.appendChild(postCard);
    });
}

// Load Posts
async function loadPosts() {
    resultsContainer.innerHTML = "<p>Loading posts...</p>";

    try {
        allPosts = await fetchPosts();

        if (allPosts.length === 0) {
            resultsContainer.innerHTML = "<p>No posts available.</p>";
            return;
        }

        displayPosts(allPosts);

    } catch (error) {
        resultsContainer.innerHTML =
            "<p>Unable to load posts. Please try again later.</p>";
    }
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
