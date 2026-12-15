import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NdtDefectScreening } from './NdtDefectScreening.js';
import type { AirworthinessEvidence } from './AirworthinessEvidence.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AssemblyActionDispatch {
  export type PropertyKeys =
    | 'actionCode'
    | 'assignedStation'
    | 'createdAt'
    | 'dispatchTimestamp'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedCompletionMinutes'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRoboticsEnabled'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evidenceRecords: AirworthinessEvidence.ObjectSet;
    readonly screeningRecord: $SingleLinkAccessor<NdtDefectScreening>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActionCode'
     */
    readonly actionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssignedStation'
     */
    readonly assignedStation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchTimestamp'
     */
    readonly dispatchTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedCompletionMinutes'
     */
    readonly estimatedCompletionMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRoboticsEnabled'
     */
    readonly isRoboticsEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AssemblyActionDispatch, AssemblyActionDispatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssemblyActionDispatch.Props = keyof AssemblyActionDispatch.Props,
  > = $Osdk.Instance<AssemblyActionDispatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssemblyActionDispatch.Props = keyof AssemblyActionDispatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AssemblyActionDispatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AssemblyActionDispatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AssemblyActionDispatch.ObjectSet;
    props: AssemblyActionDispatch.Props;
    linksType: AssemblyActionDispatch.Links;
    strictProps: AssemblyActionDispatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AssemblyActionDispatch';
    description: 'Dispatch record for an assembly action assigned to a manufacturing station or robotic cell.';
    displayName: 'Assembly Action Dispatch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evidenceRecords: $ObjectMetadata.Link<AirworthinessEvidence, true>;
      screeningRecord: $ObjectMetadata.Link<NdtDefectScreening, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActionCode'
       */
      actionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignedStation'
       */
      assignedStation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchTimestamp'
       */
      dispatchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedCompletionMinutes'
       */
      estimatedCompletionMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRoboticsEnabled'
       */
      isRoboticsEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AssemblyActionDispatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AssemblyActionDispatch = {
  type: 'object',
  apiName: 'AssemblyActionDispatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AssemblyActionDispatch',
  },
} satisfies AssemblyActionDispatch & { internalDoNotUseMetadata: { rid: string } } as AssemblyActionDispatch;
