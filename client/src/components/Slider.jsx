import React, { useMemo } from "react";
import styled from "styled-components";
import CardSlider from "./CardSlider";

function Slider({ movies = [], offsetFromHero = false }) {
  const sliderSections = useMemo(
    () => [
      { title: "Trending Now", data: movies.slice(0, 10) },
      { title: "New Releases", data: movies.slice(10, 20) },
      { title: "Blockbuster Movies", data: movies.slice(20, 30) },
      { title: "Popular On Netflix", data: movies.slice(30, 40) },
      { title: "Action Movies", data: movies.slice(40, 50) },
      { title: "Epics", data: movies.slice(50, 60) },
    ],
    [movies]
  );

  return (
    <Container $offsetFromHero={offsetFromHero}>
      {sliderSections.map(({ title, data }) => (
        <CardSlider key={title} title={title} data={data} />
      ))}
    </Container>
  );
}

export default React.memo(Slider);

const Container = styled.div`
  background: #141414;
  color: white;
  margin-top: ${({ $offsetFromHero }) => ($offsetFromHero ? "-6rem" : "0")};
  padding-bottom: 4rem;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    margin-top: 0;
    padding-bottom: 3rem;
  }
`;
