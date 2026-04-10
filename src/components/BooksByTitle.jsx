import useFetch from "../useFetch.jsx";

const BooksByTitle = ({ title }) => {
  const { data, loading, error } = useFetch(
    `https://be-4-assignment1-neon.vercel.app/books/${title}`,
  );

    // console.log(data);

  return (
    <div>
      {data ? (
        <>
          <h1> {data.title}</h1>
          <p>
            <strong>Author:</strong> {data.author}{" "}
          </p>
          <p>
            <strong>Release Year:</strong> {data.publishedYear}{" "}
          </p>
          <p>
            <strong>Genre:</strong> {data.genre[1]}{" "}
          </p>
        </>
      ) : (
        loading && <p>Loading</p>
      )}
    </div>
  );
};

export default BooksByTitle;
