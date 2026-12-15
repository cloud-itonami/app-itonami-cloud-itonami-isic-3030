import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runNdtScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    inspectionMethod: {
      displayName: 'InspectionMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPass: {
      displayName: 'IsPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxDefectSeverity: {
      displayName: 'MaxDefectSeverity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiates a non-destructive testing screening on a layup record and records defect findings.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionMethod: ActionParam.PrimitiveType<'string'>;

    readonly isPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxDefectSeverity: ActionParam.PrimitiveType<'double'>;

    readonly screeningTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a non-destructive testing screening on a layup record and records defect findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runNdtScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runNdtScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a non-destructive testing screening on a layup record and records defect findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionMethod
 * @param {ActionParam.PrimitiveType<"boolean">} [isPass]
 * @param {ActionParam.PrimitiveType<"double">} maxDefectSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runNdtScreening extends ActionDefinition<runNdtScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runNdtScreening';
    description: 'Initiates a non-destructive testing screening on a layup record and records defect findings.';
    displayName: 'Run NDT Screening';
    modifiedEntities: {
      NdtDefectScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: runNdtScreening.ParamsDefinition;
    rid: 'ri.action.run-ndt-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-ndt-screening';

    signatures: runNdtScreening.Signatures;
  };
  apiName: 'runNdtScreening';
  type: 'action';
  unsanitizedApiName: 'run-ndt-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const runNdtScreening: runNdtScreening = {
  apiName: 'runNdtScreening',
  type: 'action',
  unsanitizedApiName: 'run-ndt-screening',
  osdkMetadata: $osdkMetadata,
};
