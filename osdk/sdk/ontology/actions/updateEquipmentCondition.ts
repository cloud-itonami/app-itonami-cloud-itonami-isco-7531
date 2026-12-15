import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateEquipmentCondition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conditionRating: {
      displayName: 'ConditionRating';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    equipmentName: {
      displayName: 'EquipmentName';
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
    lastMaintenanceDate: {
      displayName: 'LastMaintenanceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationalHours: {
      displayName: 'OperationalHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    serviceDue: {
      displayName: 'ServiceDue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Updates the condition rating and operational hours for a piece of workshop equipment.
   */
  export interface Params {
    readonly conditionRating?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMaintenanceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationalHours: ActionParam.PrimitiveType<'double'>;

    readonly serviceDue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the condition rating and operational hours for a piece of workshop equipment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateEquipmentCondition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateEquipmentCondition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the condition rating and operational hours for a piece of workshop equipment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [conditionRating]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceDate
 * @param {ActionParam.PrimitiveType<"double">} operationalHours
 * @param {ActionParam.PrimitiveType<"boolean">} [serviceDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateEquipmentCondition extends ActionDefinition<updateEquipmentCondition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateEquipmentCondition';
    description: 'Updates the condition rating and operational hours for a piece of workshop equipment.';
    displayName: 'Update Equipment Condition';
    modifiedEntities: {
      EquipmentConditionLog: {
        created: true;
        modified: false;
      };
    };
    parameters: updateEquipmentCondition.ParamsDefinition;
    rid: 'ri.action.update-equipment-condition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-equipment-condition';

    signatures: updateEquipmentCondition.Signatures;
  };
  apiName: 'updateEquipmentCondition';
  type: 'action';
  unsanitizedApiName: 'update-equipment-condition';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateEquipmentCondition: updateEquipmentCondition = {
  apiName: 'updateEquipmentCondition',
  type: 'action',
  unsanitizedApiName: 'update-equipment-condition',
  osdkMetadata: $osdkMetadata,
};
