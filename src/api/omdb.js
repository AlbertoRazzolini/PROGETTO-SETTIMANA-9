const BASE_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export async function searchMovies(term, type) {
  const params = new URLSearchParams({ apikey: API_KEY, s: term });
  if (type) {
    params.set("type", type);
  }

  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  const data = await response.json();

  if (data.Response === "False") {
    return [];
  }

  return data.Search;
}

export async function getMovieDetails(imdbID) {
  const params = new URLSearchParams({ apikey: API_KEY, i: imdbID });
  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  const data = await response.json();

  if (data.Response === "False") {
    return null;
  }

  return data;
}

export async function fetchMoviesWithDetails(term, type) {
  const results = await searchMovies(term, type);
  const details = await Promise.all(
    results.map((result) => getMovieDetails(result.imdbID))
  );

  return details.filter((movie) => movie !== null);
}
