import React, { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (title) => {
    if (!title) {
      setError("Please enter a movie name!");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
  `https://www.omdbapi.com/?s=${title}&apikey=7aa83178`
);

      if (res.data.Response === "True") {
        setMovies(res.data.Search);
      } else {
        setError("No movies found!");
        setMovies([]);
      }
    } catch (err) {
      setError("Error fetching movies!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">🎬 Movie Search App</h1>
      <SearchBar onSearch={fetchMovies} />

      {loading && (
        <div className="text-center mt-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger" className="mt-4">{error}</Alert>}

      <Row className="mt-4">
        {movies.map((movie) => (
          <Col key={movie.imdbID} md={4} className="mb-4">
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default App;
