import { Component, createRef } from "react";
import { Alert, Spinner } from "react-bootstrap";
import Card from "./Card.jsx";
import "./MovieRow.css";

class MovieRow extends Component {
  scrollRef = createRef();

  handlePrevClick = () => {
    const node = this.scrollRef.current;
    if (!node) return;
    node.scrollBy({ left: -node.offsetWidth * 0.8, behavior: "smooth" });
  };

  handleNextClick = () => {
    const node = this.scrollRef.current;
    if (!node) return;
    node.scrollBy({ left: node.offsetWidth * 0.8, behavior: "smooth" });
  };

  render() {
    const { title, movies, loading, error } = this.props;

    if (loading) {
      return (
        <section className="movie-row">
          <h2 className="movie-row-title">{title}</h2>
          <Spinner animation="border" size="sm" variant="light" role="status">
            <span className="visually-hidden">Caricamento...</span>
          </Spinner>
        </section>
      );
    }

    if (error) {
      return (
        <section className="movie-row">
          <h2 className="movie-row-title">{title}</h2>
          <Alert variant="danger" className="movie-row-error">
            {error}
          </Alert>
        </section>
      );
    }

    if (!movies || movies.length === 0) {
      return null;
    }

    return (
      <section className="movie-row">
        <h2 className="movie-row-title">{title}</h2>
        <div className="movie-row-track">
          <button
            type="button"
            className="movie-row-arrow movie-row-arrow-left"
            onClick={this.handlePrevClick}
            aria-label="Scorri indietro"
          >
            &#8249;
          </button>

          <div className="movie-row-scroll" ref={this.scrollRef}>
            {movies.map((movie) => (
              <Card key={movie.imdbID} movie={movie} />
            ))}
          </div>

          <button
            type="button"
            className="movie-row-arrow movie-row-arrow-right"
            onClick={this.handleNextClick}
            aria-label="Scorri avanti"
          >
            &#8250;
          </button>
        </div>
      </section>
    );
  }
}

export default MovieRow;
