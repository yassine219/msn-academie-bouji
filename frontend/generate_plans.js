const fs = require('fs');

const projectId = "55593424-76a5-434a-80cc-bc6fc81bcdc2";

const plans = [
  {
    projectId,
    type: "frontend",
    name: "Formations search and filter",
    description: "Verify that users can search and filter formations by category and see correct results.",
    priority: "p1",
    planSteps: [
      { type: "action", description: "Navigate to /formations" },
      { type: "action", description: "Enter 'test' in the search bar and press Enter" },
      { type: "assertion", description: "Verify that the search results update to match the query" },
      { type: "action", description: "Select a specific category from the category filter dropdown/sidebar" },
      { type: "assertion", description: "Verify that only formations from the selected category are displayed" }
    ]
  },
  {
    projectId,
    type: "frontend",
    name: "Categories navigation",
    description: "Verify that clicking a category card navigates to the filtered formations view.",
    priority: "p1",
    planSteps: [
      { type: "action", description: "Navigate to /categories" },
      { type: "assertion", description: "Verify that the list of categories is loaded and visible" },
      { type: "action", description: "Click on the first category card" },
      { type: "assertion", description: "Verify that the user is navigated to the formations page and the URL is updated with the category filter" }
    ]
  },
  {
    projectId,
    type: "frontend",
    name: "Gallery page",
    description: "Verify that gallery images load properly.",
    priority: "p2",
    planSteps: [
      { type: "action", description: "Navigate to /galerie" },
      { type: "assertion", description: "Verify that the gallery masonry layout and images are loaded" }
    ]
  },
  {
    projectId,
    type: "frontend",
    name: "About page static content",
    description: "Verify that the about page displays the center information correctly.",
    priority: "p2",
    planSteps: [
      { type: "action", description: "Navigate to /a-propos" },
      { type: "assertion", description: "Verify that the mission, vision, and about text sections are rendered" }
    ]
  },
  {
    projectId,
    type: "frontend",
    name: "Formation details page",
    description: "Verify that clicking a formation opens its detailed view.",
    priority: "p1",
    planSteps: [
      { type: "action", description: "Navigate to /formations" },
      { type: "action", description: "Click on the first formation card's title or 'Voir les détails' button" },
      { type: "assertion", description: "Verify that the user is navigated to the detailed formation page and the title, duration, and prerequisites are visible" }
    ]
  }
];

const lines = plans.map(p => JSON.stringify(p)).join('\n');
fs.writeFileSync('comprehensive_plans.jsonl', lines);
console.log('comprehensive_plans.jsonl created successfully.');
