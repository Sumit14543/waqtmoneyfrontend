import { beforeEach, describe, expect, it } from "vitest";
import { getApiHeaders } from "../config/api";
import { createUploadBatches, isCompressibleImageFile } from "./uploadHelper";

describe("uploadHelper", () => {
  it("detects compressible raster images and skips PDFs and SVGs", () => {
    expect(isCompressibleImageFile(new File(["x"], "selfie.jpg", { type: "image/jpeg" }))).toBe(true);
    expect(isCompressibleImageFile(new File(["x"], "photo.png", { type: "image/png" }))).toBe(true);
    expect(isCompressibleImageFile(new File(["x"], "photo.jpg", { type: "application/octet-stream" }))).toBe(true);
    expect(isCompressibleImageFile(new File(["x"], "slip.pdf", { type: "application/pdf" }))).toBe(false);
    expect(isCompressibleImageFile(new File(["x"], "logo.svg", { type: "image/svg+xml" }))).toBe(false);
  });

  it("chunks multi-file uploads into <= 2.5 MB and <= 3 files per batch", () => {
    const makeFile = (name, sizeBytes) => {
      const file = new File(["a"], name, { type: "image/jpeg" });
      Object.defineProperty(file, "size", { value: sizeBytes });
      return { id: name, file };
    };

    const items = [
      makeFile("f1.jpg", 1_000_000),
      makeFile("f2.jpg", 1_000_000),
      makeFile("f3.jpg", 1_000_000),
      makeFile("f4.jpg", 500_000),
      makeFile("f5.jpg", 500_000),
      makeFile("f6.jpg", 500_000),
      makeFile("f7.jpg", 500_000),
      makeFile("large.pdf", 4_000_000),
    ];

    const batches = createUploadBatches(items);
    expect(batches).toHaveLength(4);
    expect(batches[0].map((i) => i.id)).toEqual(["f1.jpg", "f2.jpg"]);
    expect(batches[1].map((i) => i.id)).toEqual(["f3.jpg", "f4.jpg", "f5.jpg"]);
    expect(batches[2].map((i) => i.id)).toEqual(["f6.jpg", "f7.jpg"]);
    expect(batches[3].map((i) => i.id)).toEqual(["large.pdf"]);
  });
});

describe("getApiHeaders", () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
  });

  it("does not attach stale admin_token on public customer routes by default", () => {
    localStorage.setItem("admin_token", "stale-staff-jwt");
    sessionStorage.setItem("applicationId", "WAQTMN-PD-000123");
    sessionStorage.setItem("applicationUploadToken", "upload-tok-123");

    const publicHeaders = getApiHeaders();
    expect(publicHeaders["Authorization"]).toBeUndefined();
    expect(publicHeaders["X-Application-Id"]).toBe("WAQTMN-PD-000123");
    expect(publicHeaders["X-Application-Upload-Token"]).toBe("upload-tok-123");

    const adminOptInHeaders = getApiHeaders({}, { includeAdminToken: true });
    expect(adminOptInHeaders["Authorization"]).toBe("Bearer stale-staff-jwt");
  });
});
