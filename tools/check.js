#!/usr/bin/env node
// CampusBuzz · self-check for every week.
//
//   node tools/check.js <week>              e.g.  node tools/check.js 4
//   node tools/check.js 13 <api-url> [<client-url>]
//
// Run it from the repo folder (the one with README.md). It needs Node 22, nothing else.
// A green ✓ means the check passed. A red ✗ tells you what it expected and what it got.
// It is a quick self-check, not your grade: your faculty still looks at the app running live.

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const WEEK = Number(args[0]);
let API = "http://localhost:5000";

// ---------- printing ----------
const useColour = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, text) => (useColour ? "\x1b[" + code + "m" + text + "\x1b[0m" : text);
const green = (t) => paint("32", t);
const red = (t) => paint("31", t);
const grey = (t) => paint("90", t);
const bold = (t) => paint("1", t);
const yellow = (t) => paint("33", t);

let passed = 0;
let failed = 0;
const byOwner = {};

function result(owner, label, ok, detail) {
  byOwner[owner] = byOwner[owner] || { passed: 0, failed: 0 };
  if (ok) {
    passed++;
    byOwner[owner].passed++;
    console.log("  " + green("✓") + " " + grey("[" + owner + "]") + " " + label);
  } else {
    failed++;
    byOwner[owner].failed++;
    console.log("  " + red("✗") + " " + grey("[" + owner + "]") + " " + label);
    if (detail) console.log("      " + yellow("→ " + detail));
  }
}

// Runs one check. fn returns true, or a string explaining what went wrong.
async function check(owner, label, fn) {
  try {
    const outcome = await fn();
    if (outcome === true) result(owner, label, true);
    else result(owner, label, false, typeof outcome === "string" ? outcome : "not yet");
  } catch (error) {
    if (error && error.serverDown) throw error;
    result(owner, label, false, error && error.message ? error.message : String(error));
  }
}

function byEye(text) {
  console.log("  " + grey("☐ [check by eye] " + text));
}

function section(title) {
  console.log("\n" + bold(title));
}

// ---------- files ----------
function file(rel) {
  return path.join(ROOT, rel);
}

function exists(rel) {
  return fs.existsSync(file(rel));
}

function read(rel) {
  return exists(rel) ? fs.readFileSync(file(rel), "utf8") : "";
}

// Removes comments so TODO notes in the starter files don't count as your code.
function code(rel) {
  let text = read(rel);
  text = text.replace(/<!--[\s\S]*?-->/g, "");
  text = text.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, "");
  text = text.replace(/\/\*[\s\S]*?\*\//g, "");
  text = text.replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
  return text;
}

function count(text, regex) {
  const matches = text.match(new RegExp(regex.source, regex.flags.includes("g") ? regex.flags : regex.flags + "g"));
  return matches ? matches.length : 0;
}

function needFile(rel) {
  return exists(rel) ? true : "missing file " + rel;
}

function has(rel, regex, what) {
  if (!exists(rel)) return "missing file " + rel;
  return regex.test(code(rel)) ? true : rel + ": " + what;
}

function filesIn(rel, ext) {
  if (!exists(rel)) return [];
  return fs.readdirSync(file(rel)).filter((name) => ext.some((e) => name.toLowerCase().endsWith(e)));
}

function git(argsList) {
  const out = spawnSync("git", argsList, { cwd: ROOT, encoding: "utf8" });
  return { ok: out.status === 0, text: (out.stdout || "").trim() };
}

function buildClient() {
  if (!exists("client/node_modules")) return "run npm install in client/ first";
  const out = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", ["run", "build"], {
    cwd: file("client"),
    encoding: "utf8",
    shell: process.platform === "win32"
  });
  if (out.status === 0) return true;
  const lines = ((out.stdout || "") + (out.stderr || "")).split("\n").filter((l) => /error/i.test(l));
  return "npm run build failed: " + (lines[0] || "see the error with npm run build in client/").trim();
}

// ---------- HTTP ----------
async function http(method, urlPath, options = {}) {
  const headers = Object.assign({}, options.headers || {});
  if (options.user) headers["x-user-id"] = options.user;
  if (options.token) headers.Authorization = "Bearer " + options.token;
  let body;
  if (options.raw !== undefined) {
    headers["Content-Type"] = "application/json";
    body = options.raw;
  } else if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }
  let response;
  try {
    response = await fetch((options.base || API) + urlPath, { method, headers, body });
  } catch (error) {
    const down = new Error("Can't reach " + (options.base || API));
    down.serverDown = true;
    throw down;
  }
  const text = await response.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return { status: response.status, json, text, headers: response.headers };
}

const get = (p, o) => http("GET", p, o);
const post = (p, body, o = {}) => http("POST", p, Object.assign({ body }, o));
const put = (p, body, o = {}) => http("PUT", p, Object.assign({ body }, o));
const del = (p, o) => http("DELETE", p, o);

function expectStatus(reply, wanted) {
  const list = Array.isArray(wanted) ? wanted : [wanted];
  if (list.includes(reply.status)) return true;
  const missing = reply.text && reply.text.match(/Cannot (GET|POST|PUT|DELETE) ([^<\s]+)/);
  if (reply.status === 404 && missing) return "the route " + missing[1] + " " + missing[2] + " doesn't exist yet";
  const msg = reply.json && reply.json.message ? " (" + reply.json.message + ")" : "";
  return "expected " + list.join(" or ") + ", got " + reply.status + msg;
}

function listOf(reply) {
  if (Array.isArray(reply.json)) return reply.json;
  if (reply.json && Array.isArray(reply.json.posts)) return reply.json.posts;
  if (reply.json && Array.isArray(reply.json.comments)) return reply.json.comments;
  return null;
}

function expectCount(reply, n) {
  if (reply.status !== 200) return expectStatus(reply, 200);
  const list = listOf(reply);
  if (!list) return "expected a list, got " + reply.text.slice(0, 80);
  return list.length === n ? true : "expected " + n + ", got " + list.length;
}

async function serverUp() {
  try {
    const reply = await get("/api/health");
    return reply.status === 200;
  } catch {
    return false;
  }
}

// The 230-word practice text (Robotics Club open day), supplied in web/data/.
const SAMPLE_BODY = read("web/data/sample-post-230-words.txt") || read("server/data/sample-post-230-words.txt");
const SAMPLE_POST = { title: "Robotics Club open day", category: "CLUBS", tags: ["robotics", "open-day"], body: SAMPLE_BODY };
const words = (n) => Array.from({ length: n }, (_, i) => "word" + i).join(" ");

async function login(email, password) {
  const reply = await post("/api/auth/login", { email, password });
  return reply.json && reply.json.token ? reply.json.token : null;
}

// =====================================================================
// The weeks
// =====================================================================
const WEEKS = {};

const HACKATHON_WINNERS = "hackathon-winners-meet-team-nullpointer";
const REACT_DRAFT_SLUG = "my-first-react-app-three-mistakes-i-made";
const GIT_TITLE = "Git in 10 minutes: the six commands I use daily";

// ---------- Week 0: setup ----------
WEEKS[0] = {
  title: "Setup",
  start: "your cloned squad repo, opened in VS Code",
  async run() {
    section("Your laptop");
    await check("all", "Node.js 22 or newer", () => {
      const major = Number(process.versions.node.split(".")[0]);
      return major >= 22 ? true : "you have Node " + process.versions.node + ": install Node 22 LTS from nodejs.org";
    });
    await check("all", "Git is installed", () => (git(["--version"]).ok ? true : "install Git from git-scm.com"));
    byEye("Optional until Week 4: if Node.js isn't installed yet, use the browser checks in each week's README");

    section("Your squad repo");
    await check("all", "This folder is a Git repo with a GitHub remote", () => {
      const g = git(["remote", "get-url", "origin"]);
      return g.ok && g.text ? true : "clone your squad repo from GitHub (don't download the zip)";
    });
    await check("all", "The repo is named like wad-a03-campusbuzz", () => {
      const g = git(["remote", "get-url", "origin"]);
      return /wad-[a-z]\d{2}-campusbuzz(\.git)?$/i.test(g.text) ? true : "the repo is " + (g.text || "unknown") + ": rename it on GitHub to your squad name";
    });
    await check("all", "docs/team-and-features.md has your squad and names", () => {
      const doc = read("docs/team-and-features.md");
      if (/\*\*Squad ID:\*\*\s*_+/.test(doc)) return "fill in Section, Squad ID and repo name";
      const rows = doc.split("\n").filter((l) => /^\| F[123] ·/.test(l));
      const empty = rows.filter((l) => l.split("|")[2].trim() === "");
      return empty.length ? "add the owner's name for " + empty.map((l) => l.split("|")[1].trim()).join(", ") : true;
    });
    byEye("GitHub → Settings → Collaborators: your teammates and bhapra are invited");
  }
};

