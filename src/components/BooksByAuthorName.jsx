import useFetch from "../useFetch";

const BooksByAuthorName = ({ authorName }) => {
  const { data, loading, error } = useFetch(
    `https://be-4-assignment1-neon.vercel.app/books/author/${authorName}`,
  );

  // console.log(data);

  return (
    <div>
      <h1>Books By Sheryl Sandberg</h1>
      <ul>
        {data
          ? data.map((data) => <li key={data._id}>{data.title}</li>)
          : loading && <p>Loading</p>}
      </ul>
    </div>
  );
};

export default BooksByAuthorName;
