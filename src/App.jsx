import { ReactLenis } from "lenis/react";
import ScrollBackgroundExamplePage from "./scroll-background-motion-transition/app-example/page";
// import RetroImageScrollExample from "./components/retro-image-scroll/RetroImageScrollExample";
import RetroImageScrollExample from "./components/retro-modern-image-scroll/RetroImageScrollExample"

import RetroHoverImageExample from "./components/Retro-Image-card-hover/RetroHoverImageExample"
import KineticTypographyExample from "./components/kinect-text/KineticTypographyExample";
import ImageCurtainExample from "./components/image-curtain-reveal/ImageCurtainExample";
import HorizontalProjectExample from "./components/horizontal-project-scroll/HorizontalProjectExample";
import SharedImageExample from "./components/shared-layout-image/SharedImageExample";
import VariableTypographyExample from "./components/variable-typography/VariableTypographyExample";
import VerticalStackingExample from "./components/vertical-stacking-cards/VerticalStackingExample";
import ScrollScrubbedExample from "./components/scroll-scrub-video/ScrollScrubbedExample";
import CubeProjectCarouselExample from "./components/three-d-project-caresoul/CubeProjectCarouselExample";
import VelocityMarqueeExample from "./components/velocity-marquee/VelocityMarqueeExample"
import BeforeAfterExample from "./components/before-after/BeforeAfterExample";
import LandscapeBeforeAfterExample from "./components/before-after/LandscapeBeforeAfterExample";
import MorphingAccordionExample from "./components/left-align-morph-accord/MorphingAccordionExample";
import MorphingNavigationExample from "./components/morphim-navigation/MorphingNavigationExample";
import RollingCounterExample from "./components/roll-number/RollingCounterExample";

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
      {/* <MorphingNavigationExample/> */}
      <RollingCounterExample/>
    </>
  );
}


export default App;