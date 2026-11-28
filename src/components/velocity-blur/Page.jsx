import VelocityBlurExample from "./VelocityBlurExample";

import {
  ScrollVelocityProvider,
} from "./ScrollVelocityProvider";


const Page = () => {
  return (
    <ScrollVelocityProvider
      maxVelocity={2600}
      blurStartVelocity={220}
      maxBlur={3.5}
      maxSkew={0.7}
    >
      <VelocityBlurExample />
    </ScrollVelocityProvider>
  )
}

export default Page