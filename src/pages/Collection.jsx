import { useState } from "react";
import BookCard, { BookModal } from "../components/BookCard";
import { books, genres } from "../data/books";

export default function Collection() {
  const [activeGenre, setActiveGenre] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = books.filter((b) => {
    const matchGenre = activeGenre === "All" || b.genre === activeGenre;
    const matchQuery =
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase());
    return matchGenre && matchQuery;
  });

  return (
    <>
      <div className="collection-hero">
        <h1>Our Collection</h1>
        <p>Browse {books.length} carefully curated titles across all genres</p>
      </div>

      {/* Search */}
      <div className="search-wrap">
        <input
          type="search"
          placeholder="Search by title or author…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="search-icon">🔍</span>
      </div>

      {/* Genre filters */}
      <div className="filter-bar">
        {genres.map((g) => (
          <button
            key={g}
            className={`filter-btn ${activeGenre === g ? "active" : ""}`}
            onClick={() => setActiveGenre(g)}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ padding: "0 5% 80px" }}>
        {filtered.length > 0 ? (
          <>
            <p style={{ color: "var(--text-dim)", fontSize: "0.85rem", marginBottom: "24px" }}>
              Showing {filtered.length} book{filtered.length !== 1 ? "s" : ""}
              {activeGenre !== "All" ? ` in ${activeGenre}` : ""}
              {query ? ` matching "${query}"` : ""}
            </p>
            <div className="books-grid">
              {filtered.map((b) => (
                <BookCard key={b.id} book={b} onClick={setSelected} />
              ))}
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "2rem", marginBottom: "12px" }}>📭</p>
            <p>No books found. Try a different search or genre.</p>
          </div>
        )}
      </div>

      {selected && <BookModal book={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
