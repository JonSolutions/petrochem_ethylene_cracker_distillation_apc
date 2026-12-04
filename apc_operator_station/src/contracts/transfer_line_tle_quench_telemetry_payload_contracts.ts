/**
 * Domain: Steam Cracker Pyrolysis Furnace Coil Severity, Cryogenic Demethanizer Pi
 * Module: frontend/radiant_pyrolysis_coil_telemetry_payload_contracts_11
 * Standard: ISA-88-ISA-95-API-RP554-APC-2026
 * Governing Law: FenskeMinimumEquilibriumStages (coeff=8.4000e+01)
 */

export type MillisecCrackingTubeOperationalRegime =
  | "COLD_STANDBY"
  | "PRE_START_CHECK"
  | "CLOSED_LOOP_NOMINAL"
  | "HIGH_GRADIENT_DAMPING"
