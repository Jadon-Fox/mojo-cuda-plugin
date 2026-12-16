import type { Sql } from "../db";
import { assertReviewable, reviewSource, type Finding, type Target } from "./patterns.ts";

export interface SavedReview {
  id: string;
  target: Target;
  code: string;
  findings: Finding[];
  createdAt: string;
}

interface Row {
  id: string;
  target: Target;
  code: string;
  findings: Finding[] | string;
  created_at: string | Date;
}

function toSaved(r: Row): SavedReview {
  return {
    id: r.id,
    target: r.target,
    code: r.code,
    findings: typeof r.findings === "string" ? (JSON.parse(r.findings) as Finding[]) : r.findings,
    createdAt: new Date(r.created_at).toISOString(),
  };
}

/** Run the checks and store the result for `userId`. */
export async function saveReview(
  sql: Sql,
  userId: string,
  input: { target: Target; code: string },
): Promise<SavedReview> {
  assertReviewable(input);
  const findings = reviewSource(input);
  const id = crypto.randomUUID();
  const rows = await sql<Row>`
    insert into reviews (id, user_id, target, code, findings)
    values (${id}, ${userId}, ${input.target}, ${input.code}, ${JSON.stringify(findings)}::jsonb)
    returning id, target, code, findings, created_at`;
  return toSaved(rows[0]!);
}

/** Newest first, at most 50, only `userId`'s rows. */
export async function listReviews(sql: Sql, userId: string): Promise<SavedReview[]> {
  const rows = await sql<Row>`
    select id, target, code, findings, created_at
    from reviews where user_id = ${userId}
    order by created_at desc limit 50`;
  return rows.map(toSaved);
}
