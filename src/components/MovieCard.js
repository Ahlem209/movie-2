import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px",
        padding: "10px",
      }}
    >
      <Link to={`/movie/${movie.title}`}>
        <img src={movie.posterURL} alt={movie.title} width="150" />
        <h3>{movie.title}</h3>
      </Link>

      <p>{movie.description}</p>
      <p>⭐ {movie.rating}</p>
    </div>
  );
}

export default MovieCard;