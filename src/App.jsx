import { ReactLenis } from "lenis/react";

function App() {
  return (
    <>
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
      
      
    </>
  );
}


export default App;