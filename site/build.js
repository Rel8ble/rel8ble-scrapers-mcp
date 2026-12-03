// Builds the GitHub Pages site (docs/index.html) from catalog.json.
//   node site/build.js
// Served at https://rel8ble.github.io/rel8ble-scrapers-mcp/ (Pages source: main /docs).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
const GLAMA = 'https://glama.ai/mcp/connectors/io.github.Rel8ble/rel8ble-scrapers-mcp';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cats = {};
for (const a of catalog) (cats[a.category] ||= []).push(a);
const label = (c) => c.split('-').map((w) => (w === 'b2b' ? 'B2B' : w[0].toUpperCase() + w.slice(1))).join(' ');

const sections = Object.keys(cats).sort().map((c) => `
<section id="${esc(c)}">
<h2>${esc(label(c))} <span class="n">${cats[c].length}</span></h2>
<ul>
${cats[c].map((a) => `<li><a href="${esc(a.storeUrl)}">${esc(a.title)}</a> <span class="p">${esc(a.price)}</span><br><span class="d">${esc(a.description)}</span><br><code>${esc(a.mcpUrl)}</code></li>`).join('\n')}
</ul>
</section>`).join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>rel8ble Scrapers - ${catalog.length} pay-per-result web scrapers and MCP tools</title>
<meta name="description" content="${catalog.length} pay-per-result web scrapers (B2B suppliers, trade-fair exhibitors, company registers, marketplaces, jobs) usable as an API or as MCP tools in Claude, Cursor and VS Code.">
<link rel="canonical" href="https://rel8ble.github.io/rel8ble-scrapers-mcp/">
<style>
:root{--bg:#fff;--fg:#1a1a1a;--mut:#5a5a5a;--ac:#0b5cad;--line:#e3e3e3;--code:#f4f4f4}
@media (prefers-color-scheme:dark){:root{--bg:#121212;--fg:#ececec;--mut:#a8a8a8;--ac:#6cb0ff;--line:#2c2c2c;--code:#1e1e1e}}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
main{max-width:920px;margin:0 auto;padding:24px 16px 64px}
a{color:var(--ac)}h1{font-size:1.9rem;margin:.2em 0}h2{margin-top:2em;border-bottom:1px solid var(--line);padding-bottom:4px}
.n,.p{color:var(--mut);font-size:.85em}.d{color:var(--mut);font-size:.92em}
li{margin:0 0 14px}code{background:var(--code);padding:1px 5px;border-radius:4px;font-size:.8em;word-break:break-all}
.box{border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin:18px 0}
nav a{margin-right:10px;white-space:nowrap}
</style>
</head>
<body>
<main>
<h1>rel8ble Scrapers</h1>
<p>${catalog.length} pay-per-result web scrapers on Apify: B2B suppliers (Alibaba, Global Sources, Made-in-China), marketplaces (eBay, Vinted, Amazon, AliExpress), trade-fair exhibitor lists, company registers, jobs, real estate and more. Run them as an API, or plug them into an AI agent as MCP tools.</p>
<div class="box">
<strong>MCP server listings:</strong>
<a href="${GLAMA}">rel8ble Scrapers on Glama</a> &middot;
<a href="https://registry.modelcontextprotocol.io/v0/servers?search=rel8ble">Official MCP Registry</a> &middot;
<a href="https://github.com/Rel8ble/rel8ble-scrapers-mcp">GitHub catalog + client configs</a> &middot;
<a href="https://apify.com/rel8ble">Apify Store profile</a>
<p><a href="${GLAMA}"><img src="${GLAMA}/badges/score.svg" alt="rel8ble Scrapers MCP server on Glama" height="20"></a></p>
</div>
<h2>Use as MCP tools</h2>
<p>Remote endpoint (Apify's hosted MCP server, OAuth or an Apify API token as a Bearer header). Pick tools with <code>?tools=rel8ble/&lt;actor-name&gt;</code>, comma-separated:</p>
<p><code>https://mcp.apify.com?tools=rel8ble/alibaba-product-search-scraper,rel8ble/ebay-search-scraper</code></p>
<p>Ready configs for Claude Desktop, Cursor and VS Code are in the <a href="https://github.com/Rel8ble/rel8ble-scrapers-mcp">GitHub repo</a>.</p>
<nav>${Object.keys(cats).sort().map((c) => `<a href="#${esc(c)}">${esc(label(c))}</a>`).join(' ')}</nav>
${sections}
<p class="d">Prices are per 1,000 results, billed by Apify. Built and maintained by rel8ble. Listed on <a href="${GLAMA}">Glama</a>.</p>
</main>
</body>
</html>
`;

fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'index.html'), html);
fs.writeFileSync(path.join(root, 'docs', '.nojekyll'), '');
console.log('wrote docs/index.html', catalog.length, 'actors');
