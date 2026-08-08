# fort-knox

An exploration of authentication and authorization methods

## Summary of how the repo was set up

Root setup

1. `npm init -y`
1. added `private` and `workspaces` entries in `package.json`
1. created `apps/web` and `apps/server` and `packages/types`

apps/web setup

1. `npm create vite@latest . -- --template react-ts`

apps/server setup

1. `npm init -y`
1. `npm install express cors pg argon2` and set allowScripts at root package.json
1. `npm install -D typescript tsx @types/node @types/express` and set allowScripts at root package.json
1. `npx tsc --init` to create a tsconfig.json for the server files
