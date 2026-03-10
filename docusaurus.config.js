// @ts-check
const { themes: prismThemes } = require("prism-react-renderer");

/** @type {import('@docusaurus/types').Config} */
const config = {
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
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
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
              { label: "Invoices", to: "/invoices" },
              { label: "Jobs", to: "/jobs" },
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
      colorMode: {
        defaultMode: "light",
        respectPrefersColorScheme: true,
      },
    }),
};

module.exports = config;
