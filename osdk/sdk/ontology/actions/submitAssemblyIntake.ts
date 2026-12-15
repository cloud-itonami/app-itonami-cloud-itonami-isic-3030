import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAssemblyIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aircraftRegistration: {
      displayName: 'AircraftRegistration';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assemblyStation: {
      displayName: 'AssemblyStation';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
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
   * Creates a new airframe assembly intake record and transitions the manufacturing phase to intake.
   */
  export interface Params {
    readonly aircraftRegistration: ActionParam.PrimitiveType<'string'>;

    readonly assemblyStation: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new airframe assembly intake record and transitions the manufacturing phase to intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAssemblyIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAssemblyIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new airframe assembly intake record and transitions the manufacturing phase to intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aircraftRegistration
 * @param {ActionParam.PrimitiveType<"string">} assemblyStation
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAssemblyIntake extends ActionDefinition<submitAssemblyIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAssemblyIntake';
    description: 'Creates a new airframe assembly intake record and transitions the manufacturing phase to intake.';
    displayName: 'Submit Assembly Intake';
    modifiedEntities: {
      AirframeAssemblyIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAssemblyIntake.ParamsDefinition;
    rid: 'ri.action.submit-assembly-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-assembly-intake';

    signatures: submitAssemblyIntake.Signatures;
  };
  apiName: 'submitAssemblyIntake';
  type: 'action';
  unsanitizedApiName: 'submit-assembly-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAssemblyIntake: submitAssemblyIntake = {
  apiName: 'submitAssemblyIntake',
  type: 'action',
  unsanitizedApiName: 'submit-assembly-intake',
  osdkMetadata: $osdkMetadata,
};
