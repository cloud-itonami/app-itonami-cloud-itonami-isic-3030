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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3030 under ADR-2608130100 and ADR-0093.",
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

export const objAirframeAssemblyIntake = defineObject({
  apiName: "AirframeAssemblyIntake",
  displayName: "Airframe Assembly Intake",
  pluralDisplayName: "Airframe Assembly Intakes",
  description: "Represents a submitted airframe assembly work-order intake record for a specific aircraft build.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    assemblyStation: str(),
    intakeTimestamp: ts(),
    priorityLevel: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompositeLayupRecord = defineObject({
  apiName: "CompositeLayupRecord",
  displayName: "Composite Layup Record",
  pluralDisplayName: "Composite Layup Records",
  description: "Tracks a composite material layup operation including ply schedule, cure parameters, and verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plySchedule: str(),
    cureTemperatureCelsius: dbl(),
    cureDurationMinutes: int(),
    verificationStatus: str(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNdtDefectScreening = defineObject({
  apiName: "NdtDefectScreening",
  displayName: "NDT Defect Screening",
  pluralDisplayName: "NDT Defect Screenings",
  description: "Non-destructive testing screening result for detecting internal defects in airframe or composite structures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionMethod: str(),
    defectCount: int(),
    maxDefectSeverity: dbl(),
    screeningTimestamp: ts(),
    isPass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssemblyActionDispatch = defineObject({
  apiName: "AssemblyActionDispatch",
  displayName: "Assembly Action Dispatch",
  pluralDisplayName: "Assembly Action Dispatchs",
  description: "Dispatch record for an assembly action assigned to a manufacturing station or robotic cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionCode: str(),
    assignedStation: str(),
    dispatchTimestamp: ts(),
    estimatedCompletionMinutes: int(),
    isRoboticsEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirworthinessEvidence = defineObject({
  apiName: "AirworthinessEvidence",
  displayName: "Airworthiness Evidence",
  pluralDisplayName: "Airworthiness Evidences",
  description: "Issued airworthiness evidence package certifying compliance with regulatory requirements for an aircraft build.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidencePackageId: str(),
    issuanceTimestamp: ts(),
    regulatoryAuthority: str(),
    complianceScore: dbl(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingPhase = defineObject({
  apiName: "ManufacturingPhase",
  displayName: "Manufacturing Phase",
  pluralDisplayName: "Manufacturing Phases",
  description: "Represents a phase in the aerospace manufacturing state-graph lifecycle (intake, layup, NDT, dispatch, evidence).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isCurrentPhase: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeToLayup = defineLink({
  apiName: "intakeToLayup",
  one: {
    object: objAirframeAssemblyIntake,
    metadata: {
      apiName: "layupRecords",
      displayName: "layupRecords",
      pluralDisplayName: "layupRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompositeLayupRecord,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLayupToNdtScreening = defineLink({
  apiName: "layupToNdtScreening",
  one: {
    object: objCompositeLayupRecord,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNdtDefectScreening,
    metadata: {
      apiName: "layupRecord",
      displayName: "layupRecord",
      pluralDisplayName: "layupRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningToActionDispatch = defineLink({
  apiName: "screeningToActionDispatch",
  one: {
    object: objNdtDefectScreening,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyActionDispatch,
    metadata: {
      apiName: "screeningRecord",
      displayName: "screeningRecord",
      pluralDisplayName: "screeningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchToEvidence = defineLink({
  apiName: "dispatchToEvidence",
  one: {
    object: objAssemblyActionDispatch,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirworthinessEvidence,
    metadata: {
      apiName: "dispatchRecord",
      displayName: "dispatchRecord",
      pluralDisplayName: "dispatchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsIntake = defineLink({
  apiName: "phaseContainsIntake",
  one: {
    object: objManufacturingPhase,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirframeAssemblyIntake,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitAssemblyIntake = defineCreateObjectAction({
  objectType: objAirframeAssemblyIntake,
  apiName: "submit-assembly-intake",
  displayName: "Submit Assembly Intake",
  description: "Creates a new airframe assembly intake record and transitions the manufacturing phase to intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    assemblyStation: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCompositeLayup = defineCreateObjectAction({
  objectType: objCompositeLayupRecord,
  apiName: "verify-composite-layup",
  displayName: "Verify Composite Layup",
  description: "Marks a composite layup record as verified after cure parameters and ply schedule pass inspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plySchedule: reqStr(),
    cureTemperatureCelsius: reqDbl(),
    cureDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunNdtScreening = defineCreateObjectAction({
  objectType: objNdtDefectScreening,
  apiName: "run-ndt-screening",
  displayName: "Run NDT Screening",
  description: "Initiates a non-destructive testing screening on a layup record and records defect findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionMethod: reqStr(),
    defectCount: reqInt(),
    maxDefectSeverity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchAssemblyAction = defineCreateObjectAction({
  objectType: objAssemblyActionDispatch,
  apiName: "dispatch-assembly-action",
  displayName: "Dispatch Assembly Action",
  description: "Dispatches an assembly action to a manufacturing station or robotic cell based on screening results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionCode: reqStr(),
    assignedStation: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAirworthinessEvidence = defineCreateObjectAction({
  objectType: objAirworthinessEvidence,
  apiName: "issue-airworthiness-evidence",
  displayName: "Issue Airworthiness Evidence",
  description: "Generates and issues an airworthiness evidence package after all manufacturing phases are complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidencePackageId: reqStr(),
    issuanceTimestamp: reqTs(),
    regulatoryAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceManufacturingPhase = defineCreateObjectAction({
  objectType: objManufacturingPhase,
  apiName: "advance-manufacturing-phase",
  displayName: "Advance Manufacturing Phase",
  description: "Transitions the state graph to the next manufacturing phase and marks the current phase as completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
