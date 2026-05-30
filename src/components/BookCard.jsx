import { useState } from "react";

function StarRating({ rating }) {
  return (
    <span className="book-rating">
      ★ {rating}
    </span>
  );
}

export function BookModal({ book, onClose }) {
  if (!book) return null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ position: "relative" }}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-inner">
          <div className="modal-cover">
            <img
              src={book.cover}
              alt={book.title}
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/180x270/231040/c084fc?text=${encodeURIComponent(book.title)}`;
              }}
            />
          </div>
          <div className="modal-body">
            <p className="modal-genre">{book.genre}</p>
            <h2 className="modal-title">{book.title}</h2>
            <p className="modal-author">by {book.author}</p>
            <p className="modal-desc">{book.description}</p>
            <div className="modal-meta">
              <div className="modal-meta-item">
                <span className="modal-meta-label">Rating</span>
                <span className="modal-meta-val">★ {book.rating}</span>
              </div>
              <div className="modal-meta-item">
                <span className="modal-meta-label">Pages</span>
                <span className="modal-meta-val">{book.pages}</span>
              </div>
              <div className="modal-meta-item">
                <span className="modal-meta-label">Year</span>
                <span className="modal-meta-val">{book.year}</span>
              </div>
            </div>
            <div className="modal-actions">
              <button
                className="btn-primary"
                style={{ fontSize: "0.85rem", padding: "10px 20px" }}
                disabled={!book.available}
                title={book.available ? "Borrow this book" : "Currently unavailable"}
              >
                {book.available ? "📖 Borrow Book" : "⏳ Waitlist"}
              </button>
              <button
                className="btn-outline"
                style={{ fontSize: "0.85rem", padding: "10px 20px" }}
              >
                🔖 Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookCard({ book, onClick }) {
  return (
    <article className="book-card" onClick={() => onClick(book)}>
      <div className="book-cover">
        <img
          src={book.cover}
          alt={book.title}
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/200x300/231040/c084fc?text=${encodeURIComponent(book.title)}`;
          }}
        />
        <span className={`book-badge ${book.available ? "badge-available" : "badge-unavailable"}`}>
          {book.available ? "Available" : "Borrowed"}
        </span>
      </div>
      <div className="book-info">
        <p className="book-genre">{book.genre}</p>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <div className="book-meta">
          <StarRating rating={book.rating} />
          <span className="book-pages">{book.pages} pp</span>
        </div>
      </div>
    </article>
  );
}
