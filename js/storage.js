// Get Favourite Posts
function getFavourites() {
    return JSON.parse(localStorage.getItem("favourites")) || [];
}

// Save Favourite Posts
function saveFavourite(postId) {
    const favourites = getFavourites();

    if (!favourites.includes(postId)) {
        favourites.push(postId);
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));
}

// Remove Favourite Post
function removeFavourite(postId) {
    const favourites = getFavourites();
    const updatedFavourites = favourites.filter(id => id !== postId);

    localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
}