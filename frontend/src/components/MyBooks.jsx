import React, { useState } from "react";
import Navbar from "./Navbar";
import "./mybooks.css";
import { FaStar, FaThumbsUp } from "react-icons/fa";

function AllBooks() {
  const initialBooks = [
    { id: 1, title: "The Winter Heart", image: "https://covers.openlibrary.org/b/id/8231856-L.jpg" },
    { id: 2, title: "Manga Romance", image: "https://covers.openlibrary.org/b/id/10524705-L.jpg" },
    { id: 3, title: "Todo lo que las mujeres", image: "https://covers.openlibrary.org/b/id/240727-L.jpg" },
    { id: 4, title: "Pride and Prejudice", image: "https://covers.openlibrary.org/b/id/8225261-L.jpg" },
    { id: 5, title: "The Great Gatsby", image: "https://covers.openlibrary.org/b/id/7222246-L.jpg" },
    { id: 6, title: "To Kill a Mockingbird", image: "https://covers.openlibrary.org/b/id/9875836-L.jpg" },
    { id: 7, title: "1984", image: "https://covers.openlibrary.org/b/id/7222246-L.jpg" },
    { id: 8, title: "Moby Dick", image: "https://covers.openlibrary.org/b/id/8101342-L.jpg" },
    { id: 9, title: "The Catcher in the Rye", image: "https://covers.openlibrary.org/b/id/8235116-L.jpg" },
    { id: 10, title: "Jane Eyre", image: "https://covers.openlibrary.org/b/id/8225231-L.jpg" },
    { id: 11, title: "Wuthering Heights", image: "https://covers.openlibrary.org/b/id/8231993-L.jpg" },
    { id: 12, title: "Brave New World", image: "https://covers.openlibrary.org/b/id/8771531-L.jpg" },
    { id: 13, title: "Les Misérables", image: "https://covers.openlibrary.org/b/id/8281992-L.jpg" },
  ];

  // State to track each book's likes, rating, and comments
  const [booksState, setBooksState] = useState(
    initialBooks.map((book) => ({
      ...book,
      liked: false,
      rating: 0,
      comments: [],
    }))
  );

  const toggleLike = (id) => {
    setBooksState((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, liked: !book.liked } : book
      )
    );
  };

  const setRating = (id, rating) => {
    setBooksState((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, rating } : book
      )
    );
  };

  const addComment = (id, comment) => {
    setBooksState((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, comments: [...book.comments, comment] } : book
      )
    );
  };

  return (
    <div>
      <Navbar />
      <main className="allbooks-container">
        <h2 className="allbooks-heading">POPULAR</h2>
        <div className="allbooks-list">
          {booksState.map((book) => (
            <div key={book.id} className="book-card">
              <img src={book.image} alt={book.title} className="book-image" />
              <h3>{book.title}</h3>

              {/* Rating */}
              <div className="rating">
                {[...Array(5)].map((_, index) => (
                  <FaStar
                    key={index}
                    className={index < book.rating ? "star active" : "star"}
                    onClick={() => book.rating === index + 1 ? setRating(book.id, 0) : setRating(book.id, index + 1)}
                  />
                ))}
              </div>

              {/* Like button */}
              <div className="like-section">
                <button
                  onClick={() => toggleLike(book.id)}
                  className={book.liked ? "liked" : ""}
                >
                  <FaThumbsUp /> {book.liked ? "+1" : "Like"}
                </button>
              </div>

              {/* Comments */}
              <div className="comment-section">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const comment = e.target.elements.comment.value.trim();
                    if (!comment) return;
                    addComment(book.id, comment);
                    e.target.reset();
                  }}
                >
                  <input
                    type="text"
                    name="comment"
                    placeholder="Add a comment..."
                  />
                  <button type="submit">Comment</button>
                </form>
                <ul className="comments-list">
                  {book.comments.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="allbooks-buttons">
          <button className="allbooks-btn">View all</button>
        </div>
      </main>
    </div>
  );
}

export default AllBooks;
