import type { Linter } from "eslint";
import react from "@eslint-react/eslint-plugin";
// import a11y from "eslint-plugin-jsx-a11y";

const feature: Linter.Config = {
  plugins: {
    ...react.configs["recommended-typescript"].plugins,
    // "jsx-a11y": a11y,
  },
  rules: {
    ...react.configs["recommended-typescript"].rules,
    // The React preset enables its selected Hooks rules after these conflict overrides.
    ...react.configs["disable-conflict-eslint-plugin-react-hooks"].rules,
    // ...a11y.configs.recommended.rules,
  },
};

export default feature;
