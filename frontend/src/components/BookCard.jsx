import React from "react";
import "./bookcard.css"
function BookCard({ image, title }) {
  return (
    <div className="bookcard-container">
      <img src={image} alt={title} className="img-bookcard" />
      <button className="bookcard-btn">
        Want to Read
      </button>
    </div>
  );
}

export default BookCard;
