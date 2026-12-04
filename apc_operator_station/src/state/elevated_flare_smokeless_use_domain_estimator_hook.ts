/**
 * Domain: Steam Cracker Pyrolysis Furnace Coil Severity, Cryogenic Demethanizer Pi
 * Module: frontend/acetylene_pd_converter_use_domain_estimator_hook_16
 * Standard: ISA-88-ISA-95-API-RP554-APC-2026
 * Governing Law: DynamicMatrixControlQPObjective (coeff=1.4200e+03)
 */

export type FrontEndHydrogenationOperationalRegime =
  | "COLD_STANDBY"
  | "PRE_START_CHECK"
  | "CLOSED_LOOP_NOMINAL"
  | "HIGH_GRADIENT_DAMPING"
  | "DEGRADED_FALLBACK"
  | "INTERLOCK_SCRAM_LATCHED";

export interface FrontEndHydrogenationPacket {
  readonly packetId: string;
  readonly facilityNodeId: string;
  readonly epochMs: number;
  readonly green_oil_selectivity_pct: number;
  readonly co_poison_guard_ppm: number;
  readonly co2_h2s_slip_ppm: number;
  readonly net_heating_nhvcz_btu: number;
  readonly harmonicDistortion: number;
  readonly ambientStressFactor: number;
  readonly redundantChannelHealthy: boolean;
}

export interface FrontEndHydrogenationEval {
  readonly nodeId: string;
  readonly epochMs: number;
  readonly posteriorEstimate: number;
  readonly posteriorVelocity: number;
  readonly innovationResidual: number;
  readonly kalmanGain: number;
  readonly mahalanobisDistance: number;
  readonly helmholtzEnergy: number;
  readonly controlActuationEffort: number;
