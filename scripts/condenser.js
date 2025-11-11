const MODULE_ID = "smol-foundry";

Hooks.once("init", registerSettings);
Hooks.once("ready", refreshSidebarHeights);
Hooks.on("changeSidebarTab", refreshSidebarHeights);

function registerSettings() {
  game.settings.register(MODULE_ID, "actorSize", {
    name: "Entity Height",
    hint: "Adjust the vertical size of actor and item entries in the sidebar.",
    scope: "client",
    type: Number,
    default: 50,
    config: true,
    onChange: refreshSidebarHeights
  });

  game.settings.register(MODULE_ID, "sceneSize", {
    name: "Scene Height",
    hint: "Adjust the vertical size of scene entries in the sidebar.",
    scope: "client",
    type: Number,
    default: 100,
    config: true,
    onChange: refreshSidebarHeights
  });

  game.settings.register(MODULE_ID, "compSize", {
    name: "Compendium Height",
    hint: "Adjust the vertical size of compendium entries in the sidebar.",
    scope: "client",
    type: Number,
    default: 50,
    config: true,
    onChange: refreshSidebarHeights
  });
}

function refreshSidebarHeights() {
  const actorSize = game.settings.get(MODULE_ID, "actorSize");
  const sceneSize = game.settings.get(MODULE_ID, "sceneSize");
  const compSize = game.settings.get(MODULE_ID, "compSize");

  const scenesSection = document.querySelector("section#scenes");
  if (scenesSection) {
    scenesSection.style.setProperty("--sidebar-scene-height", `${sceneSize}px`);
  }

  document.documentElement?.style.setProperty("--sidebar-item-height", `${actorSize}px`);
  document.documentElement?.style.setProperty("--SF-comp-height", `${compSize}px`);
}

