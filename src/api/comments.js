const BASE_URL = "https://striveschool-api.herokuapp.com/api/comments";
const TOKEN = import.meta.env.VITE_STRIVE_TOKEN;

export async function getComments(elementId) {
  const response = await fetch(BASE_URL, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });

  if (!response.ok) {
    throw new Error("Impossibile caricare i commenti.");
  }

  const comments = await response.json();
  return comments.filter((comment) => comment.elementId === elementId);
}

export async function addComment({ elementId, comment, rate }) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ elementId, comment, rate }),
  });

  if (!response.ok) {
    throw new Error("Impossibile aggiungere il commento.");
  }

  return response.json();
}

export async function deleteComment(commentId) {
  const response = await fetch(`${BASE_URL}/${commentId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${TOKEN}` },
  });

  if (!response.ok) {
    throw new Error("Impossibile eliminare il commento.");
  }
}
