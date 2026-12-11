import { ReactLenis } from "lenis/react";
import Portfolio from "./pages/Portfolio";
import { Footer, Header } from "./components/layout";
import ScrollUI from "./components/common/ScrollUi";
import InitialLoader from "./components/common/InitialLoader";

function App() {
  return (
    <>
      <InitialLoader />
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
      <Portfolio />
      <Footer />
    </>
  );
}

export default App;
