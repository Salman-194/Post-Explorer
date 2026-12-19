# Post Explorer

A responsive web application that allows users to explore posts, search content, and save their favourite posts.

## Features

- Fetch posts from the JSONPlaceholder API.
- Display posts as cards.
- Search posts by title.
- Add and remove favourite posts.
- View saved favourite posts.
- Store favourites using Local Storage.
- Contact form with input validation.
- API loading, empty, and error states.
- Responsive design for desktop, tablet, and mobile.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- JSONPlaceholder API
- Local Storage
- Git and GitHub
- Visual Studio Code

Post-Explorer/
│
├── index.html
├── README.md
├── TODO.md
│
├── css/
│
├── js/
│   ├── api.js
│   ├── app.js
│   ├── storage.js
│   └── validation.js
│
├── pages/
│   ├── explore.html
│   ├── favorites.html
│   └── contact.html
│
└── docs/
    ├── BUG-LOG.md
    ├── TESTING.md
    ├── feature-freeze.md
    ├── user-stories.md
    ├── testing-checklist.md
    └── screenshots/
## How to Run

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Navigate through Explore, Favourites, and Contact pages.
5. Test the application features.

## Screenshots

### Desktop View

![Desktop Screenshot](docs/screenshots/desktop-1200.png)

### Tablet View

![Tablet Screenshot](docs/screenshots/tablet-768.png)

### Mobile View

![Mobile Screenshot](docs/screenshots/mobile-360.png)

## API Integration

Post data is fetched from the JSONPlaceholder API.

API endpoint: https://jsonplaceholder.typicode.com/posts

The application uses JavaScript Fetch API to retrieve and display post information.

## Testing

Testing was performed for the following areas:

- Application loading.
- API success, loading, empty, and error states.
- Post searching.
- Favourite addition and removal.
- Local Storage persistence.
- Contact form validation.
- Responsive layouts at 360px, 768px, and 1280px.

**Testing Result:** 12 test cases passed.

For detailed results, refer to [TESTING.md](docs/TESTING.md).

## Bug Tracking

Development issues and their verified fixes are documented in [BUG-LOG.md](docs/BUG-LOG.md).

## Future Improvements

- Integrate a real-world news API.
- Create hand-drawn desktop and mobile wireframes.
- Add additional post filtering options.
- Improve the user interface and experience.

## Feature Freeze

The MVP feature development is complete. Version 1.0 will focus on testing, bug fixing, and final polishing.

See [Feature Freeze Document](docs/feature-freeze.md).

##