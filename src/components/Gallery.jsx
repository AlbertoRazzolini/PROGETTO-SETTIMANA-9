import { Component } from "react";
import { fetchMoviesWithDetails } from "../api/omdb.js";
import MovieRow from "./MovieRow.jsx";

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function dedupeByImdbId(movies) {
  const seen = new Set();
  return movies.filter((movie) => {
    if (seen.has(movie.imdbID)) return false;
    seen.add(movie.imdbID);
    return true;
  });
}

class Gallery extends Component {
  state = {
    movies: [],
    loading: true,
    error: null,
  };

  async componentDidMount() {
    const { terms, pickCount, type, onMoviesLoaded } = this.props;
    const pickedTerms = shuffle(terms).slice(0, pickCount);

    try {
      const results = await Promise.all(
        pickedTerms.map((term) => fetchMoviesWithDetails(term, type))
      );
      const movies = dedupeByImdbId(results.flat());

      this.setState({ movies, loading: false });

      if (onMoviesLoaded) {
        onMoviesLoaded(movies);
      }
    } catch {
      this.setState({
        error: "Impossibile caricare i film al momento.",
        loading: false,
      });

      if (onMoviesLoaded) {
        onMoviesLoaded([]);
      }
    }
  }

  render() {
    const { title } = this.props;
    const { movies, loading, error } = this.state;

    return (
      <MovieRow title={title} movies={movies} loading={loading} error={error} />
    );
  }
}

export default Gallery;
