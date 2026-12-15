import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeWorkshopTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionStatus: {
      displayName: 'CompletionStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskDescription: {
      displayName: 'TaskDescription';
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
   * Marks a workshop task as completed, releasing associated materials and updating crew availability.
   */
  export interface Params {
    readonly completionStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a workshop task as completed, releasing associated materials and updating crew availability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeWorkshopTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeWorkshopTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a workshop task as completed, releasing associated materials and updating crew availability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [completionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} priorityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeWorkshopTask extends ActionDefinition<completeWorkshopTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeWorkshopTask';
    description: 'Marks a workshop task as completed, releasing associated materials and updating crew availability.';
    displayName: 'Complete Workshop Task';
    modifiedEntities: {
      WorkshopTask: {
        created: true;
        modified: false;
      };
    };
    parameters: completeWorkshopTask.ParamsDefinition;
    rid: 'ri.action.complete-workshop-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-workshop-task';

    signatures: completeWorkshopTask.Signatures;
  };
  apiName: 'completeWorkshopTask';
  type: 'action';
  unsanitizedApiName: 'complete-workshop-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeWorkshopTask: completeWorkshopTask = {
  apiName: 'completeWorkshopTask',
  type: 'action',
  unsanitizedApiName: 'complete-workshop-task',
  osdkMetadata: $osdkMetadata,
};
