export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dynamics" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dynamics-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamidynamics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDynamics" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Dynamics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Stock-flow-loop system dynamics primitives and Meadows leverage-point scoring for population aging, microfinance, and network-effect archetypes across the cloud-itonami repository." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-dynamics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DynamicsStock": "entityId",
  "DynamicsFlow": "entityId",
  "DynamicsLoop": "entityId",
  "LeveragePointScore": "entityId",
  "PopulationArchetype": "entityId",
  "OracleRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "score-leverage-point": {
    "objectType": "LeveragePointScore",
    "primaryKey": "entityId"
  },
  "run-population-oracle": {
    "objectType": "OracleRun",
    "primaryKey": "entityId"
  },
  "register-archetype": {
    "objectType": "PopulationArchetype",
    "primaryKey": "entityId"
  },
  "classify-loop-polarity": {
    "objectType": "DynamicsLoop",
    "primaryKey": "entityId"
  },
  "update-stock-value": {
    "objectType": "DynamicsStock",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
