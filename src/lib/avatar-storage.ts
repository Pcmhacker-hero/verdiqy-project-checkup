/** True when a saved avatar value is a file in the private avatars bucket, not an external link. */
export function isStoredAvatarPath(value: string | null | undefined): value is string {
  return !!value && !/^https?:\/\//i.test(value);
}

/** A stored avatar must live in the owner's own folder. */
export function ownsAvatarPath(userId: string, path: string): boolean {
  return path.startsWith(`${userId}/`) && !path.includes("..");
}

/**
 * Files in the owner's folder that are no longer the current avatar. They are
 * deleted so links issued earlier stop working the moment the avatar changes.
 */
export function staleAvatarPaths(
  userId: string,
  fileNames: string[],
  current: string | null | undefined,
): string[] {
  return fileNames.map((name) => `${userId}/${name}`).filter((path) => path !== current);
}
