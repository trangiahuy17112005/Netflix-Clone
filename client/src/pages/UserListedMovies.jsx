import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { getUsersLikedMovies } from "../store";
import { firebaseAuth } from "../utils/firebase-config";

export default function UserListedMovies() {
  const movies = useSelector((state) => state.netflix.likedMovies) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (currentUser) => {
      if (currentUser?.email) {
        setEmail(currentUser.email);
      } else {
        navigate("/login");
      }
    });

    return unsubscribe;
  }, [navigate]);

  useEffect(() => {
    if (email) {
      dispatch(getUsersLikedMovies(email));
    }
  }, [dispatch, email]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset !== 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Container>
      <Navbar isScrolled={isScrolled} />
      <div className="content flex column">
        <h1>My List</h1>
        {movies.length ? (
          <div className="grid flex">
            {movies.map((movie) => (
              <Card movieData={movie} key={movie.id} isLiked />
            ))}
          </div>
        ) : (
          <h2 className="empty-state">No liked movies yet.</h2>
        )}
      </div>
    </Container>
  );
}

const Container = styled.div`
  min-height: 100vh;
  background-color: black;
  color: white;

  .content {
    margin: 2.3rem;
    margin-top: 8rem;
    gap: 3rem;
  }

  h1 {
    margin-left: 3rem;
  }

  .grid {
    flex-wrap: wrap;
    gap: 1rem;
  }

  .empty-state {
    margin-left: 3rem;
    color: #b3b3b3;
    font-size: 1.1rem;
  }
`;
