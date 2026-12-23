import React from "react";
import { Composition } from "remotion";
import { PanadolVideo } from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PanadolVideo"
    component={PanadolVideo}
    durationInFrames={1260}
    fps={30}
    width={1080}
    height={1920}
  />
);
