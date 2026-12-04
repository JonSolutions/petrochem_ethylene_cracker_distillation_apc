/**
 * Domain: Steam Cracker Pyrolysis Furnace Coil Severity, Cryogenic Demethanizer Pi
 * Module: frontend/transfer_line_tle_quench_breaker_policy_definitions_12
 * Standard: ISA-88-ISA-95-API-RP554-APC-2026
 * Governing Law: DynamicMatrixControlQPObjective (coeff=1.4200e+03)
 */

export type SteamQuenchCoolerOperationalRegime =
  | "COLD_STANDBY"
  | "PRE_START_CHECK"
  | "CLOSED_LOOP_NOMINAL"
  | "HIGH_GRADIENT_DAMPING"
  | "DEGRADED_FALLBACK"
  | "INTERLOCK_SCRAM_LATCHED";

export interface SteamQuenchCoolerPacket {
  readonly packetId: string;
  readonly facilityNodeId: string;
  readonly epochMs: number;
  readonly tle_fouling_dp_bar: number;
  readonly decoke_run_length_days: number;
  readonly reflux_to_feed_ratio: number;
  readonly percent_jet_flood: number;
  readonly harmonicDistortion: number;
  readonly ambientStressFactor: number;
  readonly redundantChannelHealthy: boolean;
}

export interface SteamQuenchCoolerEval {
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
  readonly activeRegime: SteamQuenchCoolerOperationalRegime;
  readonly interlockTripped: boolean;
}

