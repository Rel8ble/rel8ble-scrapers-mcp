# rel8ble Scrapers MCP: 168 web-scraping tools for AI agents

<a href="https://aiagentsdirectory.com" target="_blank"><img src="https://aiagentsdirectory.com/featured-badge.svg" alt="Featured on AI Agents Directory" height="40"></a>

**168 ready-to-call MCP tools** for lead generation, trade-fair exhibitor lists, company registers, B2B suppliers, e-commerce prices, jobs and real estate. Every tool is a production [Apify Actor](https://apify.com/rel8ble) exposed through Apify's hosted remote MCP server, so there is **nothing to install or host**. Point any MCP client (Claude Desktop, Claude Code, Cursor, VS Code, Windsurf, Cline) at a URL and the agent can call the scraper directly.

- Remote MCP server: `https://mcp.apify.com` (Streamable HTTP). Select tools with `?tools=rel8ble/<actor-name>`.
- Auth: your own Apify API token, sent as `Authorization: Bearer <YOUR_APIFY_TOKEN>` ([get one](https://console.apify.com/settings/integrations); Apify's free plan includes monthly credit).
- Pricing: pay per result (most tools $1.50 to $3.50 per 1,000 results), billed to your Apify account. Failed requests are not charged.
- Output: structured JSON rows (export CSV/Excel from the Apify dataset).

## Quick start

Pick a tool (or a bundle below) and add it to your MCP client. Replace `<YOUR_APIFY_TOKEN>`.

### Claude Desktop / Claude Code (`claude_desktop_config.json` or `.mcp.json`)

```json
{
  "mcpServers": {
    "rel8ble-scrapers": {
      "type": "http",
      "url": "https://mcp.apify.com?tools=rel8ble/yellowpages-scraper,rel8ble/gelbe-seiten-scraper,rel8ble/yellowpages-ca-scraper,rel8ble/bbb-business-scraper,rel8ble/houzz-professionals-scraper,rel8ble/website-contact-extractor,rel8ble/sortlist-scraper,rel8ble/firmy-cz-scraper",
      "headers": { "Authorization": "Bearer <YOUR_APIFY_TOKEN>" }
    }
  }
}
```

Claude Code CLI one-liner:

```bash
claude mcp add --transport http rel8ble-scrapers "https://mcp.apify.com?tools=rel8ble/yellowpages-scraper" --header "Authorization: Bearer <YOUR_APIFY_TOKEN>"
```

Clients without remote-server support can use the `mcp-remote` bridge:

```json
{
  "mcpServers": {
    "rel8ble-scrapers": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.apify.com?tools=rel8ble/yellowpages-scraper", "--header", "Authorization: Bearer <YOUR_APIFY_TOKEN>"]
    }
  }
}
```

### Cursor (`~/.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "rel8ble-scrapers": {
      "url": "https://mcp.apify.com?tools=rel8ble/alibaba-product-search-scraper",
      "headers": { "Authorization": "Bearer <YOUR_APIFY_TOKEN>" }
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)

```json
{
  "inputs": [
    { "type": "promptString", "id": "apify-token", "description": "Apify API token", "password": true }
  ],
  "servers": {
    "rel8ble-scrapers": {
      "type": "http",
      "url": "https://mcp.apify.com?tools=rel8ble/companies-house-scraper",
      "headers": { "Authorization": "Bearer ${input:apify-token}" }
    }
  }
}
```

Combine several tools in one server by comma-separating them: `?tools=rel8ble/a,rel8ble/b`. Ready-made config files for every bundle (Claude, Cursor, VS Code) are in [`configs/`](configs/). The full machine-readable catalog is [`catalog.json`](catalog.json).

## Bundles

| Bundle | Tools | Included | Config |
|---|---|---|---|
| **Lead generation** | 8 | `yellowpages-scraper`, `gelbe-seiten-scraper`, `yellowpages-ca-scraper`, `bbb-business-scraper`, `houzz-professionals-scraper`, `website-contact-extractor`, `sortlist-scraper`, `firmy-cz-scraper` | [Claude](configs/lead-gen.claude.json) / [Cursor](configs/lead-gen.cursor.json) / [VS Code](configs/lead-gen.vscode.json) |
| **Trade-fair exhibitors** | 10 | `messe-frankfurt-exhibitors-scraper`, `messe-duesseldorf-exhibitors-scraper`, `koelnmesse-exhibitors-scraper`, `deutsche-messe-exhibitors-scraper`, `messe-berlin-exhibitors-scraper`, `nuernbergmesse-exhibitors-scraper`, `rx-exhibitors-scraper`, `a2z-exhibitors-scraper`, `expofp-exhibitors-scraper`, `hktdc-fair-exhibitors-scraper` | [Claude](configs/trade-fairs.claude.json) / [Cursor](configs/trade-fairs.cursor.json) / [VS Code](configs/trade-fairs.vscode.json) |
| **Company registers** | 8 | `companies-house-scraper`, `france-company-data`, `northdata-scraper`, `us-state-business-registry`, `australia-company-register`, `singapore-acra-company-register`, `poland-krs-company-register`, `finland-company-register` | [Claude](configs/company-registers.claude.json) / [Cursor](configs/company-registers.cursor.json) / [VS Code](configs/company-registers.vscode.json) |
| **B2B sourcing** | 8 | `alibaba-product-search-scraper`, `alibaba-supplier-search-scraper`, `alibaba-product-details-scraper`, `global-sources-scraper`, `indiamart-scraper`, `tradekorea-scraper`, `dhgate-scraper`, `importyeti-scraper` | [Claude](configs/b2b-sourcing.claude.json) / [Cursor](configs/b2b-sourcing.cursor.json) / [VS Code](configs/b2b-sourcing.vscode.json) |
| **E-commerce** | 6 | `amazon-search-scraper`, `amazon-bestsellers-scraper`, `ebay-search-scraper`, `aliexpress-search-scraper`, `shopify-store-products-scraper`, `woocommerce-store-products-scraper` | [Claude](configs/ecommerce.claude.json) / [Cursor](configs/ecommerce.cursor.json) / [VS Code](configs/ecommerce.vscode.json) |
| **Jobs** | 10 | `dice-jobs-scraper`, `seek-jobs-scraper`, `xing-jobs-scraper`, `reed-jobs-scraper`, `ats-job-boards-scraper`, `remote-jobs-aggregator`, `welcome-to-the-jungle-scraper`, `jobstreet-jobsdb-scraper`, `enterprise-ats-jobs-scraper`, `marktplaats-scraper` | [Claude](configs/jobs.claude.json) / [Cursor](configs/jobs.cursor.json) / [VS Code](configs/jobs.vscode.json) |
| **Real estate** | 6 | `rightmove-scraper`, `rightmove-sold-prices-scraper`, `onthemarket-scraper`, `kleinanzeigen-immobilien-scraper`, `bezrealitky-scraper`, `france-property-sold-prices-scraper` | [Claude](configs/real-estate.claude.json) / [Cursor](configs/real-estate.cursor.json) / [VS Code](configs/real-estate.vscode.json) |

## Catalog

- [Trade fair & exhibitor lists](#trade-fair--exhibitor-lists) (19)
- [Company registers & government business data](#company-registers--government-business-data) (15)
- [B2B suppliers, wholesale & sourcing](#b2b-suppliers-wholesale--sourcing) (33)
- [Certifications, compliance & regulator registries](#certifications-compliance--regulator-registries) (19)
- [Lead generation & business directories](#lead-generation--business-directories) (14)
- [Jobs & hiring data](#jobs--hiring-data) (10)
- [Real estate & property](#real-estate--property) (12)
- [Classifieds & second-hand marketplaces](#classifieds--second-hand-marketplaces) (10)
- [E-commerce, retail & grocery prices](#e-commerce-retail--grocery-prices) (11)
- [Travel prices](#travel-prices) (2)
- [Search, news, reviews, social & web data](#search-news-reviews-social--web-data) (8)

### Trade fair & exhibitor lists

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [A2Z Events Exhibitor List Scraper: FABTECH, CEDIA, KBIS](https://apify.com/rel8ble/a2z-exhibitors-scraper) | A2Z Events / Small World Labs exhibitor list scraper: a show code (fabtech2026, kbis2027, cedia2026, hitec2027 ...) or directory URL, with country and category filters. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/a2z-exhibitors-scraper` |
| [ACHEMA 2027 Exhibitor List Scraper: Process Industry Leads](https://apify.com/rel8ble/achema-exhibitors-scraper) | ACHEMA 2027 / 2024 exhibitor list (Frankfurt; chemical, pharma, lab and process equipment): company, hall + stand, address, website, phone, company e-mail, groups, product keywords. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/achema-exhibitors-scraper` |
| [Hannover Messe Exhibitor List Scraper - Deutsche Messe Fairs](https://apify.com/rel8ble/deutsche-messe-exhibitors-scraper) | Hannover Messe exhibitor scraper for Deutsche Messe fairs (HANNOVER MESSE, LIGNA, INTERSCHUTZ, DOMOTEX, Surface Technology or all) with country, keyword or type filters. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/deutsche-messe-exhibitors-scraper` |
| [EIMA Exhibitor List Scraper & API: Farm Machinery Makers](https://apify.com/rel8ble/eima-exhibitors-scraper) | EIMA International exhibitor list scraper and API (Bologna farm machinery fair, ~1,810 exhibitors). | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/eima-exhibitors-scraper` |
| [Trade Fair Exhibitor List Scraper: SMM, INTERNORGA, LogiMAT](https://apify.com/rel8ble/event-cloud-exhibitors-scraper) | Trade fair exhibitor list scraper and API for Event Cloud fairs: SMM Hamburg, INTERNORGA, WindEnergy, LogiMAT, CMT, IAA, Agritechnica, InnoTrans, ITB. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/event-cloud-exhibitors-scraper` |
| [Trade Fair Product Scraper: SMM, ITB, InnoTrans, CMT](https://apify.com/rel8ble/event-cloud-products-scraper) | Trade fair product catalogue scraper for Event Cloud fairs: SMM, ITB Berlin, InnoTrans, CMT, Spielwarenmesse, INTERNORGA, WindEnergy, IFA. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/event-cloud-products-scraper` |
| [ExpoFP Exhibitor List Scraper & API: Trade Show Floor Plans](https://apify.com/rel8ble/expofp-exhibitors-scraper) | ExpoFP exhibitor list scraper and API for any trade show floor plan: show codes or URLs (big5global2026, adlm2026), venues or show-name words. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/expofp-exhibitors-scraper` |
| [Fiera Milano Exhibitor Scraper: HostMilano, MCE, PLAST](https://apify.com/rel8ble/fiera-milano-exhibitors-scraper) | Fiera Milano exhibitor list scraper for HostMilano, MCE Expocomfort, PLAST, MICAM, MADE expo, BI-MU, LAMIERA, SICUREZZA, TUTTOFOOD, XYLEXPO, BIT and more. | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/fiera-milano-exhibitors-scraper` |
| [GITEX & Gulfood Exhibitor List Scraper: Dubai Trade Shows](https://apify.com/rel8ble/gitex-gulfood-exhibitors-scraper) | GITEX and Gulfood exhibitor list scraper and API: GITEX Global, Europe, Asia, Africa, Nigeria, Gulfood, Gulfood Manufacturing or any Xporience list URL. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/gitex-gulfood-exhibitors-scraper` |
| [HKTDC Exhibitor List Scraper - Hong Kong Fair Suppliers](https://apify.com/rel8ble/hktdc-fair-exhibitors-scraper) | HKTDC exhibitor list scraper for Hong Kong trade fairs (Electronics, Lighting, Gifts, Toys, Jewellery ... | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/hktdc-fair-exhibitors-scraper` |
| [IEG Exhibitor List Scraper: Ecomondo, TTG, RiminiWellness](https://apify.com/rel8ble/ieg-exhibitors-scraper) | IEG (Italian Exhibition Group) exhibitor list scraper and API: Ecomondo, TTG Travel Experience, RiminiWellness, OroArezzo, Enada, Venditalia or any IEG URL. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/ieg-exhibitors-scraper` |
| [IHGF Delhi Fair Exhibitor List Scraper: Indian Exporters](https://apify.com/rel8ble/ihgf-delhi-fair-exhibitors-scraper) | IHGF Delhi Fair exhibitor list (EPCH, India Expo Centre): 2,200+ Indian handicraft, home decor, furniture, gift and textile exporters with hall + stand, city, state, phone, website | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/ihgf-delhi-fair-exhibitors-scraper` |
| [Koelnmesse Exhibitor List Scraper: Anuga, interzum, IDS, ISM](https://apify.com/rel8ble/koelnmesse-exhibitors-scraper) | Koelnmesse exhibitor list scraper for Cologne fairs (Anuga, interzum, IDS, ISM, Anuga FoodTec, Kind + Jugend, ORGATEC or all) with keyword, country and hall filters. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/koelnmesse-exhibitors-scraper` |
| [Messe Berlin Exhibitor List Scraper: ITB, InnoTrans, IFA](https://apify.com/rel8ble/messe-berlin-exhibitors-scraper) | Messe Berlin exhibitor list scraper for ITB Berlin, InnoTrans, FRUIT LOGISTICA, Gruene Woche, ILA and IFA (or all six), with country and keyword filters. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/messe-berlin-exhibitors-scraper` |
| [Messe Düsseldorf Exhibitor List Scraper: MEDICA, K, ProWein](https://apify.com/rel8ble/messe-duesseldorf-exhibitors-scraper) | Messe Düsseldorf exhibitor list scraper for trade fair leads: MEDICA 2026, COMPAMED, K, interpack, ProWein, wire, EuroShop, A+A, boot. | $0.95 / 1k | `https://mcp.apify.com?tools=rel8ble/messe-duesseldorf-exhibitors-scraper` |
| [Messe Frankfurt Exhibitor List Scraper: Automechanika, ISH](https://apify.com/rel8ble/messe-frankfurt-exhibitors-scraper) | Messe Frankfurt exhibitor list scraper for trade fairs worldwide: Automechanika, Ambiente, Heimtextil, Light + Building, ISH, Techtextil, SPS, Formnext. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/messe-frankfurt-exhibitors-scraper` |
| [Messe Frankfurt Product Scraper: Ambiente, Automechanika](https://apify.com/rel8ble/messe-frankfurt-products-scraper) | Trade fair product scraper for Messe Frankfurt fairs worldwide: Ambiente, Automechanika, Heimtextil, Light + Building, ISH, Techtextil. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/messe-frankfurt-products-scraper` |
| [Nuremberg Messe Exhibitor Scraper: BIOFACH, embedded world](https://apify.com/rel8ble/nuernbergmesse-exhibitors-scraper) | NuernbergMesse (Nürnberg / Nuremberg) exhibitor scraper: BIOFACH, embedded world, FACHPACK, Interzoo, Chillventa, it-sa, GaLaBau, IWA exhibitor lists. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/nuernbergmesse-exhibitors-scraper` |
| [RX Reed Exhibitions Exhibitor List Scraper: WTM, IBTM, FIBO](https://apify.com/rel8ble/rx-exhibitors-scraper) | RX (Reed Exhibitions) exhibitor list scraper: WTM London, IBTM World, IFTM, FIBO, EuroBLECH, PSI, all shows or any RX directory URL. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/rx-exhibitors-scraper` |

### Company registers & government business data

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [Australia Company Register Scraper - ASIC ACN & ABN List](https://apify.com/rel8ble/australia-company-register) | Australia company register scraper and API (ASIC open data): search 4M companies by name words, registration date, status, type or an ACN / ABN list. | $0.70 / 1k | `https://mcp.apify.com?tools=rel8ble/australia-company-register` |
| [Companies House Scraper - UK Company Data & New Companies](https://apify.com/rel8ble/companies-house-scraper) | Companies House scraper and API for UK company data: search by name, SIC code, town or postcode, status, type or incorporation date (new companies daily), past the 5,000 cap. | $0.20 / 1k | `https://mcp.apify.com?tools=rel8ble/companies-house-scraper` |
| [Ecuador Company Register - New Companies & RUC (Supercias)](https://apify.com/rel8ble/ecuador-company-register) | Ecuador company register scraper and API (official Supercias directory, 230,000 firms, updated daily): filter by incorporation date, province, city, company type, CIIU code or RUC  | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/ecuador-company-register` |
| [Finland Company Register Scraper - PRH / YTJ Business Data](https://apify.com/rel8ble/finland-company-register) | Finland company register scraper and API (PRH / YTJ open data): search by industry code, town, post code, company form, registration date or Business ID. | $0.45 / 1k | `https://mcp.apify.com?tools=rel8ble/finland-company-register` |
| [France Company Data & SIRENE Scraper - SIREN, SIRET, NAF](https://apify.com/rel8ble/france-company-data) | France company data and SIRENE scraper and API for B2B lead lists. | $0.45 / 1k | `https://mcp.apify.com?tools=rel8ble/france-company-data` |
| [Latvia Company Register & Financials Scraper - UR Open Data](https://apify.com/rel8ble/latvia-company-register) | Latvia company register scraper and API (UR open data): Latvian B2B company lists for Baltic leads by town, legal form and registration date, with financials. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/latvia-company-register` |
| [Latvia Insolvency & Company Risk Scraper - UR Open Data](https://apify.com/rel8ble/latvia-insolvency-risk-scraper) | Latvia insolvency and company risk monitor (UR open data): new bankruptcies, legal protection, liquidations, tax suspensions, bailiff liens, mergers and sanctions flags. | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/latvia-insolvency-risk-scraper` |
| [MacRAE's Blue Book Scraper - US/Canada Industrial Suppliers](https://apify.com/rel8ble/macraes-blue-book-scraper) | MacRAE's Blue Book scraper and API: US and Canadian industrial suppliers by product, company or state. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/macraes-blue-book-scraper` |
| [North Data Scraper & API - EU Company Register & Officers](https://apify.com/rel8ble/northdata-scraper) | North Data scraper and API for EU company register data: look up companies by name or URL on northdata.com. | $0.70 / 1k | `https://mcp.apify.com?tools=rel8ble/northdata-scraper` |
| [Poland KRS Company Register Scraper - New Polish Companies](https://apify.com/rel8ble/poland-krs-company-register) | Poland KRS company register scraper and API: new Polish companies registered each day and companies with fresh KRS entries, by voivodeship, town, legal form and PKD code. | $0.75 / 1k | `https://mcp.apify.com?tools=rel8ble/poland-krs-company-register` |
| [SEC Form D Scraper - Funding Leads, Recently Funded Startups](https://apify.com/rel8ble/sec-form-d-funding-leads-scraper) | SEC Form D scraper and API for recently funded US companies and startup funding leads: filter by last N days or dates, state, industry and minimum raise. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/sec-form-d-funding-leads-scraper` |
| [Singapore ACRA Company Register Scraper - UEN & SSIC Search](https://apify.com/rel8ble/singapore-acra-company-register) | Singapore ACRA company register scraper (data.gov.sg open data). | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/singapore-acra-company-register` |
| [Taiwan Company Register Scraper & API - MOEA GCIS Industries](https://apify.com/rel8ble/taiwan-company-register) | Taiwan company register scraper and API (official MOEA open data): filter by business activity (158, e.g. | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/taiwan-company-register` |
| [Secretary of State New LLC Leads Scraper - NY, CO, CT](https://apify.com/rel8ble/us-state-business-registry) | Secretary of State new LLC leads scraper and API for New York, Colorado and Connecticut. | $0.39 / 1k | `https://mcp.apify.com?tools=rel8ble/us-state-business-registry` |
| [Y Combinator Scraper & API - YC Companies & Founders](https://apify.com/rel8ble/yc-companies-scraper) | Y Combinator scraper and YC companies API. | $0.03 / 1k | `https://mcp.apify.com?tools=rel8ble/yc-companies-scraper` |

### B2B suppliers, wholesale & sourcing

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [Alibaba Product Details Scraper & API - Specs & Suppliers](https://apify.com/rel8ble/alibaba-product-details-scraper) | Alibaba product details scraper and API: full Alibaba.com product pages by URL, ID or keyword. | $0.95 / 1k | `https://mcp.apify.com?tools=rel8ble/alibaba-product-details-scraper` |
| [Alibaba Scraper & API - Products, Prices, MOQ & Suppliers](https://apify.com/rel8ble/alibaba-product-search-scraper) | Alibaba scraper and API: search Alibaba.com by keyword and get one row per product with price range, quantity price tiers, MOQ, supplier name, country, years, Verified/Gold/Trade A | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/alibaba-product-search-scraper` |
| [Alibaba Supplier Search Scraper - Verified Manufacturers](https://apify.com/rel8ble/alibaba-supplier-search-scraper) | Alibaba supplier search scraper and API: find suppliers and manufacturers for any product keyword. | $0.60 / 1k | `https://mcp.apify.com?tools=rel8ble/alibaba-supplier-search-scraper` |
| [Alibaba Supplier Scraper & API - Store Catalogs, MOQ, Prices](https://apify.com/rel8ble/alibaba-supplier-store-scraper) | Alibaba supplier scraper: every product an Alibaba supplier store lists, by store URL, product URL or keyword. | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/alibaba-supplier-store-scraper` |
| [Alibaba Top Ranking Scraper - Best Sellers & Trending](https://apify.com/rel8ble/alibaba-top-ranking-scraper) | Alibaba Top Ranking scraper: hot-selling, most-popular and best-reviewed products per Alibaba.com category. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/alibaba-top-ranking-scraper` |
| [Alibaba Wholesale Scraper - Ready to Ship, MOQ & Price Tiers](https://apify.com/rel8ble/alibaba-wholesale-scraper) | Alibaba wholesale / Ready to Ship scraper: keywords in, in-stock products out with price tiers, MOQ, min order value, units sold, dispatch days, promotions and supplier orders, sal | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/alibaba-wholesale-scraper` |
| [buyKOREA Scraper & API - Korean Suppliers, Products & Prices](https://apify.com/rel8ble/buykorea-scraper) | buyKOREA scraper and API for KOTRA's Korean B2B marketplace: search by keyword or URL with price, MOQ and halal filters. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/buykorea-scraper` |
| [Canadian Importers Database Scraper - Importers by HS Code](https://apify.com/rel8ble/canadian-importers-database-scraper) | Canadian importers database scraper and API (ISED, 2024): filter by HS code, product words, province, city or origin country. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/canadian-importers-database-scraper` |
| [ChemNet Scraper & API - Chemical Suppliers by CAS, E-mails](https://apify.com/rel8ble/chemnet-scraper) | ChemNet scraper and API for chemical suppliers by chemical name or CAS number. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/chemnet-scraper` |
| [DHgate Scraper & API - Wholesale Products, Prices, MOQ](https://apify.com/rel8ble/dhgate-scraper) | DHgate scraper and API: search DHgate.com wholesale products by keyword with price, MOQ, free-shipping, rating and sold filters. | $0.15 / 1k | `https://mcp.apify.com?tools=rel8ble/dhgate-scraper` |
| [Domeggook Scraper & API - Korean Wholesale, MOQ, Suppliers](https://apify.com/rel8ble/domeggook-scraper) | Domeggook scraper and API for Korean wholesale products and suppliers (도매꾹) by keyword or URL. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/domeggook-scraper` |
| [ECER Scraper & API - China Suppliers, Products, MOQ & Prices](https://apify.com/rel8ble/ecer-scraper) | ECER scraper and China supplier API: search by product keyword, one row per ECER.com product + supplier: price, MOQ, payment terms, supply ability, lead time, specs, business type, | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/ecer-scraper` |
| [Enterprise Europe Network Scraper - EEN Partnering Leads](https://apify.com/rel8ble/een-partnering-opportunities-scraper) | Enterprise Europe Network (EEN) partnering opportunities scraper and API. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/een-partnering-opportunities-scraper` |
| [EveryChina Scraper & API - China Suppliers, Products & MOQ](https://apify.com/rel8ble/everychina-scraper) | EveryChina scraper and API for China suppliers: keywords or URLs, with verified, manufacturer, price and MOQ filters. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/everychina-scraper` |
| [ExportersIndia Buy Leads Scraper - Indian Buyer Requirements](https://apify.com/rel8ble/exportersindia-buy-leads-scraper) | Use this to get Indian B2B buy leads (buyer requirements / RFQs) from ExportersIndia by product keyword. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/exportersindia-buy-leads-scraper` |
| [ExportersIndia Scraper & API - Indian Suppliers, GSTIN, MOQ](https://apify.com/rel8ble/exportersindia-scraper) | ExportersIndia scraper and API for Indian suppliers: search products by keyword with GST, Verified, manufacturer, city and MOQ filters. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/exportersindia-scraper` |
| [Exportpages Scraper & API - B2B Suppliers & Manufacturers](https://apify.com/rel8ble/exportpages-scraper) | Exportpages scraper for B2B supplier leads: search by product terms or URLs, countries and business types. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/exportpages-scraper` |
| [Findchips Scraper - Electronic Component Prices, Stock & MOQ](https://apify.com/rel8ble/findchips-scraper) | Findchips scraper and API for electronic component prices and BOM quotes. | $0.45 / 1k | `https://mcp.apify.com?tools=rel8ble/findchips-scraper` |
| [Global Sources Scraper & API: Products, MOQ & Suppliers](https://apify.com/rel8ble/global-sources-scraper) | Global Sources scraper and API for GlobalSources.com products: keywords with price, MOQ, supplier country, manufacturer and certificate filters. | $0.70 / 1k | `https://mcp.apify.com?tools=rel8ble/global-sources-scraper` |
| [Global Sources Supplier Scraper & API - China Manufacturers](https://apify.com/rel8ble/global-sources-supplier-scraper) | Global Sources supplier scraper and API: search by product keyword, filter by location, type, ranking or certificate. | $0.70 / 1k | `https://mcp.apify.com?tools=rel8ble/global-sources-supplier-scraper` |
| [go4WorldBusiness Scraper & API - B2B Suppliers & Exporters](https://apify.com/rel8ble/go4worldbusiness-scraper) | go4WorldBusiness scraper and API: B2B supplier and exporter leads by product keyword and country. | $2.00 / 1k | `https://mcp.apify.com?tools=rel8ble/go4worldbusiness-scraper` |
| [GobizKOREA Scraper & API - Korean Suppliers, Products & MOQ](https://apify.com/rel8ble/gobizkorea-scraper) | GobizKOREA scraper and API for Korean export suppliers (KOSME): keywords or URLs; manufacturer, years, price and MOQ filters. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/gobizkorea-scraper` |
| [HKTDC Sourcing Scraper & API - Hong Kong & China Suppliers](https://apify.com/rel8ble/hktdc-sourcing-scraper) | HKTDC Sourcing scraper and API: Hong Kong, China and Asian B2B suppliers and products by keyword. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/hktdc-sourcing-scraper` |
| [ImportYeti Scraper - US Import Records & Bills of Lading API](https://apify.com/rel8ble/importyeti-scraper) | ImportYeti scraper and US import records API: US importers and their overseas suppliers from US customs data (bills of lading), by product, company or URL. | $0.29 / 1k | `https://mcp.apify.com?tools=rel8ble/importyeti-scraper` |
| [IndiaMART Scraper & API - Indian Suppliers, Phones, GST](https://apify.com/rel8ble/indiamart-scraper) | IndiaMART scraper and API: Indian B2B supplier leads by product keyword. | $0.60 / 1k | `https://mcp.apify.com?tools=rel8ble/indiamart-scraper` |
| [Ralali Scraper - Indonesia B2B Wholesale Prices & MOQ](https://apify.com/rel8ble/ralali-scraper) | Ralali scraper and API for Indonesia B2B wholesale prices: search by keyword, category, store or product URL. | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/ralali-scraper` |
| [RecycleInMe Scraper - Scrap Metal Buyers, Sellers & Offers](https://apify.com/rel8ble/recycleinme-scraper) | RecycleInMe scraper for scrap metal, plastic and paper trade leads: sell offers, buy offers or companies by keyword and country. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/recycleinme-scraper` |
| [SupplierGO RFQ Scraper - Global Buying Requests & Buyer Leads](https://apify.com/rel8ble/suppliergo-rfq-scraper) | Use this to get global B2B buying requests (RFQs) from SupplierGO by category or "latest". | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/suppliergo-rfq-scraper` |
| [SupplierGO Scraper - China Suppliers, Products, Prices & MOQ](https://apify.com/rel8ble/suppliergo-scraper) | SupplierGO scraper and API (formerly Goldsupplier.com) for China suppliers: search by product keyword, category or store URL. | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/suppliergo-scraper` |
| [Thitruongsi Scraper & API: Vietnam Wholesale, MOQ, Suppliers](https://apify.com/rel8ble/thitruongsi-scraper) | Thitruongsi scraper and API for Vietnamese wholesale products and suppliers (Thị Trường Sỉ, hàng sỉ). | $1.20 / 1k | `https://mcp.apify.com?tools=rel8ble/thitruongsi-scraper` |
| [TradeIndia Scraper & API - Indian Suppliers, Prices, MOQ](https://apify.com/rel8ble/tradeindia-scraper) | TradeIndia scraper and API: Indian B2B suppliers by product keyword. | $0.70 / 1k | `https://mcp.apify.com?tools=rel8ble/tradeindia-scraper` |
| [TradeKorea Scraper & API - Korean Suppliers, FOB Price, MOQ](https://apify.com/rel8ble/tradekorea-scraper) | TradeKorea scraper and API (KITA): Korea B2B exporters and products by keyword. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/tradekorea-scraper` |
| [Yiwugo Scraper & API - Yiwu Wholesale Products & Suppliers](https://apify.com/rel8ble/yiwugo-scraper) | Yiwugo scraper and API for Yiwu market (义乌购) wholesale products: search by keyword or URL, filter by price, MOQ, phone, e-mail and years. | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/yiwugo-scraper` |

### Certifications, compliance & regulator registries

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [ASC Certified Seafood Farms Scraper - Aquaculture Suppliers](https://apify.com/rel8ble/asc-seafood-farms-scraper) | ASC certified seafood farms scraper and API: aquaculture suppliers from the public ASC register by species (shrimp, salmon, tilapia, pangasius, seaweed), country, standard and stat | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/asc-seafood-farms-scraper` |
| [Blue Angel Ecolabel Scraper - Blauer Engel Firms & Products](https://apify.com/rel8ble/blue-angel-ecolabel-scraper) | Blue Angel (Blauer Engel) ecolabel scraper and API: filter by product group, DE-UZ number, country, company or product words. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/blue-angel-ecolabel-scraper` |
| [DOE Certified Appliances & Equipment Scraper - CCMS](https://apify.com/rel8ble/doe-certified-equipment-scraper) | DOE Compliance Certification Database (CCMS) scraper and API: US certified models of compressors, pumps, transformers, HVAC, water heaters and 70+ more groups. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/doe-certified-equipment-scraper` |
| [ENERGY STAR Certified Products & Manufacturers Scraper](https://apify.com/rel8ble/energy-star-products-scraper) | ENERGY STAR certified products scraper and API (EPA Model Index). | $0.25 / 1k | `https://mcp.apify.com?tools=rel8ble/energy-star-products-scraper` |
| [EU Ecolabel Scraper - Certified Products & Licence Holders](https://apify.com/rel8ble/eu-ecolabel-products-scraper) | EU Ecolabel scraper and API: filter the European Commission catalogue by product group, country, company or text. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/eu-ecolabel-products-scraper` |
| [EU Organic Certified Suppliers & Importers Scraper - TRACES](https://apify.com/rel8ble/eu-organic-operators-scraper) | EU organic operators scraper and API (TRACES NT): one row per organic certificate of a supplier, importer, exporter or processor in the EU, Norway and Iceland: status, address, act | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/eu-organic-operators-scraper` |
| [FDA Medical Device Registration Scraper - openFDA Suppliers](https://apify.com/rel8ble/fda-device-suppliers-scraper) | FDA medical device registration scraper and openFDA API: filter by device words, country, US state, role, product code or class. | $0.09 / 1k | `https://mcp.apify.com?tools=rel8ble/fda-device-suppliers-scraper` |
| [France Recycling & Scrap Facilities Scraper - ICPE Sites](https://apify.com/rel8ble/france-recycling-facilities-scraper) | French recycling and scrap facility scraper: scrap metal yards, car breakers (VHU), e-waste, paper / plastic recyclers and waste centres from the official ICPE register. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/france-recycling-facilities-scraper` |
| [G-Cloud Scraper - UK Digital Marketplace Suppliers, Services](https://apify.com/rel8ble/g-cloud-suppliers-scraper) | G-Cloud scraper and API for the UK Digital Marketplace: search by words, lot (IaaS, PaaS, SaaS, support) or supplier. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/g-cloud-suppliers-scraper` |
| [Health Canada MDALL Scraper: Medical Device Licences, Makers](https://apify.com/rel8ble/health-canada-device-suppliers-scraper) | Health Canada MDALL scraper and API: search by device words, maker country or name, risk class, licence type or first licensed date. | $0.75 / 1k | `https://mcp.apify.com?tools=rel8ble/health-canada-device-suppliers-scraper` |
| [Kosher Certified Products & Suppliers Scraper - OU Kosher](https://apify.com/rel8ble/kosher-certified-products-scraper) | Kosher certified products and suppliers scraper and API for the OU Kosher directory: product words (gelatin, cocoa), country, designation and Passover filters. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/kosher-certified-products-scraper` |
| [Malaysia Halal Directory Scraper - JAKIM Companies, Products](https://apify.com/rel8ble/malaysia-halal-directory-scraper) | Malaysia halal directory scraper and API (JAKIM / MYeHALAL): search halal certified companies or products by keyword, category and state. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/malaysia-halal-directory-scraper` |
| [Nordic Swan Ecolabel Scraper - Products, GTIN & Licences](https://apify.com/rel8ble/nordic-swan-ecolabel-scraper) | Nordic Swan Ecolabel (Svanen) scraper and API: filter svanen.se by product group, company, brand or licence number. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/nordic-swan-ecolabel-scraper` |
| [OEKO-TEX Scraper - Certified Textile Suppliers, Buying Guide](https://apify.com/rel8ble/oeko-tex-suppliers-scraper) | OEKO-TEX certified textile suppliers scraper and API (public Buying Guide). | $2.00 / 1k | `https://mcp.apify.com?tools=rel8ble/oeko-tex-suppliers-scraper` |
| [SBA Small Business Search Scraper - DSBS Federal Contractors](https://apify.com/rel8ble/sba-small-business-search-scraper) | SBA Small Business Search (DSBS) scraper and API for federal contractors in SAM.gov: keywords, states, NAICS codes or SBA certifications (8(a), HUBZone, WOSB, SDVOSB). | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/sba-small-business-search-scraper` |
| [EPA SmartWay Carriers & Shippers Scraper - DOT, MC, SCAC](https://apify.com/rel8ble/smartway-partners-scraper) | EPA SmartWay scraper: trucking companies, freight carriers, 3PLs and shippers in the US and Canada by type, state and category. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/smartway-partners-scraper` |
| [UK Food Hygiene Ratings Scraper & API - FSA FHRS Leads](https://apify.com/rel8ble/uk-food-hygiene-ratings-scraper) | UK food hygiene ratings scraper and API (FSA FHRS) for food business leads. | $0.25 / 1k | `https://mcp.apify.com?tools=rel8ble/uk-food-hygiene-ratings-scraper` |
| [UK Scrap Metal Dealer Scraper: Licensed Yards & Car Breakers](https://apify.com/rel8ble/uk-scrap-metal-dealers-scraper) | UK scrap metal dealer scraper: every licensed scrap metal yard, mobile collector and car breaker (ATF) in England from the official public registers. | $0.02 / 1k | `https://mcp.apify.com?tools=rel8ble/uk-scrap-metal-dealers-scraper` |
| [UK Waste Sites & Carriers Scraper - EA Permits & Recyclers](https://apify.com/rel8ble/uk-waste-sites-scraper) | UK waste sites and waste carriers scraper: every Environment Agency permitted waste site in England (transfer stations, MRFs, metal recycling, landfill, composting) plus registered | $0.02 / 1k | `https://mcp.apify.com?tools=rel8ble/uk-waste-sites-scraper` |

### Lead generation & business directories

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [BBB Scraper & API - Better Business Bureau Leads & Ratings](https://apify.com/rel8ble/bbb-business-scraper) | BBB scraper for Better Business Bureau (bbb.org) leads in the US and Canada: search by keywords, cities or ZIPs, filters or BBB URLs; deep search goes past BBB's 225 cap. | $0.40 / 1k | `https://mcp.apify.com?tools=rel8ble/bbb-business-scraper` |
| [Firmy.cz Scraper & API - Czech Business Leads with E-mail](https://apify.com/rel8ble/firmy-cz-scraper) | Firmy.cz scraper and API for Czech B2B leads: scrape firmy.cz (Seznam) by category, kraj or keyword. | $0.20 / 1k | `https://mcp.apify.com?tools=rel8ble/firmy-cz-scraper` |
| [Gelbe Seiten Scraper & API - German Business Leads & Emails](https://apify.com/rel8ble/gelbe-seiten-scraper) | Gelbe Seiten scraper and API: German B2B leads and emails from gelbeseiten.de by Branche and city. | $0.35 / 1k | `https://mcp.apify.com?tools=rel8ble/gelbe-seiten-scraper` |
| [Google Ads Transparency Center Scraper & API - Ad Library](https://apify.com/rel8ble/google-ads-transparency-scraper) | Google Ads Transparency Center scraper and ad library API: competitor domains, advertiser names or IDs, with region, format and date filters. | $0.05 / 1k | `https://mcp.apify.com?tools=rel8ble/google-ads-transparency-scraper` |
| [Herold.at Scraper & API - Austria Yellow Pages, Emails](https://apify.com/rel8ble/herold-scraper) | Herold.at scraper and API for Austrian B2B leads: search Herold (Gelbe Seiten Austria) by category and city or Bundesland. | $0.70 / 1k | `https://mcp.apify.com?tools=rel8ble/herold-scraper` |
| [Houzz Scraper & API - Contractor & Designer Leads, Phones](https://apify.com/rel8ble/houzz-professionals-scraper) | Houzz scraper and API for contractor and designer leads: Houzz pros by category (contractors, designers, remodelers) and US or Canada city or ZIP. | $0.60 / 1k | `https://mcp.apify.com?tools=rel8ble/houzz-professionals-scraper` |
| [Product Hunt Scraper - Daily Launches, Leaderboard & Leads](https://apify.com/rel8ble/product-hunt-scraper) | Product Hunt scraper and API for daily launches and weekly, monthly or yearly leaderboards. | $0.40 / 1k | `https://mcp.apify.com?tools=rel8ble/product-hunt-scraper` |
| [Rightmove Estate Agents Scraper - UK Agent Phones & Leads](https://apify.com/rel8ble/rightmove-estate-agents-scraper) | Rightmove estate agents scraper and API: every UK estate and letting agent branch by town, borough or postcode, with brand, company, address, sales / lettings / main phones, live l | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/rightmove-estate-agents-scraper` |
| [Scrap Yard Scraper - US Scrap Metal Yards, Phones & Hours](https://apify.com/rel8ble/scrap-yards-scraper) | Scrap yard scraper for the US: every scrap metal yard and recycling center on scrapyards.io by city, state or all 50 states. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/scrap-yards-scraper` |
| [Sección Amarilla Scraper & API - Mexican Business Leads](https://apify.com/rel8ble/seccionamarilla-scraper) | Sección Amarilla scraper and API for Mexico B2B leads: search by category or keyword, state or city, or Sección Amarilla URLs. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/seccionamarilla-scraper` |
| [Sortlist Scraper & API - Marketing, Design & IT Agency Leads](https://apify.com/rel8ble/sortlist-scraper) | Sortlist scraper and API for B2B agency leads by service and country or city. | $0.60 / 1k | `https://mcp.apify.com?tools=rel8ble/sortlist-scraper` |
| [Website Contact Details Scraper & Email Extractor - Phones](https://apify.com/rel8ble/website-contact-extractor) | Website contact details scraper and email extractor: company websites or domains in, one row per website out with emails, phones, LinkedIn, Facebook, Instagram, X and TikTok links, | $0.55 / 1k | `https://mcp.apify.com?tools=rel8ble/website-contact-extractor` |
| [YellowPages.ca Scraper & API - Canada Business Leads, Phones](https://apify.com/rel8ble/yellowpages-ca-scraper) | YellowPages.ca scraper and API for Canadian business leads: search by term and city (plumber, Toronto ON) or paste yellowpages.ca URLs. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/yellowpages-ca-scraper` |
| [Yellow Pages US Scraper & API: Business Leads, Phones, Email](https://apify.com/rel8ble/yellowpages-scraper) | Yellow Pages US scraper and API for business leads: keyword (plumber) plus US city or ZIP, or YellowPages URLs. | $0.95 / 1k | `https://mcp.apify.com?tools=rel8ble/yellowpages-scraper` |
| [Empire Flippers Scraper - Businesses for Sale & Sold Comps](https://apify.com/rel8ble/empire-flippers-scraper) | Scrape Empire Flippers: online businesses for sale and ~2,700 sold deals (Amazon FBA, content sites, SaaS, eCommerce, YouTube). | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/empire-flippers-scraper` |
| [Google Maps Email Extractor - Business Leads with Emails](https://apify.com/rel8ble/google-maps-email-extractor) | Input: search terms ("dentist", "roofer") and locations ("Austin, TX"). | $1.20 / 1k | `https://mcp.apify.com?tools=rel8ble/google-maps-email-extractor` |
| [NPI Registry Scraper - Healthcare Provider Leads with Phone](https://apify.com/rel8ble/npi-healthcare-leads-scraper) | NPI Registry / NPPES scraper: US clinics, practices, pharmacies, home health agencies and doctors by specialty, city, state, ZIP or NPI, with phone, fax, address, licence, authorized official and new-NPI dates. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/npi-healthcare-leads-scraper` |
| [US Contractor License Scraper - Licensed Contractor Leads](https://apify.com/rel8ble/us-contractor-license-scraper) | Licensed contractor leads from state licensing open data: WA L&I, OR CCB + BCD, TX TDLR, CT DCP, NY DOL. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/us-contractor-license-scraper` |
| [FMCSA Trucking Leads - USDOT Carriers with Email, Phone, MC](https://apify.com/rel8ble/fmcsa-trucking-leads-scraper) | FMCSA carrier leads and USDOT / MC lookup: trucking companies, brokers and new authorities from the official FMCSA census with email, phone, officers, fleet, drivers, cargo, authority and insurance. | $2.00 / 1k | `https://mcp.apify.com?tools=rel8ble/fmcsa-trucking-leads-scraper` |
| [Google Maps No-Website Leads - Businesses Without a Website](https://apify.com/rel8ble/google-maps-no-website-leads) | Find local businesses with no website on Google Maps: search terms x cities in, one lead per business out with name, phone, address, category, rating, reviews and the Facebook / Instagram page they use instead. For web designers and agencies. $0.50 per 1,000 leads, scanned places free. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/google-maps-no-website-leads` |

### Jobs & hiring data

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [ATS Jobs API & Scraper - Greenhouse, Lever, Workday, Ashby](https://apify.com/rel8ble/ats-job-boards-scraper) | ATS jobs scraper API for Greenhouse, Lever, Ashby and Workday, plus SmartRecruiters, Workable, Recruitee, Personio, Teamtailor, BambooHR. | $0.09 / 1k | `https://mcp.apify.com?tools=rel8ble/ats-job-boards-scraper` |
| [Dice.com Jobs Scraper - US Tech Jobs, Salaries & Skills API](https://apify.com/rel8ble/dice-jobs-scraper) | Dice.com jobs scraper and API for US tech jobs: search by keywords, locations, filters or Dice URLs. | $0.25 / 1k | `https://mcp.apify.com?tools=rel8ble/dice-jobs-scraper` |
| [Oracle HCM & Eightfold Jobs Scraper - Rippling, Jobvite, Gem](https://apify.com/rel8ble/enterprise-ats-jobs-scraper) | Oracle HCM (Oracle Recruiting Cloud), Eightfold AI, Rippling, Gem and Jobvite jobs scraper and API: paste career-site URLs, filter by title, location, country, remote and date. | $0.39 / 1k | `https://mcp.apify.com?tools=rel8ble/enterprise-ats-jobs-scraper` |
| [JobStreet & JobsDB Scraper & API: MY/SG/PH/ID/HK/TH Jobs](https://apify.com/rel8ble/jobstreet-jobsdb-scraper) | JobStreet and JobsDB scraper and API for Malaysia, Singapore, Philippines, Indonesia, Hong Kong and Thailand. | $0.15 / 1k | `https://mcp.apify.com?tools=rel8ble/jobstreet-jobsdb-scraper` |
| [Marktplaats Scraper & API - 2dehands, 2ememain Ads & Prices](https://apify.com/rel8ble/marktplaats-scraper) | Marktplaats.nl, 2dehands.be and 2ememain.be scraper and API: search second-hand ads by keyword, category or URL, filter by price, condition, seller type and date. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/marktplaats-scraper` |
| [Reed.co.uk Jobs Scraper - UK Jobs, Salaries & Recruiters API](https://apify.com/rel8ble/reed-jobs-scraper) | Reed.co.uk jobs scraper and API for UK jobs: search by keywords, locations, filters or Reed URLs. | $0.19 / 1k | `https://mcp.apify.com?tools=rel8ble/reed-jobs-scraper` |
| [Remote Jobs Aggregator & Scraper - Remote OK, WWR, Himalayas](https://apify.com/rel8ble/remote-jobs-aggregator) | Remote jobs scraper and aggregator API: Remote OK, We Work Remotely, Remotive, Himalayas, Jobicy, Working Nomads and Arbeitnow in one deduplicated list. | $0.25 / 1k | `https://mcp.apify.com?tools=rel8ble/remote-jobs-aggregator` |
| [SEEK Jobs Scraper & API - Australia & NZ Jobs, Salaries](https://apify.com/rel8ble/seek-jobs-scraper) | SEEK jobs scraper and SEEK API for seek.com.au and seek.co.nz. | $0.15 / 1k | `https://mcp.apify.com?tools=rel8ble/seek-jobs-scraper` |
| [Welcome to the Jungle Jobs Scraper & API - WTTJ Job Ads](https://apify.com/rel8ble/welcome-to-the-jungle-scraper) | Welcome to the Jungle jobs scraper and WTTJ API. | $0.15 / 1k | `https://mcp.apify.com?tools=rel8ble/welcome-to-the-jungle-scraper` |
| [XING Jobs Scraper - DACH Job Ads, Salaries & Hiring API](https://apify.com/rel8ble/xing-jobs-scraper) | XING jobs scraper and API for Germany, Austria and Switzerland: search by keywords, cities, filters or XING URLs. | $0.08 / 1k | `https://mcp.apify.com?tools=rel8ble/xing-jobs-scraper` |

### Real estate & property

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [Bezrealitky Scraper - Czech Real Estate for Sale & Rent](https://apify.com/rel8ble/bezrealitky-scraper) | Bezrealitky.cz scraper for Czech real estate from private owners: flats, houses, land, cottages for sale or rent in Prague, Brno and every region. | $0.25 / 1k | `https://mcp.apify.com?tools=rel8ble/bezrealitky-scraper` |
| [France Sold Property Prices Scraper - DVF House Prices](https://apify.com/rel8ble/france-property-sold-prices-scraper) | France sold property prices from DVF, the official register of every property sale: date, price, EUR per m2, house / flat / land, living area, rooms, land area, address, coordinate | $0.30 / 1k | `https://mcp.apify.com?tools=rel8ble/france-property-sold-prices-scraper` |
| [Imot.bg Scraper - Bulgaria Real Estate Listings & Prices](https://apify.com/rel8ble/imot-bg-scraper) | imot.bg scraper for Bulgarian real estate: apartments, houses, plots and offices for sale or rent by city, province and type. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/imot-bg-scraper` |
| [Kleinanzeigen Immobilien Scraper - Wohnungen & Häuser API](https://apify.com/rel8ble/kleinanzeigen-immobilien-scraper) | Kleinanzeigen Immobilien scraper and API: German apartments, houses, WG rooms, land and commercial property by city/PLZ + radius, price, m², rooms and features. | $0.30 / 1k | `https://mcp.apify.com?tools=rel8ble/kleinanzeigen-immobilien-scraper` |
| [Ohne-Makler Scraper - German FSBO Real Estate, No Agents](https://apify.com/rel8ble/ohne-makler-scraper) | Ohne-Makler.net scraper for German FSBO real estate from private owners (no agent commission): flats, houses, land, offices for sale or rent in Berlin, Munich, Hamburg and every st | $0.30 / 1k | `https://mcp.apify.com?tools=rel8ble/ohne-makler-scraper` |
| [OnTheMarket Scraper & API - UK Property for Sale & to Rent](https://apify.com/rel8ble/onthemarket-scraper) | OnTheMarket scraper for UK property: homes for sale, to rent and new homes by town, borough or postcode. | $0.40 / 1k | `https://mcp.apify.com?tools=rel8ble/onthemarket-scraper` |
| [Portal Drazeb Scraper & API - Czech Auctions, Property, Cars](https://apify.com/rel8ble/portal-drazeb-scraper) | Portál dražeb (portaldrazeb.cz) scraper and Czech auctions API: filter by auction type (flats, houses, land, cars), region, price, date or keyword. | $1.00 / 1k | `https://mcp.apify.com?tools=rel8ble/portal-drazeb-scraper` |
| [Rightmove Overseas Property Scraper - Spain, France, Portugal](https://apify.com/rel8ble/rightmove-overseas-scraper) | Rightmove Overseas scraper: property for sale abroad (Spain, France, Portugal, Cyprus, Dubai, Florida, 100+ places). | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/rightmove-overseas-scraper` |
| [Rightmove Scraper & API - UK Property for Sale, Rent, Agents](https://apify.com/rel8ble/rightmove-scraper) | Rightmove scraper and API: UK property listings by place name, outcode or search URL, for sale, to rent, commercial. | $0.19 / 1k | `https://mcp.apify.com?tools=rel8ble/rightmove-scraper` |
| [Rightmove Sold House Prices Scraper - UK Land Registry Data](https://apify.com/rel8ble/rightmove-sold-prices-scraper) | Rightmove sold house prices scraper and API: UK Land Registry sold prices by town, postcode district or postcode. | $0.30 / 1k | `https://mcp.apify.com?tools=rel8ble/rightmove-sold-prices-scraper` |
| [Spotahome Scraper - Monthly Rentals in Europe, Rooms & Flats](https://apify.com/rel8ble/spotahome-scraper) | Spotahome scraper for furnished mid-term rentals in 230+ European cities (Madrid, Barcelona, London, Paris, Rome, Milan, Lisbon, Dublin...): flats, rooms, studios, residences. | $0.40 / 1k | `https://mcp.apify.com?tools=rel8ble/spotahome-scraper` |
| [Austria Real Estate Scraper - wohnnet.at Rent & Buy Listings](https://apify.com/rel8ble/wohnnet-scraper) | Austria real estate scraper for wohnnet.at: flats and houses to rent or buy, plots and commercial property in Vienna and every state. | $0.75 / 1k | `https://mcp.apify.com?tools=rel8ble/wohnnet-scraper` |

### Classifieds & second-hand marketplaces

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [AutoScout24 Scraper & API - Car Listings, Prices & Dealers](https://apify.com/rel8ble/autoscout24-scraper) | AutoScout24 scraper and API: car listings from DE, AT, BE, ES, FR, IT, LU and NL by make, model, filters or search URL. | $0.19 / 1k | `https://mcp.apify.com?tools=rel8ble/autoscout24-scraper` |
| [Bazos Scraper - Bazos.cz, .sk, .pl, .at Listings & Prices](https://apify.com/rel8ble/bazos-scraper) | Bazos scraper for bazos.cz, bazos.sk, bazos.pl and bazos.at: newest second-hand listings by section or sub-category, filtered by keywords, price, place and date. | $0.30 / 1k | `https://mcp.apify.com?tools=rel8ble/bazos-scraper` |
| [Craigslist Scraper & API - Listings, Prices, Cars, Housing](https://apify.com/rel8ble/craigslist-scraper) | Craigslist scraper and API for any Craigslist site (US, CA, UK, worldwide): keywords, areas, categories, price, ZIP + radius or search URLs, past the 10,000 cap. | $0.35 / 1k | `https://mcp.apify.com?tools=rel8ble/craigslist-scraper` |
| [Kijiji Scraper & API - Canada Classifieds, Prices, Cars](https://apify.com/rel8ble/kijiji-scraper) | Kijiji.ca scraper and API: search Canadian classifieds by keyword, category, province or city, or paste URLs; filter by price, condition, seller type and date. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/kijiji-scraper` |
| [Kleinanzeigen Scraper & API: eBay Kleinanzeigen Ads & Prices](https://apify.com/rel8ble/kleinanzeigen-scraper) | Kleinanzeigen scraper and API (formerly eBay Kleinanzeigen): search German classifieds by keyword, category, city/PLZ + radius, price, seller type. | $0.20 / 1k | `https://mcp.apify.com?tools=rel8ble/kleinanzeigen-scraper` |
| [Landwirt.com Scraper - Used Tractors & Farm Machinery](https://apify.com/rel8ble/landwirt-scraper) | Scrape landwirt.com used tractors, combines, farm, forestry and construction machinery (AT, DE + 20 countries): price, year, hours, power, dealer, location, photos; optional specs, | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/landwirt-scraper` |
| [Mercari Japan Scraper & API - Sold Prices & Yen Listings](https://apify.com/rel8ble/mercari-japan-scraper) | Mercari Japan (メルカリ) scraper and API: search jp.mercari.com by keyword or URL. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/mercari-japan-scraper` |
| [OLX Scraper & API - Romania, Portugal, Bulgaria, Ukraine Ads](https://apify.com/rel8ble/olx-classifieds-scraper) | OLX.ro, OLX.pt, OLX.bg and OLX.ua scraper and API (Romania, Portugal, Bulgaria, Ukraine): search by keyword, category, city, URL, filter by price, seller and date. | $0.40 / 1k | `https://mcp.apify.com?tools=rel8ble/olx-classifieds-scraper` |
| [TREFAC Scraper - Treasure Factory Japan Second-Hand Fashion](https://apify.com/rel8ble/trefac-scraper) | Scrape trefac.jp (Treasure Factory, Japan's second-hand fashion chain): title, brand, size, colour, price in JPY, sale badge, store, photos; optional model number, condition rank,  | $0.80 / 1k | `https://mcp.apify.com?tools=rel8ble/trefac-scraper` |
| [Vinted Scraper & API - Listings, Prices, Brands, 23 Markets](https://apify.com/rel8ble/vinted-search-scraper) | Vinted scraper and API: search second-hand Vinted listings on 23 country sites by keyword, brand, size, condition, colour, category and price, or paste Vinted URLs. | $0.15 / 1k | `https://mcp.apify.com?tools=rel8ble/vinted-search-scraper` |
| [Grailed Scraper & API - Designer & Streetwear Listings, Prices](https://apify.com/rel8ble/grailed-scraper) | Grailed scraper and API: search Grailed.com listings by keyword, designer, category, size, condition, price and seller region, or paste Grailed URLs. | $0.40 / 1k | `https://mcp.apify.com?tools=rel8ble/grailed-scraper` |

### E-commerce, retail & grocery prices

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [ALDI Australia Scraper & API - Prices & Special Buys](https://apify.com/rel8ble/aldi-au-scraper) | ALDI Australia scraper and prices API: aldi.com.au grocery prices by keyword, category, Special Buys, product URL or the whole range (about 3,200 products). | $0.20 / 1k | `https://mcp.apify.com?tools=rel8ble/aldi-au-scraper` |
| [AliExpress Scraper - Product Search, Prices & Orders Sold](https://apify.com/rel8ble/aliexpress-search-scraper) | AliExpress scraper and API for product and dropshipping research: search by keyword, URL or category. | $0.10 / 1k | `https://mcp.apify.com?tools=rel8ble/aliexpress-search-scraper` |
| [Amazon Bestsellers Scraper - Best Sellers & New Releases API](https://apify.com/rel8ble/amazon-bestsellers-scraper) | Amazon Bestsellers scraper and API: top 100 Best Sellers or New Releases for any category on any Amazon marketplace (.com, .co.uk, .de ...). | $0.20 / 1k | `https://mcp.apify.com?tools=rel8ble/amazon-bestsellers-scraper` |
| [Amazon Search Scraper & API - Products, Prices, ASINs, Ranks](https://apify.com/rel8ble/amazon-search-scraper) | Amazon search scraper and Amazon search results API: search Amazon by keyword or URL on any marketplace (.com, .co.uk, .de, .co.jp, .in...). | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/amazon-search-scraper` |
| [Coles Scraper & API - Australia Grocery Prices & Specials](https://apify.com/rel8ble/coles-scraper) | Coles scraper and Coles API: coles.com.au grocery prices by keyword, category, weekly specials or URL. | $0.29 / 1k | `https://mcp.apify.com?tools=rel8ble/coles-scraper` |
| [eBay Scraper & API - Search Listings, Prices & Sellers](https://apify.com/rel8ble/ebay-search-scraper) | eBay scraper and search API for 18 eBay sites (US, UK, DE, AU ...): keywords or eBay search URLs with price, condition, auction / Buy It Now, shipping and sort filters. | $0.45 / 1k | `https://mcp.apify.com?tools=rel8ble/ebay-search-scraper` |
| [Magento Scraper & API - Products, Prices, Stock, SKUs, Variants](https://apify.com/rel8ble/magento-store-products-scraper) | Magento products scraper and API (Magento 2 / Adobe Commerce): paste store, category or product URLs, filter by keyword, SKU, price, sale or stock. | $0.70 / 1k | `https://mcp.apify.com?tools=rel8ble/magento-store-products-scraper` |
| [Sephora Scraper & API - Products, Prices, Shades & Stock](https://apify.com/rel8ble/sephora-products-scraper) | Sephora scraper and API: Sephora US and Canada beauty products by keyword, category, brand or URL. | $0.85 / 1k | `https://mcp.apify.com?tools=rel8ble/sephora-products-scraper` |
| [Shopify Products Scraper & API - Prices, Variants, Stock](https://apify.com/rel8ble/shopify-store-products-scraper) | Shopify scraper and products API: give it Shopify store, collection or product URLs. | $0.12 / 1k | `https://mcp.apify.com?tools=rel8ble/shopify-store-products-scraper` |
| [WooCommerce Products Scraper - Prices, Stock, SKUs, Variants](https://apify.com/rel8ble/woocommerce-store-products-scraper) | WooCommerce products scraper and API: paste store, category or product URLs, filter by keyword, category, price, sale or stock. | $0.45 / 1k | `https://mcp.apify.com?tools=rel8ble/woocommerce-store-products-scraper` |
| [Woolworths Scraper: Australian Grocery Prices & Specials API](https://apify.com/rel8ble/woolworths-scraper) | Woolworths scraper and API: woolworths.com.au grocery prices by keyword, category, specials list, stock code or URL. | $0.19 / 1k | `https://mcp.apify.com?tools=rel8ble/woolworths-scraper` |
| [E-commerce Product Scraper - Price, Stock & Variants Any Store](https://apify.com/rel8ble/ecommerce-product-scraper) | E-commerce product scraper for any online store: product or category URLs in, one row per product with price, list price, discount, stock, SKU, GTIN, brand, rating, images and variants. | $0.90 / 1k | `https://mcp.apify.com?tools=rel8ble/ecommerce-product-scraper` |

### Travel prices

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [Google Flights Scraper & API - Flight Prices & Fare Tracker](https://apify.com/rel8ble/google-flights-scraper) | Google Flights scraper and API for flight prices: airport codes, dates, one-way or round trip, many routes per run. | $0.05 / 1k | `https://mcp.apify.com?tools=rel8ble/google-flights-scraper` |
| [Google Hotels Scraper & API - Google Travel Hotel Prices](https://apify.com/rel8ble/google-hotels-scraper) | Google Hotels scraper and API (Google Travel): a city or "hotels near" search plus dates in; one row per hotel out with nightly and total price incl. | $0.08 / 1k | `https://mcp.apify.com?tools=rel8ble/google-hotels-scraper` |

### Search, news, reviews, social & web data

| Tool | What it returns | Price | MCP URL |
|---|---|---|---|
| [App Store Reviews Scraper & Google Play Reviews API](https://apify.com/rel8ble/app-reviews-scraper) | App Store reviews scraper and Google Play reviews API. | $0.02 / 1k | `https://mcp.apify.com?tools=rel8ble/app-reviews-scraper` |
| [Capterra Reviews Scraper & API - Pros, Cons & Ratings](https://apify.com/rel8ble/capterra-reviews-scraper) | Capterra reviews scraper and API. Input: product URLs or names on Capterra, GetApp or Software Advice, with star, company size, keyword and date filters. | $0.75 / 1k | `https://mcp.apify.com?tools=rel8ble/capterra-reviews-scraper` |
| [Currency Exchange Rates API - ECB & Central Bank FX Rates](https://apify.com/rel8ble/central-bank-exchange-rates) | Currency exchange rates API with official central bank FX rates (ECB, NBP Poland, CNB Czech, Bank of Canada, Norges Bank): latest or historical daily rates, 150+ currencies, any ba | $0.15 / 1k | `https://mcp.apify.com?tools=rel8ble/central-bank-exchange-rates` |
| [Google News Scraper & API - News Monitoring, Publisher URLs](https://apify.com/rel8ble/google-news-scraper) | Google News scraper and API: keywords, Google News topics or cities in any language and country, with hour-to-year or date-range filters. | $0.20 / 1k | `https://mcp.apify.com?tools=rel8ble/google-news-scraper` |
| [Google Trends Scraper & API - Interest, Related Queries](https://apify.com/rel8ble/google-trends-scraper) | Google Trends scraper and API: keywords (compare up to 5), country and time range in; interest over time (0-100), by region, top and rising related queries and topics, plus trendin | $0.29 / 1k | `https://mcp.apify.com?tools=rel8ble/google-trends-scraper` |
| [Internet Archive Scraper - archive.org Books, PDFs & Media](https://apify.com/rel8ble/internet-archive-scraper) | Internet Archive scraper and archive.org search API: keywords, advanced queries, whole collections or item IDs, filtered by media type, year, language. | $0.19 / 1k | `https://mcp.apify.com?tools=rel8ble/internet-archive-scraper` |
| [Telegram Channel Scraper & API - Messages, Views, No Login](https://apify.com/rel8ble/telegram-channel-scraper) | Telegram channel scraper and API, no login or API key: give it public channel names or t.me links, with an optional keyword and date cutoff. | $0.04 / 1k | `https://mcp.apify.com?tools=rel8ble/telegram-channel-scraper` |
| [Website Tech Stack Detector - Wappalyzer & BuiltWith Lookup](https://apify.com/rel8ble/website-tech-stack-detector) | Website tech stack detector and BuiltWith / Wappalyzer alternative API for domain lists: one row per site with CMS, ecommerce platform, frameworks, analytics, ads, CDN, hosting, em | $0.20 / 1k | `https://mcp.apify.com?tools=rel8ble/website-tech-stack-detector` |
| [Google Autocomplete Scraper & API - Keyword Suggestions](https://apify.com/rel8ble/google-autocomplete-scraper) | Google Autocomplete (Google Suggest) scraper and keyword suggestion API: | $0.04 / 1k | `https://mcp.apify.com?tools=rel8ble/google-autocomplete-scraper` |
| [PDF Text Extractor & Parser API - Text, Metadata, E-mails](https://apify.com/rel8ble/pdf-text-extractor) | PDF to text API: PDF links in (bulk), full text, page count, metadata, links, e-mails, phones and keyword hits with page numbers out. | $1.50 / 1k | `https://mcp.apify.com?tools=rel8ble/pdf-text-extractor` |
| [Bluesky Scraper - Posts, Profiles, Followers & Search](https://apify.com/rel8ble/bluesky-scraper) | Bluesky scraper and API: search posts by keyword, hashtag, author or domain; profiles with their posts; people search; followers / following; reply threads; a #journorequest feed (HARO alternative). | $0.45 / 1k | `https://mcp.apify.com?tools=rel8ble/bluesky-scraper` |
| [Website to Markdown Crawler - Pages to Markdown for LLM & RAG](https://apify.com/rel8ble/website-to-markdown-crawler) | Website to Markdown crawler: page or site URLs in, clean LLM-ready Markdown out, one row per page with title, description, headings, word / token counts, dates and a change hash. Follows links or sitemaps, respects robots.txt. HTTP only. $0.30 / 1,000 pages. | $0.30 / 1k | `https://mcp.apify.com?tools=rel8ble/website-to-markdown-crawler` |
| [Website Screenshot API - Full Page & Mobile Screenshots](https://apify.com/rel8ble/website-screenshot-api) | Website screenshot API: page URLs in, PNG or JPEG screenshots out, one row per URL with a direct image link. Full page or viewport, desktop / tablet / mobile, dark mode, cookie banners hidden. Bulk lists, failures free. $0.40 per 1,000 screenshots. | $0.40 / 1k | `https://mcp.apify.com?tools=rel8ble/website-screenshot-api` |
| [URL to PDF Converter - Web Page & HTML to PDF API](https://apify.com/rel8ble/url-to-pdf-converter) | URL to PDF converter: web page URLs in, print-quality PDFs out, one row per URL with a direct PDF link and page count. A4, Letter, Legal, A3, landscape, margins, backgrounds, print CSS or one long page. Cookie banners hidden, bulk lists, failures free. $1.80 / 1,000 PDFs. | $1.80 / 1k | `https://mcp.apify.com?tools=rel8ble/url-to-pdf-converter` |
| [Bulk Image Downloader - URLs, Pages, Datasets to Files](https://apify.com/rel8ble/bulk-image-downloader) | Bulk image downloader: image URLs, web pages or an Apify dataset in; image files saved to a key-value store out, with public file URL, width, height, format, bytes and SHA-256. Resize, JPEG / PNG / WebP / AVIF, size filters, dedupe. $0.50 per 1,000 images. | $0.50 / 1k | `https://mcp.apify.com?tools=rel8ble/bulk-image-downloader` |

## Code examples per scraper

Standalone repos with a README, real sample rows and copy-paste Python / Node (`apify-client`) scripts for single scrapers:

- [go4worldbusiness-scraper](https://github.com/Rel8ble/go4worldbusiness-scraper) - go4WorldBusiness scraper and API
- [product-hunt-scraper](https://github.com/Rel8ble/product-hunt-scraper) - Product Hunt scraper and API for daily launches and weekly, monthly or yearly leaderboards
- [aldi-australia-scraper](https://github.com/Rel8ble/aldi-australia-scraper) - ALDI Australia scraper and prices API
- [domeggook-scraper](https://github.com/Rel8ble/domeggook-scraper) - Domeggook scraper and API for Korean wholesale products and suppliers (도매꾹) by keyword or URL
- [eu-organic-operators-scraper](https://github.com/Rel8ble/eu-organic-operators-scraper) - EU organic operators scraper and API (TRACES NT)
- [hktdc-exhibitors-scraper](https://github.com/Rel8ble/hktdc-exhibitors-scraper) - HKTDC exhibitor list scraper for Hong Kong trade fairs (Electronics, Lighting, Gifts, Toys, Jewellery

Python-only examples: [alibaba-product-details-scraper](https://github.com/Rel8ble/alibaba-product-details-scraper-python) · [alibaba-product-scraper](https://github.com/Rel8ble/alibaba-product-scraper-python) · [alibaba-supplier-search-scraper](https://github.com/Rel8ble/alibaba-supplier-search-scraper-python) · [alibaba-supplier-store-scraper](https://github.com/Rel8ble/alibaba-supplier-store-scraper-python) · [alibaba-top-ranking-scraper](https://github.com/Rel8ble/alibaba-top-ranking-scraper-python) · [aliexpress-scraper](https://github.com/Rel8ble/aliexpress-scraper-python) · [amazon-best-sellers-scraper](https://github.com/Rel8ble/amazon-best-sellers-scraper-python) · [amazon-search-scraper](https://github.com/Rel8ble/amazon-search-scraper-python) · [app-reviews-scraper](https://github.com/Rel8ble/app-reviews-scraper-python) · [asc-seafood-farms-scraper](https://github.com/Rel8ble/asc-seafood-farms-scraper-python) · [bbb-scraper](https://github.com/Rel8ble/bbb-scraper-python) · [capterra-reviews-scraper](https://github.com/Rel8ble/capterra-reviews-scraper-python) · [central-bank-exchange-rates-api](https://github.com/Rel8ble/central-bank-exchange-rates-api-python) · [coles-scraper](https://github.com/Rel8ble/coles-scraper-python) · [dhgate-scraper](https://github.com/Rel8ble/dhgate-scraper-python) · [ebay-scraper](https://github.com/Rel8ble/ebay-scraper-python) · [eu-ecolabel-scraper](https://github.com/Rel8ble/eu-ecolabel-scraper-python) · [firmy-cz-scraper](https://github.com/Rel8ble/firmy-cz-scraper-python) · [gelbe-seiten-scraper](https://github.com/Rel8ble/gelbe-seiten-scraper-python) · [global-sources-scraper](https://github.com/Rel8ble/global-sources-scraper-python) · [google-ads-transparency-scraper](https://github.com/Rel8ble/google-ads-transparency-scraper-python) · [google-flights-api](https://github.com/Rel8ble/google-flights-api-python) · [google-hotels-api](https://github.com/Rel8ble/google-hotels-api-python) · [google-news-api](https://github.com/Rel8ble/google-news-api-python) · [google-trends-api](https://github.com/Rel8ble/google-trends-api-python) · [greenhouse-lever-ashby-jobs-scraper](https://github.com/Rel8ble/greenhouse-lever-ashby-jobs-scraper-python) · [hktdc-sourcing-scraper](https://github.com/Rel8ble/hktdc-sourcing-scraper-python) · [houzz-scraper](https://github.com/Rel8ble/houzz-scraper-python) · [importyeti-scraper](https://github.com/Rel8ble/importyeti-scraper-python) · [indiamart-scraper](https://github.com/Rel8ble/indiamart-scraper-python) · [internet-archive-api](https://github.com/Rel8ble/internet-archive-api-python) · [jobstreet-jobsdb-scraper](https://github.com/Rel8ble/jobstreet-jobsdb-scraper-python) · [kleinanzeigen-scraper](https://github.com/Rel8ble/kleinanzeigen-scraper-python) · [latvia-company-register](https://github.com/Rel8ble/latvia-company-register-python) · [messe-duesseldorf-exhibitors-scraper](https://github.com/Rel8ble/messe-duesseldorf-exhibitors-scraper-python) · [messe-frankfurt-exhibitors-scraper](https://github.com/Rel8ble/messe-frankfurt-exhibitors-scraper-python) · [northdata-scraper](https://github.com/Rel8ble/northdata-scraper-python) · [onthemarket-scraper](https://github.com/Rel8ble/onthemarket-scraper-python) · [portaldrazeb-scraper](https://github.com/Rel8ble/portaldrazeb-scraper-python) · [recycleinme-scraper](https://github.com/Rel8ble/recycleinme-scraper-python) · [remote-jobs-scraper](https://github.com/Rel8ble/remote-jobs-scraper-python) · [rightmove-scraper](https://github.com/Rel8ble/rightmove-scraper-python) · [seek-jobs-scraper](https://github.com/Rel8ble/seek-jobs-scraper-python) · [sephora-scraper](https://github.com/Rel8ble/sephora-scraper-python) · [smartway-carriers-scraper](https://github.com/Rel8ble/smartway-carriers-scraper-python) · [sortlist-scraper](https://github.com/Rel8ble/sortlist-scraper-python) · [telegram-channel-scraper](https://github.com/Rel8ble/telegram-channel-scraper-python) · [tradekorea-scraper](https://github.com/Rel8ble/tradekorea-scraper-python) · [vinted-scraper](https://github.com/Rel8ble/vinted-scraper-python) · [website-contact-scraper](https://github.com/Rel8ble/website-contact-scraper-python) · [website-tech-stack-detector](https://github.com/Rel8ble/website-tech-stack-detector-python) · [yc-companies-api](https://github.com/Rel8ble/yc-companies-api-python) · [yellowpages-scraper](https://github.com/Rel8ble/yellowpages-scraper-python) · [yiwugo-scraper](https://github.com/Rel8ble/yiwugo-scraper-python)

## How it works

Apify's MCP server (`mcp.apify.com`) turns each Actor into an MCP tool whose parameters are the Actor's input schema. When your agent calls a tool, Apify runs the scraper in the cloud and returns the dataset rows. Small runs return inline; large runs return a run ID the agent can poll. Add `actors` to the tools list (`?tools=actors,rel8ble/...`) if you also want the agent to search the Apify Store itself.

## Notes

- Respect each website's terms and applicable law (GDPR etc.) when handling personal data.
- Questions or a scraper request? Open an issue.
- Catalog generated 2026-12-04 from the live Apify Store (168 public Actors by [rel8ble](https://apify.com/rel8ble)).

## License

[MIT](LICENSE)
