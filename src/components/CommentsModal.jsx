import { Component } from "react";
import { Modal, Form, Button, Spinner, Alert } from "react-bootstrap";
import { getComments, addComment, deleteComment } from "../api/comments.js";
import "./CommentsModal.css";

const RATE_OPTIONS = [1, 2, 3, 4, 5];

class CommentsModal extends Component {
  state = {
    comments: [],
    loading: true,
    error: null,
    commentText: "",
    rate: "5",
    submitting: false,
    submitError: null,
  };

  componentDidUpdate(prevProps) {
    if (this.props.show && !prevProps.show) {
      this.loadComments();
    }
  }

  loadComments = async () => {
    this.setState({ loading: true, error: null });

    try {
      const comments = await getComments(this.props.movie.imdbID);
      this.setState({ comments, loading: false });
    } catch {
      this.setState({
        error: "Impossibile caricare i commenti al momento.",
        loading: false,
      });
    }
  };

  handleCommentChange = (event) => {
    this.setState({ commentText: event.target.value });
  };

  handleRateChange = (event) => {
    this.setState({ rate: event.target.value });
  };

  handleSubmit = async (event) => {
    event.preventDefault();
    const { commentText, rate } = this.state;

    if (!commentText.trim()) return;

    this.setState({ submitting: true, submitError: null });

    try {
      await addComment({
        elementId: this.props.movie.imdbID,
        comment: commentText.trim(),
        rate: Number(rate),
      });
      this.setState({ commentText: "", rate: "5", submitting: false });
      this.loadComments();
    } catch {
      this.setState({
        submitError: "Impossibile aggiungere il commento.",
        submitting: false,
      });
    }
  };

  handleDelete = async (commentId) => {
    try {
      await deleteComment(commentId);
      this.loadComments();
    } catch {
      this.setState({ error: "Impossibile eliminare il commento." });
    }
  };

  render() {
    const { show, onHide } = this.props;
    const { comments, loading, error, commentText, rate, submitting, submitError } = this.state;

    return (
      <Modal show={show} onHide={onHide} centered scrollable>
        <Modal.Header closeButton>
          <Modal.Title>Movie comments</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {loading && <Spinner animation="border" size="sm" variant="secondary" />}

          {error && <Alert variant="danger">{error}</Alert>}

          {!loading && !error && comments.length === 0 && (
            <p className="comments-empty">Nessun commento ancora.</p>
          )}

          {!loading && !error && comments.length > 0 && (
            <ul className="comments-list">
              {comments.map((comment) => (
                <li key={comment._id} className="comments-item">
                  <span className="comments-item-badge">{comment.rate}</span>
                  <span className="comments-item-text">{comment.comment}</span>
                  <button
                    type="button"
                    className="comments-item-delete"
                    aria-label="Elimina commento"
                    onClick={() => this.handleDelete(comment._id)}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          )}

          <Form onSubmit={this.handleSubmit} className="comments-form">
            <p className="comments-form-title">Add a comment</p>

            <Form.Group className="mb-2 comments-form-rate">
              {RATE_OPTIONS.map((value) => (
                <Form.Check
                  key={value}
                  inline
                  type="radio"
                  name="rate"
                  label={value}
                  value={value}
                  checked={rate === String(value)}
                  onChange={this.handleRateChange}
                />
              ))}
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Control
                type="text"
                placeholder="Write your comment"
                value={commentText}
                onChange={this.handleCommentChange}
              />
            </Form.Group>

            {submitError && <Alert variant="danger">{submitError}</Alert>}

            <div className="comments-form-submit">
              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? "Invio..." : "Submit"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    );
  }
}

export default CommentsModal;
