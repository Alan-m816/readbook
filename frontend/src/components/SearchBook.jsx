import React from "react";
import { Link } from "react-router-dom";
import "./searchbooks.css";

function SearchBook() {
  const genres = [
    "Horror",
    "Romance",
    "Fantasy",
    "Sci-Fi",
    "Mystery",
    "Thriller",
    "Biography",
    "History",
    "Adventure",
    "Self-Help",
  ];

  return (
    <div className="genres-container">
      <h2>Browse by Genre</h2>
      <div className="genres-list">
        {genres.map((genre) => (
          <Link key={genre} to={`/${genre.toLowerCase()}`} className="genre-card">
            {genre}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SearchBook;
