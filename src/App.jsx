import { useCallback, useState } from "react";
import { ReactLenis } from "lenis/react";
import Portfolio from "./pages/Portfolio";
import { Footer, Header } from "./components/layout";
import ScrollUI from "./components/common/ScrollUi";
import InitialLoader, { hasCompletedInitialLoader } from "./components/common/InitialLoader";

function App() {
  const [heroIntroComplete, setHeroIntroComplete] = useState(
    () => hasCompletedInitialLoader(),
  );

  const handleLoaderComplete = useCallback(() => {
    setHeroIntroComplete(true);
  }, []);

  return (
    <>
      <InitialLoader onComplete={handleLoaderComplete} />
      <ReactLenis
        root
        options={{
          autoRaf: true,
          lerp: 0.075,
          smoothWheel: true,
          wheelMultiplier: 0.9,
          anchors: true,
          syncTouch: false,
          respectReducedMotion: true,
        }}
      />
      <ScrollUI />
      <Header />
      <Portfolio heroIntroComplete={heroIntroComplete} />
      <Footer />
    </>
  );
}

export default App;
