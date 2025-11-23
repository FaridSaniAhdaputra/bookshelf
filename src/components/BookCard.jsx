import "../styles/bookcard.css";
import { Link } from "react-router-dom";

export default function BookCard({ book, onEdit, onDelete }) {
  const formatDate = (d) =>
    new Date(d).toLocaleDateString("id-ID", { year: "numeric", month: "long" });
  return (
    <div className="book-card">
      <div className="book-icon">📖</div>
      <h3 className="book-title">{book.title}</h3>
      <div className="book-info">
        <p className="book-author">👤 {book.author}</p>
        <p className="book-publisher">🏢 {book.publisher}</p>
        <p className="book-date">📅 {formatDate(book.pubDate)}</p>
      </div>
      <div className="actions">
        <Link to={`/detail/${book.id}`} className="btn-detail">
          Detail
        </Link>
        <button onClick={() => onEdit(book)} className="btn-edit">
          Edit
        </button>
        <button onClick={() => onDelete(book.id)} className="btn-delete">
          Hapus
        </button>
      </div>
    </div>
  );
}
