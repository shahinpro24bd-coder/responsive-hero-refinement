import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import indexHtml from "../../site/index.html?raw";
import reelsScript from "../../../public/js/reels.js?raw";

const VIDEOS = ["iC9Ch_eilxM", "_eemN50wXYw", "h3CK9Eu8pGw", "QOdPg_FmSl8", "HD3EQaoNju0", "IDc7-Prt5Yo"];

describe("home video journal", () => {
  it("shows six of Prof. Shaheen Reza's YouTube videos as click-to-load posters", () => {
    for (const id of VIDEOS) {
      expect(indexHtml).toContain(`data-reel-play="${id}"`);
      expect(indexHtml).toContain(`data-reel-yt="${id}"`);
      expect(indexHtml).toContain(`https://www.youtube.com/watch?v=${id}`);
    }
    expect(indexHtml.match(/data-reel-play=/g)).toHaveLength(6);
    for (const poster of indexHtml.match(/\/media\/reels\/[a-z0-9-]+\.webp/g) ?? []) {
      expect(existsSync(resolve("public", poster.slice(1))), poster).toBe(true);
    }
  });

  it("loads the YouTube player only after Play is pressed", () => {
    expect(indexHtml).not.toMatch(/<iframe[^>]+youtube/i);
    expect(reelsScript).toContain("youtube-nocookie.com/embed/");
    expect(indexHtml).toContain('src="js/reels.js"');
  });
});
