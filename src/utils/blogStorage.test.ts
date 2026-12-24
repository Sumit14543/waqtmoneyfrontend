import { beforeEach, describe, expect, it } from "vitest";
import {
  getLocalBlogs,
  pruneLocalBlogsFromServer,
  removeLocalBlog,
  saveLocalBlog,
} from "./blogStorage";

describe("blogStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("removes stale local blog overrides matching server IDs or slugs", () => {
    saveLocalBlog({
      id: 1798000000001,
      slug: "What-Is-KFS-APR",
      title: "Old Draft Title",
      content: "<p>Old draft</p>",
      image: "data:image/png;base64,AAAA",
    });
    saveLocalBlog({
      id: 999,
      slug: "offline-only-post",
      title: "Offline Post",
      content: "<p>Offline</p>",
    });

    const saved = getLocalBlogs();
    expect(saved).toHaveLength(2);
    expect(saved.find((b) => b.slug === "what-is-kfs-apr")?.image).toBe(
      "/blog-assets/blog-1-personal-loan-guide.webp"
    );

    pruneLocalBlogsFromServer([
      { id: 478, slug: "what-is-kfs-apr" },
    ]);

    const remaining = getLocalBlogs();
    expect(remaining).toHaveLength(1);
    expect(remaining[0].slug).toBe("offline-only-post");
  });

  it("removes a blog by either id or normalized slug", () => {
    saveLocalBlog({
      id: 478,
      slug: "sample-post",
      title: "Sample",
      content: "<p>Body</p>",
    });

    removeLocalBlog(undefined, "/blog/Sample Post");
    expect(getLocalBlogs()).toHaveLength(0);
  });
});
