// Generate dramatic player portraits (generic athletes in national kits) for the
// diagonal-panel hero, driving the gpt-image MCP server over JSON-RPC stdio.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";

const require = createRequire(import.meta.url);
const cfg = require(process.env.USERPROFILE + "/.claude.json");
const key = cfg.projects["D:/imart"].mcpServers["gpt-image"].env.OPENAI_API_KEY;

const STYLE =
  "intense determined expression looking toward camera, athletic build, mid-shot from the waist up, dark moody near-black studio background, dramatic cinematic lighting with warm orange and subtle teal rim light, volumetric haze, shallow depth of field, photorealistic, ultra detailed skin and fabric, 8k, premium sports advertising hero photography, vertical composition. The face must be a generic anonymous athlete — NOT a real or recognizable person.";

const player = (slug, desc) => ({
  outputPath: `generated-images/player-${slug}.png`,
  size: "1024x1536",
  quality: "high",
  prompt: `Dramatic cinematic portrait of a generic professional footballer wearing the ${desc}, World Cup edition. ${STYLE}`,
});

const IMAGES = [
  player("brazil", "Brazil national team home jersey (vivid yellow with green trim), number 10"),
  player("argentina", "Argentina national team home jersey (light sky-blue and white vertical stripes), number 10"),
  player("france", "France national team home jersey (deep navy blue), number 10"),
  player("portugal", "Portugal national team home jersey (deep crimson red with green accents), number 7"),
  player("england", "England national team home jersey (pure white with navy details), number 9"),
  player("spain", "Spain national team away jersey (deep navy blue with gold accents), number 8"),
];

const p = spawn("node", ["D:/imart/gpt-image-mcp/server.mjs"], {
  env: { ...process.env, OPENAI_API_KEY: key, CLAUDE_PROJECT_DIR: "D:/imart" },
});
p.stderr.on("data", (d) => process.stderr.write("[srv] " + d));

let buf = "";
const waiters = new Map();
p.stdout.on("data", (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i);
    buf = buf.slice(i + 1);
    if (!line.trim()) continue;
    let m;
    try { m = JSON.parse(line); } catch { continue; }
    if (m.id != null && waiters.has(m.id)) {
      waiters.get(m.id)(m);
      waiters.delete(m.id);
    }
  }
});

let nextId = 0;
const rpc = (method, params) =>
  new Promise((resolve) => {
    const id = nextId++;
    waiters.set(id, resolve);
    p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  });

await rpc("initialize", {
  protocolVersion: "2024-11-05",
  capabilities: {},
  clientInfo: { name: "players", version: "1" },
});

let ok = 0, fail = 0;
for (const img of IMAGES) {
  const name = img.outputPath.split("/").pop();
  const t0 = Date.now();
  try {
    const res = await rpc("tools/call", { name: "generate_image", arguments: img });
    if (res.error) throw new Error(JSON.stringify(res.error));
    const txt = res.result?.content?.[0]?.text || "";
    const secs = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`OK   ${name}  (${secs}s)  ${txt}`);
    ok++;
  } catch (e) {
    console.log(`FAIL ${name}  ${e.message}`);
    fail++;
  }
}
console.log(`\nDONE  ok=${ok} fail=${fail}`);
process.exit(0);
