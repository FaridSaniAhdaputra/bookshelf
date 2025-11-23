import "../styles/bookform.css";

export default function BookForm({
  form,
  handleChange,
  handleSubmit,
  editing,
}) {
  return (
    <div className="book-form-wrapper">
      <form className="book-form" onSubmit={handleSubmit}>
        <h2 className="form-title">
          {editing ? "✏️ Edit Buku" : "➕ Tambah Buku Baru"}
        </h2>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Judul Buku *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="Masukkan judul buku"
            />
          </div>
          <div className="form-group">
            <label>Penulis *</label>
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              required
              placeholder="Nama penulis"
            />
          </div>
          <div className="form-group">
            <label>Penerbit *</label>
            <input
              name="publisher"
              value={form.publisher}
              onChange={handleChange}
              required
              placeholder="Nama penerbit"
            />
          </div>
          <div className="form-group full-width">
            <label>Tanggal Publikasi *</label>
            <input
              type="date"
              name="pubDate"
              value={form.pubDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <button type="submit" className="btn-submit">
          {editing ? "💾 Simpan Perubahan" : "➕ Tambah Buku"}
        </button>
      </form>
    </div>
  );
}
