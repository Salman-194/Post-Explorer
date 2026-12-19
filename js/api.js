// API URL
const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Fetch Posts
async function fetchPosts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        const posts = await response.json();

       return posts;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}