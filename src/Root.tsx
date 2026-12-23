import React from "react";
import { Composition } from "remotion";
import { PanadolVideo } from "./Video";
import { FPS, totalFrames } from "./timeline";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PanadolVideo"
    component={PanadolVideo}
    durationInFrames={totalFrames}
    fps={FPS}
    width={1080}
    height={1920}
    defaultProps={{ showCaptions: true }}
  />
);
