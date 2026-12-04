import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AnnouncementBanner } from "./AnnouncementBanner";

describe("AnnouncementBanner", () => {
  it("renders nothing on the server so hydration matches and dismissal stays client-only", () => {
    const markup = renderToStaticMarkup(createElement(AnnouncementBanner, { announcement: { id: "a", message: "Hello" } }));
    expect(markup).toBe("");
  });
});
