import React from "react";
import BookCard from "./BookCard";
import "./allbooks.css";

function AllBooks() {
  const books = [
    {
      id: 1,
      title: "The Winter Heart",
      image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    },
    {
      id: 2,
      title: "Manga Romance",
      image: "https://covers.openlibrary.org/b/id/10524705-L.jpg",
    },
    {
      id: 3,
      title: "Todo lo que las mujeres",
      image: "https://covers.openlibrary.org/b/id/240727-L.jpg",
    },
    {
      id: 4,
      title: "Pride and Prejudice",
      image: "https://covers.openlibrary.org/b/id/8225261-L.jpg",
    },
    {
      id: 5,
      title: "The Great Gatsby",
      image: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    },
    {
      id: 6,
      title: "To Kill a Mockingbird",
      image: "https://covers.openlibrary.org/b/id/9875836-L.jpg",
    },
    {
      id: 7,
      title: "1984",
      image: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    },
    {
      id: 8,
      title: "Moby Dick",
      image: "https://covers.openlibrary.org/b/id/8101342-L.jpg",
    },
    {
      id: 9,
      title: "The Catcher in the Rye",
      image: "https://covers.openlibrary.org/b/id/8235116-L.jpg",
    },
    {
      id: 10,
      title: "Jane Eyre",
      image: "https://covers.openlibrary.org/b/id/8225231-L.jpg",
    },
    {
      id: 11,
      title: "Wuthering Heights",
      image: "https://covers.openlibrary.org/b/id/8231993-L.jpg",
    },
    {
      id: 12,
      title: "Brave New World",
      image: "https://covers.openlibrary.org/b/id/8771531-L.jpg",
    },
    {
      id: 13,
      title: "Les Misérables",
      image: "https://covers.openlibrary.org/b/id/8281992-L.jpg",
    },

  ];

  return (
    <main className="allbooks-container">
      <h2 className="allbooks-heading">POPULAR</h2>

      <div className="allbooks-list">
        {books.map((book) => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>

      <div className="allbooks-buttons">
        <button className="allbooks-btn">View all</button>
      </div>

      {/* <div className="allbooks-buttons bottom">
        <button className="allbooks-btn">More genres</button>
      </div> */}
    </main>
  );
}

export default AllBooks;
