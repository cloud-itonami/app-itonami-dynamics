import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerArchetype {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archetypeName: {
      displayName: 'ArchetypeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dependencyRatio: {
      displayName: 'DependencyRatio';
      multiplicity: false;
      nullable: true;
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
    medianAge: {
      displayName: 'MedianAge';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    regionCode: {
      displayName: 'RegionCode';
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
    urbanizationRate: {
      displayName: 'UrbanizationRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new country or region population aging archetype into the ontology.
   */
  export interface Params {
    readonly archetypeName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependencyRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly medianAge: ActionParam.PrimitiveType<'double'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urbanizationRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new country or region population aging archetype into the ontology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerArchetype.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerArchetype.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new country or region population aging archetype into the ontology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} archetypeName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dependencyRatio]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} medianAge
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} [urbanizationRate]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerArchetype extends ActionDefinition<registerArchetype.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerArchetype';
    description: 'Register a new country or region population aging archetype into the ontology.';
    displayName: 'Register Archetype';
    modifiedEntities: {
      PopulationArchetype: {
        created: true;
        modified: false;
      };
    };
    parameters: registerArchetype.ParamsDefinition;
    rid: 'ri.action.register-archetype';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-archetype';

    signatures: registerArchetype.Signatures;
  };
  apiName: 'registerArchetype';
  type: 'action';
  unsanitizedApiName: 'register-archetype';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerArchetype: registerArchetype = {
  apiName: 'registerArchetype',
  type: 'action',
  unsanitizedApiName: 'register-archetype',
  osdkMetadata: $osdkMetadata,
};
