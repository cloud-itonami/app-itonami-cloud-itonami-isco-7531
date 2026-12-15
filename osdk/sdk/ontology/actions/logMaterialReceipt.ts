import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logMaterialReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hazardFlagged: {
      displayName: 'HazardFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originSupplier: {
      displayName: 'OriginSupplier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityReceived: {
      displayName: 'QuantityReceived';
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
   * Records the receipt of a material batch with supplier origin, quantity, and inspection results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly inspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly originSupplier: ActionParam.PrimitiveType<'string'>;

    readonly quantityReceived: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the receipt of a material batch with supplier origin, quantity, and inspection results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logMaterialReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logMaterialReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the receipt of a material batch with supplier origin, quantity, and inspection results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazardFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"string">} originSupplier
 * @param {ActionParam.PrimitiveType<"double">} quantityReceived
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logMaterialReceipt extends ActionDefinition<logMaterialReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logMaterialReceipt';
    description: 'Records the receipt of a material batch with supplier origin, quantity, and inspection results.';
    displayName: 'Log Material Receipt';
    modifiedEntities: {
      MaterialProvenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logMaterialReceipt.ParamsDefinition;
    rid: 'ri.action.log-material-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-material-receipt';

    signatures: logMaterialReceipt.Signatures;
  };
  apiName: 'logMaterialReceipt';
  type: 'action';
  unsanitizedApiName: 'log-material-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const logMaterialReceipt: logMaterialReceipt = {
  apiName: 'logMaterialReceipt',
  type: 'action',
  unsanitizedApiName: 'log-material-receipt',
  osdkMetadata: $osdkMetadata,
};
