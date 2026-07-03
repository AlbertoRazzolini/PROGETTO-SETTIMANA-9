import { Component } from "react";
import Header from "./staticComponents/Header.jsx";
import Footer from "./staticComponents/Footer.jsx";
import Gallery from "./components/Gallery.jsx";
import MovieRow from "./components/MovieRow.jsx";
import { searchMovies } from "./api/omdb.js";
import "./App.css";

const SEARCH_DEBOUNCE_MS = 400;

const MOVIE_TERMS = [
  "Batman",
  "Spider-Man",
  "Mission Impossible",
  "James Bond",
  "Fast and Furious",
  "Jurassic Park",
  "Terminator",
  "Rocky",
  "Iron Man",
  "Rambo",
  "Die Hard",
  "Indiana Jones",
  "Transformers",
  "Toy Story",
];

const SERIES_TERMS = [
  "Stranger Things",
  "Breaking Bad",
  "The Office",
  "Game of Thrones",
  "Friends",
  "The Simpsons",
  "Sherlock",
  "Peaky Blinders",
  "The Crown",
  "Narcos",
  "Better Call Saul",
  "Dark",
  "The Mandalorian",
  "Vikings",
];

class App extends Component {
  state = {
    searchTerm: "",
    searchResults: [],
    searchLoading: false,
    searchError: null,
    moviesLoaded: [],
    moviesLoading: true,
    seriesLoaded: [],
    seriesLoading: true,
    lotrMovies: [],
    lotrLoading: true,
    starWarsMovies: [],
    starWarsLoading: true,
  };

  searchDebounceTimer = null;

  setSearchTerm = (searchTerm) => {
    this.setState({ searchTerm });

    clearTimeout(this.searchDebounceTimer);
    this.searchDebounceTimer = setTimeout(() => {
      this.runSearch(searchTerm);
    }, SEARCH_DEBOUNCE_MS);
  };

  componentWillUnmount() {
    clearTimeout(this.searchDebounceTimer);
  }

  async runSearch(term) {
    const trimmed = term.trim();

    if (!trimmed) {
      this.setState({ searchResults: [], searchLoading: false, searchError: null });
      return;
    }

    this.setState({ searchLoading: true, searchError: null });

    try {
      const results = await searchMovies(trimmed);
      this.setState({ searchResults: results, searchLoading: false });
    } catch {
      this.setState({
        searchError: "Impossibile completare la ricerca al momento.",
        searchLoading: false,
      });
    }
  }

  handleMoviesLoaded = (movies) => {
    this.setState({ moviesLoaded: movies, moviesLoading: false });
  };

  handleSeriesLoaded = (movies) => {
    this.setState({ seriesLoaded: movies, seriesLoading: false });
  };

  handleLotrLoaded = (movies) => {
    this.setState({ lotrMovies: movies, lotrLoading: false });
  };

  handleStarWarsLoaded = (movies) => {
    this.setState({ starWarsMovies: movies, starWarsLoading: false });
  };

  getTopRated() {
    const { moviesLoaded, seriesLoaded, lotrMovies, starWarsMovies } = this.state;
    const merged = [...moviesLoaded, ...seriesLoaded, ...lotrMovies, ...starWarsMovies];

    const seen = new Set();
    const deduped = merged.filter((movie) => {
      if (seen.has(movie.imdbID)) return false;
      seen.add(movie.imdbID);
      return true;
    });

    return deduped
      .filter((movie) => movie.imdbRating && movie.imdbRating !== "N/A")
      .sort((a, b) => parseFloat(b.imdbRating) - parseFloat(a.imdbRating))
      .slice(0, 8);
  }

  render() {
    const {
      moviesLoading,
      seriesLoading,
      lotrLoading,
      starWarsLoading,
      searchTerm,
      searchResults,
      searchLoading,
      searchError,
    } = this.state;

    const isSearching = searchTerm.trim().length > 0;

    return (
      <>
        <Header
          searchTerm={this.state.searchTerm}
          setSearchTerm={this.setSearchTerm}
        />

        <main className="app-main">
          {isSearching ? (
            <MovieRow
              title={`Risultati per "${searchTerm.trim()}"`}
              movies={searchResults}
              loading={searchLoading}
              error={searchError}
            />
          ) : (
            <>
              <MovieRow
                title="I migliori"
                movies={this.getTopRated()}
                loading={moviesLoading || seriesLoading || lotrLoading || starWarsLoading}
                error={null}
              />

              <Gallery
                title="Movies"
                terms={MOVIE_TERMS}
                pickCount={3}
                type="movie"
                onMoviesLoaded={this.handleMoviesLoaded}
              />

              <Gallery
                title="Serie TV"
                terms={SERIES_TERMS}
                pickCount={3}
                type="series"
                onMoviesLoaded={this.handleSeriesLoaded}
              />

              <Gallery
                title="Il Signore degli Anelli"
                terms={["The Lord of the Rings"]}
                pickCount={1}
                type="movie"
                onMoviesLoaded={this.handleLotrLoaded}
              />

              <Gallery
                title="Star Wars"
                terms={["Star Wars"]}
                pickCount={1}
                type="movie"
                onMoviesLoaded={this.handleStarWarsLoaded}
              />
            </>
          )}
        </main>

        <Footer />
      </>
    );
  }
}

export default App;
