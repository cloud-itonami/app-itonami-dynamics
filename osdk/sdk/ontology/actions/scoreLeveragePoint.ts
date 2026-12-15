import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scoreLeveragePoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    interventionDescription: {
      displayName: 'InterventionDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    meadowsTier: {
      displayName: 'MeadowsTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scoredAt: {
      displayName: 'ScoredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scoreValue: {
      displayName: 'ScoreValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Compute a Meadows leverage-point score for a given intervention within a dynamics loop.
   */
  export interface Params {
    readonly confidenceLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interventionDescription: ActionParam.PrimitiveType<'string'>;

    readonly meadowsTier: ActionParam.PrimitiveType<'string'>;

    readonly scoredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scoreValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute a Meadows leverage-point score for a given intervention within a dynamics loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scoreLeveragePoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scoreLeveragePoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute a Meadows leverage-point score for a given intervention within a dynamics loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interventionDescription
 * @param {ActionParam.PrimitiveType<"string">} meadowsTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [scoredAt]
 * @param {ActionParam.PrimitiveType<"double">} scoreValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scoreLeveragePoint extends ActionDefinition<scoreLeveragePoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scoreLeveragePoint';
    description: 'Compute a Meadows leverage-point score for a given intervention within a dynamics loop.';
    displayName: 'Score Leverage Point';
    modifiedEntities: {
      LeveragePointScore: {
        created: true;
        modified: false;
      };
    };
    parameters: scoreLeveragePoint.ParamsDefinition;
    rid: 'ri.action.score-leverage-point';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-leverage-point';

    signatures: scoreLeveragePoint.Signatures;
  };
  apiName: 'scoreLeveragePoint';
  type: 'action';
  unsanitizedApiName: 'score-leverage-point';
  osdkMetadata: typeof $osdkMetadata;
}

export const scoreLeveragePoint: scoreLeveragePoint = {
  apiName: 'scoreLeveragePoint',
  type: 'action',
  unsanitizedApiName: 'score-leverage-point',
  osdkMetadata: $osdkMetadata,
};
