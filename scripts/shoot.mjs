import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const base = process.argv[2] || "http://127.0.0.1:3456/";
const out = path.resolve(".shots/site");
const profile = path.resolve(".shots/site-profile");
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await rm(profile, { recursive: true, force: true });

const chrome = spawn(
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--remote-debugging-port=9227", `--user-data-dir=${profile}`],
  { stdio: "ignore" },
);

let ws;
try {
  for (let i = 0; i < 50; i += 1) {
    try {
      await fetch("http://127.0.0.1:9227/json/version");
      break;
    } catch {
      await delay(200);
    }
  }
  const created = await fetch("http://127.0.0.1:9227/json/new?about:blank", { method: "PUT" }).then((r) => r.json());
  ws = new WebSocket(created.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  let seq = 0;
  const pending = new Map();
  const logs = [];
  ws.addEventListener("message", (event) => {
    const data = JSON.parse(event.data);
    if (data.method === "Runtime.exceptionThrown") logs.push("EXC " + JSON.stringify(data.params.exceptionDetails?.exception?.description || data.params.exceptionDetails?.text));
    if (data.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(data.params.type))
      logs.push(data.params.type + " " + data.params.args.map((a) => a.value || a.description).join(" "));
    if (data.id && pending.has(data.id)) {
      pending.get(data.id)(data);
      pending.delete(data.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      const timer = setTimeout(() => reject(new Error(`timeout ${method}`)), 30000);
      pending.set(id, (data) => {
        clearTimeout(timer);
        if (data.error) reject(new Error(JSON.stringify(data.error)));
        else resolve(data.result);
      });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const run = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;
  const shot = async (name) => {
    const r = await send("Page.captureScreenshot", { format: "png" });
    await writeFile(path.join(out, `${name}.png`), Buffer.from(r.data, "base64"));
  };

  await send("Page.enable");
  await send("Runtime.enable");

  async function pass(label, width, height, theme, stops) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    await send("Page.navigate", { url: base });
    await delay(1500);
    await run(`localStorage.setItem("theme","${theme}"); true`);
    await send("Page.reload");
    await delay(3800);
    await shot(`${label}-00-hero`);
    const total = await run("document.documentElement.scrollHeight");
    const info = await run(`({ overflowX: document.documentElement.scrollWidth - innerWidth, theme: document.documentElement.dataset.theme })`);
    console.log(label, "height", total, JSON.stringify(info));
    let n = 1;
    for (const stop of stops) {
      const target = typeof stop === "number" ? String(stop) : `document.querySelector('${stop}').getBoundingClientRect().top + scrollY - 20`;
      await run(`window.scrollTo(0, ${target}); true`);
      await delay(1500);
      await shot(`${label}-${String(n).padStart(2, "0")}`);
      n += 1;
    }
  }

  const desktopStops = ["#work", ".case:nth-child(1)", ".case:nth-child(3)", ".case:nth-child(5)", ".case:nth-child(7)", "#services", "#about", "#contact", "footer"];
  await pass("d-dark", 1440, 900, "dark", desktopStops);

  const hover = async (selector, name) => {
    await run(`window.scrollTo(0, document.querySelector('${selector}').getBoundingClientRect().top + scrollY - 120); true`);
    await delay(1200);
    const box = await run(`(() => { const r = document.querySelector('${selector} .case-media').getBoundingClientRect(); return { x: r.left + r.width * 0.62, y: r.top + r.height * 0.45 }; })()`);
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.x - 40, y: box.y - 30 });
    await delay(80);
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: box.x, y: box.y });
    await delay(1100);
    await shot(name);
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
  };
  await hover(".case:nth-child(1)", "d-dark-hover-aqryl");
  await hover(".case:nth-child(4)", "d-dark-hover-irini");

  await run(`document.querySelectorAll('.filter-chip')[1].click(); true`);
  await delay(1200);
  await run(`window.scrollTo(0, document.querySelector('.work-filter').getBoundingClientRect().top + scrollY - 100); true`);
  await delay(1200);
  await shot("d-dark-filter-product");

  await pass("d-light", 1440, 900, "light", ["#work", ".case:nth-child(3)", "#services", "#contact", "footer"]);
  await hover(".case:nth-child(2)", "d-light-hover-styrkr");
  await pass("w-dark", 1920, 1080, "dark", ["footer"]);
  await pass("m-dark", 390, 844, "dark", [700, "#work", ".case:nth-child(1)", ".case:nth-child(2)", "#services", "footer"]);
  console.log("logs", JSON.stringify(logs.slice(0, 20)));
} finally {
  ws?.close();
  chrome.kill();
}
