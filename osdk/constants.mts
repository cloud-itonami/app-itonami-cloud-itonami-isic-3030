export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3030" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-303-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aerospacemanufacturingenablement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3030" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aircraft & Aerospace Manufacturing Enablement" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3030 aerospace manufacturing enablement covering airframe assembly intake, composite layup verification, NDT-defect screening, assembly-action dispatch, and airworthiness-evide" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aerospace-manufacturing-enablement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AirframeAssemblyIntake": "entityId",
  "CompositeLayupRecord": "entityId",
  "NdtDefectScreening": "entityId",
  "AssemblyActionDispatch": "entityId",
  "AirworthinessEvidence": "entityId",
  "ManufacturingPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-assembly-intake": {
    "objectType": "AirframeAssemblyIntake",
    "primaryKey": "entityId"
  },
  "verify-composite-layup": {
    "objectType": "CompositeLayupRecord",
    "primaryKey": "entityId"
  },
  "run-ndt-screening": {
    "objectType": "NdtDefectScreening",
    "primaryKey": "entityId"
  },
  "dispatch-assembly-action": {
    "objectType": "AssemblyActionDispatch",
    "primaryKey": "entityId"
  },
  "issue-airworthiness-evidence": {
    "objectType": "AirworthinessEvidence",
    "primaryKey": "entityId"
  },
  "advance-manufacturing-phase": {
    "objectType": "ManufacturingPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
