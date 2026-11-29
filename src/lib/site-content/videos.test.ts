import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { PAGE_SOURCE } from "./pages.server";

const VIDEOS = ["_eemN50wXYw", "iC9Ch_eilxM", "HD3EQaoNju0"];
const SHORTS = ["YcucSEqVlH8", "UzLjbvjZM2w", "tAe86qVoP3A", "2g0l6lZwsj4", "ndT8MWG7K-o", "5InED_daNjA"];

describe("Videos page", () => {
  const html = PAGE_SOURCE["videos"] ?? "";

  it("is a published page", () => {
    expect(html).toBeTruthy();
  });

  it("shows Prof. Shaheen Reza's YouTube videos with self-hosted covers", () => {
    for (const id of [...VIDEOS, ...SHORTS]) expect(html).toContain(`data-yt="${id}"`);
    for (const id of VIDEOS) expect(existsSync(resolve("public/media/youtube", `yt-${id}.webp`))).toBe(true);
    expect(html.match(/data-yt="/g)).toHaveLength(9);
    expect(html).toContain("https://www.youtube.com/channel/UCPoxYzmcAINI3DlLTgjURpA");
  });

  it("is linked from the menu of every page", () => {
    for (const [slug, page] of Object.entries(PAGE_SOURCE)) {
      expect(page, slug).toMatch(/<a href="videos\.html" class="nav-item nav-link[^"]*">Videos<\/a>/);
    }
  });
});
