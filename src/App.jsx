import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = "2742531eddb0f433405c4a89a066cfbc";

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`
        );

        const data = await res.json();

        setMovies(data.results);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
              }
    }

    fetchMovies();
  }, []);

  if (loading) {
    return <h1 className="loading">Loading...</h1>;
  }

  return (
    <div className="app">
      <h1 className="title">🎬 Trending Movies</h1>

      <div className="movies-grid">
        {movies.map((movie) => (
          <div className="card" key={movie.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              alt={movie.title}
            />

            <div className="content">
              <h2>{movie.title}</h2>
               <p>⭐ {movie.vote_average.toFixed(1)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;