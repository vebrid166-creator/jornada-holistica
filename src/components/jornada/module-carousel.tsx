import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ModuleCarouselProps = {
  images: readonly string[];
  group: number;
  paused: boolean;
};

export function ModuleCarousel({ images, group, paused }: ModuleCarouselProps) {
  const [index, setIndex] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!paused) setInteracted(false);
  }, [paused]);

  useEffect(() => {
    if (paused || interacted || reducedMotion !== false || images.length < 2) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [images.length, interacted, paused, reducedMotion]);

  const current = images[index] ?? images[0];
  if (!current) return null;

  const move = (direction: number) => {
    setInteracted(true);
    setIndex((currentIndex) =>
      (currentIndex + direction + images.length) % images.length,
    );
  };

  return (
    <div
      className="module-carousel"
      role="region"
      aria-label={`Carrossel de módulos ${group}`}
      aria-roledescription="carousel"
    >
      <img
        key={current}
        className="module-slide"
        src={current}
        alt={`Módulo da Formação Jornada Holística ${index + 1}`}
        loading="lazy"
      />
      <button
        type="button"
        className="carousel-arrow carousel-arrow-prev"
        aria-label="Módulo anterior"
        onClick={() => move(-1)}
      >
        <ChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="carousel-arrow carousel-arrow-next"
        aria-label="Próximo módulo"
        onClick={() => move(1)}
      >
        <ChevronRight aria-hidden="true" />
      </button>
    </div>
  );
}
