import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPopulationOracle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resultsFile: {
      displayName: 'ResultsFile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStatus: {
      displayName: 'RunStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scenarioFile: {
      displayName: 'ScenarioFile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiate an oracle simulation run against a population aging archetype scenario.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly resultsFile: ActionParam.PrimitiveType<'string'>;

    readonly runStatus: ActionParam.PrimitiveType<'string'>;

    readonly scenarioFile: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate an oracle simulation run against a population aging archetype scenario.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPopulationOracle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPopulationOracle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate an oracle simulation run against a population aging archetype scenario.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} resultsFile
 * @param {ActionParam.PrimitiveType<"string">} runStatus
 * @param {ActionParam.PrimitiveType<"string">} scenarioFile
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPopulationOracle extends ActionDefinition<runPopulationOracle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPopulationOracle';
    description: 'Initiate an oracle simulation run against a population aging archetype scenario.';
    displayName: 'Run Population Oracle';
    modifiedEntities: {
      OracleRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runPopulationOracle.ParamsDefinition;
    rid: 'ri.action.run-population-oracle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-population-oracle';

    signatures: runPopulationOracle.Signatures;
  };
  apiName: 'runPopulationOracle';
  type: 'action';
  unsanitizedApiName: 'run-population-oracle';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPopulationOracle: runPopulationOracle = {
  apiName: 'runPopulationOracle',
  type: 'action',
  unsanitizedApiName: 'run-population-oracle',
  osdkMetadata: $osdkMetadata,
};
