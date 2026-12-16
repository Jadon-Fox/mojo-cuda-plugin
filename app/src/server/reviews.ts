import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { SavedReview } from "@/lib/review/store";
import type { Target } from "@/lib/review/patterns";

const TARGETS: readonly Target[] = ["sm_86", "sm_75", "unspecified"];

function parseInput(data: unknown): { target: Target; code: string } {
  const d = data as { target?: unknown; code?: unknown };
  if (typeof d?.code !== "string") throw new Error("code must be a string");
  if (!TARGETS.includes(d.target as Target)) throw new Error("unknown target");
  return { target: d.target as Target, code: d.code };
}

export const saveReview = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(parseInput)
  .handler(async ({ data, context }): Promise<SavedReview> => {
    const [{ getSql }, store] = await Promise.all([
      import("@/lib/db"),
      import("@/lib/review/store"),
    ]);
    return store.saveReview(await getSql(), context.userId, data);
  });

export const listReviews = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<SavedReview[]> => {
    const [{ getSql }, store] = await Promise.all([
      import("@/lib/db"),
      import("@/lib/review/store"),
    ]);
    return store.listReviews(await getSql(), context.userId);
  });
