import { useState } from "react";
import useFetch from "../useFetch.jsx";

const Books = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const { data, loading, error } = useFetch(
    "https://be-4-assignment1-neon.vercel.app/books",
  );
  //   console.log(data);

  const handleDelete = async (bookId) => {
    try {
      const response = await fetch(
        `https://be-4-assignment1-neon.vercel.app/books/${bookId}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw "Failed to delete book.";
      } else {
        const data = await response.json();
        if (data) {
          setSuccessMessage("Book deleted successfully.");

          setTimeout(() => {
            window.location.reload();
          }, 3000);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>All Books</h1>
      <ul>
        {data
          ? data.map((book) => (
              <li key={book._id}>
                <h4>
                  {book.title}{" "}
                  <button onClick={() => handleDelete(book._id)}>Delete</button>
                </h4>
              </li>
            ))
          : loading && <p>Loading</p>}
      </ul>
      <p>{successMessage}</p>
    </div>
  );
};

export default Books;
