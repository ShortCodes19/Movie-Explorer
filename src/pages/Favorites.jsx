import { useContext } from "react";
import FavoritesContext from "../context/FavoritesContext";
import { Link } from "react-router-dom";

const Favorites = () => {
  const { favorites, removeFavorite } = useContext(FavoritesContext);

  return (
    <div className="favorites-page page-content">
      <section className="page-heading">
        <p className="eyebrow">Your watchlist</p>
        <h1>My List</h1>
        <p>Keep every movie you want to remember in one place.</p>
      </section>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <div><h2>Your list is feeling a little empty.</h2><p>Find a movie that catches your eye and save it here.</p></div>
          <Link to="/search" className="btn btn-primary">
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {favorites.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <Link to={`/details/${movie.imdbID}`}>
                {movie.Poster && movie.Poster !== "N/A" ? (
                  <img src={movie.Poster} alt={movie.Title} />
                ) : (
                  <div className="movie-card__no-poster">No poster</div>
                )}
              </Link>

              <div className="movie-card__body">
              <p className="movie-card__year">{movie.Year}</p>
              <h3>{movie.Title}</h3>
              <div className="movie-card__actions">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => removeFavorite(movie.imdbID)}
                >
                  Remove
                </button>
              </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
