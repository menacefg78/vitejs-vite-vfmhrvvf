# Book Finder Application

## 🚀 Live Demo
**[View Live Application](https://3t9vmx-5173.csb.app/)**

## Overview
This is a comprehensive book search application built for Alex, a college student who needs a versatile way to discover and organize books. The application leverages the Open Library API to provide multiple search methods and personal collection management features.

## Features

### 🔍 Multi-Faceted Search
- **Search by Title**: Find books by their exact or partial title
- **Search by Author**: Discover books by specific authors
- **Search by Subject**: Explore books in particular genres or topics
- **Search by ISBN**: Look up books using their unique ISBN identifier

### 📚 Book Organization
- **Favorites**: Mark books you love with a heart icon and access them anytime
- **Wishlist**: Keep track of books you want to read using the wishlist feature
- **Persistent Storage**: All favorites and wishlist items are saved locally and persist across sessions

### 🎨 User Experience
- **Dark Mode**: Toggle between light and dark themes for comfortable reading
- **Sorting Options**: Sort search results by title, author, or publication year
- **Pagination**: Navigate through search results with previous/next buttons
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Animations**: Card animations and transitions for a polished user experience

### 📖 Book Information Display
Each book card shows:
- Cover image (when available)
- Title
- Author(s)
- First publication year
- Subject tags (up to 3)
- Direct link to Open Library for full details

## Technology Stack

- **Framework**: React 18+ with Hooks (useState, useEffect)
- **Styling**: Tailwind CSS utility classes
- **API**: Open Library Search API
- **State Management**: React's built-in state management with localStorage for persistence
- **Deployment**: CodeSandbox

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Usage

1. **Searching for Books**
   - Select a search type (Title, Author, Subject, or ISBN)
   - Enter your search query
   - Click "Search" or press Enter
   - Browse through the results

2. **Managing Collections**
   - Click the heart icon (🤍/❤️) to add/remove books from favorites
   - Click the document icon (📄/📝) to add/remove books from wishlist
   - Use the top navigation buttons to switch between Search, Favorites, and Wishlist tabs

3. **Sorting Results**
   - Use the "Sort By" dropdown to organize results by:
     - None (default API order)
     - Title (alphabetical)
     - Author (alphabetical)
     - First Published Year (chronological)

4. **Theme Toggle**
   - Click the theme button in the top-right corner to switch between light and dark modes

## Code Structure
```
src/
├── App.js          # Main application component
├── index.js        # Application entry point
└── index.css       # Global styles and Tailwind imports
```

### Key Functions

- `searchBooks()`: Fetches books from Open Library API
- `toggleFavorite()`: Manages favorite books list
- `toggleWishlist()`: Manages wishlist items
- `BookCard`: Reusable component for displaying book information
- `sortedBooks`: Dynamic sorting logic for search results

## API Integration

The application uses the Open Library Search API:
```
https://openlibrary.org/search.json?{searchType}={query}&page={pageNumber}
```

Cover images are fetched from:
```
https://covers.openlibrary.org/b/id/{cover_id}-M.jpg
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

- **Storage**: Uses localStorage which is limited to the browser. Data is not synced across devices.
- **API Rate Limiting**: Open Library API may have rate limits for excessive requests
- **Cover Images**: Not all books have cover images available in the API

## Future Enhancements

Potential features for future versions:
- Advanced filtering (by language, publisher, etc.)
- Reading progress tracker
- User reviews and ratings
- Book recommendations based on favorites
- Export favorites/wishlist to CSV or PDF
- Cloud storage for cross-device synchronization
- Search history

## Error Handling

The application includes:
- Network error handling with user-friendly messages
- Loading states during API calls
- Empty state messages for no results
- Confirmation dialogs for bulk delete actions

## Performance Considerations

- Results limited to 30 books per page for optimal performance
- Debounced animations to prevent layout thrashing
- Efficient re-rendering with React keys
- Lazy loading of images

## Contributing

This project was created as part of a take-home challenge. Contributions, issues, and feature requests are welcome!

## License

This project is open source and available under the MIT License.

## Acknowledgments

- **Open Library API**: For providing free access to book data
- **Tailwind CSS**: For the utility-first CSS framework
- **React Team**: For the excellent React framework

---

**Developer Notes**: This application demonstrates React fundamentals including state management, effect hooks, event handling, conditional rendering, and integration with external APIs. The code prioritizes readability and maintainability while delivering a feature-rich user experience for Alex's book discovery needs.
