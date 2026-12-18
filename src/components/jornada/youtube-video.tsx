import { useState } from "react";
import { Play } from "lucide-react";

export function youtubeEmbedUrl(link: string): string | null {
  try {
    const url = new URL(link);
    if (url.protocol !== "https:") return null;
    const path = url.pathname.split("/").filter(Boolean);
    let id: string | null | undefined;
    if (url.hostname === "youtu.be") {
      id = path[0];
    } else if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
      id = path[0] === "shorts" || path[0] === "embed" ? path[1] : url.searchParams.get("v");
    }
    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    return `https://www.youtube.com/embed/${id}?autoplay=1&controls=1&playsinline=1&rel=0&hl=pt`;
  } catch {
    return null;
  }
}

export function YouTubeVideo({ link, poster, title, portrait = false }: {
  link: string;
  poster: string;
  title: string;
  portrait?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const embed = youtubeEmbedUrl(link);

  return (
    <div className={portrait ? "testimonial-video testimonial-video-link" : "hero-video"}>
      {playing && embed ? (
        <iframe
          title={title}
          src={embed}
          sandbox="allow-scripts allow-same-origin allow-presentation"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="hero-video-button" aria-label={title}
          disabled={!embed} onClick={() => setPlaying(true)}>
          <img src={poster} alt="" width={portrait ? 349 : 1672} height={portrait ? 620 : 941}
            {...(portrait ? { loading: "lazy" } : { fetchPriority: "high" })} />
          {portrait ? <Play aria-hidden="true" /> : null}
        </button>
      )}
    </div>
  );
}