import { describe, expect, it } from "vitest";
import { isStoredAvatarPath, ownsAvatarPath, staleAvatarPaths } from "./avatar-storage";

describe("avatar storage", () => {
  it("deletes every stored photo once the avatar is removed", () => {
    expect(staleAvatarPaths("u1", ["avatar-1.png", "avatar-2.png"], null)).toEqual([
      "u1/avatar-1.png",
      "u1/avatar-2.png",
    ]);
  });

  it("keeps only the current photo when the avatar is replaced", () => {
    expect(staleAvatarPaths("u1", ["avatar-1.png", "avatar-2.png"], "u1/avatar-2.png")).toEqual([
      "u1/avatar-1.png",
    ]);
  });

  it("accepts stored photos only from the owner's own folder", () => {
    expect(ownsAvatarPath("u1", "u1/avatar-1.png")).toBe(true);
    expect(ownsAvatarPath("u1", "u2/avatar-1.png")).toBe(false);
    expect(ownsAvatarPath("u1", "u1/../u2/avatar-1.png")).toBe(false);
  });

  it("treats external links as not stored", () => {
    expect(isStoredAvatarPath("https://example.com/a.png")).toBe(false);
    expect(isStoredAvatarPath("u1/avatar-1.png")).toBe(true);
    expect(isStoredAvatarPath(null)).toBe(false);
  });
});
