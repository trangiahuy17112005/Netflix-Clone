import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGenres, fetchMovies } from "../store/index.jsx";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Slider from "../components/Slider";
import backgroundImage from "../assets/home.jpg";
import MovieLogo from "../assets/homeTitle.webp";
import { FaPlay } from "react-icons/fa";
import { AiOutlineInfoCircle } from "react-icons/ai";



export default function Netflix() {
  const [isScrolled, setIsScrolled] = useState(false);
  const dispatch = useDispatch();
  const genresLoaded = useSelector((state) => state.netflix.genresLoaded);
  const genreType = useSelector((state) => state.netflix.genreType);
  const movies = useSelector((state) => state.netflix.movies);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getGenres("movie"));
  }, [dispatch]);

  useEffect(() => {
    if (genresLoaded && genreType === "movie" && (!movies || movies.length === 0)) {
      dispatch(fetchMovies({ type: "movie" }))
        .unwrap()
        .then((payload) => console.log("fetchMovies fulfilled:", payload))
        .catch((err) => console.error("fetchMovies error:", err));
    }
  }, [dispatch, genreType, genresLoaded, movies]);
  }, [dispatch, genresLoaded, movies]);
  const navigate = useNavigate();

  window.onscroll = () => {
    setIsScrolled(window.pageYOffset === 0 ? false : true);
    return () => (window.onscroll = null);
  };

  return (
    <Container>
      <Navbar isScrolled={isScrolled} />
      <div className="hero">
        <img
          src={backgroundImage}
          alt="background"
          className="background-image"
        />
        <div className="container">
          <div className="logo">
            <img src={MovieLogo} alt="Movie Logo" />
          </div>
          <div className="buttons flex">
            <button
              className="flex j-center a-center"
              onClick={() => navigate("/player")}
            >
              <FaPlay /> Play
            </button>
            <button className="flex j-center a-center">
              <AiOutlineInfoCircle /> More Info
            </button>
          </div>
        </div>
      </div>
      <Slider movies={movies} offsetFromHero />
    </Container>
  );
}

const Container = styled.div`
  background-color: black;
  .hero {
    position: relative;
    height: 100vh;
    .background-image {
      width: 100%;
      height: 100vh;
      object-fit: cover;
      object-position: center;
      display: block;
      filter: brightness(60%);
    }
    .container {
      position: absolute;
      left: 4rem;
      bottom: 6rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      max-width: 60%;
      .logo {
        img {
          width: 45rem;
          max-width: 100%;
          height: auto;
        }
      }
      .buttons {
        display: flex;
        gap: 1rem;
        align-items: center;
        button {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 1.05rem;
          padding: 0.6rem 1.2rem;
          border-radius: 0.25rem;
          border: none;
          cursor: pointer;
          background-color: rgba(255, 255, 255, 0.95);
          color: black;
        }
        .more {
          background-color: rgba(109, 109, 110, 0.7);
          color: white;
        }
      }
    }
  }

  /* fallback button styles used elsewhere */
  button {
    font-size: 1.4rem;
    gap: 1rem;
    border-radius: 0.2rem;
    padding: 0.5rem;
    padding-left: 2rem;
    padding-right: 2.4rem;
    border: none;
    cursor: pointer;
    transition: 0.3s ease-in-out;
    &:hover {
      opacity: 0.8;
    }
  }
`;
