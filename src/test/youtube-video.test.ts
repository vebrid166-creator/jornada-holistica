import { describe, expect, it } from "vitest";
import { youtubeEmbedUrl } from "@/components/jornada/youtube-video";

describe("YouTube embed conversion", () => {
  it("converts Shorts links to the inline player", () => {
    expect(youtubeEmbedUrl("https://youtube.com/shorts/cLHcobIgu2g")).toBe("https://www.youtube.com/embed/cLHcobIgu2g?autoplay=1&controls=1&playsinline=1&rel=0&hl=pt");
  });
  it("converts shortened video links", () => {
    expect(youtubeEmbedUrl("https://youtu.be/R6XdF6KyZD4")).toBe("https://www.youtube.com/embed/R6XdF6KyZD4?autoplay=1&controls=1&playsinline=1&rel=0&hl=pt");
  });
  it("rejects arbitrary and same-origin embeds", () => {
    expect(youtubeEmbedUrl("https://jornada-holistica.lovable.app/embed/cLHcobIgu2g")).toBeNull();
    expect(youtubeEmbedUrl("https://youtube.com.evil.test/shorts/cLHcobIgu2g")).toBeNull();
    expect(youtubeEmbedUrl("javascript:alert(1)")).toBeNull();
  });
});