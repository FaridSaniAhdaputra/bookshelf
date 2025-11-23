import { Routes, Route } from "react-router-dom";
import BookList from "./pages/BookList";
import BookDetail from "./pages/BookDetail";
import { useState } from "react";
import { initialBooks } from "./data/booksData"; // data dummy

export default function App() {
  const [books, setBooks] = useState(initialBooks);

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={<BookList books={books} setBooks={setBooks} />}
        />
        <Route
          path="/detail/:id"
          element={<BookDetail books={books} setBooks={setBooks} />}
        />
      </Routes>
    </div>
  );
}
