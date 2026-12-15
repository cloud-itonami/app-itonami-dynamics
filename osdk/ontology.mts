import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-dynamics under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDynamicsStock = defineObject({
  apiName: "DynamicsStock",
  displayName: "Dynamics Stock",
  pluralDisplayName: "Dynamics Stocks",
  description: "A stock variable in a system dynamics model representing accumulated quantity at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stockName: str(),
    currentValue: dbl(),
    initialValue: dbl(),
    unitLabel: str(),
    isMonitored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDynamicsFlow = defineObject({
  apiName: "DynamicsFlow",
  displayName: "Dynamics Flow",
  pluralDisplayName: "Dynamics Flows",
  description: "A flow variable representing rate of change between stocks in a system dynamics model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowName: str(),
    rateValue: dbl(),
    sourceStockId: str(),
    sinkStockId: str(),
    flowDirection: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDynamicsLoop = defineObject({
  apiName: "DynamicsLoop",
  displayName: "Dynamics Loop",
  pluralDisplayName: "Dynamics Loops",
  description: "A feedback loop connecting stocks and flows, classified as reinforcing or balancing per Meadows taxonomy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loopName: str(),
    loopType: str(),
    delayCount: int(),
    dominantLeveragePoint: str(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeveragePointScore = defineObject({
  apiName: "LeveragePointScore",
  displayName: "Leverage Point Score",
  pluralDisplayName: "Leverage Point Scores",
  description: "A scored assessment of intervention leverage within a dynamics loop per Meadows 1999 hierarchy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scoreValue: dbl(),
    meadowsTier: str(),
    interventionDescription: str(),
    confidenceLevel: dbl(),
    scoredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPopulationArchetype = defineObject({
  apiName: "PopulationArchetype",
  displayName: "Population Archetype",
  pluralDisplayName: "Population Archetypes",
  description: "A country or region-level population aging archetype used as input to dynamics simulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    archetypeName: str(),
    medianAge: dbl(),
    dependencyRatio: dbl(),
    urbanizationRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOracleRun = defineObject({
  apiName: "OracleRun",
  displayName: "Oracle Run",
  pluralDisplayName: "Oracle Runs",
  description: "A single execution of a dynamics oracle simulation against a population archetype scenario.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    scenarioFile: str(),
    resultsFile: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsStock = defineLink({
  apiName: "containsStock",
  one: {
    object: objDynamicsLoop,
    metadata: {
      apiName: "loop",
      displayName: "loop",
      pluralDisplayName: "loop",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsStock,
    metadata: {
      apiName: "stocks",
      displayName: "stocks",
      pluralDisplayName: "stocks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedsIntoFlow = defineLink({
  apiName: "feedsIntoFlow",
  one: {
    object: objDynamicsStock,
    metadata: {
      apiName: "sourceStock",
      displayName: "sourceStock",
      pluralDisplayName: "sourceStock",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsFlow,
    metadata: {
      apiName: "outgoingFlows",
      displayName: "outgoingFlows",
      pluralDisplayName: "outgoingFlows",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatesLoop = defineLink({
  apiName: "evaluatesLoop",
  one: {
    object: objLeveragePointScore,
    metadata: {
      apiName: "scoredLoop",
      displayName: "scoredLoop",
      pluralDisplayName: "scoredLoop",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsLoop,
    metadata: {
      apiName: "scores",
      displayName: "scores",
      pluralDisplayName: "scores",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulatesArchetype = defineLink({
  apiName: "simulatesArchetype",
  one: {
    object: objOracleRun,
    metadata: {
      apiName: "archetype",
      displayName: "archetype",
      pluralDisplayName: "archetype",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPopulationArchetype,
    metadata: {
      apiName: "runs",
      displayName: "runs",
      pluralDisplayName: "runs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesScore = defineLink({
  apiName: "producesScore",
  one: {
    object: objOracleRun,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeveragePointScore,
    metadata: {
      apiName: "scores",
      displayName: "scores",
      pluralDisplayName: "scores",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScoreLeveragePoint = defineCreateObjectAction({
  objectType: objLeveragePointScore,
  apiName: "score-leverage-point",
  displayName: "Score Leverage Point",
  description: "Compute a Meadows leverage-point score for a given intervention within a dynamics loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scoreValue: reqDbl(),
    meadowsTier: reqStr(),
    interventionDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPopulationOracle = defineCreateObjectAction({
  objectType: objOracleRun,
  apiName: "run-population-oracle",
  displayName: "Run Population Oracle",
  description: "Initiate an oracle simulation run against a population aging archetype scenario.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    scenarioFile: reqStr(),
    resultsFile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterArchetype = defineCreateObjectAction({
  objectType: objPopulationArchetype,
  apiName: "register-archetype",
  displayName: "Register Archetype",
  description: "Register a new country or region population aging archetype into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    archetypeName: reqStr(),
    medianAge: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyLoopPolarity = defineCreateObjectAction({
  objectType: objDynamicsLoop,
  apiName: "classify-loop-polarity",
  displayName: "Classify Loop Polarity",
  description: "Determine whether a feedback loop is reinforcing or balancing based on flow directions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loopName: reqStr(),
    loopType: reqStr(),
    delayCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateStockValue = defineCreateObjectAction({
  objectType: objDynamicsStock,
  apiName: "update-stock-value",
  displayName: "Update Stock Value",
  description: "Apply a flow rate to update the current value of a dynamics stock.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stockName: reqStr(),
    currentValue: reqDbl(),
    initialValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
