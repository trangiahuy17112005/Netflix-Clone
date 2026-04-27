
import React, { useState } from "react";
import styled from "styled-components";
import logo from "../assets/logo.png";
import background from "../assets/login.jpg";
import { useNavigate } from "react-router-dom";
import BackgroundImage from "../components/BackgroundImage";
import Header from "../components/Header";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { firebaseAuth } from "../utils/firebase-config";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(firebaseAuth, email, password);
    } catch (error) {
      console.log(error.code);
    }
  };

  onAuthStateChanged(firebaseAuth, (currentUser) => {
    if (currentUser) navigate("/");
  });

  return (
    <Container>
      <BackgroundImage />
      <div className="content">
        <Header />
        <div className="form-container flex column a-center j-center">
          <div className="form flex column a-center j-center">
            <div className="title">
              <h3>Login</h3>
            </div>
            <div className="container flex column">
              <input
                type="text"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              <button onClick={handleLogin}>Login to your account</button>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

const Container = styled.div`
  position: relative;
  .content {
    position: absolute;
    top: 0;
    left: 0;
    height: 100vh;
    width: 100vw;
    background-color: rgba(0, 0, 0, 0.5);
    display: grid;
    grid-template-rows: 15vh 85vh;
    .form-container {
      gap: 2rem;
      height: 85vh;
      .form {
        padding: 2rem;
        background-color: rgba(0, 0, 0, 0.6);
        width: 360px;
        max-width: 90%;
        gap: 1.5rem;
        color: white;
        border-radius: 8px;
        .container {
          gap: 1rem;
          width: 100%;
          input {
            padding: 0.8rem 1rem;
            width: 100%;
            background: var(--input-bg, #fff);
            color: var(--input-text, #111);
            border: 1px solid rgba(0, 0, 0, 0.12);
            border-radius: 4px;
            font-size: 1rem;
          }
          button {
            padding: 0.85rem 1rem;
            width: 100%;
            background-color: var(--primary, #e50914);
            border: none;
            cursor: pointer;
            color: white;
            border-radius: 4px;
            font-weight: 700;
            font-size: 1rem;
          }
        }
      }
    }
  }
  @media (max-width: 480px) {
    .content {
      .form-container {
        .form {
          width: 90%;
          padding: 1.2rem;
        }
      }
    }
  }
`;

export default Login;