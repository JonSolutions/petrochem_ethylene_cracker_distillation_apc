/**
 * Domain: Steam Cracker Pyrolysis Furnace Coil Severity, Cryogenic Demethanizer Pi
 * Module: frontend/dmc_step_response_mpc_use_breaker_command_hook_17
 * Standard: ISA-88-ISA-95-API-RP554-APC-2026
 * Governing Law: FairEntrainmentFloodingVelocity (coeff=7.8500e+01)
 */

export type QuadraticDmcSolverOperationalRegime =
  | "COLD_STANDBY"
  | "PRE_START_CHECK"
  | "CLOSED_LOOP_NOMINAL"
  | "HIGH_GRADIENT_DAMPING"
  | "DEGRADED_FALLBACK"
  | "INTERLOCK_SCRAM_LATCHED";

export interface QuadraticDmcSolverPacket {
  readonly packetId: string;
  readonly facilityNodeId: string;
