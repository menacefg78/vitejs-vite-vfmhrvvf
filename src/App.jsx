import React, { useState, useEffect } from "react";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchType, setSearchType] = useState("title");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });
  const [activeTab, setActiveTab] = useState("search"); // "search", "favorites", "wishlist"
  const [sortOption, setSortOption] = useState(""); // "", "title", "author", "year"

  // Toggle dark mode
  const toggleTheme = () => setDarkMode((prev) => !prev);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [darkMode]);

  // Toggle favorites
  const toggleFavorite = (book) => {
    const updatedFavorites = favorites.some((fav) => fav.key === book.key)
      ? favorites.filter((fav) => fav.key !== book.key)
      : [...favorites, book];
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  // Toggle wishlist
  const toggleWishlist = (book) => {
    const updatedWishlist = wishlist.some((wish) => wish.key === book.key)
      ? wishlist.filter((wish) => wish.key !== book.key)
      : [...wishlist, book];
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  // Remove all favorites with confirmation
  const removeAllFavorites = () => {
    if (window.confirm("Are you sure you want to remove all favorites?")) {
      setFavorites([]);
      localStorage.removeItem("favorites");
    }
  };

  // Remove all wishlist with confirmation
  const removeAllWishlist = () => {
    if (window.confirm("Are you sure you want to remove all wishlist items?")) {
      setWishlist([]);
      localStorage.removeItem("wishlist");
    }
  };

  // Fetch books
  const searchBooks = async (page = 1) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const url = `https://openlibrary.org/search.json?${searchType}=${encodeURIComponent(
        searchQuery
      )}&page=${page}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch books");
      const data = await response.json();
      setBooks(data.docs || []);
      setCurrentPage(page);
    } catch (err) {
      setError("Failed to fetch books. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchBooks(1);
    setActiveTab("search");
  };

  const getCoverUrl = (book) =>
    book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : null;

  const handleNextPage = () => searchBooks(currentPage + 1);
  const handlePrevPage = () => currentPage > 1 && searchBooks(currentPage - 1);

  // Sort books before rendering
  const sortedBooks = [...books];
  if (sortOption === "title") {
    sortedBooks.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortOption === "author") {
    sortedBooks.sort((a, b) => {
      const authorA = a.author_name ? a.author_name[0] : "";
      const authorB = b.author_name ? b.author_name[0] : "";
      return authorA.localeCompare(authorB);
    });
  } else if (sortOption === "year") {
    sortedBooks.sort((a, b) => (a.first_publish_year || 0) - (b.first_publish_year || 0));
  }

  // Book Card Component
  const BookCard = ({ book, index }) => {
    const isFav = favorites.some((fav) => fav.key === book.key);
    const isWish = wishlist.some((wish) => wish.key === book.key);

    return (
      <div
        className={`bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col transform transition-all duration-500 
          hover:-translate-y-1 hover:scale-105 animate-fade-up`}
        style={{ animationDelay: `${index * 50}ms` }}
      >
        <div className="bg-gray-100 dark:bg-gray-700 flex items-center justify-center h-64">
          {getCoverUrl(book) ? (
            <img
              src={getCoverUrl(book)}
              alt={book.title}
              className="h-full w-auto object-contain"
            />
          ) : (
            <div className="text-gray-400 text-6xl">📖</div>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 line-clamp-2">
              {book.title}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => toggleFavorite(book)}
                className="text-2xl transition-transform hover:scale-110"
              >
                {isFav ? "❤️" : "🤍"}
              </button>
              <button
                onClick={() => toggleWishlist(book)}
                className="text-2xl transition-transform hover:scale-110"
              >
                {isWish ? "📝" : "📄"}
              </button>
            </div>
          </div>

          {book.author_name && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              By: {book.author_name.slice(0, 2).join(", ")}
            </p>
          )}

          {book.first_publish_year && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              First Published: {book.first_publish_year}
            </p>
          )}

          {book.subject && (
            <div className="mt-auto">
              <div className="flex flex-wrap gap-1 mt-2">
                {book.subject.slice(0, 3).map((subject, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}

          <a
            href={`https://openlibrary.org${book.key}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 text-sm font-medium transition-colors"
          >
            View Details →
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
      {/* Top Bar */}
      <div className="flex justify-between p-4 items-center">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("search")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === "search"
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
            }`}
          >
            Search
          </button>
          <button
            onClick={() => setActiveTab("favorites")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === "favorites"
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
            }`}
          >
            Favorites ({favorites.length})
          </button>
          <button
            onClick={() => setActiveTab("wishlist")}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === "wishlist"
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
            }`}
          >
            Wishlist ({wishlist.length})
          </button>
        </div>

        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 dark:bg-gray-700 dark:hover:bg-gray-600 transition"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="container mx-auto px-4 py-4">
        {/* SEARCH TAB */}
        {activeTab === "search" && (
          <>
            <div className="max-w-3xl mx-auto text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow animate-fade-up">
              <div className="text-6xl mb-4 animate-bounce">📚</div>
              <h1 className="text-3xl font-extrabold text-gray-800 dark:text-gray-200 mb-2 animate-slide-up">
                Find Your Next Favorite Book
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Search by title, author, subject, or ISBN to start discovering amazing books!
              </p>
            </div>

            {/* Search Form */}
            <div className="max-w-3xl mx-auto mb-4">
              <form
                onSubmit={handleSubmit}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 transition-colors duration-500"
              >
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Search By:
                  </label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {[{ value: "title", label: "Title" }, { value: "author", label: "Author" }, { value: "subject", label: "Subject" }, { value: "isbn", label: "ISBN" }].map(option => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSearchType(option.value)}
                        className={`px-4 py-2 rounded-md font-medium transition-colors ${
                          searchType === option.value
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search by ${searchType}...`}
                    className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:text-gray-100 transition-all duration-300"
                  />
                  <button
                    type="submit"
                    disabled={loading || !searchQuery.trim()}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
                  >
                    {loading ? "Searching..." : "Search"}
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Sort By:
                  </label>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-900 dark:text-gray-100"
                  >
                    <option value="">None</option>
                    <option value="title">Title</option>
                    <option value="author">Author</option>
                    <option value="year">First Published Year</option>
                  </select>
                </div>
              </form>
            </div>

            {/* Error */}
            {error && (
              <div className="max-w-3xl mx-auto mb-8 bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-gray-600 dark:text-gray-400">
                  Searching for books...
                </p>
              </div>
            )}

            {/* Search Results */}
            {!loading && hasSearched && (
              <>
                <div className="max-w-6xl mx-auto mb-4 text-gray-700 dark:text-gray-300">
                  Found <span className="font-bold">{books.length}</span> results | Page {currentPage}
                </div>

                {books.length === 0 ? (
                  <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                      No books found. Try a different search.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedBooks.slice(0, 30).map((book, index) => (
                      <BookCard key={`${book.key}-${index}`} book={book} index={index} />
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {books.length > 0 && (
                  <div className="flex justify-center gap-4 mt-6">
                    <button
                      onClick={handlePrevPage}
                      disabled={currentPage === 1}
                      className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50 transition hover:bg-gray-400"
                    >
                      Previous
                    </button>
                    <button
                      onClick={handleNextPage}
                      disabled={books.length === 0}
                      className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50 transition hover:bg-gray-400"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* FAVORITES TAB */}
        {activeTab === "favorites" && (
          <>
            {favorites.length > 0 && (
              <div className="text-right mb-4">
                <button
                  onClick={removeAllFavorites}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Remove All Favorites
                </button>
              </div>
            )}
            {favorites.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  You have no favorite books yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((book, index) => (
                  <BookCard key={`${book.key}-${index}`} book={book} index={index} />
                ))}
              </div>
            )}
          </>
        )}

        {/* WISHLIST TAB */}
        {activeTab === "wishlist" && (
          <>
            {wishlist.length > 0 && (
              <div className="text-right mb-4">
                <button
                  onClick={removeAllWishlist}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Remove All Wishlist
                </button>
              </div>
            )}
            {wishlist.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  Your wishlist is empty.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlist.map((book, index) => (
                  <BookCard key={`${book.key}-${index}`} book={book} index={index} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
