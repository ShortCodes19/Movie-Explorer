import { useContext } from "react";
import { Link } from "react-router-dom";
import FavoritesContext from "../context/FavoritesContext";

const MovieCard = ({ movie }) => {
  const { favorites, addFavorite } = useContext(FavoritesContext);
  const title = movie.Title;
  const poster = movie.Poster;
  return (
    <li className="movie-card">
      {movie && <>
        <Link to={`/details/${movie.imdbID}`} className="poster-link" aria-label={`View ${title}`}>
          {poster && poster !== "N/A" ? <img src={poster} alt={title} /> : <div className="movie-card__no-poster">No poster available</div>}
          <span className="poster-overlay">View details <span>→</span></span>
        </Link>
        <div className="movie-card__body">
          <p className="movie-card__year">{movie.Year || "Unknown year"}</p>
          <h3>{title}</h3>
          <button type="button" onClick={() => addFavorite(movie)} className="btn btn-primary" disabled={favorites.some((favorite) => favorite.imdbID === movie.imdbID)}>
            {favorites.some((favorite) => favorite.imdbID === movie.imdbID) ? "✓ In My List" : "+ Add to My List"}
          </button>
        </div>
      </>}
    </li>
  );
};

export default MovieCard;
