import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateStockValue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentValue: {
      displayName: 'CurrentValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    initialValue: {
      displayName: 'InitialValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isMonitored: {
      displayName: 'IsMonitored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stockName: {
      displayName: 'StockName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitLabel: {
      displayName: 'UnitLabel';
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
   * Apply a flow rate to update the current value of a dynamics stock.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentValue: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initialValue: ActionParam.PrimitiveType<'double'>;

    readonly isMonitored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stockName: ActionParam.PrimitiveType<'string'>;

    readonly unitLabel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a flow rate to update the current value of a dynamics stock.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateStockValue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateStockValue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a flow rate to update the current value of a dynamics stock.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} initialValue
 * @param {ActionParam.PrimitiveType<"boolean">} [isMonitored]
 * @param {ActionParam.PrimitiveType<"string">} stockName
 * @param {ActionParam.PrimitiveType<"string">} [unitLabel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateStockValue extends ActionDefinition<updateStockValue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateStockValue';
    description: 'Apply a flow rate to update the current value of a dynamics stock.';
    displayName: 'Update Stock Value';
    modifiedEntities: {
      DynamicsStock: {
        created: true;
        modified: false;
      };
    };
    parameters: updateStockValue.ParamsDefinition;
    rid: 'ri.action.update-stock-value';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-stock-value';

    signatures: updateStockValue.Signatures;
  };
  apiName: 'updateStockValue';
  type: 'action';
  unsanitizedApiName: 'update-stock-value';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateStockValue: updateStockValue = {
  apiName: 'updateStockValue',
  type: 'action',
  unsanitizedApiName: 'update-stock-value',
  osdkMetadata: $osdkMetadata,
};
