import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scoreLeveragePoints {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    delaySteps: {
      displayName: 'DelaySteps';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isDominant: {
      displayName: 'IsDominant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leverageScore: {
      displayName: 'LeverageScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    loopName: {
      displayName: 'LoopName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loopType: {
      displayName: 'LoopType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    meadowsLeverageTier: {
      displayName: 'MeadowsLeverageTier';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Compute Meadows leverage-point score for a feedback loop using dynamics_score_core and update leverageScore and lastScoredTs.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delaySteps?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDominant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leverageScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly loopName: ActionParam.PrimitiveType<'string'>;

    readonly loopType: ActionParam.PrimitiveType<'string'>;

    readonly meadowsLeverageTier: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute Meadows leverage-point score for a feedback loop using dynamics_score_core and update leverageScore and lastScoredTs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scoreLeveragePoints.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scoreLeveragePoints.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute Meadows leverage-point score for a feedback loop using dynamics_score_core and update leverageScore and lastScoredTs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [delaySteps]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDominant]
 * @param {ActionParam.PrimitiveType<"double">} [leverageScore]
 * @param {ActionParam.PrimitiveType<"string">} loopName
 * @param {ActionParam.PrimitiveType<"string">} loopType
 * @param {ActionParam.PrimitiveType<"integer">} meadowsLeverageTier
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scoreLeveragePoints extends ActionDefinition<scoreLeveragePoints.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scoreLeveragePoints';
    description: 'Compute Meadows leverage-point score for a feedback loop using dynamics_score_core and update leverageScore and lastScoredTs.';
    displayName: 'Score Leverage Points';
    modifiedEntities: {
      FeedbackLoop: {
        created: true;
        modified: false;
      };
    };
    parameters: scoreLeveragePoints.ParamsDefinition;
    rid: 'ri.action.score-leverage-points';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-leverage-points';

    signatures: scoreLeveragePoints.Signatures;
  };
  apiName: 'scoreLeveragePoints';
  type: 'action';
  unsanitizedApiName: 'score-leverage-points';
  osdkMetadata: typeof $osdkMetadata;
}

export const scoreLeveragePoints: scoreLeveragePoints = {
  apiName: 'scoreLeveragePoints',
  type: 'action',
  unsanitizedApiName: 'score-leverage-points',
  osdkMetadata: $osdkMetadata,
};
