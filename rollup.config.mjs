import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import dts from "rollup-plugin-dts";
import postcss from "rollup-plugin-postcss";

import packageJson from "./package.json" assert { type: "json" };

export default [
  {
    input: "src/index.ts",
    output: [
      {
        file: packageJson.main,
        format: "cjs",
        sourcemap: true,
      },
      {
        file: packageJson.module,
        format: "esm",
        sourcemap: true,
      },
    ],
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
        declaration: true,
        declarationDir: "dist/types",
        emitDeclarationOnly: false,
      }),
      postcss(),
    ],
    external: [
      "react",
      "react-dom",
      "react-icons",
      "@mui/material",
      "@emotion/react",
      "@emotion/styled",
      "@mdi/react",
      "@mdi/js",
      "react-bootstrap",
    ],
  },
  {
    input: "dist/esm/types/index.d.ts",
    output: [{ file: "dist/index.d.ts", format: "esm" }],
    plugins: [dts()],
    external: [/\.css$/],
  },
  {
    input: "src/extension/background.ts",
    output: [
      {
        file: "chrome-extension/background.js",
        format: "iife",
        name: "ReactAccessibilityBackground",
        sourcemap: true,
      },
    ],
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.extension.json",
      }),
    ],
  },
  {
    input: "src/extension/contentScript.ts",
    output: [
      {
        file: "chrome-extension/content-script.js",
        format: "iife",
        name: "ReactAccessibilityContentScript",
        sourcemap: true,
      },
    ],
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.extension.json",
      }),
      postcss(),
    ],
  },
];
