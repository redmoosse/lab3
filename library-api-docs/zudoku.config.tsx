import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  basePath: "/lab3",
  site: {
    title: "Library System API",
  },
  navigation: [
    {
      type: "category",
      label: "Documentation",
      items: [
        {
          type: "doc",
          file: "installation.mdx",
          path: "/installation",
          label: "Installation",
        },
        {
          type: "doc",
          file: "authorization.mdx",
          path: "/authorization",
          label: "Authorization",
        },
        {
          type: "doc",
          file: "about.mdx",
          path: "/about",
          label: "About",
        },
      ],
    },
    {
      type: "link",
      to: "/api",
      label: "API Reference",
    },
    {
      type: "link",
      to: "/about",
      label: "About",
    },
  ],
  redirects: [{ from: "/", to: "/installation" }],
  apis: {
    type: "file",
    input: "./apis/openapi.yaml",
    path: "/api",
  },
};

export default config;