# BP BuildLab — early MVP workspace

Standalone Next.js application isolated under `buildlab/`. Existing Shopify theme files and the separate `shopify-project` directory are not modified.

## Run locally
```bash
cd buildlab
npm install
npm run dev
```

## Included
- Interactive parametric four-post rack scene with orbit, pan and zoom.
- Editable height, width, depth, upright size, hole pitch and hole diameter.
- Imperial/metric display.
- Add generic weight stacks, pulleys, functional trainer trolleys and obstruction boxes.
- Numeric X/Y/Z positioning and component dimensions.
- Starter rack preset cards and clone-to-edit flow.
- Local private save and URL-encoded share prototype.
- Basic rack-envelope and bounding-box interference checks.

## Production limitations
This prototype uses generic placeholder geometry, not BP CAD. Checks do not validate mounting anchors, hole alignment, hardware, swept movement, cable travel, structural ratings or third-party restrictions. The UI explicitly marks these as not checked. No invented product dimensions or fit approvals are included.

## Remaining production work
Backend/database and versioned records; authentication; stable public sharing; evidence uploads and moderation; verification workflow; BP GLB/collision assets; approved compatibility rules; Shopify account/cart integration; engineering test records; audit logs, privacy, backups and regression tests.