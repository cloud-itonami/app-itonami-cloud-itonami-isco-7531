import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileHazardReport {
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
    hazardCategory: {
      displayName: 'HazardCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportedAt: {
      displayName: 'ReportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reportedBy: {
      displayName: 'ReportedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolvedStatus: {
      displayName: 'ResolvedStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a new hazard report for needle, cutting-tool, or equipment-condition risks, triggering governor review if severity is critical.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardCategory: ActionParam.PrimitiveType<'string'>;

    readonly reportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reportedBy: ActionParam.PrimitiveType<'string'>;

    readonly resolvedStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new hazard report for needle, cutting-tool, or equipment-condition risks, triggering governor review if severity is critical.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileHazardReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileHazardReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new hazard report for needle, cutting-tool, or equipment-condition risks, triggering governor review if severity is critical.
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
 * @param {ActionParam.PrimitiveType<"string">} hazardCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedAt]
 * @param {ActionParam.PrimitiveType<"string">} reportedBy
 * @param {ActionParam.PrimitiveType<"boolean">} [resolvedStatus]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileHazardReport extends ActionDefinition<fileHazardReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileHazardReport';
    description: 'Creates a new hazard report for needle, cutting-tool, or equipment-condition risks, triggering governor review if severity is critical.';
    displayName: 'File Hazard Report';
    modifiedEntities: {
      HazardReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fileHazardReport.ParamsDefinition;
    rid: 'ri.action.file-hazard-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-hazard-report';

    signatures: fileHazardReport.Signatures;
  };
  apiName: 'fileHazardReport';
  type: 'action';
  unsanitizedApiName: 'file-hazard-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileHazardReport: fileHazardReport = {
  apiName: 'fileHazardReport',
  type: 'action',
  unsanitizedApiName: 'file-hazard-report',
  osdkMetadata: $osdkMetadata,
};
