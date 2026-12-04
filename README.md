# Nodeuter

Nodeuter is a compact TypeScript backend foundation for Node.js. It is built
around a small source tree, strict type checking, Babel-based compilation, and
modern JavaScript decorators.

## Tooling

- TypeScript for type checking and declaration output
- Babel for JavaScript builds (`.babelrc`)
- Stage 3 decorators via `@babel/plugin-proposal-decorators` (`2023-11`)
- `babel-plugin-typescript-path-aliases` for `tsconfig.json` path aliases
- ESLint YAML config with `typescript-eslint`

## Commands

Run commands with Yarn:

```sh
yarn typecheck
yarn lint
yarn build
yarn dev
```

Use the project's Docker image for Node tooling. It includes Node.js 26
and Corepack with Yarn enabled. Corepack downloads the Yarn version pinned in
the mounted project's `package.json` when first needed:

```sh
docker build -t nodeuter:dev .
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD:/workspace" -w /workspace nodeuter:dev yarn install --immutable
docker run --rm -u "$(id -u):$(id -g)" -v "$PWD:/workspace" -w /workspace nodeuter:dev yarn build
```

Choose the mounted repository, working directory, and command when running
the container. For development:

```sh
docker run --rm --init -u "$(id -u):$(id -g)" -v "$PWD:/workspace" -w /workspace nodeuter:dev yarn dev
```

Rebuild the image after changing `Dockerfile`.
