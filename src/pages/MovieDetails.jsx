import { useParams } from "react-router-dom";
import useMovie from "../hooks/useMovie";
import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import FavoritesContext from "../context/FavoritesContext";

const MovieDetails = () => {
  const { id } = useParams();
  const { loading, error, data: details, fetchMovie } = useMovie();
  const { favorites, addFavorite } = useContext(FavoritesContext);

  const API = `https://www.omdbapi.com/?apikey=80e0d557&i=${id}`;

  useEffect(() => {
    if (!id) return;
    fetchMovie(API);
  }, [id, API, fetchMovie]);
  return (
    <main className="page-content details-page">
      <Link to="/search" className="back-link">← Back to discover</Link>
    <div className="details-card">
      <Loading isLoading={loading} />
      <ErrorMessage message={error} />

      {details && (
        <>
          <div className="details-image">
            <img
              src={
                details.Poster && details.Poster !== "N/A" ? details.Poster : ""
              }
              alt={details.Title}
            />
          </div>

          <div className="details-content">
            <p className="eyebrow">{details.Type} · {details.Year}</p>
            <h1>{details.Title}</h1>
            <div className="details-meta">
              <span>★ {details.imdbRating === "N/A" ? "No rating" : details.imdbRating}</span>
              <span>{details.Runtime}</span>
              <span>{details.Rated}</span>
            </div>
            <div className="details-info">
              <p>{details.Plot}</p>
              <dl><div><dt>Genre</dt><dd>{details.Genre}</dd></div><div><dt>Director</dt><dd>{details.Director}</dd></div><div><dt>Cast</dt><dd>{details.Actors}</dd></div></dl>
            </div>
            <button
              type="button"
              onClick={() => addFavorite(details)}
              className="btn btn-primary"
            >
              {favorites.some((favorite) => favorite.imdbID === details.imdbID) ? "✓ In My List" : "+ Add to My List"}
            </button>
          </div>
        </>
      )}
    </div>
    </main>
  );
};

export default MovieDetails;
