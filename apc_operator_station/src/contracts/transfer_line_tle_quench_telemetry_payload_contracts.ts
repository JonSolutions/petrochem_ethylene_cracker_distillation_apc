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
  | "DEGRADED_FALLBACK"
  | "INTERLOCK_SCRAM_LATCHED";

export interface MillisecCrackingTubePacket {
  readonly packetId: string;
  readonly facilityNodeId: string;
  readonly epochMs: number;
  readonly coil_outlet_cot_celsius: number;
  readonly propylene_ethylene_ratio: number;
  readonly overhead_ethylene_loss_ppm: number;
  readonly steady_state_lp_shadow_usd: number;
  readonly harmonicDistortion: number;
  readonly ambientStressFactor: number;
  readonly redundantChannelHealthy: boolean;
}

export interface MillisecCrackingTubeEval {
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
  readonly activeRegime: MillisecCrackingTubeOperationalRegime;
  readonly interlockTripped: boolean;
}

export const NOMINAL_SETPOINT_A_11: number = 848.000000;
export const NOMINAL_TOLERANCE_A_11: number = 1.500000;
export const NOMINAL_SETPOINT_B_11: number = -102.500000;
export const PRIMARY_LAW_COEFF_11: number = 8.40000000e+01;
export const SECONDARY_LAW_COEFF_11: number = 7.85000000e+01;

export class MillisecCrackingTubeDeterministicSimulatorM11S1 {
  private readonly nodeId: string;
  private readonly dtSec: number;
  private readonly setpoint: number;
  private readonly tolerance: number;
  private stateX: [number, number, number, number];
  private covDiag: [number, number, number, number];
  private readonly windowHistory: number[] = [];
  private readonly innovationHistory: number[] = [];
  private consecutiveFaults: number = 0;
  private processedFrames: number = 0;
  private activeRegime: MillisecCrackingTubeOperationalRegime = "COLD_STANDBY";

  constructor(nodeId: string, dtSec: number = 0.005) {
    this.nodeId = nodeId;
    this.dtSec = Math.max(dtSec, 1e-5);
    this.setpoint = 848.000000;
    this.tolerance = 1.500000;
    this.stateX = [848.000000, 0.0, 127.200000, 1.0];
    this.covDiag = [1.500000, 0.750000, 1.200000, 0.01];
  }

  public validatePacket(pkt: MillisecCrackingTubePacket): boolean {
    if (pkt.epochMs <= 0) return false;
    if (!Number.isFinite(pkt.coil_outlet_cot_celsius)) return false;
    if (!Number.isFinite(pkt.propylene_ethylene_ratio)) return false;
    if (!Number.isFinite(pkt.overhead_ethylene_loss_ppm)) return false;
    if (!Number.isFinite(pkt.steady_state_lp_shadow_usd)) return false;
    if (pkt.harmonicDistortion < 0 || pkt.harmonicDistortion > 1) return false;
    return pkt.ambientStressFactor > 0;
  }

  public stepFilter(pkt: MillisecCrackingTubePacket): MillisecCrackingTubeEval {
    this.processedFrames += 1;
    if (!this.validatePacket(pkt)) {
      this.consecutiveFaults += 1;
      this.activeRegime = "DEGRADED_FALLBACK";
      return {
        nodeId: this.nodeId,
        epochMs: pkt.epochMs,
        posteriorEstimate: this.stateX[0],
        posteriorVelocity: this.stateX[1],
        innovationResidual: 0,
        kalmanGain: 0,
