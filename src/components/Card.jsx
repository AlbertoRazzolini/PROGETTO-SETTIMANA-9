import { useState } from "react";
import CommentsModal from "./CommentsModal.jsx";
import "./Card.css";

function Card({ movie }) {
  const [imageError, setImageError] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleClick = () => {
    setModalOpen(true);
  };

  const handleModalHide = () => {
    setModalOpen(false);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !imageError;
  const rating = movie.imdbRating && movie.imdbRating !== "N/A" ? movie.imdbRating : null;

  return (
    <>
      <div className="movie-card" onClick={handleClick}>
        {hasPoster ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="movie-card-poster"
            onError={handleImageError}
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

      <CommentsModal movie={movie} show={modalOpen} onHide={handleModalHide} />
    </>
  );
}

export default Card;
