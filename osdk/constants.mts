export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dynamics" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dynamics-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamidynamics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDynamics" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Dynamics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Stock-flow-loop system dynamics primitives and Meadows leverage-point scoring for population aging, microfinance, and network-effect archetypes across the cloud-itonami repository." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiDynamicsToRepositoryAnchor",
    "fromObject": "DynamicsModel",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiDynamicsToCanonicalParent",
    "fromObject": "DynamicsModel",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 33 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-dynamics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DynamicsModel": "entityId",
  "StockVariable": "entityId",
  "FeedbackLoop": "entityId",
  "ScenarioRun": "entityId",
  "OracleRun": "entityId",
  "KotobaArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-dynamics-model": {
    "objectType": "DynamicsModel",
    "primaryKey": "entityId"
  },
  "calibrate-model": {
    "objectType": "DynamicsModel",
    "primaryKey": "entityId"
  },
  "score-leverage-points": {
    "objectType": "FeedbackLoop",
    "primaryKey": "entityId"
  },
  "execute-scenario-run": {
    "objectType": "ScenarioRun",
    "primaryKey": "entityId"
  },
  "validate-oracle-fit": {
    "objectType": "OracleRun",
    "primaryKey": "entityId"
  },
  "promote-kotoba-artifact": {
    "objectType": "KotobaArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
