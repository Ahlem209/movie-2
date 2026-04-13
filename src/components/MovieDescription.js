import { useParams, useNavigate } from "react-router-dom";

function MovieDescription({ movies }) {
  const { title } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.title === title);

  if (!movie) return <p>Film non trouvé</p>;

  return (
    <div>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>

      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title="trailer"
      ></iframe>

      <br />

      <button onClick={() => navigate("/")}>
        🔙 Retour
      </button>
    </div>
  );
}

export default MovieDescription;