// ---------- Week 1 ----------
WEEKS[1] = {
  title: "Four responsive pages",
  start: "your four pages in web/",
  async run() {
    section("Home page (together)");
    await check("all", "index.html has the four category tiles", () => {
      const html = code("web/index.html");
      const missing = ["Tech", "Clubs", "Placements", "Campus life"].filter((c) => !new RegExp(c, "i").test(html.replace(/<h1[\s\S]*?<\/h1>|<p>Posts by[\s\S]*?<\/p>/g, "")));
      return missing.length === 0 ? true : "missing: " + missing.join(", ");
    });
    await check("all", "The category icons have alt text", () => {
      const imgs = code("web/index.html").match(/<img[^>]*>/gi) || [];
      if (imgs.length < 4) return "show the four icons from images/";
      return imgs.every((i) => /alt="[^"]+"/.test(i)) ? true : "give every <img> an alt text";
    });
    await check("all", "Read the Buzz and Write a post buttons", () => {
      const html = code("web/index.html");
      if (!/href="buzz\.html"[^>]*>\s*Read the Buzz/i.test(html)) return 'add "Read the Buzz" linking to buzz.html';
      return /href="write\.html"[^>]*>\s*Write a post/i.test(html) ? true : 'add "Write a post" linking to write.html';
    });
    await check("all", "Every page links to all four pages", () => {
      const pages = ["index.html", "buzz.html", "write.html", "my-posts.html"];
      for (const page of pages) {
        const html = code("web/" + page);
        if (!html) return "missing web/" + page;
        const missing = pages.filter((p) => !html.includes('href="' + p + '"'));
        if (missing.length) return page + " has no link to " + missing.join(", ");
      }
      return true;
    });

    section("F1 · Read · buzz.html");
    await check("F1", "A search box and a category dropdown with 5 options", () => {
      const html = code("web/buzz.html");
      if (!/<input[^>]*(type="search"|type="text")/i.test(html)) return "add a search <input>";
      const select = html.match(/<select[\s\S]*?<\/select>/i);
      if (!select) return "add a category <select>";
      const options = count(select[0], /<option/i);
      return options >= 5 ? true : "the dropdown has " + options + " options, needs 5";
    });
    await check("F1", "8 post cards with tags, writer and reading time", () => {
      const html = code("web/buzz.html");
      const times = count(html, /min read/i);
      if (times < 8) return "found " + times + ' "min read" lines, need 8 cards';
      const tags = count(html, /#[a-z][a-z-]+/);
      return tags >= 8 ? true : "found " + tags + " #tags, each card needs its tags";
    });
    await check("F1", "CSS Grid with a media query (4 per row on a laptop)", () => {
      const css = code("web/css/style.css") + code("web/buzz.html");
      if (!/display\s*:\s*grid/i.test(css)) return "use display: grid for the post cards";
      if (!/@media/i.test(css)) return "add a @media rule for the laptop layout";
      return /repeat\(\s*4|1fr\s+1fr\s+1fr\s+1fr/i.test(css) ? true : "make 4 columns on a laptop";
    });
    await check("F1", "Flexbox for the search row", () =>
      /display\s*:\s*flex|class="[^"]*d-flex/i.test(code("web/css/style.css") + code("web/buzz.html"))
        ? true
        : "use Flexbox (display: flex or Bootstrap d-flex) for the search row");

    section("F2 · Write · write.html");
    await check("F2", "Title, Category, Tags and Body, each with a label", () => {
      const html = code("web/write.html");
      if (!/<select/i.test(html)) return "Category must be a dropdown (<select>)";
      if (!/<textarea/i.test(html)) return "Body must be a large <textarea>";
      const labels = count(html, /<label/i);
      return labels >= 4 ? true : "found " + labels + " <label>s, need 4";
    });
    await check("F2", 'The line "0 words · 1 min read"', () =>
      /0 words · 1 min read/.test(code("web/write.html")) ? true : 'add "0 words · 1 min read" under the body');
    await check("F2", "Save draft and Submit for review buttons", () => {
      const html = code("web/write.html");
      if (!/Save draft/i.test(html)) return "add a Save draft button";
      return /Submit for review/i.test(html) ? true : "add a Submit for review button";
    });
    await check("F2", "The Before you submit box", () =>
      /100 words/i.test(code("web/write.html")) ? true : 'list the rules: "at least 100 words" and the others');

    section("F3 · Review · my-posts.html");
    await check("F3", "Four filter buttons", () => {
      const html = code("web/my-posts.html");
      const missing = ["All", "Draft", "In review", "Published"].filter((w) => !new RegExp(">\\s*" + w + "\\s*<").test(html));
      return missing.length ? "missing buttons: " + missing.join(", ") : true;
    });
    await check("F3", "Rahul's five posts", () => {
      const html = code("web/my-posts.html");
      const missing = ["Code Sprint 2026", "My first React app", "Library now open", "Git in 10 minutes", "Cracking the aptitude"].filter((t) => !html.includes(t));
      return missing.length ? "missing: " + missing.join(", ") : true;
    });
    await check("F3", "A coloured badge for each status", () =>
      count(code("web/my-posts.html"), /badge/) >= 5 ? true : "add a badge to each of the 5 cards");

    section("Check by eye (F12 → phone icon → width 360)");
    byEye("At 360 px nothing scrolls sideways and the navbar folds into ☰");
    byEye("Buzz: 1 card per row on a phone, 4 on a laptop");
  }
};

// ---------- Week 2 ----------
function runWriteSandbox() {
  const vm = require("vm");
  const store = {};
  const fake = new Proxy(function () {}, {
    get: (target, key) => (key === Symbol.toPrimitive ? () => "" : key === "length" ? 0 : fake),
    apply: () => fake,
    set: () => true,
    construct: () => fake
  });
  const sandbox = {
    console: { log() {}, error() {}, warn() {} },
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
      clear: () => { for (const k of Object.keys(store)) delete store[k]; }
    },
    document: fake,
    window: fake,
    bootstrap: fake,
    location: { search: "" },
    URLSearchParams,
    alert() {},
    fetch: () => new Promise(() => {}),
    setTimeout() {},
    JSON,
    Math
  };
  vm.createContext(sandbox);
  vm.runInContext(read("web/js/helpers.js"), sandbox, { timeout: 2000 });
  vm.runInContext(read("web/js/write.js"), sandbox, { timeout: 2000 });
  return sandbox;
}

