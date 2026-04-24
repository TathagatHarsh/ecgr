import nextConfig from "eslint-config-next";
import sonarjs from "eslint-plugin-sonarjs";

export default [
  ...nextConfig,
  sonarjs.configs.recommended,
  {
    rules: {
      "no-unused-vars": "warn",
      "no-console": "warn",
      "sonarjs/no-duplicate-string": "warn",
      "sonarjs/cognitive-complexity": ["error", 15],
      "sonarjs/no-identical-functions": "error",
    },
  },
];
