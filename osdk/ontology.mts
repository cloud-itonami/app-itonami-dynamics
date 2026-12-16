import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDynamicsModel = defineObject({
  apiName: "DynamicsModel",
  displayName: "Dynamics Model",
  pluralDisplayName: "Dynamics Models",
  description: "A stock-flow-loop system dynamics model definition containing stocks, flows, and feedback loops for a specific domain archetype.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    archetype: str(),
    regionCode: str(),
    stockCount: int(),
    flowCount: int(),
    loopCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStockVariable = defineObject({
  apiName: "StockVariable",
  displayName: "Stock Variable",
  pluralDisplayName: "Stock Variables",
  description: "An accumulator state variable in a system dynamics model representing a quantity at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stockName: str(),
    unit: str(),
    initialValue: dbl(),
    currentValue: dbl(),
    inflowRate: dbl(),
    outflowRate: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedbackLoop = defineObject({
  apiName: "FeedbackLoop",
  displayName: "Feedback Loop",
  pluralDisplayName: "Feedback Loops",
  description: "A reinforcing or balancing feedback loop connecting stocks and flows, scored against Meadows' leverage-point hierarchy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loopName: str(),
    loopType: str(),
    meadowsLeverageTier: int(),
    leverageScore: dbl(),
    delaySteps: int(),
    isDominant: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScenarioRun = defineObject({
  apiName: "ScenarioRun",
  displayName: "Scenario Run",
  pluralDisplayName: "Scenario Runs",
  description: "A simulation run of a dynamics model under a specific set of policy interventions or exogenous shocks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioName: str(),
    interventionDescription: str(),
    simulationHorizon: int(),
    resultDigest: str(),
    peakStockDelta: dbl(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOracleRun = defineObject({
  apiName: "OracleRun",
  displayName: "Oracle Run",
  pluralDisplayName: "Oracle Runs",
  description: "An oracle execution that validates a dynamics model against real-world observed data for a specific region and archetype.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    oracleName: str(),
    regionCode: str(),
    dataSources: str(),
    fitScore: dbl(),
    calibrationError: dbl(),
    runTs: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaArtifact = defineObject({
  apiName: "KotobaArtifact",
  displayName: "Kotoba Artifact",
  pluralDisplayName: "Kotoba Artifacts",
  description: "A Kotoba S-form specification artifact (XMILE, manifest, provenance) produced by the dynamics pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    filePath: str(),
    sha256Digest: str(),
    kotobaVersion: str(),
    isSigned: bool(),
    generatedTs: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsStock = defineLink({
  apiName: "containsStock",
  one: {
    object: objDynamicsModel,
    metadata: {
      apiName: "stockVariables",
      displayName: "stockVariables",
      pluralDisplayName: "stockVariables",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStockVariable,
    metadata: {
      apiName: "containingModel",
      displayName: "containingModel",
      pluralDisplayName: "containingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDefinesLoop = defineLink({
  apiName: "definesLoop",
  one: {
    object: objDynamicsModel,
    metadata: {
      apiName: "feedbackLoops",
      displayName: "feedbackLoops",
      pluralDisplayName: "feedbackLoops",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedbackLoop,
    metadata: {
      apiName: "definingModel",
      displayName: "definingModel",
      pluralDisplayName: "definingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulatesModel = defineLink({
  apiName: "simulatesModel",
  one: {
    object: objScenarioRun,
    metadata: {
      apiName: "simulatedModels",
      displayName: "simulatedModels",
      pluralDisplayName: "simulatedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsModel,
    metadata: {
      apiName: "simulatingRuns",
      displayName: "simulatingRuns",
      pluralDisplayName: "simulatingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesModel = defineLink({
  apiName: "validatesModel",
  one: {
    object: objOracleRun,
    metadata: {
      apiName: "validatedModels",
      displayName: "validatedModels",
      pluralDisplayName: "validatedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsModel,
    metadata: {
      apiName: "validatingRuns",
      displayName: "validatingRuns",
      pluralDisplayName: "validatingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesArtifact = defineLink({
  apiName: "producesArtifact",
  one: {
    object: objScenarioRun,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaArtifact,
    metadata: {
      apiName: "producingRuns",
      displayName: "producingRuns",
      pluralDisplayName: "producingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiDynamicsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiDynamicsGovernedRecords",
      displayName: "itonamiDynamicsGovernedRecords",
      pluralDisplayName: "itonamiDynamicsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiDynamicsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiDynamicsDomainItems",
      displayName: "itonamiDynamicsDomainItems",
      pluralDisplayName: "itonamiDynamicsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDynamicsModel = defineCreateObjectAction({
  objectType: objDynamicsModel,
  apiName: "register-dynamics-model",
  displayName: "Register Dynamics Model",
  description: "Register a new stock-flow-loop system dynamics model definition with archetype classification and initial stock/flow/loop counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    archetype: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateModel = defineCreateObjectAction({
  objectType: objDynamicsModel,
  apiName: "calibrate-model",
  displayName: "Calibrate Model",
  description: "Trigger calibration of a dynamics model against observed data, updating isCalibrated and lastCalibrationTs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    archetype: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreLeveragePoints = defineCreateObjectAction({
  objectType: objFeedbackLoop,
  apiName: "score-leverage-points",
  displayName: "Score Leverage Points",
  description: "Compute Meadows leverage-point score for a feedback loop using dynamics_score_core and update leverageScore and lastScoredTs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loopName: reqStr(),
    loopType: reqStr(),
    meadowsLeverageTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteScenarioRun = defineCreateObjectAction({
  objectType: objScenarioRun,
  apiName: "execute-scenario-run",
  displayName: "Execute Scenario Run",
  description: "Initiate a simulation run of a dynamics model under specified policy interventions, gated by executionMode and validationDigest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioName: reqStr(),
    interventionDescription: reqStr(),
    simulationHorizon: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateOracleFit = defineCreateObjectAction({
  objectType: objOracleRun,
  apiName: "validate-oracle-fit",
  displayName: "Validate Oracle Fit",
  description: "Run an oracle validation against observed data for a region, computing fitScore and calibrationError.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    oracleName: reqStr(),
    regionCode: reqStr(),
    dataSources: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteKotobaArtifact = defineCreateObjectAction({
  objectType: objKotobaArtifact,
  apiName: "promote-kotoba-artifact",
  displayName: "Promote Kotoba Artifact",
  description: "Promote a generated Kotoba artifact (XMILE, manifest, or provenance) to the governed ontology with integrity digest verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    filePath: reqStr(),
    sha256Digest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
