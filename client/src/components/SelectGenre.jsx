import React, { useState } from "react";
import styled from "styled-components";
import { useDispatch } from "react-redux";
import { fetchDataByGenre, fetchMovies } from "../store";

export default function SelectGenre({ genres = [], type = "movie" }) {
  const dispatch = useDispatch();
  const [selectedGenre, setSelectedGenre] = useState("");

  const handleGenreChange = ({ target: { value } }) => {
    setSelectedGenre(value);

    if (!value) {
      dispatch(fetchMovies({ type }));
      return;
    }

    dispatch(fetchDataByGenre({ genre: value, type }));
  };

  return (
    <Container>
      <select value={selectedGenre} onChange={handleGenreChange}>
        <option value="">All Genres</option>
        {genres.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: flex-start;
  padding: 0 3.5rem 1rem;

  select {
    min-width: 6rem;
    height: 2rem;
    padding: 0 0.5rem;
    border: 1px solid #bdbdbd;
    border-radius: 0;
    background: #ffffff;
    color: #111111;
    font-size: 0.95rem;
    outline: none;
    cursor: pointer;
    appearance: auto;
  }

  option {
    background: #ffffff;
    color: #111111;
  }

  @media (max-width: 768px) {
    padding: 0 1.25rem 1rem;

    select {
      min-width: 6rem;
    }
  }
`;
