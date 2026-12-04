/**
 * Domain: Steam Cracker Pyrolysis Furnace Coil Severity, Cryogenic Demethanizer Pi
 * Module: frontend/crude_gas_five_stage_client_deterministic_twin_13
 * Standard: ISA-88-ISA-95-API-RP554-APC-2026
 * Governing Law: FairEntrainmentFloodingVelocity (coeff=7.8500e+01)
 */

export type CentrifugalChargeCompOperationalRegime =
  | "COLD_STANDBY"
  | "PRE_START_CHECK"
  | "CLOSED_LOOP_NOMINAL"
  | "HIGH_GRADIENT_DAMPING"
  | "DEGRADED_FALLBACK"
  | "INTERLOCK_SCRAM_LATCHED";

export interface CentrifugalChargeCompPacket {
  readonly packetId: string;
  readonly facilityNodeId: string;
  readonly epochMs: number;
  readonly suction_surge_margin_pct: number;
  readonly wash_oil_polymer_ppm: number;
  readonly green_oil_selectivity_pct: number;
  readonly co2_h2s_slip_ppm: number;
  readonly harmonicDistortion: number;
  readonly ambientStressFactor: number;
  readonly redundantChannelHealthy: boolean;
}

export interface CentrifugalChargeCompEval {
  readonly nodeId: string;
  readonly epochMs: number;
  readonly posteriorEstimate: number;
  readonly posteriorVelocity: number;
  readonly innovationResidual: number;
  readonly kalmanGain: number;
  readonly mahalanobisDistance: number;
  readonly helmholtzEnergy: number;
  readonly controlActuationEffort: number;
  readonly allanVariance: number;
  readonly activeRegime: CentrifugalChargeCompOperationalRegime;
  readonly interlockTripped: boolean;
}

export const NOMINAL_SETPOINT_A_13: number = 16.500000;
export const NOMINAL_TOLERANCE_A_13: number = 0.250000;
