# Repository architecture

At audited source commit f7112f8 Hushgrid has eight standalone chapter directories, 69 tracked paths and one root umbrella manifest. The gallery presents real interactive same-origin iframe documents. Each chapter runs without external JS dependencies or backend. Source assets accompany the local visual experience; proposed original-code-only distribution excludes artwork and media.

## Source boundaries

| Path | Responsibility |
| --- | --- |
| [index.html](../index.html) | Root anthology gallery and search |
| [gallery.css](../gallery.css) | Gallery's editorial paper layout |
| [gallery.js](../gallery.js) | Eight catalog records, creates cards and lazy iframes, search and planned install copy |
| [package.json](../package.json) | Umbrella source manifest, exact folder membership |
| [packet-route](../packet-route/README.md) | Fictional weighted graph and courier scene |
| [memory-vault](../memory-vault/README.md) | Shared capacity allocator |
| [data-mask](../data-mask/README.md) | Literal redaction preview/export |
| [replay-buffer](../replay-buffer/README.md) | Local event reconstruction |
| [checksum-lens](../checksum-lens/README.md) | Real local SHA-256 calculation |
| [permission-lattice](../permission-lattice/README.md) | Fictional effective policy decisions |
| [dispatch-queue](../dispatch-queue/README.md) | Local sequential worker simulation |
| [schema-forge](../schema-forge/README.md) | Fixed dispatch JSON contract validation |
| [tools/verify.cjs](../tools/verify.cjs) | Actual browser assertions |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Existing source archive install verification |

The gallery uses explicit slug/title/chapter/category/description objects. It creates actual articles and links with DOM APIs, loads each local standalone iframe, and observes its main element to fit iframe height as layout changes. Search is trimmed, case-normalized substring matching across those record values; it hides nonmatching cards and derives count. The planned package copy uses clipboard with manual selection fallback, and source links target each actual directory. The gallery does not own internal control state. Navigating directly to a standalone folder opens the same implementation.

## State and event flow

```mermaid
flowchart LR
 U[Native input or explicit action] --> M[Chapter local model]
 M --> D[Text state and native semantics]
 M --> V[Physical metaphor and character scene]
 M --> E[Bubbling hushgrid event]
 D --> R[User review]
 V --> R
 E --> C[Optional consumer observation]
```

Each chapter's script is a self-contained DOM enhancement initialized by its document. It queries component-specific IDs rather than exporting a generic custom-element class. Events are observations of logical state and rendering; event payload does not establish production authorization. Multiple chapter instances should live in separate documents to avoid ID/global and lifecycle conflicts. The gallery's iframe is a practical source demonstration boundary, not a secure isolation guarantee against untrusted code.

## Hosted and archive boundaries

```mermaid
flowchart TD
 A[Main push PR or manual] --> B[Browser checks]
 B --> P[Offline clean source archive installs]
 P --> S[Stage gallery files]
 S --> D[Deploy from main]
 P --> R[Local source archive evidence]
 R --> C[Separate code-only eligibility review]
```

The existing [workflow](../.github/workflows/gallery.yml) stages actual root manifest files (including art and complete components). The current local archive verifier uses each existing package's artwork-bearing file list. Neither automatically certifies a code-only release or public registry publication. See [testing](testing.md), [release planning](release-planning.md), and [privacy](privacy.md).
