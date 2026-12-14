import fs from "fs";
import path from "path";
import HeroSliderClient from "./HeroSliderClient";
import { cancerMuktBharatSliderImages } from "@/data/cancer-mukt-bharat";

export default function HeroSlider() {
  const dir = path.join(process.cwd(), "public", "slider");

  let slides: { src: string; alt: string }[] = [];
  const attachedSlides = [
    {
      src: "/gallery/khushi-centre-community-event-2012.png",
      alt: "Khushi Centre community event with leaders and programme participants",
    },
    {
      src: "/gallery/khushi-centre-flood-relief-field-2012.png",
      alt: "Khushi Centre flood relief field activity with community members",
    },
    {
      src: "/gallery/khushi-centre-earthquake-relief-community.png",
      alt: "Khushi Centre earthquake relief community programme",
    },
    {
      src: "/gallery/khushi-centre-laughter-is-precious.png",
      alt: "Khushi Centre message: laughter is precious in our field of work",
    },
  ];

  try {
    slides = fs
      .readdirSync(dir)
      .filter((f) =>
        /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f)
      )
      .filter((f) => f !== "Happy Navratri with Maa Durga.png")
      .sort((a, b) =>
        a.localeCompare(b, undefined, {
          numeric: true,
          sensitivity: "base",
        })
      )
      .map((f) => ({
        src: `/slider/${f}`,
        alt: f.replace(/\.[^.]+$/, ""),
      }));
    slides.push(...attachedSlides);
    slides.push(...cancerMuktBharatSliderImages);
  } catch {
    slides = [
      ...attachedSlides,
      ...cancerMuktBharatSliderImages,
    ];
  }

  if (slides.length === 0) {
    return (
      <div className="flex min-h-[220px] w-full items-center justify-center bg-gray-100 px-4 text-center text-gray-500 sm:min-h-[350px] lg:min-h-[500px]">
        public/slider folder me images daalo
      </div>
    );
  }

  return (
    <section className="w-full overflow-hidden">
      <HeroSliderClient slides={slides} />
    </section>
  );
}