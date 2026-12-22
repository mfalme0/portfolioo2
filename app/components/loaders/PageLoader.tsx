"use client";

import { useTheme } from "../theme/ThemeProvider";
import { DarkLoader } from "./DarkLoader";
import { LightLoader } from "./LightLoader";

export function PageLoader() {
  const { loaderTheme } = useTheme();

  if (!loaderTheme) return null;
  if (loaderTheme === "light") return <LightLoader />;
  return <DarkLoader />;
}
