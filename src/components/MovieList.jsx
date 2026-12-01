import MovieCard from "./MovieCard";

const MovieList = ({ movies }) => {
  return (
    <ul className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </ul>
  );
};

export default MovieList;
