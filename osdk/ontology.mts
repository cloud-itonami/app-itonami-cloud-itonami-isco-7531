import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7531 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkshopCrewMember = defineObject({
  apiName: "WorkshopCrewMember",
  displayName: "Workshop Crew Member",
  pluralDisplayName: "Workshop Crew Members",
  description: "A person assigned to a tailoring, dressmaking, fur or millinery workshop crew, with identity and skill records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    tradeCategory: str(),
    skillLevel: int(),
    certificationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopTask = defineObject({
  apiName: "WorkshopTask",
  displayName: "Workshop Task",
  pluralDisplayName: "Workshop Tasks",
  description: "A discrete production task within the workshop scheduling pipeline, linked to a crew member and material batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    priorityLevel: int(),
    scheduledStart: ts(),
    completionStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialProvenanceRecord = defineObject({
  apiName: "MaterialProvenanceRecord",
  displayName: "Material Provenance Record",
  pluralDisplayName: "Material Provenance Records",
  description: "Tracks origin, handling, and chain-of-custody for fabric, pelt, thread, and trim materials used in production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    originSupplier: str(),
    quantityReceived: dbl(),
    inspectionDate: ts(),
    hazardFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazardReport = defineObject({
  apiName: "HazardReport",
  displayName: "Hazard Report",
  pluralDisplayName: "Hazard Reports",
  description: "A recorded safety hazard observation within the workshop, covering needle, cutting-tool, or equipment-condition risks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardCategory: str(),
    severityLevel: int(),
    reportedBy: str(),
    reportedAt: ts(),
    resolvedStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentConditionLog = defineObject({
  apiName: "EquipmentConditionLog",
  displayName: "Equipment Condition Log",
  pluralDisplayName: "Equipment Condition Logs",
  description: "Maintenance and condition tracking for sewing machines, shears, pressing irons, and other workshop equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    lastMaintenanceDate: ts(),
    operationalHours: dbl(),
    conditionRating: int(),
    serviceDue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditEntry = defineObject({
  apiName: "GovernorAuditEntry",
  displayName: "Governor Audit Entry",
  pluralDisplayName: "Governor Audit Entrys",
  description: "Immutable ledger entry recording governor-gated decisions and actor state transitions within the stitch-coord system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    decisionType: str(),
    decisionTimestamp: ts(),
    governorRationale: str(),
    immutableFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedTaskToCrew = defineLink({
  apiName: "assignedTaskToCrew",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrewMember,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskConsumesMaterial = defineLink({
  apiName: "taskConsumesMaterial",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "consumedMaterials",
      displayName: "consumedMaterials",
      pluralDisplayName: "consumedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialProvenanceRecord,
    metadata: {
      apiName: "sourceTasks",
      displayName: "sourceTasks",
      pluralDisplayName: "sourceTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHazardReportedByCrew = defineLink({
  apiName: "hazardReportedByCrew",
  one: {
    object: objHazardReport,
    metadata: {
      apiName: "filedReports",
      displayName: "filedReports",
      pluralDisplayName: "filedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrewMember,
    metadata: {
      apiName: "reportedCrewMembers",
      displayName: "reportedCrewMembers",
      pluralDisplayName: "reportedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentUsedInTask = defineLink({
  apiName: "equipmentUsedInTask",
  one: {
    object: objWorkshopTask,
    metadata: {
      apiName: "usedEquipment",
      displayName: "usedEquipment",
      pluralDisplayName: "usedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentConditionLog,
    metadata: {
      apiName: "supportingTasks",
      displayName: "supportingTasks",
      pluralDisplayName: "supportingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorAuditsActorAction = defineLink({
  apiName: "governorAuditsActorAction",
  one: {
    object: objGovernorAuditEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrewMember,
    metadata: {
      apiName: "auditedCrewMembers",
      displayName: "auditedCrewMembers",
      pluralDisplayName: "auditedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignTaskToCrew = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "assign-task-to-crew",
  displayName: "Assign Task to Crew",
  description: "Assigns a workshop task to a specific crew member, validating skill level and availability before scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileHazardReport = defineCreateObjectAction({
  objectType: objHazardReport,
  apiName: "file-hazard-report",
  displayName: "File Hazard Report",
  description: "Creates a new hazard report for needle, cutting-tool, or equipment-condition risks, triggering governor review if severity is critical.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardCategory: reqStr(),
    severityLevel: reqInt(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMaterialReceipt = defineCreateObjectAction({
  objectType: objMaterialProvenanceRecord,
  apiName: "log-material-receipt",
  displayName: "Log Material Receipt",
  description: "Records the receipt of a material batch with supplier origin, quantity, and inspection results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    originSupplier: reqStr(),
    quantityReceived: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateEquipmentCondition = defineCreateObjectAction({
  objectType: objEquipmentConditionLog,
  apiName: "update-equipment-condition",
  displayName: "Update Equipment Condition",
  description: "Updates the condition rating and operational hours for a piece of workshop equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    lastMaintenanceDate: reqTs(),
    operationalHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorAuditEntry,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends an immutable audit entry capturing a governor-gated approve, reject, defer, or escalate decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    decisionType: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteWorkshopTask = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "complete-workshop-task",
  displayName: "Complete Workshop Task",
  description: "Marks a workshop task as completed, releasing associated materials and updating crew availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
