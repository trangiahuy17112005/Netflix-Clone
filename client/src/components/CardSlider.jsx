import React, { useRef, useState } from "react";
import styled from "styled-components";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import Card from "./Card";

export default React.memo(function CardSlider({ data = [], title }) {
  const listRef = useRef(null);
  const [sliderPosition, setSliderPosition] = useState(0);
  const [showControls, setShowControls] = useState(false);

  const maxPosition = Math.max(0, data.length - 5);

  const handleDirection = (direction) => {
    if (!listRef.current) return;

    const distance = listRef.current.getBoundingClientRect().x - 70;

    if (direction === "left" && sliderPosition > 0) {
      listRef.current.style.transform = `translateX(${230 + distance}px)`;
      setSliderPosition((prev) => prev - 1);
    }

    if (direction === "right" && sliderPosition < maxPosition) {
      listRef.current.style.transform = `translateX(${-230 + distance}px)`;
      setSliderPosition((prev) => prev + 1);
    }
  };

  return (
    <Container
      className="flex column"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <h1>{title}</h1>
      <div className="wrapper">
        <div
          className={`slider-action left ${
            !showControls || sliderPosition === 0 ? "none" : ""
          } flex j-center a-center`}
        >
          <AiOutlineLeft onClick={() => handleDirection("left")} />
        </div>
        <div className="slider flex" ref={listRef}>
          {data.length > 0 ? (
            data.map((movie) => <Card movieData={movie} key={movie.id} />)
          ) : (
            <p className="empty-state">Chua co phim.</p>
          )}
        </div>
        <div
          className={`slider-action right ${
            !showControls || data.length <= 5 || sliderPosition >= maxPosition
              ? "none"
              : ""
          } flex j-center a-center`}
        >
          <AiOutlineRight onClick={() => handleDirection("right")} />
        </div>
      </div>
    </Container>
  );
});

const Container = styled.div`
  gap: 1rem;
  position: relative;
  padding: 2rem 0 8rem;

  h1 {
    margin-left: 50px;
    font-size: 1.4rem;
    font-weight: 600;
  }

  .wrapper {
    position: relative;
    overflow: visible;

    .slider {
      width: max-content;
      gap: 1rem;
      transform: translateX(0px);
      transition: 0.3s ease-in-out;
      margin-left: 50px;
      overflow: visible;
    }

    .slider-action {
      position: absolute;
      z-index: 99;
      height: 100%;
      top: 0;
      bottom: 0;
      width: 50px;
      transition: 0.3s ease-in-out;
      background: rgba(20, 20, 20, 0.75);
      cursor: pointer;

      svg {
        font-size: 2rem;
      }
    }

    .none {
      display: none;
    }

    .left {
      left: 0;
    }

    .right {
      right: 0;
    }
  }

  .empty-state {
    margin-left: 50px;
    color: #b3b3b3;
  }
`;
