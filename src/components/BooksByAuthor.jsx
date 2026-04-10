import useFetch from "../useFetch.jsx";

const BooksByAuthor = ({ author }) => {
  const { data, loading, error } = useFetch(
    `https://be-4-assignment1-neon.vercel.app/books/author/${author}`,
  );

  //   console.log(data);

  return (
    <div>
      {data ? (
        <>
          <h1> {data.title}</h1>
          
        </>
      ) : (
        loading && <p>Loading</p>
      )}
    </div>
  );
};

export default BooksByAuthor;
