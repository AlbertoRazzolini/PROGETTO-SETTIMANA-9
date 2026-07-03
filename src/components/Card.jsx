import { Component } from "react";
import CommentsModal from "./CommentsModal.jsx";
import "./Card.css";

class Card extends Component {
  state = {
    imageError: false,
    modalOpen: false,
  };

  handleClick = () => {
    this.setState({ modalOpen: true });
  };

  handleModalHide = () => {
    this.setState({ modalOpen: false });
  };

  handleImageError = () => {
    this.setState({ imageError: true });
  };

  render() {
    const { movie } = this.props;
    const hasPoster = movie.Poster && movie.Poster !== "N/A" && !this.state.imageError;
    const rating = movie.imdbRating && movie.imdbRating !== "N/A" ? movie.imdbRating : null;

    return (
      <>
        <div className="movie-card" onClick={this.handleClick}>
          {hasPoster ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="movie-card-poster"
              onError={this.handleImageError}
            />
          ) : (
            <div className="movie-card-placeholder">{movie.Title}</div>
          )}

          <div className="movie-card-overlay">
            <p className="movie-card-title">{movie.Title}</p>
            <p className="movie-card-meta">
              {movie.Year}
              {rating && <span className="movie-card-rating">★ {rating}</span>}
            </p>
          </div>
        </div>

        <CommentsModal
          movie={movie}
          show={this.state.modalOpen}
          onHide={this.handleModalHide}
        />
      </>
    );
  }
}

export default Card;
