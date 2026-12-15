import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyLoopPolarity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    delayCount: {
      displayName: 'DelayCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    dominantLeveragePoint: {
      displayName: 'DominantLeveragePoint';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    lastEvaluated: {
      displayName: 'LastEvaluated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Determine whether a feedback loop is reinforcing or balancing based on flow directions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly delayCount: ActionParam.PrimitiveType<'integer'>;

    readonly dominantLeveragePoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loopName: ActionParam.PrimitiveType<'string'>;

    readonly loopType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Determine whether a feedback loop is reinforcing or balancing based on flow directions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyLoopPolarity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyLoopPolarity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Determine whether a feedback loop is reinforcing or balancing based on flow directions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} delayCount
 * @param {ActionParam.PrimitiveType<"string">} [dominantLeveragePoint]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluated]
 * @param {ActionParam.PrimitiveType<"string">} loopName
 * @param {ActionParam.PrimitiveType<"string">} loopType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyLoopPolarity extends ActionDefinition<classifyLoopPolarity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyLoopPolarity';
    description: 'Determine whether a feedback loop is reinforcing or balancing based on flow directions.';
    displayName: 'Classify Loop Polarity';
    modifiedEntities: {
      DynamicsLoop: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyLoopPolarity.ParamsDefinition;
    rid: 'ri.action.classify-loop-polarity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-loop-polarity';

    signatures: classifyLoopPolarity.Signatures;
  };
  apiName: 'classifyLoopPolarity';
  type: 'action';
  unsanitizedApiName: 'classify-loop-polarity';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyLoopPolarity: classifyLoopPolarity = {
  apiName: 'classifyLoopPolarity',
  type: 'action',
  unsanitizedApiName: 'classify-loop-polarity',
  osdkMetadata: $osdkMetadata,
};
