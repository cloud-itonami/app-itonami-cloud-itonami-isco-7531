export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7531" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-753-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.stitchcoordworkshopscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7531" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tailoring Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7531 (Tailors, Dressmakers, Furriers and Hatters) covering workshop crew scheduling, task assignment, material provenance tracking, hazard reporting, and equipment condition monit" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/stitch-coord-workshop-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrewMember": "entityId",
  "WorkshopTask": "entityId",
  "MaterialProvenanceRecord": "entityId",
  "HazardReport": "entityId",
  "EquipmentConditionLog": "entityId",
  "GovernorAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-task-to-crew": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  },
  "file-hazard-report": {
    "objectType": "HazardReport",
    "primaryKey": "entityId"
  },
  "log-material-receipt": {
    "objectType": "MaterialProvenanceRecord",
    "primaryKey": "entityId"
  },
  "update-equipment-condition": {
    "objectType": "EquipmentConditionLog",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorAuditEntry",
    "primaryKey": "entityId"
  },
  "complete-workshop-task": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
