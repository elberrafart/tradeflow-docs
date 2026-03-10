import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "TradeFlow Docs",
  tagline: "Field service management for painting companies",
  favicon: "img/favicon.ico",

  url: "https://docs.tradeflow.app",
  baseUrl: "/",

  organizationName: "elberrafart",
  projectName: "tradeflow-docs",

  onBrokenLinks: "ignore",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: "./sidebars.js",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: "light",
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "TradeFlow",
      logo: {
        alt: "TradeFlow Logo",
        src: "img/logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Documentation",
        },
        {
          href: "https://tradeflow-demo.vercel.app",
          label: "Open App",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            { label: "Getting Started", to: "/" },
            { label: "Jobs", to: "/jobs" },
            { label: "Invoices", to: "/invoices" },
            { label: "Customers", to: "/customers" },
          ],
        },
        {
          title: "App",
          items: [
            { label: "Open TradeFlow", href: "https://tradeflow-demo.vercel.app" },
            { label: "GitHub", href: "https://github.com/elberrafart/tradeflow-app" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} TradeFlow. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
