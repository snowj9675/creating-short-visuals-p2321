import React, { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender } from "remotion";
import "@fontsource/anton/400.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";

/** Holds the render until the bundled fonts are ready, so text measures the same everywhere. */
export const FontGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("Loading fonts"));
  useEffect(() => {
    const sample = "ABCabc0123?&°";
    Promise.all(['400 100px "Anton"', '700 40px "Manrope"', '800 50px "Manrope"'].map((f) => document.fonts.load(f, sample)))
      .then(() => {
        setReady(true);
        continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, [handle]);
  return ready ? <>{children}</> : null;
};
