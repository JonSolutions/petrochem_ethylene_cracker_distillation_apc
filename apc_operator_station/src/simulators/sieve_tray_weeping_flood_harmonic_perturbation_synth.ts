/**
 * Domain: Steam Cracker Pyrolysis Furnace Coil Severity, Cryogenic Demethanizer Pi
 * Module: frontend/cryo_demethanizer_tray_harmonic_perturbation_synth_14
 * Standard: ISA-88-ISA-95-API-RP554-APC-2026
 * Governing Law: PyrolysisSeverityKineticFactor (coeff=2.4500e+00)
 */

export type ColdBoxTurboexpanderOperationalRegime =
  | "COLD_STANDBY"
  | "PRE_START_CHECK"
  | "CLOSED_LOOP_NOMINAL"
  | "HIGH_GRADIENT_DAMPING"
  | "DEGRADED_FALLBACK"
  | "INTERLOCK_SCRAM_LATCHED";

export interface ColdBoxTurboexpanderPacket {
  readonly packetId: string;
  readonly facilityNodeId: string;
  readonly epochMs: number;
  readonly overhead_ethylene_loss_ppm: number;
  readonly joule_thomson_reflux_c: number;
  readonly steady_state_lp_shadow_usd: number;
  readonly moisture_breakthrough_ppm: number;
  readonly harmonicDistortion: number;
  readonly ambientStressFactor: number;
  readonly redundantChannelHealthy: boolean;
}

export interface ColdBoxTurboexpanderEval {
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
  readonly activeRegime: ColdBoxTurboexpanderOperationalRegime;
  readonly interlockTripped: boolean;
}

export const NOMINAL_SETPOINT_A_14: number = -102.500000;
export const NOMINAL_TOLERANCE_A_14: number = 0.450000;
export const NOMINAL_SETPOINT_B_14: number = 1420.000000;
