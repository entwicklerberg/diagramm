# Graph Report - .  (2026-06-28)

## Corpus Check
- Corpus is ~18,299 words - fits in a single context window. You may not need a graph.

## Summary
- 271 nodes · 497 edges · 20 communities (16 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Docs UI Components|Docs UI Components]]
- [[_COMMUNITY_Chart Renderers|Chart Renderers]]
- [[_COMMUNITY_Pie & ZoomPan Interaction|Pie & Zoom/Pan Interaction]]
- [[_COMMUNITY_Docs Dependencies|Docs Dependencies]]
- [[_COMMUNITY_Library Package Config|Library Package Config]]
- [[_COMMUNITY_Docs TS App Config|Docs TS App Config]]
- [[_COMMUNITY_Docs TS Node Config|Docs TS Node Config]]
- [[_COMMUNITY_Public API & Concepts|Public API & Concepts]]
- [[_COMMUNITY_Library TS Config|Library TS Config]]
- [[_COMMUNITY_Vite Template Scaffold|Vite Template Scaffold]]
- [[_COMMUNITY_Oxlint Rules|Oxlint Rules]]
- [[_COMMUNITY_Color Palette|Color Palette]]
- [[_COMMUNITY_TS Project References|TS Project References]]
- [[_COMMUNITY_Website Serve Script|Website Serve Script]]
- [[_COMMUNITY_Hero Image|Hero Image]]
- [[_COMMUNITY_Icon Sprite|Icon Sprite]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 18 edges
2. `compilerOptions` - 15 edges
3. `renderCombo()` - 14 edges
4. `compilerOptions` - 13 edges
5. `drawAxes()` - 12 edges
6. `computePlotArea()` - 12 edges
7. `resolveCartesianDomains()` - 12 edges
8. `scaleLinear()` - 11 edges
9. `xValuesToLabels()` - 11 edges
10. `drawArea()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Main 7-language documentation page` --semantically_similar_to--> `diagramm (Async Canvas Chart Library)`  [INFERRED] [semantically similar]
  website/index.html → README.md
- `Interactive demo (9 code examples)` --semantically_similar_to--> `examples gallery (all chart types)`  [INFERRED] [semantically similar]
  website/demo.html → examples/index.html
- `React + TypeScript + Vite template` --references--> `React logo`  [INFERRED]
  docs/README.md → docs/src/assets/react.svg
- `React + TypeScript + Vite template` --references--> `Vite logo`  [INFERRED]
  docs/README.md → docs/src/assets/vite.svg
- `examples gallery (all chart types)` --calls--> `drawChart`  [EXTRACTED]
  examples/index.html → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **diagramm public API surface** — diagramm_readme_drawchart, diagramm_readme_enablezoompan, diagramm_readme_chartconfig, diagramm_readme_chart_types [EXTRACTED 0.85]
- **diagramm documentation and demo surfaces** — examples_index_demo, website_demo_interactive, website_index_multilingual_docs [INFERRED 0.75]

## Communities (20 total, 4 thin omitted)

### Community 0 - "Docs UI Components"
Cohesion: 0.06
Nodes (25): ChartCanvasProps, CodeBlockProps, Hero(), Navbar(), Sidebar(), BarChart(), MixedChart(), MultiSeries() (+17 more)

### Community 1 - "Chart Renderers"
Cohesion: 0.21
Nodes (26): drawArea(), drawSeriesArea(), drawBar(), drawSeriesBars(), drawLine(), drawSeriesLine(), drawScatter(), drawSeriesScatter() (+18 more)

### Community 2 - "Pie & Zoom/Pan Interaction"
Cohesion: 0.15
Nodes (22): drawLegend(), drawPie(), clampSpan(), clampToExtent(), panViewRange(), zoomViewRange(), computeMinSpan(), enableZoomPan() (+14 more)

### Community 3 - "Docs Dependencies"
Cohesion: 0.07
Nodes (26): dependencies, lucide-react, prism-react-renderer, react, react-dom, react-router-dom, devDependencies, autoprefixer (+18 more)

### Community 4 - "Library Package Config"
Cohesion: 0.09
Nodes (23): description, devDependencies, tsup, typescript, vitest, exports, files, import (+15 more)

### Community 5 - "Docs TS App Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+11 more)

### Community 6 - "Docs TS Node Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 7 - "Public API & Concepts"
Cohesion: 0.15
Nodes (16): Async-by-default API design, Chart types (line/area/bar/scatter/pie), ChartConfig interface, Combining chart types (per-series type), diagramm (Async Canvas Chart Library), drawChart, enableZoomPan, Multiple series (+8 more)

### Community 8 - "Library TS Config"
Cohesion: 0.13
Nodes (14): compilerOptions, declaration, esModuleInterop, forceConsistentCasingInFileNames, lib, module, moduleResolution, noUncheckedIndexedAccess (+6 more)

### Community 9 - "Vite Template Scaffold"
Cohesion: 0.33
Nodes (6): React logo, Vite logo, docs SPA entry (React root), Oxlint configuration, React + TypeScript + Vite template, Favicon (purple lightning-bolt logo)

### Community 10 - "Oxlint Rules"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 11 - "Color Palette"
Cohesion: 0.70
Nodes (3): DEFAULT_PALETTE, paletteColor(), resolveSeriesColors()

## Knowledge Gaps
- **113 isolated node(s):** `$schema`, `plugins`, `react/rules-of-hooks`, `react/only-export-components`, `name` (+108 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What connects `$schema`, `plugins`, `react/rules-of-hooks` to the rest of the system?**
  _114 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Docs UI Components` be split into smaller, more focused modules?**
  _Cohesion score 0.06429070580013976 - nodes in this community are weakly interconnected._
- **Should `Docs Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._
- **Should `Library Package Config` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `Docs TS App Config` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Docs TS Node Config` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Library TS Config` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._