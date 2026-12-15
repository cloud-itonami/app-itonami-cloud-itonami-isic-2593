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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2593 under ADR-2608130100 and ADR-0093.",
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

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production run of cutlery, hand tools, or general hardware through the shop plant line.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productCategory: str(),
    unitWeightGrams: dbl(),
    defectRatePercent: dbl(),
    quantityProduced: int(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopEquipment = defineObject({
  apiName: "ShopEquipment",
  displayName: "Shop Equipment",
  pluralDisplayName: "Shop Equipments",
  description: "A piece of plant equipment such as a forging hammer, grinding wheel, heat-treatment furnace, or finishing line.",
  primaryKeyPropertyApiName: "equipmentId",
  titlePropertyApiName: "equipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    equipmentId: str(),
    equipmentType: str(),
    lastMaintenanceAt: ts(),
    operationalStatus: str(),
    uptimeHours: dbl(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled or completed maintenance event for a piece of shop equipment.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    scheduledAt: ts(),
    completedAt: ts(),
    maintenanceType: str(),
    notes: str(),
    equipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue related to the shop plant operations, equipment, or production process.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severity: str(),
    description: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment of cutlery, hand tools, or general hardware products coordinated by the shop plant.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    destinationRegion: str(),
    totalWeightKg: dbl(),
    shippedAt: ts(),
    isDelivered: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record in the shop plant operations audit ledger capturing state transitions and decisions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionTaken: str(),
    actorId: str(),
    recordedAt: ts(),
    governorApproval: bool(),
    equipmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchUsesEquipment = defineLink({
  apiName: "batchUsesEquipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "equipmentUsed",
      displayName: "equipmentUsed",
      pluralDisplayName: "equipmentUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShopEquipment,
    metadata: {
      apiName: "batchesProduced",
      displayName: "batchesProduced",
      pluralDisplayName: "batchesProduced",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkEquipmentHasMaintenance = defineLink({
  apiName: "equipmentHasMaintenance",
  one: {
    object: objShopEquipment,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "servicedEquipment",
      displayName: "servicedEquipment",
      pluralDisplayName: "servicedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const linkBatchHasSafetyConcern = defineLink({
  apiName: "batchHasSafetyConcern",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchFulfillsShipment = defineLink({
  apiName: "batchFulfillsShipment",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "fulfilledOrders",
      displayName: "fulfilledOrders",
      pluralDisplayName: "fulfilledOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkActionRecordedInLedger = defineLink({
  apiName: "actionRecordedInLedger",
  one: {
    object: objShopEquipment,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "relatedEquipment",
      displayName: "relatedEquipment",
      pluralDisplayName: "relatedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "equipmentId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Record a new production batch with product category, weight, defect rate, and quantity data.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCategory: reqStr(),
    unitWeightGrams: reqDbl(),
    defectRatePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Create or update a maintenance schedule entry for a piece of shop equipment.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    scheduledAt: reqTs(),
    completedAt: reqTs(),
    maintenanceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety concern with severity and description for review by the Governor.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Coordinate and dispatch an outbound shipment of cutlery, hand tools, or general hardware.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    destinationRegion: reqStr(),
    totalWeightKg: reqDbl(),
    shippedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the shop plant operations audit ledger.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionTaken: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
