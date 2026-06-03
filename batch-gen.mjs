// Batch image generator that drives the gpt-image MCP server over JSON-RPC stdio.
// Generates all jersey + cinematic images for the iMART demo site.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";

const require = createRequire(import.meta.url);
const cfg = require(process.env.USERPROFILE + "/.claude.json");
const key = cfg.projects["D:/imart"].mcpServers["gpt-image"].env.OPENAI_API_KEY;

const STUDIO =
  "premium studio product photography, invisible ghost mannequin (no body, no head, no person — just the jersey holding its 3D shape), centered, full jersey visible, dramatic rim lighting, deep charcoal-to-black gradient studio background, soft reflections, ultra sharp, 8k, photorealistic. World Cup edition football (soccer) jersey. No readable text, no real brand logos, tasteful generic crest.";

const jersey = (country, desc) => ({
  outputPath: `generated-images/jersey-${country}.png`,
  size: "1024x1024",
  quality: "high",
  prompt: `${desc} football national team home jersey, ${STUDIO}`,
});

const IMAGES = [
  // Cinematic hero + feature
  {
    outputPath: "generated-images/hero-stadium.png",
    size: "1536x1024",
    quality: "high",
    prompt:
      "Cinematic wide shot of a packed football (soccer) stadium at night, dramatic floodlights, atmospheric haze and floating embers, deep blacks with warm amber and electric blue rim light, lens flare, epic moody sports advertising aesthetic, no text, photorealistic, 8k.",
  },
  {
    outputPath: "generated-images/feature-jersey.png",
    size: "1024x1536",
    quality: "high",
    prompt:
      "A single hero football (soccer) jersey on an invisible ghost mannequin, electric blue and white World Cup edition design, single dramatic spotlight from above, volumetric light, embers, deep black studio background, premium advertising hero shot, ultra detailed fabric, photorealistic, 8k. No readable text, tasteful generic crest.",
  },
  // The classic 8
  jersey("argentina", "Light sky-blue and white vertical striped Argentina"),
  jersey("brazil", "Vivid yellow with green and blue trim Brazil"),
  jersey("france", "Deep navy blue with subtle red and white accents France"),
  jersey("germany", "Clean white with black geometric accents Germany"),
  jersey("spain", "Bold red with golden-yellow accents Spain"),
  jersey("portugal", "Deep crimson red with green collar Portugal"),
  jersey("england", "Pure white with subtle royal-blue and red details England"),
  jersey("netherlands", "Bright vivid orange with black accents Netherlands"),
  // Spotlight / wholesale detail shots
  {
    outputPath: "generated-images/spotlight-fabric.png",
    size: "1024x1024",
    quality: "high",
    prompt:
      "Extreme macro close-up of premium breathable football jersey fabric, fine performance mesh texture, water-repellent droplets, dramatic raking light, blue and amber tones, deep shadows, advertising detail shot, photorealistic, 8k. No text.",
  },
  {
    outputPath: "generated-images/spotlight-stack.png",
    size: "1024x1024",
    quality: "high",
    prompt:
      "A neatly folded stack of colorful football (soccer) jerseys for wholesale, multiple national team colors, premium retail presentation, dramatic studio lighting, dark background, depth of field, advertising shot, photorealistic, 8k. No readable text.",
  },
  {
    outputPath: "generated-images/spotlight-locker.png",
    size: "1024x1024",
    quality: "high",
    prompt:
      "A premium football team locker room, several jerseys hanging in lit lockers, dramatic cinematic lighting, deep shadows with warm amber highlights, atmospheric, advertising aesthetic, photorealistic, 8k. No readable text.",
  },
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
  clientInfo: { name: "batch", version: "1" },
});

let ok = 0, fail = 0;
for (const img of IMAGES) {
  const name = img.outputPath.split("/").pop();
  const t0 = Date.now();
  try {
    const res = await rpc("tools/call", {
      name: "generate_image",
      arguments: img,
    });
    if (res.error) throw new Error(JSON.stringify(res.error));
    const txt = res.result?.content?.[0]?.text || "";
    const exists = fs.existsSync("D:/imart/" + img.outputPath);
    const secs = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`OK   ${name}  (${secs}s)  ${exists ? "" : "[FILE MISSING] "}${txt}`);
    ok++;
  } catch (e) {
    console.log(`FAIL ${name}  ${e.message}`);
    fail++;
  }
}
console.log(`\nDONE  ok=${ok} fail=${fail}`);
process.exit(0);
