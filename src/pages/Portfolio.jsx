import { Hero, Skills, Feature, Work, Contact } from "../components/sections";

const Portfolio = ({ heroIntroComplete = true }) => {
  return (
    <>
      <Hero introComplete={heroIntroComplete} />
      <Skills />
      <Feature />
      <Work />
      <Contact />
    </>
  );
};

export default Portfolio;
