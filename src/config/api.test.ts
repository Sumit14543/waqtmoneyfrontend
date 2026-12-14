import { describe, expect, it } from "vitest";
import {
  extractCrmErrorState,
  formatReapplyDate,
  isCrmBlockedResponse,
  normalizeApiMessage,
} from "./api";

describe("CRM cooldown and error response helpers", () => {
  it("preserves exact API messages without overwriting with hardcoded text", () => {
    expect(
      normalizeApiMessage(
        "Your previous loan application was rejected. You can reapply after 15 Jan 2027.",
        "Fallback"
      )
    ).toBe("Your previous loan application was rejected. You can reapply after 15 Jan 2027.");

    expect(normalizeApiMessage("Application already exists", "Fallback")).toBe(
      "Application already exists"
    );
    expect(normalizeApiMessage("", "Fallback")).toBe("Fallback");
  });

  it("extracts RECENTLY_REJECTED state and formatted reapplyAfter date", () => {
    const state = extractCrmErrorState(
      {
        success: false,
        exists: true,
        blocked: true,
        reason: "RECENTLY_REJECTED",
        rejectedAt: "2026-10-15T10:00:00.000Z",
        reapplyAfter: "2027-01-15T10:00:00.000Z",
        cooldownMonths: 3,
        message: "Your previous loan application was rejected. You can reapply after 15 Jan 2027.",
      },
      409
    );

    expect(state).toEqual({
      blocked: true,
      isRecentlyRejected: true,
      reason: "RECENTLY_REJECTED",
      message: "Your previous loan application was rejected. You can reapply after 15 Jan 2027.",
      reapplyAfter: "2027-01-15T10:00:00.000Z",
      reapplyAfterFormatted: "15 Jan 2027",
      rejectedAt: "2026-10-15T10:00:00.000Z",
      cooldownMonths: 3,
    });
  });

  it("handles active loan 200 exists:true and 409 responses cleanly", () => {
    expect(isCrmBlockedResponse({ exists: false }, 200)).toBe(false);
    expect(isCrmBlockedResponse({ exists: true, message: "Application already exists" }, 200)).toBe(
      true
    );

    const activeState = extractCrmErrorState({ exists: true, message: "Application already exists" }, 200);
    expect(activeState?.blocked).toBe(true);
    expect(activeState?.isRecentlyRejected).toBe(false);
    expect(activeState?.message).toBe("Application already exists");
  });

  it("returns empty string when reapplyAfter date is invalid or missing", () => {
    expect(formatReapplyDate("")).toBe("");
    expect(formatReapplyDate("not-a-date")).toBe("");
  });
});
