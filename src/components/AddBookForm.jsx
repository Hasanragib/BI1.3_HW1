import { useState } from "react";

const AddBookForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publishedYear: "",
    genre: "",
    language: "",
    country: "",
    rating: "",
    summary: "",
    coverImageUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]:
        name === "publishedYear" || name === "rating" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        "https://be-4-assignment1-neon.vercel.app/books",
        {
          method: "Post",
          headers: {
            "content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      if (!response.ok) {
        throw "Failed to add book.";
      } else {
        const data = await response.json();
        console.log("Added book successfully", data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Add New Book</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">
          <strong>Title:</strong>
        </label>
        <br />
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="author">
          <strong>Author:</strong>
        </label>
        <br />
        <input
          id="author"
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="publish">
          <strong>Published Year:</strong>
        </label>
        <br />
        <input
          id="publish"
          type="number"
          name="publishedYear"
          value={formData.publishedYear}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="genre">
          <strong>Genre:</strong>
        </label>
        <br />
        <select
          id="genre"
          name="genre"
          value={formData.genre}
          onChange={handleChange}
        >
          <option value="">Select a Genre</option>
          <option value="Fiction">Fiction</option>
          <option value="Non-fiction">Non-Fiction</option>
          <option value="Romance">Romance</option>
          <option value="Historical">Historical</option>
          <option value="Self-help">Self-help</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Mystery">Mystery</option>
          <option value="Thriller">Thriller</option>
          <option value="Business">Business</option>
          <option value="Autobiography">Autobiography</option>
        </select>
        <br />
        <br />
        <label htmlFor="language">
          <strong>Language:</strong>
        </label>
        <br />
        <input
          id="language"
          type="text"
          name="language"
          value={formData.language}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="country">
          <strong>Country:</strong>
        </label>
        <br />
        <input
          id="country"
          type="text"
          name="country"
          value={formData.country}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="rating">
          <strong>Rating:</strong>
        </label>
        <br />
        <input
          id="rating"
          type="number"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="summary">
          <strong>Summary:</strong>
        </label>
        <br />
        <textarea
          id="summary"
          type="text"
          name="summary"
          rows="4"
          cols="40"
          value={formData.summary}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="img">
          <strong>Cover Image Url:</strong>
        </label>
        <br />
        <input
          id="img"
          type="text"
          name="coverImageUrl"
          value={formData.coverImageUrl}
          onChange={handleChange}
        />
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddBookForm;
