# tsdown-dynamic-data-url-import-repro

## Issue

When using dynamic data url imports to execute external javascript modules an error occurs.

TypeError [PLUGIN_ERROR]: Invalid URL

# Repro steps

1. Use NodeJS (22+)
2. `pnpm install`
3. `pnpm run build`
4. Error message: TypeError [PLUGIN_ERROR]: Invalid URL

## My Setup

1. NodeJS 24.12.0
2. pnpm 9.11.0
3. Tested on MacOS 26.1 & Windows 11 WSL 2

## Workarounds

1. Disable NodeJS type stripping
   `NODE_OPTIONS="--no-strip-types" pnpm run build:tsdown`
2. Use tsdown@0.16.8 instead of tsdown@0.17.0
3. Use bunJS
