import fs from "fs";
import path from "path";
import HeroSliderClient from "./HeroSliderClient";

export default function HeroSlider() {
  const dir = path.join(process.cwd(), "public", "slider");
  let slides: { src: string; alt: string }[] = [];

  try {
    slides = fs
      .readdirSync(dir)
      .filter((f) => /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f))
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      )
      .map((f) => ({
        src: `/slider/${f}`,
        alt: f.replace(/\.[^.]+$/, ""),
      }));
  } catch {
    slides = [];
  }

  if (slides.length === 0) {
    return (
      <div className="flex h-[40vh] w-full items-center justify-center bg-gray-100 text-gray-500 sm:h-[50vh] lg:h-[70vh]">
        public/slider folder me images daalo
      </div>
    );
  }

  return <HeroSliderClient slides={slides} />;
}