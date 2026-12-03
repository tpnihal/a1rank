import { continueRender, delayRender, staticFile } from "remotion";

// Bundled locally (SIL OFL fonts) so renders work offline and look identical everywhere
export const body = "Outfit";
export const display = "Anton";

const load = (family: string, file: string, weight: string) => {
  if (typeof document === "undefined") return;
  const handle = delayRender(`Loading ${family}`);
  const face = new FontFace(family, `url(${staticFile(file)}) format("woff2")`, { weight });
  face
    .load()
    .then(() => {
      document.fonts.add(face);
      continueRender(handle);
    })
    .catch(() => continueRender(handle));
};

load(body, "fonts/Outfit-latin.woff2", "100 900");
load(display, "fonts/Anton-latin.woff2", "400");

export const mont = "Montserrat";
load(mont, "fonts/Montserrat-latin.woff2", "100 900");
