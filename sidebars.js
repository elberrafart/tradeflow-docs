/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    {
      type: "doc",
      id: "intro",
      label: "Getting Started",
    },
    {
      type: "category",
      label: "Core Features",
      collapsed: false,
      items: [
        "jobs",
        "customers",
        "schedule",
        "invoices",
      ],
    },
    {
      type: "category",
      label: "Advanced",
      collapsed: false,
      items: [
        "estimates",
        "templates",
        "payments",
        "reminders",
        "time-tracking",
        "analytics",
        "customer-portal",
        "map-view",
      ],
    },
    {
      type: "category",
      label: "Setup",
      collapsed: true,
      items: [
        "setup/account",
        "setup/team",
        "setup/branding",
      ],
    },
  ],
};

module.exports = sidebars;
