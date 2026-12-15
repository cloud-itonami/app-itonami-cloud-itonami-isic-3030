import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCompositeLayup {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cureDurationMinutes: {
      displayName: 'CureDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cureTemperatureCelsius: {
      displayName: 'CureTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plySchedule: {
      displayName: 'PlySchedule';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Marks a composite layup record as verified after cure parameters and ply schedule pass inspection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cureDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly cureTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plySchedule: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a composite layup record as verified after cure parameters and ply schedule pass inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCompositeLayup.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCompositeLayup.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a composite layup record as verified after cure parameters and ply schedule pass inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cureDurationMinutes
 * @param {ActionParam.PrimitiveType<"double">} cureTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} plySchedule
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface verifyCompositeLayup extends ActionDefinition<verifyCompositeLayup.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCompositeLayup';
    description: 'Marks a composite layup record as verified after cure parameters and ply schedule pass inspection.';
    displayName: 'Verify Composite Layup';
    modifiedEntities: {
      CompositeLayupRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCompositeLayup.ParamsDefinition;
    rid: 'ri.action.verify-composite-layup';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-composite-layup';

    signatures: verifyCompositeLayup.Signatures;
  };
  apiName: 'verifyCompositeLayup';
  type: 'action';
  unsanitizedApiName: 'verify-composite-layup';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCompositeLayup: verifyCompositeLayup = {
  apiName: 'verifyCompositeLayup',
  type: 'action',
  unsanitizedApiName: 'verify-composite-layup',
  osdkMetadata: $osdkMetadata,
};
