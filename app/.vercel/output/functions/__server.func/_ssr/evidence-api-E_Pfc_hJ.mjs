import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/evidence-api-E_Pfc_hJ.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function joinPath(...parts) {
	return parts.join("/").replace(/\\/g, "/").replace(/\/+/g, "/");
}
function evidenceRoot() {
	return joinPath(process.cwd(), "evidence");
}
function safeId(prefix) {
	return `${prefix}-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`;
}
async function nodeFs() {
	return import("node:fs/promises");
}
async function ensureDir(dir) {
	const { mkdir } = await nodeFs();
	await mkdir(dir, { recursive: true });
}
async function writeEvidenceFiles(kind, id, payload, markdown) {
	const root = evidenceRoot();
	const dir = joinPath(root, kind, id);
	try {
		const { writeFile } = await nodeFs();
		await ensureDir(dir);
		const jsonAbs = joinPath(dir, "evidence.json");
		const mdAbs = joinPath(dir, "REPORT.md");
		await writeFile(jsonAbs, JSON.stringify(payload, null, 2), "utf8");
		await writeFile(mdAbs, markdown, "utf8");
		const indexPath = joinPath(root, "INDEX.jsonl");
		await ensureDir(root);
		const jsonPath = joinPath("evidence", kind, id, "evidence.json");
		const mdPath = joinPath("evidence", kind, id, "REPORT.md");
		await writeFile(indexPath, JSON.stringify({
			id,
			kind,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			jsonPath,
			mdPath
		}) + "\n", {
			encoding: "utf8",
			flag: "a"
		});
		return {
			dir: joinPath("evidence", kind, id),
			jsonPath,
			mdPath,
			persisted: true
		};
	} catch {
		return {
			dir: `(ephemeral)/${kind}/${id}`,
			jsonPath: "",
			mdPath: "",
			persisted: false
		};
	}
}
var persistReviewEvidence_createServerFn_handler = createServerRpc({
	id: "e79be047c94c26272315c7a955f6b26f3b7db2146225c3a0012f43ec99f6ecec",
	name: "persistReviewEvidence",
	filename: "src/lib/profile/evidence-api.ts"
}, (opts) => persistReviewEvidence.__executeServer(opts));
var persistReviewEvidence = createServerFn({ method: "POST" }).validator((data) => data).handler(persistReviewEvidence_createServerFn_handler, async ({ data }) => {
	const id = safeId("review");
	const createdAt = (/* @__PURE__ */ new Date()).toISOString();
	const written = await writeEvidenceFiles("review", id, {
		id,
		kind: "review",
		createdAt,
		title: data.title,
		summary: data.summary,
		sourceIds: data.sourceIds,
		findings: data.findings,
		irs: data.irs,
		aiVisibleOnly: true
	}, [
		`# Active Review Evidence`,
		``,
		`- **id:** \`${id}\``,
		`- **created:** ${createdAt}`,
		`- **title:** ${data.title}`,
		`- **sources:** ${data.sourceIds.join(", ")}`,
		``,
		`## Summary`,
		"```json",
		JSON.stringify(data.summary, null, 2),
		"```",
		``,
		`## Findings (AI-visible patterns)`,
		...data.findings.map((f, i) => {
			const row = typeof f === "object" && f && !Array.isArray(f) ? f : {};
			return [
				`### ${i + 1}. ${String(row.title ?? row.patternId ?? "finding")}`,
				`- severity: **${String(row.severity ?? "")}**`,
				`- score: ${String(row.score ?? "")}`,
				`- blind spot: ${String(row.humanBlindSpot ?? "")}`,
				`- MLIR: ${String(row.mlirAngle ?? "")}`,
				`- recommendation: ${String(row.recommendation ?? "")}`,
				""
			].join("\n");
		}),
		``,
		`## Disk contract`,
		`This report is durable evidence for hypothesis-gated optimization. Do not merge structural kernel changes without linking a review id.`,
		``
	].join("\n"));
	return {
		record: {
			id,
			kind: "review",
			createdAt,
			title: data.title,
			path: written.mdPath || written.dir,
			persisted: written.persisted,
			summary: data.summary
		},
		paths: written
	};
});
var persistExperimentEvidence_createServerFn_handler = createServerRpc({
	id: "a0c523c0bd94b9cd78f5704533c5e913e7160bf9269c4d90a06274236e891187",
	name: "persistExperimentEvidence",
	filename: "src/lib/profile/evidence-api.ts"
}, (opts) => persistExperimentEvidence.__executeServer(opts));
var persistExperimentEvidence = createServerFn({ method: "POST" }).validator((data) => data).handler(persistExperimentEvidence_createServerFn_handler, async ({ data }) => {
	const id = safeId("experiment");
	const createdAt = (/* @__PURE__ */ new Date()).toISOString();
	const written = await writeEvidenceFiles("experiment", id, {
		id,
		kind: "experiment",
		createdAt,
		title: data.title,
		aggregate: data.aggregate,
		results: data.results,
		mlirDriven: true
	}, [
		`# MLIR Hypothesis Experiment Evidence`,
		``,
		`- **id:** \`${id}\``,
		`- **created:** ${createdAt}`,
		`- **title:** ${data.title}`,
		``,
		`## Aggregate`,
		"```json",
		JSON.stringify(data.aggregate, null, 2),
		"```",
		``,
		`## Results`,
		...data.results.map((r, i) => {
			const row = typeof r === "object" && r && !Array.isArray(r) ? r : {};
			const h = typeof row.hypothesis === "object" && row.hypothesis && !Array.isArray(row.hypothesis) ? row.hypothesis : {};
			return [
				`### ${i + 1}. ${String(h.title ?? row.hypothesisId ?? "experiment")}`,
				`- status: **${String(row.status ?? "")}**`,
				`- claim: ${String(h.claim ?? "")}`,
				`- MLIR capability: ${String(h.mlirCapability ?? "")}`,
				`- falsify if: ${String(h.falsifyIf ?? "")}`,
				`- notes: ${JSON.stringify(row.notes ?? [])}`,
				""
			].join("\n");
		}),
		``,
		`## Experimental sources`,
		`Full experimental implementations are embedded in evidence.json under each result's experimentalSource field.`,
		``
	].join("\n"));
	if (written.persisted) {
		const dir = joinPath(evidenceRoot(), "experiment", id, "impl");
		try {
			const { writeFile } = await nodeFs();
			await ensureDir(dir);
			for (const r of data.results) {
				const row = typeof r === "object" && r && !Array.isArray(r) ? r : {};
				const hid = String(row.hypothesisId ?? "H");
				const src = String(row.experimentalSource ?? "");
				await writeFile(joinPath(dir, `${hid}.mojo.txt`), src, "utf8");
			}
		} catch {}
	}
	return {
		record: {
			id,
			kind: "experiment",
			createdAt,
			title: data.title,
			path: written.mdPath || written.dir,
			persisted: written.persisted,
			summary: data.aggregate
		},
		paths: written
	};
});
var listEvidence_createServerFn_handler = createServerRpc({
	id: "0f5104c7cfde033c89a45c2fddca6b7e36a5141b950f603c1fd5fdeff9821900",
	name: "listEvidence",
	filename: "src/lib/profile/evidence-api.ts"
}, (opts) => listEvidence.__executeServer(opts));
var listEvidence = createServerFn({ method: "GET" }).handler(listEvidence_createServerFn_handler, async () => {
	try {
		const { readFile } = await nodeFs();
		const root = evidenceRoot();
		await ensureDir(root);
		const indexPath = joinPath(root, "INDEX.jsonl");
		let text = "";
		try {
			text = await readFile(indexPath, "utf8");
		} catch {
			return {
				entries: [],
				root: "evidence"
			};
		}
		const entries = [];
		for (const line of text.split("\n")) {
			if (!line.trim()) continue;
			try {
				const row = JSON.parse(line);
				entries.push({
					id: row.id,
					kind: row.kind,
					createdAt: row.createdAt,
					title: row.id,
					path: row.mdPath || row.jsonPath,
					persisted: true,
					summary: {}
				});
			} catch {}
		}
		entries.reverse();
		return {
			entries,
			root: "evidence"
		};
	} catch {
		return {
			entries: [],
			root: "evidence"
		};
	}
});
var readEvidenceFile_createServerFn_handler = createServerRpc({
	id: "aaf7890c3d43f2242c180366f2c26915879bad5caf1761f15a928666d66a196c",
	name: "readEvidenceFile",
	filename: "src/lib/profile/evidence-api.ts"
}, (opts) => readEvidenceFile.__executeServer(opts));
var readEvidenceFile = createServerFn({ method: "POST" }).validator((data) => data).handler(readEvidenceFile_createServerFn_handler, async ({ data }) => {
	const rel = data.relativePath.replace(/^\/+/, "");
	if (rel.includes("..") || !rel.startsWith("evidence/")) throw new Error("Invalid evidence path");
	const { readFile } = await nodeFs();
	return {
		path: rel,
		text: await readFile(joinPath(process.cwd(), rel), "utf8")
	};
});
var listEvidenceTree_createServerFn_handler = createServerRpc({
	id: "e82bb903b536b2e38764dd4a2d8fbc9bd55e6e620b16a87aa81b031f9b998d3f",
	name: "listEvidenceTree",
	filename: "src/lib/profile/evidence-api.ts"
}, (opts) => listEvidenceTree.__executeServer(opts));
var listEvidenceTree = createServerFn({ method: "GET" }).handler(listEvidenceTree_createServerFn_handler, async () => {
	const { readdir } = await nodeFs();
	async function walk(dir, rel, depth) {
		if (depth > 4) return [];
		let names = [];
		try {
			names = await readdir(dir);
		} catch {
			return [];
		}
		const out = [];
		for (const name of names.sort()) {
			const abs = joinPath(dir, name);
			const r = joinPath(rel, name);
			out.push(r);
			const nested = await walk(abs, r, depth + 1);
			if (nested.length) out.push(...nested);
		}
		return out;
	}
	try {
		const root = evidenceRoot();
		await ensureDir(root);
		return { files: (await walk(root, "evidence", 0)).filter((f) => f.includes(".")).slice(0, 200) };
	} catch {
		return { files: [] };
	}
});
//#endregion
export { listEvidenceTree_createServerFn_handler, listEvidence_createServerFn_handler, persistExperimentEvidence_createServerFn_handler, persistReviewEvidence_createServerFn_handler, readEvidenceFile_createServerFn_handler };
