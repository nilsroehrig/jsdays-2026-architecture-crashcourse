import { defineConfig } from "steiger";
import fsd from "@feature-sliced/steiger-plugin";

// Layer-only minimal structure: relax rules that require slices/segments and layer-level index
export default defineConfig([
  ...fsd.configs.recommended,
  {
    files: ["./src/**"],
    rules: {
      "fsd/insignificant-slice": "off",
      "fsd/no-layer-public-api": "off",
    },
  },
]);
