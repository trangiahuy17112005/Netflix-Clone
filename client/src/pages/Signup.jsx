
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import BackgroundImage from "../components/BackgroundImage";
import Header from "../components/Header";
import { firebaseAuth } from "../utils/firebase-config";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [lastErrorCode, setLastErrorCode] = useState(null);
  const navigate = useNavigate();

  const handleSignIn = async () => {
    try {
      setError(null);
      setLastErrorCode(null);
      const { email, password } = formValues;
      await createUserWithEmailAndPassword(firebaseAuth, email, password);
      navigate("/");
    } catch (err) {
      console.error(err);
      const code = err?.code;
      setLastErrorCode(code || null);
      if (code === "auth/email-already-in-use") {
        setError("This email is already registered. Please log in or use a different email.");
      }
    }
  };

  // Sign out any existing session so the signup page is always accessible
  useEffect(() => {
    signOut(firebaseAuth).catch(() => {});
  }, []);

  return (
    <Container $showPassword={showPassword}>
      <BackgroundImage />
      <div className="content">
        <Header login />
        <div className="body flex column a-center j-center">
          <div className="text flex column">
            <h1>Unlimited movies, TV shows and more.</h1>
            <h4>Watch anywhere. Cancel anytime.</h4>
            <h6>
              Ready to watch? Enter your email to create or restart membership.
            </h6>
          </div>
          <div className="form">
            <input
              type="email"
              placeholder="Email Address"
              onChange={(e) =>
                setFormValues({
                  ...formValues,
                  [e.target.name]: e.target.value,
                })
              }
              name="email"
              value={formValues.email}
            />
            {showPassword && (
              <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                  setFormValues({
                    ...formValues,
                    [e.target.name]: e.target.value,
                  })
                }
                name="password"
                value={formValues.password}
              />
            )}
            {!showPassword && (
              <button onClick={() => setShowPassword(true)}>Get Started</button>
            )}
          </div>

          {error && (
            <div style={{ color: "#ffb4b4", marginTop: "0.75rem" }}>
              {error}
              {lastErrorCode === "auth/email-already-in-use" && (
                <button
                  onClick={() => navigate("/login")}
                  style={{
                    marginLeft: "1rem",
                    background: "transparent",
                    border: "none",
                    color: "#fff",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                </button>
              )}
            </div>
          )}

          {showPassword && <button onClick={handleSignIn}>Sign Up</button>}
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
    background-color: rgba(0, 0, 0, 0.5);
    height: 100vh;
    width: 100vw;
    display: grid;
    grid-template-rows: 15vh 85vh;
    .body {
      gap: 1rem;
      .text {
        gap: 1rem;
        text-align: center;
        font-size: 2rem;
        h1 {
          padding: 0 15rem;
        }
      }
      .form {
        display: grid;
        grid-template-columns: ${({ $showPassword }) =>
          $showPassword ? "1fr 1fr" : "2fr 1fr"};
        width: 60%;
        max-width: 600px;
        align-items: center;
        input {
          color: black;
          background-color: white;
          border: 1px solid rgba(0, 0, 0, 0.2);
          padding: 1rem 1.2rem;
          font-size: 1rem;
          &:focus {
            outline: none;
          }
        }
        button {
          padding: 1rem 1.2rem;
          background-color: #e50914;
          border: none;
          cursor: pointer;
          color: white;
          font-weight: 700;
          font-size: 1.05rem;
        }
      }
      button {
        padding: 0.5rem 1rem;
        background-color: #e50914;
        border: none;
        cursor: pointer;
        color: white;
        border-radius: 0.2rem;
        font-weight: bolder;
        font-size: 1.05rem;
      }
    }
  }
`;

export default Signup;