WEEKS[2] = {
  title: "Pages that respond",
  start: "the supplied data.js and helpers.js, and no saved draft",
  async run() {
    section("Together");
    for (const [page, own] of [["buzz.html", ["data.js", "buzz.js"]], ["write.html", ["helpers.js", "write.js"]], ["my-posts.html", ["data.js", "my-posts.js"]]]) {
      await check("all", page + " loads " + own.join(" + "), () => {
        const html = code("web/" + page);
        const missing = own.filter((f) => !html.includes('src="js/' + f + '"'));
        return missing.length ? 'add <script src="js/' + missing[0] + '"></script>' : true;
      });
    }

    section("F1 · Read · js/buzz.js");
    await check("F1", "Only PUBLISHED posts are drawn, with a loop", () => {
      const js = code("web/js/buzz.js");
      if (!/POSTS/.test(js)) return "use the POSTS list from data.js";
      if (!/PUBLISHED/.test(js)) return 'keep only status "PUBLISHED"';
      return /for\s*\(/.test(js) ? true : "use a for loop";
    });
    await check("F1", "Search reacts while typing, category reacts on change", () => {
      const js = code("web/js/buzz.js") + code("web/buzz.html");
      if (!/["']input["']|oninput/.test(js)) return 'listen for the "input" event on the search box';
      return /["']change["']|onchange/.test(js) ? true : 'listen for the "change" event on the dropdown';
    });
    await check("F1", "A card opens a Bootstrap modal", () =>
      /modal/i.test(code("web/js/buzz.js") + code("web/buzz.html")) ? true : "open the post's details in a Bootstrap modal");

    section("F2 · Write · js/write.js");
    await check("F2", "readingTime: 230 words → 2, 450 → 3, 0 → 1", () => {
      const box = runWriteSandbox();
      if (typeof box.readingTime !== "function") return "write function readingTime(words)";
      const got = [box.readingTime(230), box.readingTime(450), box.readingTime(0)];
      return got.join() === "2,3,1" ? true : "got " + got.join(", ");
    });
    await check("F2", 'readTags("Hackathon, Coding-Club") → ["hackathon", "coding-club"]', () => {
      const box = runWriteSandbox();
      if (typeof box.readTags !== "function") return "write function readTags(text)";
      const got = JSON.stringify(Array.from(box.readTags("Hackathon, Coding-Club") || []));
      return got === '["hackathon","coding-club"]' ? true : "got " + got;
    });
    await check("F2", "The supplied countWords counts the sample as 230", () => {
      const box = runWriteSandbox();
      const n = box.countWords(SAMPLE_BODY);
      return n === 230 ? true : "got " + n + " (don't change helpers.js)";
    });
    await check("F2", "The word count updates on every key press", () =>
      /["']input["']|oninput/.test(code("web/js/write.js") + code("web/write.html")) ? true : 'listen for "input" on the body box');
    await check("F2", "The draft is kept in localStorage", () => {
      const js = code("web/js/write.js");
      if (!/localStorage\.setItem/.test(js)) return "save the draft with localStorage.setItem";
      return /localStorage\.getItem/.test(js) ? true : "load it back with localStorage.getItem when the page opens";
    });
    await check("F2", "Submit checks the title (5–80) and 100 words", () => {
      const js = code("web/js/write.js");
      if (!/\b80\b/.test(js) || !/\b5\b/.test(js)) return "check the title has 5 to 80 characters";
      return /\b100\b/.test(js) ? true : "check for at least 100 words";
    });
    await check("F2", "Submit opens the Sent for review modal", () =>
      /modal/i.test(code("web/js/write.js") + code("web/write.html")) ? true : 'add the "Sent for review" modal');

    section("F3 · Review · js/my-posts.js");
    await check("F3", "Rahul's posts (u1) are drawn from POSTS", () => {
      const js = code("web/js/my-posts.js");
      if (!/POSTS/.test(js)) return "use the POSTS list from data.js";
      return /u1|CURRENT_USER/.test(js) ? true : 'keep only authorId "u1"';
    });
    await check("F3", "View note uses a Bootstrap collapse", () => {
      const text = code("web/js/my-posts.js") + code("web/my-posts.html");
      if (!/reviewNote/.test(text)) return "show the editor's reviewNote";
      return /collapse/.test(text) ? true : "use a Bootstrap collapse for the note";
    });
    await check("F3", "Status filter and a hover transition", () => {
      const filters = /IN_REVIEW|in review/i.test(code("web/js/my-posts.js"));
      if (!filters) return "make the filter buttons show only posts with that status";
      return /transition/.test(code("web/css/style.css") + code("web/my-posts.html")) ? true : "add a small CSS transition on hover";
    });

    section("Check by eye (Live Server, no saved draft)");
    byEye('Search "hackathon" shows 3; Clubs shows 4; a card opens its modal');
    byEye('Pasting the 230-word sample shows "230 words · 2 min read"; Save draft survives a refresh');
    byEye('Submit refuses "Hi", 4 tags or 42 words; In review shows only p10; p05\'s note opens');
  }
};

// ---------- Week 3 ----------
WEEKS[3] = {
  title: "Modern JavaScript and live data",
  start: "the JSON files, opened with Live Server",
  async run() {
    section("Together");
    await check("all", "Pages no longer load data.js", () => {
      const using = ["buzz.html", "write.html", "my-posts.html"].filter((p) => code("web/" + p).includes("js/data.js"));
      return using.length ? "remove data.js from " + using.join(", ") : true;
    });

    const modern = async (owner, rel) => {
      await check(owner, rel + " uses fetch with async/await", () => {
        const js = code(rel);
        if (!/fetch\s*\(/.test(js)) return "load the JSON with fetch";
        return /async[\s\S]*await/.test(js) ? true : "use async and await";
      });
      await check(owner, rel + " uses an arrow function, destructuring and a template literal", () => {
        const js = code(rel);
        if (!/=>/.test(js)) return "use an arrow function";
        if (!/(const|let|var)\s*[{[]|\(\s*\{[^)]*\}\s*\)\s*=>/.test(js)) return "use destructuring, e.g. const { title, category } = post";
        return /`[^`]*\$\{/.test(js) ? true : "use a template literal with ${...}";
      });
    };

    section("F1 · Read");
    await modern("F1", "web/js/buzz.js");
    await check("F1", "A loading spinner and a Try again button", () => {
      const text = code("web/js/buzz.js") + code("web/buzz.html");
      if (!/spinner/i.test(text)) return "show a spinner while loading";
      return /Try again/i.test(text) ? true : "show a Try again button when loading fails";
    });

    section("F2 · Write");
    await modern("F2", "web/js/write.js");
    await check("F2", "Edit mode reads ?id= from the address", () =>
      /URLSearchParams|location\.search/.test(code("web/js/write.js")) ? true : "read the id with new URLSearchParams(location.search)");
    await check("F2", "The draft is updated with spread", () =>
      /\{\s*\.\.\.\s*\w+/.test(code("web/js/write.js")) ? true : "update with { ...draft, title: newTitle }");

    section("F3 · Review");
    await modern("F3", "web/js/my-posts.js");
    await check("F3", "Posts sorted newest first with a spinner", () => {
      const text = code("web/js/my-posts.js") + code("web/my-posts.html");
      if (!/\.sort\s*\(/.test(text)) return "sort the posts newest first";
      return /spinner/i.test(text) ? true : "show a spinner while loading";
    });

    section("Check by eye");
    byEye("Rename posts.json: the error and Try again show (then rename it back!)");
    byEye("write.html?id=p05 opens with p05's title and shows 350 words");
  }
};

// ---------- Week 4 ----------
WEEKS[4] = {
  api: true,
  title: "My first API",
  start: "a freshly restarted server (the arrays reset): cd server, npm run dev",
  async run() {
    section("Together");
    await check("all", "GET /api/health answers ok", async () => {
      const r = await get("/api/health");
      return r.status === 200 && r.json && r.json.status === "ok" ? true : expectStatus(r, 200);
    });

    section("F1 · Read · routes/posts.js");
    await check("F1", "GET /api/posts gives the 18 published posts", async () => expectCount(await get("/api/posts"), 18));
    await check("F1", "?category=TECH gives 5", async () => expectCount(await get("/api/posts?category=TECH"), 5));
    await check("F1", "?tag=beginners gives 4", async () => expectCount(await get("/api/posts?tag=beginners"), 4));
    await check("F1", "GET /api/posts/" + HACKATHON_WINNERS + " gives the post", async () => {
      const r = await get("/api/posts/" + HACKATHON_WINNERS);
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json && r.json._id === "p08" ? true : "expected p08, got " + r.text.slice(0, 60);
    });
    await check("F1", "An unknown slug gives 404", async () => expectStatus(await get("/api/posts/no-such-post"), 404));
    await check("F1", "A draft's slug gives 404 (only published posts are public)", async () =>
      expectStatus(await get("/api/posts/" + REACT_DRAFT_SLUG), 404));
    await check("F1", "GET /api/posts/p08/comments gives 3", async () => expectCount(await get("/api/posts/p08/comments"), 3));
    await check("F1", "Comments on p10 (in review) give 404", async () => expectStatus(await get("/api/posts/p10/comments"), 404));
    await check("F1", "POST a comment on p08 gives 201", async () => {
      const r = await post("/api/posts/p08/comments", { userId: "u1", text: "Is it open to 1st years?" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json && r.json.postId === "p08" ? true : "the reply should be the new comment with postId p08";
    });

    section("F2 · Write · routes/write.js");
    let draft = null;
    await check("F2", "POST the 230-word sample gives 201", async () => {
      const r = await post("/api/posts", { authorId: "u1", ...SAMPLE_POST });
      draft = r.json;
      return expectStatus(r, 201);
    });
    await check("F2", "It is p25, 230 words, reading time 2, DRAFT", () => {
      if (!draft) return "needs the POST above";
      const { _id, words: w, readingTime, status } = draft;
      return _id === "p25" && w === 230 && readingTime === 2 && status === "DRAFT"
        ? true
        : "got " + _id + ", " + w + " words, reading time " + readingTime + ", " + status;
    });
    await check("F2", "Its slug is robotics-club-open-day", () =>
      draft && draft.slug === "robotics-club-open-day" ? true : "got " + (draft && draft.slug) + " (use the supplied addExtras)");
    await check("F2", "PUT /api/posts/p25 saves changes (new word count, same slug)", async () => {
      const r = await put("/api/posts/p25", { ...SAMPLE_POST, body: SAMPLE_BODY + " " + words(20) });
      if (r.status !== 200) return expectStatus(r, 200);
      if (r.json.words !== 250) return "expected 250 words, got " + r.json.words;
      return r.json.slug === "robotics-club-open-day" ? true : "the slug changed to " + r.json.slug;
    });
    await check("F2", "Submitting p25 moves it to IN_REVIEW", async () => {
      const r = await put("/api/posts/p25/submit", {});
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.status === "IN_REVIEW" ? true : "got " + r.json.status;
    });
    await check("F2", "Submitting p24 (61 words) gives 400", async () => expectStatus(await put("/api/posts/p24/submit", {}), 400));

    section("F3 · Review · routes/review.js");
    await check("F3", "Rahul (?userId=u1) now has 6 posts, newest p25", async () => {
      const r = await get("/api/my-posts?userId=u1");
      const ok = expectCount(r, 6);
      if (ok !== true) return ok;
      return r.json[0]._id === "p25" ? true : "newest first: expected p25 first, got " + r.json[0]._id;
    });
    await check("F3", "The review queue has 4, oldest first (p17)", async () => {
      const r = await get("/api/review-queue");
      const ok = expectCount(r, 4);
      if (ok !== true) return ok;
      return r.json[0]._id === "p17" ? true : "oldest first: expected p17 first, got " + r.json[0]._id;
    });
    await check("F3", "Publishing p10 → PUBLISHED", async () => {
      const r = await put("/api/posts/p10/status", { status: "PUBLISHED" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.status === "PUBLISHED" ? true : "got " + r.json.status;
    });
    await check("F3", "…and the posts list is now 19", async () => expectCount(await get("/api/posts"), 19));
    await check("F3", "Sending p17 back with a note → DRAFT with the note", async () => {
      const r = await put("/api/posts/p17/status", { status: "DRAFT", note: "Add the date." });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.status === "DRAFT" && r.json.reviewNote === "Add the date." ? true : "got " + r.json.status + ", note " + r.json.reviewNote;
    });
    await check("F3", "Publishing p01 (already published) → 409", async () =>
      expectStatus(await put("/api/posts/p01/status", { status: "PUBLISHED" }), 409));

    section("Swagger and Postman");
    await check("all", "Swagger lists the 10 endpoints", () => {
      delete require.cache[file("server/docs/openapi.js")];
      const spec = require(file("server/docs/openapi.js"));
      let n = 0;
      for (const [p, ops] of Object.entries(spec.paths || {})) {
        if (p === "/api/health") continue;
        n += Object.keys(ops).filter((m) => ["get", "post", "put", "delete"].includes(m)).length;
      }
      return n >= 10 ? true : "server/docs/openapi.js describes " + n + " of 10 endpoints";
    });
    await check("all", "Postman collections are saved in postman/", () => {
      const n = filesIn("postman", [".json"]).length;
      return n >= 1 ? true : "export your Postman collection into postman/ (one each)";
    });
  }
};

// ---------- Week 5 ----------
WEEKS[5] = {
  api: true,
  title: "An API that checks every request",
  start: "a freshly restarted server (the arrays reset); headers x-user-id u1 (Rahul), u2 (Ananya), u5 (editor)",
  async run() {
    section("Together · demoAuth and requireEditor");
    await check("all", "Reading stays public (no header needed)", async () => expectStatus(await get("/api/posts"), 200));
    await check("all", "My posts with no x-user-id header → 401", async () => expectStatus(await get("/api/my-posts"), 401));
    await check("all", "An unknown user (u99) → 401", async () => expectStatus(await get("/api/my-posts", { user: "u99" }), 401));

    section("F1 · Read · validateComment and DELETE");
    const comment = (id, text, user = "u2") => post("/api/posts/" + id + "/comments", { text }, user ? { user } : {});
    await check("F1", "A comment with no header → 401", async () => expectStatus(await comment("p08", "Nice!", null), 401));
    await check("F1", "An empty comment → 400", async () => expectStatus(await comment("p08", "   "), 400));
    await check("F1", "A 301-character comment → 400", async () => expectStatus(await comment("p08", "a".repeat(301)), 400));
    await check("F1", "A comment on p10 (in review) → 404", async () => expectStatus(await comment("p10", "Is it open to 1st years?"), 404));
    await check("F1", "The comment's user comes from req.user, not the body", async () => {
      const r = await post("/api/posts/p08/comments", { userId: "u3", text: "Well done!" }, { user: "u2" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.userId === "u2" ? true : "the comment belongs to " + r.json.userId + ", should be u2 (from x-user-id)";
    });
    await check("F1", "Rahul deleting p19 → 403", async () => expectStatus(await del("/api/posts/p19", { user: "u1" }), 403));
    await check("F1", "The editor deleting p19 works", async () => {
      const r = await del("/api/posts/p19", { user: "u5" });
      if (![200, 204].includes(r.status)) return expectStatus(r, [200, 204]);
      return expectStatus(await get("/api/posts/library-now-open-till-midnight-during-exams"), 404);
    });

    section("F2 · Write · validatePost, owner and status checks");
    const draft = (body, user = "u1") => post("/api/posts", body, { user });
    await check("F2", "A 4-letter title → 400", async () => expectStatus(await draft({ ...SAMPLE_POST, title: "Hiya" }), 400));
    await check("F2", "4 tags → 400", async () => expectStatus(await draft({ ...SAMPLE_POST, tags: ["a", "b", "c", "d"] }), 400));
    await check("F2", 'Category "SPORTS" → 400', async () => expectStatus(await draft({ ...SAMPLE_POST, category: "SPORTS" }), 400));
    await check("F2", "A short draft is fine to save (the 100-word rule is only for submit)", async () =>
      expectStatus(await draft({ ...SAMPLE_POST, title: "Short note for later", body: "Just a start." }), 201));
    await check("F2", "The author comes from req.user, not the body", async () => {
      const r = await draft({ ...SAMPLE_POST, authorId: "u2" }, "u1");
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.authorId === "u1" ? true : "the post belongs to " + r.json.authorId + ", should be u1";
    });
    await check("F2", "Ananya editing p05 → 403", async () =>
      expectStatus(await put("/api/posts/p05", { ...SAMPLE_POST, title: "My first React app" }, { user: "u2" }), 403));
    await check("F2", "Rahul editing p10 (in review) → 409", async () =>
      expectStatus(await put("/api/posts/p10", { ...SAMPLE_POST, title: "Code Sprint 2026" }, { user: "u1" }), 409));
    await check("F2", "Ananya submitting p24 (61 words) → 400", async () => expectStatus(await put("/api/posts/p24/submit", {}, { user: "u2" }), 400));
    await check("F2", "Rahul submitting Ananya's p24 → 403", async () => expectStatus(await put("/api/posts/p24/submit", {}, { user: "u1" }), 403));
    await check("F2", "Broken JSON gets a JSON reply, not an HTML page", async () => {
      const r = await http("POST", "/api/posts", { raw: "{ broken", user: "u1" });
      const type = r.headers.get("content-type") || "";
      return type.includes("application/json") ? true : "got " + type + " — switch on errorHandler (last, in server.js)";
    });

    section("F3 · Review · logger and editor checks");
    await check("F3", "Rahul's My posts uses req.user", async () => {
      const r = await get("/api/my-posts", { user: "u1" });
      const list = listOf(r);
      if (!list) return expectStatus(r, 200);
      return list.every((p) => p.authorId === "u1") && list.some((p) => p._id === "p05") ? true : "show only Rahul's posts";
    });
    await check("F3", "Rahul opening the review queue → 403", async () => expectStatus(await get("/api/review-queue", { user: "u1" }), 403));
    await check("F3", "The editor sees the queue (3)", async () => expectCount(await get("/api/review-queue", { user: "u5" }), 3));
    await check("F3", "Rahul publishing p10 → 403", async () =>
      expectStatus(await put("/api/posts/p10/status", { status: "PUBLISHED" }, { user: "u1" }), 403));
    await check("F3", "Sending p17 back with no note → 400", async () =>
      expectStatus(await put("/api/posts/p17/status", { status: "DRAFT" }, { user: "u5" }), 400));
    await check("F3", 'Sending back with a 2-letter note ("ok") → 400', async () =>
      expectStatus(await put("/api/posts/p17/status", { status: "DRAFT", note: "ok" }, { user: "u5" }), 400));
    await check("F3", "The editor publishing p10 → 200", async () =>
      expectStatus(await put("/api/posts/p10/status", { status: "PUBLISHED" }, { user: "u5" }), 200));
    await check("F3", "logger runs first in server.js", () => has("server/server.js", /middleware\/logger/, "uncomment the logger line"));
    byEye("Every request prints one line in the server terminal: time, method, address, user");
  }
};

// ---------- Week 6 ----------
// Part 1 checks your schemas without a database (rules and declared indexes).
// Part 2 connects to MongoDB and checks the seeded data and the unique rules for real.
function loadEnv() {
  const env = {};
  for (const line of read("server/.env").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

async function rejects(promiseFn) {
  try {
    await promiseFn();
    return false;
  } catch {
    return true;
  }
}

// Does the schema declare an index with exactly these fields? (unique: true counts too)
function declaresIndex(M, fields, unique) {
  const declared = M.schema.indexes().map(([key, opts]) => ({ key, unique: Boolean(opts && opts.unique) }));
  for (const [p, type] of Object.entries(M.schema.paths)) {
    if (type.options && type.options.unique) declared.push({ key: { [p]: 1 }, unique: true });
  }
  return declared.some((i) => {
    const sameFields = Object.keys(i.key).join() === Object.keys(fields).join() && Object.keys(fields).every((f) => i.key[f] === fields[f]);
    return sameFields && (!unique || i.unique);
  });
}

WEEKS[6] = {
  title: "A real database",
  start: "MongoDB running, server/.env copied from .env.example, then npm run seed (in server/)",
  async run() {
    section("Together · before you start");
    const ready = {
      env: Boolean(loadEnv().MONGODB_URI),
      mongoose: exists("server/node_modules/mongoose")
    };
    await check("all", "server/.env exists with MONGODB_URI", () =>
      ready.env ? true : "copy server/.env.example to server/.env (VS Code: right-click → Copy, Paste, rename to .env)");
    await check("all", "Mongoose is installed", () => (ready.mongoose ? true : "open a terminal in server/ and run npm install"));
    if (!ready.mongoose) return;

    const mongoose = require(file("server/node_modules/mongoose"));
    const models = {};
    const modelError = {};
    for (const name of ["Comment", "Post", "User"]) {
      try {
        models[name] = require(file("server/models/" + name + ".js"));
      } catch (error) {
        modelError[name] = "server/models/" + name + ".js won't load: " + error.message.split("\n")[0];
      }
    }
    const { Comment, Post, User } = models;
    const need = (name) => (models[name] ? null : modelError[name]);

    section("Part 1 · your schemas (no database needed)");
    await check("F1", "Comment: empty text or 301 characters fails", async () => {
      if (need("Comment")) return need("Comment");
      const ok = { _id: "cX", postId: "p08", userId: "u1" };
      if (!(await rejects(() => new Comment({ ...ok, text: "" }).validate()))) return "an empty comment was accepted: add required: true to text";
      if (!(await rejects(() => new Comment({ ...ok, text: "a".repeat(301) }).validate()))) return "301 characters were accepted: add maxlength: 300 to text";
      return (await rejects(() => new Comment({ ...ok, text: "Nice post!" }).validate())) ? "a normal comment was refused: check postId, userId and text" : true;
    });
    await check("F1", "Comment: index on postId", () =>
      need("Comment") || (declaresIndex(Comment, { postId: 1 }) ? true : "add commentSchema.index({ postId: 1 }) before module.exports"));

    const goodPost = { _id: "pX", title: "A valid title", slug: "a-valid-title-x", category: "TECH", body: "Text", authorId: "u1" };
    const missingFields = (M, fields) => fields.filter((f) => !M.schema.path(f));
    await check("F1", "Comment: has postId, userId, text, createdAt", () => {
      if (need("Comment")) return need("Comment");
      const missing = missingFields(Comment, ["postId", "userId", "text", "createdAt"]);
      return missing.length ? "add these fields to the schema: " + missing.join(", ") : true;
    });
    await check("F3", "User: has name, email, role", () => {
      if (need("User")) return need("User");
      const missing = missingFields(User, ["name", "email", "role"]);
      return missing.length ? "add these fields to the schema: " + missing.join(", ") : true;
    });
    await check("F2", "Post: has every field, and a correct post passes", async () => {
      if (need("Post")) return need("Post");
      const missing = missingFields(Post, ["title", "slug", "category", "tags", "body", "words", "readingTime", "excerpt", "authorId", "status", "reviewNote", "publishedAt"]);
      if (missing.length) return "add these fields to the schema: " + missing.join(", ");
      try {
        await new Post(goodPost).validate();
        return true;
      } catch (error) {
        return "a correct post was refused: " + error.message;
      }
    });
    await check("F2", 'Post: status "PINNED" fails', async () =>
      need("Post") || ((await rejects(() => new Post({ ...goodPost, status: "PINNED" }).validate())) ? true : 'add enum: ["DRAFT", "IN_REVIEW", "PUBLISHED"] to status'));
    await check("F2", 'Post: title "Hi" (under 5) fails', async () =>
      need("Post") || ((await rejects(() => new Post({ ...goodPost, title: "Hi" }).validate())) ? true : "add minlength: 5 and maxlength: 80 to title"));
    await check("F2", 'Post: category "SPORTS" fails', async () =>
      need("Post") || ((await rejects(() => new Post({ ...goodPost, category: "SPORTS" }).validate())) ? true : "add enum with the four categories to category"));
    await check("F2", "Post: indexes on { status, category }, { tags } and a unique slug", () => {
      if (need("Post")) return need("Post");
      if (!declaresIndex(Post, { status: 1, category: 1 })) return "add postSchema.index({ status: 1, category: 1 })";
      if (!declaresIndex(Post, { tags: 1 })) return "add postSchema.index({ tags: 1 })";
      return declaresIndex(Post, { slug: 1 }, true) ? true : "add unique: true to slug";
    });

    await check("F3", "User: role must be WRITER or EDITOR", async () =>
      need("User") || ((await rejects(() => new User({ _id: "uX", name: "Test", email: "x@campusbuzz.test", role: "BOSS" }).validate())) ? true : 'add enum: ["WRITER", "EDITOR"] to role'));
    await check("F3", "User: unique email", () =>
      need("User") || (declaresIndex(User, { email: 1 }, true) ? true : "add unique: true to email"));

    await check("F1", "scripts/try-comments.js exists", () => needFile("server/scripts/try-comments.js"));
    await check("F2", "scripts/try-posts.js exists", () => needFile("server/scripts/try-posts.js"));
    await check("F3", "scripts/try-users.js exists", () => needFile("server/scripts/try-users.js"));

    section("Part 2 · your database (MongoDB must be running)");
    if (!ready.env) {
      result("all", "Connect to MongoDB", false, "first create server/.env (see above)");
      return;
    }
    try {
      await mongoose.connect(loadEnv().MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
    } catch (error) {
      result("all", "Connect to MongoDB at " + loadEnv().MONGODB_URI, false,
        "MongoDB isn't answering. Windows: press Win, type Services, find MongoDB Server, click Start. Then check Compass can connect, and run this again.");
      return;
    }
    result("all", "Connect to MongoDB", true);

    const countOf = async (name, n, gap) => {
      if (need(name)) return need(name);
      const c = await models[name].countDocuments();
      if (c === n) return true;
      return c === 0
        ? "the collection is empty: fill " + gap + " in seed/seed.js, then run npm run seed in server/"
        : "found " + c + ", expected " + n + ": run npm run seed again (it empties and reloads)";
    };
    const realIndex = async (name, fields, unique) => {
      if (need(name)) return need(name);
      let list;
      try {
        list = await models[name].collection.indexes();
      } catch {
        return "no " + models[name].collection.name + " collection yet: run npm run seed";
      }
      const found = list.some((i) => Object.keys(fields).every((f) => i.key[f] === fields[f]) && Object.keys(i.key).length === Object.keys(fields).length && (!unique || i.unique));
      return found ? true : "the index isn't in the database yet: run npm run seed again (Compass → Indexes shows them)";
    };

    await check("F3", "5 users in the database", () => countOf("User", 5, "GAP 1"));
    await check("F2", "24 posts in the database", () => countOf("Post", 24, "GAP 2"));
    await check("F1", "12 comments in the database", () => countOf("Comment", 12, "GAP 3"));
    await check("F1", "The postId index is in the database", () => realIndex("Comment", { postId: 1 }));
    await check("F2", "The slug index is in the database (unique)", () => realIndex("Post", { slug: 1 }, true));
    await check("F3", "The email index is in the database (unique)", () => realIndex("User", { email: 1 }, true));
    await check("F2", "A second post with an existing slug is refused", async () => {
      if (need("Post")) return need("Post");
      if ((await Post.countDocuments()) === 0) return "needs the seeded posts first: run npm run seed";
      try {
        await Post.create({ ...goodPost, _id: "pCheck", slug: HACKATHON_WINNERS });
        await Post.deleteOne({ _id: "pCheck" });
        return "a second post with the slug " + HACKATHON_WINNERS + " was saved: add unique: true to slug, then npm run seed";
      } catch {
        return true;
      }
    });
    await check("F3", "A second rahul@campusbuzz.test is refused", async () => {
      if (need("User")) return need("User");
      if ((await User.countDocuments()) === 0) return "needs the seeded users first: run npm run seed";
      try {
        await User.create({ _id: "uCheck", name: "Copy", email: "rahul@campusbuzz.test", role: "WRITER" });
        await User.deleteOne({ _id: "uCheck" });
        return "a duplicate email was saved: add unique: true to email, then npm run seed";
      } catch {
        return true;
      }
    });

    await mongoose.disconnect();
    byEye("Run npm run seed twice: still Users 5 · Posts 24 · Comments 12");
    byEye("Each try-script prints its four steps: node scripts/try-posts.js (and so on)");
  }
};

// ---------- Week 7 ----------
WEEKS[7] = {
  api: true,
  title: "API meets database",
  start: "npm run seed, then a running server",
  async run() {
    section("Together");
    await check("all", "server.js connects to MongoDB", () => has("server/server.js", /connectDB\s*\(/, "uncomment the connectDB line"));
    await check("all", "Routes use the models, not the arrays", () => {
      const using = ["posts", "write", "review"].filter((r) => /require\(["']\.\.\/data\//.test(code("server/routes/" + r + ".js")));
      return using.length ? "still using arrays in routes/" + using.join(".js, routes/") + ".js" : true;
    });
    await check("all", "demoAuth finds users in MongoDB", () => has("server/middleware/demoAuth.js", /findById|findOne/, "use User.findById"));

    section("F1 · Read");
    await check("F1", "?search=hackathon gives 3 (titles)", async () => expectCount(await get("/api/posts?search=hackathon"), 3));
    await check("F1", "?search=HACKATHON ignores capitals", async () => expectCount(await get("/api/posts?search=HACKATHON"), 3));
    await check("F1", "?tag=beginners gives 4", async () => expectCount(await get("/api/posts?tag=beginners"), 4));
    await check("F1", "A post by its slug, with its 3 comments", async () => {
      const r = await get("/api/posts/" + HACKATHON_WINNERS);
      if (r.status !== 200) return expectStatus(r, 200);
      return expectCount(await get("/api/posts/p08/comments"), 3);
    });
    await check("F1", "p19 has 1 comment, then the editor deletes p19", async () => {
      const c = expectCount(await get("/api/posts/p19/comments"), 1);
      if (c !== true) return c;
      const r = await del("/api/posts/p19", { user: "u5" });
      return [200, 204].includes(r.status) ? true : expectStatus(r, [200, 204]);
    });
    byEye("Compass: comments went from 12 to 11 (p19's comment was deleted with it)");

    section("F2 · Write");
    await check("F2", "A new draft gets the next id, p25", async () => {
      const r = await post("/api/posts", SAMPLE_POST, { user: "u1" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json._id === "p25" ? true : "expected p25, got " + r.json._id + " (run npm run seed first)";
    });
    await check("F2", 'A second "' + GIT_TITLE + '" → 409', async () =>
      expectStatus(await post("/api/posts", { ...SAMPLE_POST, title: GIT_TITLE }, { user: "u1" }), 409));
    await check("F2", "Rahul edits p05 → 200 with a new word count", async () => {
      const r = await put("/api/posts/p05", { title: "My first React app: three mistakes I made", category: "TECH", tags: ["react"], body: words(120) }, { user: "u1" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.words === 120 ? true : "expected 120 words, got " + r.json.words;
    });
    await check("F2", "Ananya editing p05 → 403", async () =>
      expectStatus(await put("/api/posts/p05", { ...SAMPLE_POST, title: "Not my post" }, { user: "u2" }), 403));
    await check("F2", "Rahul editing p10 (in review) → 409", async () =>
      expectStatus(await put("/api/posts/p10", { ...SAMPLE_POST, title: "Code Sprint 2026" }, { user: "u1" }), 409));
    await check("F2", "Submitting p25 → IN_REVIEW", async () => {
      const r = await put("/api/posts/p25/submit", {}, { user: "u1" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.status === "IN_REVIEW" ? true : "got " + r.json.status;
    });
    await check("F2", "Submitting p24 (61 words) → 400", async () => expectStatus(await put("/api/posts/p24/submit", {}, { user: "u2" }), 400));

    section("F3 · Review");
    await check("F3", "Rahul's posts come newest first, p25 on top", async () => {
      const r = await get("/api/my-posts", { user: "u1" });
      const list = listOf(r);
      if (!list) return expectStatus(r, 200);
      return list[0] && list[0]._id === "p25" ? true : "sort with { createdAt: -1 }";
    });
    await check("F3", "The queue has 4, oldest first", async () => {
      const r = await get("/api/review-queue", { user: "u5" });
      const ok = expectCount(r, 4);
      if (ok !== true) return ok;
      return r.json[0]._id === "p17" ? true : "sort with { createdAt: 1 }";
    });
    await check("F3", "Publishing p10 sets PUBLISHED and publishedAt", async () => {
      const r = await put("/api/posts/p10/status", { status: "PUBLISHED" }, { user: "u5" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.status === "PUBLISHED" && r.json.publishedAt ? true : "set status and publishedAt";
    });
    await check("F3", "…so ?search=hackathon now gives 4", async () => expectCount(await get("/api/posts?search=hackathon"), 4));
    await check("F3", "Sending p17 back saves the note", async () => {
      const r = await put("/api/posts/p17/status", { status: "DRAFT", note: "Add the date." }, { user: "u5" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.reviewNote === "Add the date." ? true : "save the note in reviewNote";
    });
    await check("F3", "Publishing p01 → 409", async () => expectStatus(await put("/api/posts/p01/status", { status: "PUBLISHED" }, { user: "u5" }), 409));
    byEye("Restart the server: p25 and p10 PUBLISHED are still there");
  }
};

// ---------- Week 8 ----------
WEEKS[8] = {
  title: "Hello, React",
  start: "the supplied client/ app (npm install in client/ first)",
  async run() {
    section("Together");
    await check("all", "The React app builds", () => buildClient());

    section("F1 · Read");
    await check("F1", "PostCard shows a post from its props", () =>
      has("client/src/components/PostCard.jsx", /props\.post|\{\s*post\s*\}/, "read the post from props"));
    await check("F1", "PostCard shows the tags", () => has("client/src/components/PostCard.jsx", /tags\.map\s*\(/, "show post.tags with .map"));
    await check("F1", "BuzzPage loads the JSON and keeps only PUBLISHED", () => {
      const js = code("client/src/pages/BuzzPage.jsx");
      if (!/useEffect/.test(js)) return "use useEffect";
      if (!/fetch\s*\(\s*["'`]\/data\/posts\.json|api\s*\(/.test(js)) return 'fetch("/data/posts.json") inside useEffect';
      return /PUBLISHED/.test(js) || /api\s*\(/.test(js) ? true : 'keep status "PUBLISHED"';
    });
    await check("F1", "The search keeps only matching cards", () => has("client/src/pages/BuzzPage.jsx", /\.filter\s*\(/, "filter the posts by searchText"));

    section("F2 · Write");
    await check("F2", "PostForm has four controlled inputs", () => {
      const js = code("client/src/components/PostForm.jsx");
      const n = count(js, /value=\{/);
      return n >= 4 ? true : "found " + n + " controlled inputs (title, category, tags, body), need 4";
    });
    await check("F2", "The word count and reading time come from state", () =>
      /const words\s*=\s*0\s*;/.test(code("client/src/components/PostForm.jsx")) ? "words is still 0: use countWords(draft.body)" : true);
    await check("F2", "WritePage shows the Week 2 errors", () => {
      const js = code("client/src/pages/WritePage.jsx");
      if (!/found\.title\s*=/.test(js)) return "set found.title when the title is not 5 to 80 characters";
      return /100/.test(js) ? true : "check at least 100 words before submit";
    });

    section("F3 · Review");
    await check("F3", "StatusBadge is used inside MyPostCard", () =>
      has("client/src/components/MyPostCard.jsx", /<StatusBadge/, "use <StatusBadge /> inside MyPostCard"));
    await check("F3", "MyPostCard shows the editor's note when open", () =>
      has("client/src/components/MyPostCard.jsx", /open\s*&&[\s\S]*reviewNote/, "when open, show post.reviewNote"));
    await check("F3", "MyPostsPage loads Rahul's posts in useEffect", () => {
      const js = code("client/src/pages/MyPostsPage.jsx");
      if (!/fetch\s*\(|api\s*\(/.test(js)) return "load /data/posts.json in useEffect";
      return /u1/.test(js) || /api\s*\(/.test(js) ? true : 'keep authorId "u1"';
    });

    section("All");
    await check("all", "Every list item has a key", () => {
      const missing = [];
      const walk = (d) => {
        for (const name of fs.readdirSync(d)) {
          const p = path.join(d, name);
          if (fs.statSync(p).isDirectory()) walk(p);
          else if (name.endsWith(".jsx")) {
            const parts = code(path.relative(ROOT, p)).split(/\.map\s*\(/).slice(1);
            if (parts.some((part) => !/key=\{/.test(part.slice(0, 400)))) missing.push(name);
          }
        }
      };
      walk(file("client/src"));
      return missing.length ? "add key={...} in " + missing.join(", ") : true;
    });
    byEye('localhost:5173: search "hackathon" shows 3 cards; the 230-word sample shows "2 min read"; no console warnings');
  }
};

// ---------- Week 9 ----------
WEEKS[9] = {
  title: "Pages, addresses and a saved draft",
  start: "the client app",
  async run() {
    section("Together");
    await check("all", "react-router-dom is installed", () =>
      /react-router-dom/.test(read("client/package.json")) ? true : "npm install react-router-dom in client/");
    await check("all", "App.jsx has the routes and a Layout with <Outlet />", () => {
      const js = code("client/src/App.jsx");
      if (!/<Routes/.test(js)) return "write <Routes> in App.jsx";
      if (!/posts\/:slug/.test(js)) return 'add the route "posts/:slug"';
      return /<Outlet/.test(js + code("client/src/components/Layout.jsx")) ? true : "add a Layout with <Outlet />";
    });
    await check("all", "The React app builds", () => buildClient());

    section("F1 · Read");
    await check("F1", "PostPage reads the slug with useParams", () => has("client/src/pages/PostPage.jsx", /useParams\s*\(/, "use useParams()"));
    await check("F1", 'PostPage shows "Post not found"', () => has("client/src/pages/PostPage.jsx", /Post not found/, 'show "Post not found"'));
    await check("F1", "PostPage shows the comments", () =>
      has("client/src/pages/PostPage.jsx", /comments/, "load comments.json and show the post's comments"));
    await check("F1", "Each PostCard links to its post page", () =>
      has("client/src/components/PostCard.jsx", /<Link[^>]*to=/, "wrap the title in <Link to=...>"));

    section("F2 · Write");
    await check("F2", "DraftContext saves the draft in localStorage", () =>
      has("client/src/context/DraftContext.jsx", /localStorage\.setItem/, "save the draft in localStorage"));
    await check("F2", "updateDraft is written", () => {
      const body = (code("client/src/context/DraftContext.jsx").split(/function updateDraft/)[1] || "").split(/function /)[0];
      return /setDraft/.test(body) ? true : "fill in updateDraft (use setDraft)";
    });
    await check("F2", "The app is wrapped in <DraftProvider>", () =>
      /<DraftProvider/.test(code("client/src/main.jsx") + code("client/src/App.jsx")) ? true : "wrap <App /> in <DraftProvider> in main.jsx");
    await check("F2", 'The Navbar shows "Draft saved"', () => {
      const js = code("client/src/components/Navbar.jsx");
      if (!/useDraft\s*\(/.test(js)) return "read the draft in Navbar with useDraft()";
      return /Draft saved/.test(js) ? true : 'show "Draft saved" when there is one';
    });
    await check("F2", "WritePage uses the shared draft", () => has("client/src/pages/WritePage.jsx", /useDraft\s*\(/, "use useDraft() in WritePage"));

    section("F3 · Review");
    await check("F3", "EditorLayout has a sidebar and <Outlet />", () => has("client/src/pages/EditorLayout.jsx", /<Outlet/, "add <Outlet />"));
    await check("F3", "/editor/review is a nested route", () =>
      /path=["']editor["'][\s\S]*path=["']review["']/.test(code("client/src/App.jsx")) ? true : 'nest <Route path="review"> inside <Route path="editor">');
    await check("F3", "ReviewPage shows a table with Publish and Send back", () => {
      const js = code("client/src/pages/ReviewPage.jsx");
      if (!/<table/.test(js)) return "show the queue in a <table>";
      return /Publish/.test(js) && /Send back/.test(js) ? true : "add Publish and Send back buttons";
    });
    byEye("/posts/" + HACKATHON_WINNERS + " shows 3 comments after a refresh; /posts/no-such-post says Post not found");
    byEye('Type a title, open Buzz, come back: still there, and the navbar says "Draft saved"');
  }
};

// ---------- Week 10 ----------
WEEKS[10] = {
  api: true,
  title: "React meets your API",
  start: "npm run seed, then the server running",
  async run() {
    section("Together");
    await check("all", "CORS lets the React app (5173) read replies", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5173" } });
      const allow = r.headers.get("access-control-allow-origin");
      return allow === "http://localhost:5173" || allow === "*" ? true : "no CORS header: npm install cors and uncomment the cors lines in server.js";
    });
    await check("all", "Pages use api.js instead of /data/*.json", () => {
      const pages = ["BuzzPage", "PostPage", "EditorPostsPage", "WritePage", "MyPostsPage", "ReviewPage"];
      const missing = pages.filter((p) => !/api\s*\(/.test(code("client/src/pages/" + p + ".jsx")));
      return missing.length ? "not using api() yet: " + missing.join(", ") : true;
    });

    section("F1 · Read · 8 per page, filters, comments");
    const page = async (q) => {
      const r = await get("/api/posts?" + q);
      if (r.status !== 200) return { error: expectStatus(r, 200) };
      if (!r.json || !Array.isArray(r.json.posts)) return { error: "with ?page= reply { posts, page, totalPages }" };
      return r.json;
    };
    await check("F1", "?page=1 gives 8 posts and totalPages 3", async () => {
      const j = await page("page=1");
      if (j.error) return j.error;
      return j.posts.length === 8 && j.totalPages === 3 ? true : "got " + j.posts.length + " posts, totalPages " + j.totalPages;
    });
    await check("F1", "?page=3 gives the last 2", async () => {
      const j = await page("page=3");
      if (j.error) return j.error;
      return j.posts.length === 2 ? true : "got " + j.posts.length;
    });
    await check("F1", "?category=TECH&page=1 gives 5, one page", async () => {
      const j = await page("category=TECH&page=1");
      if (j.error) return j.error;
      return j.posts.length === 5 && j.totalPages === 1 ? true : "got " + j.posts.length + ", totalPages " + j.totalPages;
    });
    await check("F1", "?tag=beginners&page=1 gives 4", async () => {
      const j = await page("tag=beginners&page=1");
      if (j.error) return j.error;
      return j.posts.length === 4 ? true : "got " + j.posts.length;
    });
    await check("F1", "Without ?page the full list still works (18)", async () => expectCount(await get("/api/posts"), 18));
    await check("F1", "A Guest can't comment → 401", async () => expectStatus(await post("/api/posts/p08/comments", { text: "Hi" }), 401));
    await check("F1", "The supplied Pager is used", () => has("client/src/pages/BuzzPage.jsx", /<Pager/, "use <Pager />"));
    await check("F1", "PostPage has an Add comment box", () => has("client/src/pages/PostPage.jsx", /method:\s*["']POST/, "send POST …/comments from the comment box"));
    await check("F1", "EditorPostsPage has Delete", () => has("client/src/pages/EditorPostsPage.jsx", /method:\s*["']DELETE/, "send DELETE after a confirm"));

    section("F2 · Write · save and submit");
    await check("F2", "Rahul saves and submits a new post → p25 in review", async () => {
      const a = await post("/api/posts", SAMPLE_POST, { user: "u1" });
      if (a.status !== 201) return "save: " + expectStatus(a, 201);
      if (a.json._id !== "p25") return "expected p25, got " + a.json._id + " (run npm run seed first)";
      const b = await put("/api/posts/p25/submit", {}, { user: "u1" });
      return b.status === 200 && b.json.status === "IN_REVIEW" ? true : "submit: " + expectStatus(b, 200);
    });
    await check("F2", "WritePage saves with POST, then PUT, then submits", () => {
      const js = code("client/src/pages/WritePage.jsx");
      if (!/method:\s*["']POST/.test(js)) return "Save draft sends POST the first time";
      if (!/method:\s*["']PUT/.test(js)) return "then PUT";
      return /\/submit/.test(js) ? true : "Submit sends PUT …/submit";
    });
    await check("F2", "WritePage shows the server's message and keeps the text", () =>
      /catch\s*\(/.test(code("client/src/pages/WritePage.jsx")) ? true : "catch the error from api() and show error.message");

    section("F3 · Review · the full review loop");
    await check("F3", "The queue shows 4", async () => expectCount(await get("/api/review-queue", { user: "u5" }), 4));
    await check("F3", 'The editor sends p17 back ("Add the date.")', async () => {
      const r = await put("/api/posts/p17/status", { status: "DRAFT", note: "Add the date." }, { user: "u5" });
      return r.status === 200 && r.json.status === "DRAFT" ? true : expectStatus(r, 200);
    });
    await check("F3", "Ananya sees the note in My posts", async () => {
      const r = await get("/api/my-posts", { user: "u2" });
      const p17 = (listOf(r) || []).find((p) => p._id === "p17");
      return p17 && p17.reviewNote === "Add the date." ? true : "p17 should show the note";
    });
    await check("F3", "Ananya edits and resubmits; the note is cleared", async () => {
      const e = await put("/api/posts/p17", { title: "Mock interview day: what to expect", category: "PLACEMENTS", tags: ["interviews"], body: words(210) }, { user: "u2" });
      if (e.status !== 200) return "edit: " + expectStatus(e, 200);
      const s = await put("/api/posts/p17/submit", {}, { user: "u2" });
      if (s.status !== 200) return "submit: " + expectStatus(s, 200);
      return !s.json.reviewNote ? true : "submitting must clear reviewNote";
    });
    await check("F3", "The editor publishes it", async () => {
      const r = await put("/api/posts/p17/status", { status: "PUBLISHED" }, { user: "u5" });
      return r.status === 200 && r.json.status === "PUBLISHED" ? true : expectStatus(r, 200);
    });
    await check("F3", "ReviewPage calls PUT for Publish and Send back", () =>
      has("client/src/pages/ReviewPage.jsx", /method:\s*["']PUT/, 'call api(…/status, { method: "PUT" })'));
    byEye("Stop the server: pages show an error with Try again, not a blank page");
  }
};

// ---------- Week 11 ----------
WEEKS[11] = {
  api: true,
  title: "Real accounts: signup and login",
  start: "npm run seed (demo users get the password Campus@123), then the server running",
  async run() {
    const meera = { name: "Meera", email: "meera@campusbuzz.test", password: "Meera@2026" };

    section("F2 · Write · signup");
    await check("F2", "Sign up Meera → 201", async () => {
      const r = await post("/api/auth/signup", meera);
      if (r.status === 409) return "Meera already exists: run npm run seed, then check again";
      return expectStatus(r, 201);
    });
    await check("F2", "The same email again → 409", async () => expectStatus(await post("/api/auth/signup", meera), 409));
    await check("F2", 'Password "12345" → 400', async () =>
      expectStatus(await post("/api/auth/signup", { name: "Ravi", email: "ravi@campusbuzz.test", password: "12345" }), 400));
    await check("F2", 'Password "abcdefgh" (no number) → 400', async () =>
      expectStatus(await post("/api/auth/signup", { name: "Ravi", email: "ravi@campusbuzz.test", password: "abcdefgh" }), 400));
    await check("F2", "Nobody can sign up as EDITOR", async () => {
      const r = await post("/api/auth/signup", { name: "Sneaky", email: "sneaky" + Date.now() + "@campusbuzz.test", password: "Sneaky@2026", role: "EDITOR" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.role === "WRITER" || r.json.role === undefined ? true : "the role must always be WRITER";
    });

    section("F1 · Read · login");
    let rahul = null;
    let editor = null;
    await check("F1", "Meera logs in and saves a draft", async () => {
      const r = await post("/api/auth/login", { email: meera.email, password: meera.password });
      if (r.status !== 200) return expectStatus(r, 200);
      if (!(r.json && r.json.token && r.json.role === "WRITER")) return "reply { token, name, role }";
      return expectStatus(await post("/api/posts", { ...SAMPLE_POST, title: "Meera's first post" }, { token: r.json.token }), 201);
    });
    await check("F1", "Rahul logs in with Campus@123", async () => {
      rahul = await login("rahul@campusbuzz.test", "Campus@123");
      return rahul ? true : "no token: is withDemoPasswords used in seed.js?";
    });
    await check("F1", "The editor logs in and the role is EDITOR", async () => {
      const r = await post("/api/auth/login", { email: "editor@campusbuzz.test", password: "Campus@123" });
      editor = r.json && r.json.token;
      return r.json && r.json.role === "EDITOR" ? true : expectStatus(r, 200);
    });
    await check("F1", "Wrong password and unknown email get the same 401", async () => {
      const a = await post("/api/auth/login", { email: "rahul@campusbuzz.test", password: "Wrong@123" });
      const b = await post("/api/auth/login", { email: "nobody@campusbuzz.test", password: "Wrong@123" });
      if (a.status !== 401 || b.status !== 401) return "expected 401 and 401, got " + a.status + " and " + b.status;
      return a.json && b.json && a.json.message === b.json.message ? true : "use one message for both";
    });

    section("F3 · Review · requireAuth and requireRole");
    await check("F3", "Reading stays public: posts and comments", async () => {
      const a = await get("/api/posts");
      if (a.status !== 200) return "posts: " + expectStatus(a, 200);
      return expectStatus(await get("/api/posts/p08/comments"), 200);
    });
    await check("F3", "My posts with no token → 401", async () => expectStatus(await get("/api/my-posts"), 401));
    await check("F3", "A fake token → 401", async () => expectStatus(await get("/api/my-posts", { token: "not.a.token" }), 401));
    await check("F3", "The old x-user-id header no longer works → 401", async () => expectStatus(await get("/api/my-posts", { user: "u5" }), 401));
    await check("F3", "Rahul's token sees his 5 posts", async () =>
      rahul ? expectCount(await get("/api/my-posts", { token: rahul }), 5) : "needs Rahul's login above");
    await check("F3", "Rahul's token publishing p10 → 403", async () =>
      rahul ? expectStatus(await put("/api/posts/p10/status", { status: "PUBLISHED" }, { token: rahul }), 403) : "needs Rahul's login above");
    await check("F3", "The editor's token sees the queue (3)", async () =>
      editor ? expectCount(await get("/api/review-queue", { token: editor }), 3) : "needs the editor login above");
    await check("F3", "Commenting needs a token and uses it", async () => {
      if (!rahul) return "needs Rahul's login above";
      const r = await post("/api/posts/p08/comments", { text: "Great work, team!" }, { token: rahul });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.userId === "u1" ? true : "the comment should belong to u1";
    });

    section("React");
    await check("F1", "LoginPage calls /api/auth/login", () => has("client/src/pages/LoginPage.jsx", /\/api\/auth\/login/, "call the login API"));
    await check("F2", "SignupPage calls /api/auth/signup", () => has("client/src/pages/SignupPage.jsx", /\/api\/auth\/signup/, "call the signup API"));
    await check("F3", "ProtectedRoute sends guests to Login", () =>
      has("client/src/components/ProtectedRoute.jsx", /<Navigate/, 'return <Navigate to="/login" /> for guests'));
    await check("all", '"Viewing as" is gone', () =>
      /<ViewingAs/.test(code("client/src/components/Navbar.jsx")) ? "remove <ViewingAs /> from the Navbar" : true);
    byEye("In Compass, Meera has a passwordHash starting $2b$10$");
  }
};

// ---------- Week 12 ----------
WEEKS[12] = {
  api: true,
  title: "A security check-up",
  start: "npm run seed; API on 5000",
  async run() {
    section("F1 · Read · injection and XSS");
    await check("F1", 'Login with { "$ne": "" } as the email → 400', async () =>
      expectStatus(await post("/api/auth/login", { email: { $ne: "" }, password: "x" }), 400));
    await check("F1", "Login with a list as the email → 400", async () =>
      expectStatus(await post("/api/auth/login", { email: ["rahul@campusbuzz.test"], password: "Campus@123" }), 400));
    await check("F1", "A comment that isn't text → 400", async () => {
      const rahul = await login("rahul@campusbuzz.test", "Campus@123");
      if (!rahul) return "Rahul's login failed";
      return expectStatus(await post("/api/posts/p08/comments", { text: { $gt: "" } }, { token: rahul }), 400);
    });
    await check("F1", "A script in a comment is stored as plain text", async () => {
      const rahul = await login("rahul@campusbuzz.test", "Campus@123");
      const xss = "<img src=x onerror=alert(1)>";
      const r = await post("/api/posts/p08/comments", { text: xss }, { token: rahul });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.text === xss ? true : "keep the text exactly; React shows it as plain text";
    });
    await check("all", "No dangerouslySetInnerHTML in React (XSS)", () => {
      const hits = [];
      const walk = (d) => {
        for (const name of fs.readdirSync(d)) {
          const p = path.join(d, name);
          if (fs.statSync(p).isDirectory()) walk(p);
          else if (/dangerouslySetInnerHTML/.test(code(path.relative(ROOT, p)))) hits.push(name);
        }
      };
      if (exists("client/src")) walk(file("client/src"));
      return hits.length ? "remove dangerouslySetInnerHTML from " + hits.join(", ") : true;
    });

    section("F2 · Write · passwords");
    await check("F2", "Signup and login replies never contain passwordHash", async () => {
      const s = await post("/api/auth/signup", { name: "Zoya", email: "zoya" + Date.now() + "@campusbuzz.test", password: "Zoya@2026" });
      const l = await post("/api/auth/login", { email: "rahul@campusbuzz.test", password: "Campus@123" });
      if (/passwordHash/.test(s.text)) return "the signup reply contains passwordHash";
      return /passwordHash/.test(l.text) ? "the login reply contains passwordHash" : true;
    });
    await check("F2", "No other reply contains passwordHash", async () => {
      const editor = await login("editor@campusbuzz.test", "Campus@123");
      const replies = [await get("/api/review-queue", { token: editor }), await get("/api/posts"), await get("/api/posts/p08/comments"), await get("/api/my-posts", { token: editor })];
      return replies.some((r) => /passwordHash/.test(r.text)) ? "a reply contains passwordHash" : true;
    });
    await check("F2", 'Weak password "12345" → 400', async () =>
      expectStatus(await post("/api/auth/signup", { name: "Ravi", email: "ravi12@campusbuzz.test", password: "12345" }), 400));

    section("F3 · Review · CORS and secrets");
    await check("F3", "Your React app (5173) is allowed", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5173" } });
      return r.headers.get("access-control-allow-origin") === "http://localhost:5173" ? true : "set cors({ origin: process.env.CLIENT_ORIGIN })";
    });
    await check("F3", "Another site (5500) is not allowed", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5500" } });
      const allow = r.headers.get("access-control-allow-origin");
      return allow === "*" || allow === "http://localhost:5500" ? "CORS allows every site: use CLIENT_ORIGIN only" : true;
    });
    await check("F3", "Every editor route refuses Rahul (403)", async () => {
      const rahul = await login("rahul@campusbuzz.test", "Campus@123");
      if (!rahul) return "Rahul's login failed";
      const tries = [
        await get("/api/review-queue", { token: rahul }),
        await put("/api/posts/p10/status", { status: "PUBLISHED" }, { token: rahul }),
        await del("/api/posts/p01", { token: rahul })
      ];
      const bad = tries.filter((r) => r.status !== 403);
      return bad.length ? bad.length + " editor route(s) did not reply 403" : true;
    });
    await check("F3", "server/.env is not in Git", () => {
      const g = git(["ls-files", "server/.env", ".env"]);
      if (!g.ok) return "is this folder a Git repository?";
      return g.text ? ".env is committed: git rm --cached server/.env, then commit" : true;
    });
    await check("F3", "No real JWT_SECRET is in the repository", () => {
      const g = git(["grep", "-n", "-E", "JWT_SECRET\\s*=\\s*\\S", "--", ".", ":!*.md", ":!tools/"]);
      return g.text ? "found: " + g.text.split("\n")[0] : true;
    });

    section("Proofs");
    await check("all", "Six proof screenshots in docs/screenshots/", () => {
      const n = filesIn("docs/screenshots", [".png", ".jpg", ".jpeg"]).filter((f) => /w12/i.test(f)).length;
      return n >= 6 ? true : "found " + n + " w12-… screenshots, need 6";
    });
  }
};

// ---------- Week 13 ----------
WEEKS[13] = {
  api: true,
  title: "Going live",
  start: "a freshly seeded Atlas database and your live addresses",
  usage: "node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app",
  async run() {
    const client = args[2];
    section("F1 · Read · Docker");
    await check("F1", "server/Dockerfile uses Node 22 and npm start", () => {
      const d = read("server/Dockerfile");
      if (!d) return "write server/Dockerfile";
      if (!/FROM\s+node:22/i.test(d)) return "start with FROM node:22-alpine";
      return /npm/.test(d) && /EXPOSE\s+5000/.test(d) ? true : "install with npm and EXPOSE 5000";
    });
    await check("F1", ".dockerignore keeps out node_modules and .env", () => {
      const d = read("server/.dockerignore");
      if (!d) return "write server/.dockerignore";
      return /node_modules/.test(d) && /\.env/.test(d) ? true : "list node_modules and .env";
    });

    section("F3 · Review · the live API");
    await check("F3", "The live API answers /api/health over HTTPS", async () => {
      if (!/^https:\/\//.test(API)) return "give the https:// address of your API";
      const r = await get("/api/health");
      return r.status === 200 ? true : expectStatus(r, 200);
    });
    await check("F3", "The live database has the published posts", async () => {
      const r = await get("/api/posts");
      const list = listOf(r);
      return list && list.length >= 8 ? true : expectStatus(r, 200);
    });
    await check("F3", "The live editor password is NOT Campus@123", async () => {
      const r = await post("/api/auth/login", { email: "editor@campusbuzz.test", password: "Campus@123" });
      return r.status === 401 ? true : "anyone can log in as the editor with Campus@123: set EDITOR_PASSWORD and seed again";
    });
    await check("F3", "The live writer password is NOT Campus@123", async () => {
      const r = await post("/api/auth/login", { email: "rahul@campusbuzz.test", password: "Campus@123" });
      return r.status === 401 ? true : "anyone can log in as Rahul with Campus@123: set DEMO_WRITER_PASSWORD and seed again";
    });

    section("F2 · Write · the live client");
    if (!client) {
      result("F2", "The live React app", false, "add your Vercel address: " + this.usage);
    } else {
      await check("F2", "The live React app opens", async () => {
        const r = await get("/", { base: client });
        return r.status === 200 && /id="root"/.test(r.text) ? true : expectStatus(r, 200);
      });
      await check("F2", "Page addresses work after a refresh (/buzz)", async () => {
        const r = await get("/buzz", { base: client });
        return r.status === 200 ? true : "keep client/vercel.json: " + expectStatus(r, 200);
      });
      await check("F3", "CORS allows your live React app", async () => {
        const r = await get("/api/health", { headers: { Origin: client.replace(/\/$/, "") } });
        return r.headers.get("access-control-allow-origin") === client.replace(/\/$/, "") ? true : "set CLIENT_ORIGIN on Render to " + client;
      });
    }

    section("All");
    await check("all", "CI pipeline is in the repo", () => needFile(".github/workflows/ci.yml"));
    await check("all", "package-lock.json files are committed (npm ci needs them)", () => {
      const g = git(["ls-files", "server/package-lock.json", "client/package-lock.json"]);
      if (!g.ok) return "is this folder a Git repository?";
      const missing = ["server/package-lock.json", "client/package-lock.json"].filter((f) => !g.text.includes(f));
      return missing.length ? "commit " + missing.join(" and ") + " (run npm install there first)" : true;
    });
    await check("all", "The README has your live links", () => {
      const host = API.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      return read("README.md").includes(host) ? true : "add " + API + " (and your Vercel address) to README.md";
    });
    byEye("GitHub → Actions: the latest run is green");
    byEye("On a phone: a new writer signs up and submits; the editor publishes it");
  }
};

// ---------- Week 14 ----------
WEEKS[14] = {
  title: "Demo day",
  start: "your finished repository",
  async run() {
    section("Submit");
    await check("all", "The repo is tagged v1.0", () => {
      const g = git(["tag", "-l", "v1.0"]);
      return g.text === "v1.0" ? true : "git tag v1.0, then git push --tags";
    });
    await check("all", "README has live links", () => (/https:\/\/\S+/.test(read("README.md")) ? true : "add your live links"));
    await check("all", "README is rewritten for your app (not the template's)", () =>
      /Start here \(Week 1/.test(read("README.md"))
        ? "replace the template README: what CampusBuzz does, live links, screenshots, how to run, who built what, known limits"
        : true);
    await check("all", "README never shows editor details or online passwords", () => {
      const readme = read("README.md");
      if (/editor@campusbuzz\.test/.test(readme)) return "remove the editor account from README.md";
      return /PASSWORD\s*[=:]\s*\S/.test(readme) ? "remove the password values from README.md" : true;
    });
    await check("all", "milestones.md is filled for 14 weeks", () => {
      const rows = read("docs/milestones.md").split("\n").filter((l) => /^\|\s*\d+\s*\|/.test(l));
      const filled = rows.filter((l) => l.split("|").slice(3, -1).some((c) => c.trim().length > 0)).length;
      return filled >= 14 ? true : filled + " of 14 weeks filled";
    });
    await check("all", "Postman collections in postman/", () => (filesIn("postman", [".json"]).length >= 3 ? true : "export each member's collection"));
    await check("all", "Screenshots in docs/screenshots/", () => {
      const n = filesIn("docs/screenshots", [".png", ".jpg", ".jpeg"]).length;
      return n >= 14 ? true : "found " + n + ", expected one per week at least";
    });
    byEye("Live site open 15 minutes early, logged in once in each window (writer and editor), backup recording ready");
  }
};

// =====================================================================
async function main() {
  const week = args[0] === undefined ? null : WEEKS[WEEK];
  if (!week) {
    console.log("Usage: node tools/check.js <week 0-14>      (0 = setup)");
    console.log("       node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app");
    process.exit(1);
  }
  if (WEEK === 13) {
    if (!args[1]) {
      console.log("Usage: " + week.usage);
      process.exit(1);
    }
    API = args[1].replace(/\/$/, "");
  } else if (args[1]) {
    API = args[1].replace(/\/$/, "");
  }

  console.log(bold("\nCampusBuzz · Week " + WEEK + " · " + week.title));
  console.log(grey("Start from: " + week.start));

  if (week.api && !(await serverUp())) {
    console.log(red("\n✗ The API is not answering at " + API + "/api/health"));
    console.log(yellow("  → Start it: open a terminal in server/ and run npm run dev"));
    process.exit(1);
  }

  try {
    await week.run.call(week);
  } catch (error) {
    if (error.serverDown) {
      console.log(red("\n✗ " + error.message + " (did the server crash? look at its terminal)"));
      failed++;
    } else {
      throw error;
    }
  }

  console.log("");
  const owners = Object.keys(byOwner).map((o) => o + " " + byOwner[o].passed + "/" + (byOwner[o].passed + byOwner[o].failed));
  console.log(grey(owners.join(" · ")));
  if (failed === 0) {
    console.log(green(bold("All " + passed + " checks passed.")) + " Commit and push, then show your faculty.");
    console.log(grey("A pass is a good sign, not your grade: the live demo and your viva show that you understand your code."));
  } else {
    console.log(bold(passed + " passed, " + failed + " to fix.") + " Fix the ✗ lines, then run the check again.");
  }
  process.exit(failed === 0 ? 0 : 1);
}

main();
