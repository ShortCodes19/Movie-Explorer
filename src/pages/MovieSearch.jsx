import { useState } from "react";
import MovieList from "../components/MovieList";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import useMovie from "../hooks/useMovie";

const MovieSearch = () => {
  const [movieName, setMovieName] = useState("");
  const [localError, setLocalError] = useState("");
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const { loading, error, data: movie, fetchMovie } = useMovie();

  const searhMovie = (term, pageNumber) => {
    const API = `https://www.omdbapi.com/?apikey=80e0d557&s=${encodeURIComponent(term)}&page=${pageNumber}`;

    fetchMovie(API);
  };

  const totalResults = Number(movie?.totalResults || 0);
  const totalPages = Math.min(Math.ceil(totalResults / 10), 10);

  const handleNext = () => {
    const nextPage = page + 1;
    if (nextPage > totalResults) return;
    setPage(nextPage);
    searhMovie(searchTerm, nextPage);
  };

  const handlePrev = () => {
    const prevPage = page - 1;
    if (prevPage < 1) return;
    setPage(prevPage);
    searhMovie(searchTerm, prevPage);
  };

  const handleChange = (e) => {
    setMovieName(e.target.value);
    if (localError) {
      setLocalError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = movieName.trim();
    if (!value) {
      setLocalError("Please enter a movie name!");
      return;
    }
    setLocalError("");
    setSearchTerm(value);
    setPage(1);
    searhMovie(value, 1);
    setMovieName("");
  };
  return (
    <main className="page-content search-page">
      <section className="hero-panel">
        <p className="eyebrow">Your next watch starts here</p>
        <h1 className="hero-title">Find a film worth getting lost in.</h1>
        <p className="hero-subtitle">Search thousands of movies, explore the details, and save the ones you want to watch.</p>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={movieName}
          onChange={handleChange}
          placeholder="Try “Interstellar”, “The Bear”, or “Spirited Away”"
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search movies
        </button>

        {loading && <Loading isLoading={loading} />}

        {movie?.Search ? (
          <div className="results-section">
            <div className="results-heading"><p className="eyebrow">Search results</p><h2>{searchTerm}</h2><span>{totalResults.toLocaleString()} titles found</span></div>
            <MovieList movies={movie.Search} />
            <div className="pagination">
              <button onClick={handlePrev} disabled={page === 1}>
                Previous
              </button>
              <span>{page}</span>
              <button
                onClick={handleNext}
                disabled={page === totalPages || totalPages === 0}
              >
                Next
              </button>
            </div>
          </div>
        ) : (
          !loading && <ErrorMessage message={localError || error} />
        )}
      </form>
      </section>
    </main>
  );
};

export default MovieSearch;
