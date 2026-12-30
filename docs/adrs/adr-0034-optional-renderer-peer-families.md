# ADR-0034: Admit qualified optional renderer peer families

Status: Accepted for the compatibility implementation (#227); publication remains governed.

`gpu-shared` consumes renderer APIs only in renderer-backed helpers, and
`gpu-renderer`, `gpu-camera` and `gpu-xr` consume shared primitives. Rendering
hosts must not be forced to install conflicting renderer copies. The existing
optional peer `^0.2.69` rejects a renderer 0.3.0 even when its used API and
opaque rendering contracts remain compatible.

Admit `^0.2.69 || ^0.3.0` as an optional peer, retain the existing 0.2.69
development pin while 0.3 is unpublished, and keep root lock metadata in sync.
Do not widen to arbitrary renderer majors/minors; do not use forced/legacy peer
resolution for consumer acceptance.

The independent qualification uses a clean strict install of shared with
published renderer 0.2.71 and the exact candidate 0.3.0 package, checks a single
deduplicated graph with camera and XR, ESM and CJS, strict types, unchanged
world-panel contracts and opt-in alpha, and real non-fallback GPU controls.
Both existing and new source/test suites must pass. The release is separate;
the host must use published package versions and a verified install.
