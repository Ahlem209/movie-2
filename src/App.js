import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import MovieDescription from "./components/MovieDescription";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Film de science-fiction",
      posterURL: "https://via.placeholder.com/150",
      rating: 5,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      title: "Titanic",
      description: "Film romantique",
      posterURL: "https://via.placeholder.com/150",
      rating: 4,
      trailer: "https://www.youtube.com/embed/zCy5WQ9S4c0"
    }
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    trailer: ""
  });

  const addMovie = () => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <Router>
      <div>
        <h1>🎬 Movie App</h1>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Filter
                  setTitleFilter={setTitleFilter}
                  setRatingFilter={setRatingFilter}
                />

                <h2>Ajouter un film</h2>

                <input
                  type="text"
                  placeholder="Titre"
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, title: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="Description"
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, description: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="URL image"
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, posterURL: e.target.value })
                  }
                />

                <input
                  type="number"
                  placeholder="Note"
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, rating: Number(e.target.value) })
                  }
                />

                <input
                  type="text"
                  placeholder="Lien trailer"
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, trailer: e.target.value })
                  }
                />

                <button onClick={addMovie}>Ajouter</button>

                <MovieList movies={filteredMovies} />
              </>
            }
          />

          <Route
            path="/movie/:title"
            element={<MovieDescription movies={movies} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;