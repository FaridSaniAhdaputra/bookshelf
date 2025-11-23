import { useState } from "react";
import BookForm from "../components/BookForm";
import BookCard from "../components/BookCard";
import "../styles/booklist.css";

export default function BookList({ books, setBooks }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    pubDate: "",
    publisher: "",
  });
  const [editing, setEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (editing) {
      setBooks(
        books.map((b) => (b.id === editId ? { ...form, id: editId } : b))
      );
      setEditing(false);
      setEditId(null);
    } else {
      setBooks([...books, { ...form, id: Date.now() }]);
    }
    setForm({ title: "", author: "", pubDate: "", publisher: "" });
  }

  function handleEdit(book) {
    setForm({
      title: book.title,
      author: book.author,
      pubDate: book.pubDate,
      publisher: book.publisher,
    });
    setEditing(true);
    setEditId(book.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    if (confirm("Yakin ingin menghapus?"))
      setBooks(books.filter((b) => b.id !== id));
  }

  return (
    <div className="container">
      <header className="header">
        <div className="header-logo">
          <div className="logo-icon">📚</div>
          <div>
            <h1>Bookshelf</h1>
            <p className="header-subtitle">Manajemen Koleksi Buku</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <BookForm
          form={form}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          editing={editing}
        />
        <div className="books-section">
          <div className="section-header">
            <h2>Koleksi Buku</h2>
            <p className="book-count">Total {books.length} buku</p>
          </div>
          {books.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📖</div>
              <h3>Belum ada buku</h3>
              <p>Mulai tambahkan buku pertama Anda</p>
            </div>
          ) : (
            <div className="grid-cards">
              {books.map((b) => (
                <BookCard
                  key={b.id}
                  book={b}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
