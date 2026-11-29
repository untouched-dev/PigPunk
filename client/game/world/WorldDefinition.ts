export type WorldProjection = "isometric" | "side-scroller" | "top-down";

export interface WorldDefinition {
  id: string;
  displayName: string;
  generatorVersion: string;
  projection: WorldProjection;
  chunkSize: { width: number; height: number };
  movementProfile: string;
  physicsProfile: string;
  biomes: string[];
  materials: string[];
  structureTables: string[];
  npcSpawnTables: string[];
  enemySpawnTables: string[];
  weatherProfile?: string;
  dayNightProfile?: string;
  assetManifestVersion: string;
}

export const HUB_PREVIEW_DEFINITION: WorldDefinition = {
  id: "hub-preview-01",
  displayName: "Zentralstation",
  generatorVersion: "preview-only",
  projection: "isometric",
  chunkSize: { width: 32, height: 32 },
  movementProfile: "hub-8-direction-preview",
  physicsProfile: "hub-preview",
  biomes: ["station-plaza", "garden"],
  materials: ["stone", "grass", "wood", "metal"],
  structureTables: ["hub-preview-structures"],
  npcSpawnTables: ["hub-preview-npcs"],
  enemySpawnTables: [],
  dayNightProfile: "hub-light-cycle-preview",
  assetManifestVersion: "placeholder-0"
};
