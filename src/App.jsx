import Books from "./components/Books.jsx";
import BooksByTitle from "./components/BooksByTitle.jsx";
import BooksByAuthor from "./components/BooksByAuthor.jsx";
import BooksByAuthorName from "./components/BooksByAuthorName.jsx";
import AddBookForm from "./components/AddBookForm.jsx";

function App() {
  return (
    <main>
      <AddBookForm />
      <Books />
      <BooksByTitle title="Shoe Dog" />
      <BooksByAuthor author="Sheryl Sandberg" />
      <BooksByAuthorName authorName="Sheryl Sandberg" />
    </main>
  );
}

export default App;
