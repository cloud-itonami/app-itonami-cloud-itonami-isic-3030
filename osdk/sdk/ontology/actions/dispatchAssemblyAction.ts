import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchAssemblyAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionCode: {
      displayName: 'ActionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assignedStation: {
      displayName: 'AssignedStation';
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
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    estimatedCompletionMinutes: {
      displayName: 'EstimatedCompletionMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isRoboticsEnabled: {
      displayName: 'IsRoboticsEnabled';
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
   * Dispatches an assembly action to a manufacturing station or robotic cell based on screening results.
   */
  export interface Params {
    readonly actionCode: ActionParam.PrimitiveType<'string'>;

    readonly assignedStation: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCompletionMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRoboticsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches an assembly action to a manufacturing station or robotic cell based on screening results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchAssemblyAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchAssemblyAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches an assembly action to a manufacturing station or robotic cell based on screening results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionCode
 * @param {ActionParam.PrimitiveType<"string">} assignedStation
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedCompletionMinutes]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRoboticsEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchAssemblyAction extends ActionDefinition<dispatchAssemblyAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchAssemblyAction';
    description: 'Dispatches an assembly action to a manufacturing station or robotic cell based on screening results.';
    displayName: 'Dispatch Assembly Action';
    modifiedEntities: {
      AssemblyActionDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchAssemblyAction.ParamsDefinition;
    rid: 'ri.action.dispatch-assembly-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-assembly-action';

    signatures: dispatchAssemblyAction.Signatures;
  };
  apiName: 'dispatchAssemblyAction';
  type: 'action';
  unsanitizedApiName: 'dispatch-assembly-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchAssemblyAction: dispatchAssemblyAction = {
  apiName: 'dispatchAssemblyAction',
  type: 'action',
  unsanitizedApiName: 'dispatch-assembly-action',
  osdkMetadata: $osdkMetadata,
};
