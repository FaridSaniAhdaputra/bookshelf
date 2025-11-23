import { useParams, useNavigate } from "react-router-dom";
import "../styles/bookdetail.css";

function BookDetail({ books, setBooks }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find((b) => String(b.id) === id);

  if (!book) {
    return (
      <div className="container">
        <div className="detail-not-found">
          <h2>Buku tidak ditemukan</h2>
          <button onClick={() => navigate("/")} className="btn-back">
            Kembali ke Daftar
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleDelete = () => {
    if (window.confirm("Yakin ingin menghapus buku ini?")) {
      setBooks(books.filter((b) => b.id !== book.id));
      navigate("/");
    }
  };

  return (
    <div className="container">
      <button onClick={() => navigate("/")} className="btn-back">
        ← Kembali
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-icon">📚</div>
        </div>

        <div className="detail-content">
          <h1 className="detail-title">{book.title}</h1>

          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Penulis</span>
              <span className="detail-value">{book.author}</span>
            </div>

            <div className="detail-item">
              <span className="detail-label">Penerbit</span>
              <span className="detail-value">{book.publisher}</span>
            </div>

            <div className="detail-item full-width">
              <span className="detail-label">Tanggal Publikasi</span>
              <span className="detail-value">{formatDate(book.pubDate)}</span>
            </div>
          </div>

          <div className="detail-actions">
            <button onClick={handleDelete} className="btn-delete-detail">
              🗑️ Hapus Buku
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
