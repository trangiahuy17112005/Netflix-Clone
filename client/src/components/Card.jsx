import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import {
  FaMinus,
  FaPlayCircle,
  FaPlus,
  FaThumbsDown,
  FaThumbsUp,
  FaChevronDown,
} from "react-icons/fa";
import { firebaseAuth } from "../utils/firebase-config";
import { removeMovieFromLiked } from "../store";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function Card({ movieData, isLiked = false }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isSaving, setIsSaving] = useState(false);
  const [liked, setLiked] = useState(isLiked);
  const openPlayer = () => navigate("/player");
  const stopAction = (event) => event.stopPropagation();

  useEffect(() => {
    setLiked(isLiked);
  }, [isLiked]);

  const handleAddMovie = async (event) => {
    event.stopPropagation();

    const email = firebaseAuth.currentUser?.email;
    if (!email || isSaving) return;

    try {
      setIsSaving(true);
      const {
        data: { movies },
      } = await axios.post("http://localhost:5000/api/user/add", {
        email,
        data: movieData,
      });

      setLiked(movies?.some((movie) => movie.id === movieData.id) ?? true);
    } catch (error) {
      console.error("Failed to add movie to liked list:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveMovie = async (event) => {
    event.stopPropagation();

    const email = firebaseAuth.currentUser?.email;
    if (!email || isSaving) return;

    try {
      setIsSaving(true);
      await dispatch(removeMovieFromLiked({ movieId: movieData.id, email })).unwrap();
      setLiked(false);
    } catch (error) {
      console.error("Failed to remove movie from liked list:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Container onClick={openPlayer}>
      <div className="poster">
        <img src={`${IMAGE_BASE_URL}${movieData.image}`} alt={movieData.name} />
      </div>
      <div className="hover-card">
        <div className="preview-media">
          <video src="/video.mp4" autoPlay loop muted playsInline />
        </div>
        <div className="details">
          <h2>{movieData.name}</h2>
          <div className="controls">
            <button className="play" type="button" onClick={openPlayer}>
              <FaPlayCircle />
            </button>
            <button type="button" onClick={stopAction}>
              <FaThumbsUp />
            </button>
            <button type="button" onClick={stopAction}>
              <FaThumbsDown />
            </button>
            <button
              type="button"
              onClick={liked ? handleRemoveMovie : handleAddMovie}
              disabled={isSaving}
              className={liked ? "liked" : ""}
            >
              {liked ? <FaMinus /> : <FaPlus />}
            </button>
            <button className="more" type="button" onClick={stopAction}>
              <FaChevronDown />
            </button>
          </div>
          <p>{movieData.genres?.join(" / ") || "No genres"}</p>
        </div>
      </div>
    </Container>
  );
}

const Container = styled.article`
  min-width: 230px;
  height: 130px;
  position: relative;
  border-radius: 0.4rem;
  overflow: visible;
  cursor: pointer;
  flex-shrink: 0;
  transition: z-index 0.3s ease-in-out;

  &:hover {
    z-index: 5;

    .hover-card {
      opacity: 1;
      transform: translateY(-74px) scale(1);
      pointer-events: auto;
    }

    .poster {
      opacity: 0;
    }
  }

  .poster {
    width: 100%;
    height: 100%;
    border-radius: 0.4rem;
    overflow: hidden;
    background: #1f1f1f;
    transition: opacity 0.2s ease-in-out;
  }

  .poster img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .hover-card {
    position: absolute;
    left: -28px;
    top: 0;
    width: 286px;
    background: #181818;
    border-radius: 0.45rem;
    overflow: hidden;
    box-shadow: 0 18px 38px rgba(0, 0, 0, 0.6);
    opacity: 0;
    transform: translateY(-50px) scale(0.92);
    transform-origin: center center;
    transition: transform 0.25s ease, opacity 0.2s ease;
    pointer-events: none;
  }

  .preview-media {
    width: 100%;
    height: 162px;
    background: #111;
  }

  .preview-media video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .details {
    padding: 0.95rem 1rem 1rem;
    background: #181818;

    h2 {
      font-size: 1.15rem;
      line-height: 1.3;
      margin-bottom: 0.8rem;
    }

    p {
      font-size: 0.92rem;
      color: #d2d2d2;
      margin-top: 0.8rem;
    }
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .controls button {
    border: none;
    background: transparent;
    color: white;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    transition: color 0.2s ease, transform 0.2s ease;

    svg {
      font-size: 1.55rem;
    }

    &:hover {
      color: #e5e5e5;
      transform: scale(1.05);
    }
  }

  .controls .play {
    svg {
      font-size: 1.9rem;
    }
  }

  .controls .liked {
    color: #e50914;
  }

  .controls button:disabled {
    opacity: 0.65;
    cursor: wait;
  }

  .controls .more {
    margin-left: auto;

    svg {
      font-size: 1.15rem;
    }
  }

  @media (max-width: 768px) {
    &:hover .hover-card {
      transform: translateY(-40px) scale(1);
    }

    .hover-card {
      left: -10px;
      width: 250px;
    }

    .preview-media {
      height: 142px;
    }
  }
`;
