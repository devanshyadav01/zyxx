import next from "eslint-config-next/core-web-vitals";
export default [
  ...next,
  {
    rules: {
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off",
      "react/no-unescaped-entities": "off",
    },
  },
  { ignores: ["out/**", ".next/**", "next-env.d.ts"] },
];
