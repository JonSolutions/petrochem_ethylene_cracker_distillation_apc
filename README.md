# Petrochem_Ethylene_Cracker_Distillation_Apc_Fullstack_Repo

Production service architecture and telemetry verification suite.

## Modules
- `apc_operator_station/src/contracts/cryo_demethanizer_tray_breaker_policy_definitions.ts` (887 lines)
- `apc_operator_station/src/contracts/transfer_line_tle_quench_telemetry_payload_contracts.ts` (887 lines)
- `apc_operator_station/src/simulators/acetylene_pd_converter_client_deterministic_twin.ts` (887 lines)
- `apc_operator_station/src/simulators/sieve_tray_weeping_flood_harmonic_perturbation_synth.ts` (887 lines)
- `apc_operator_station/src/state/elevated_flare_smokeless_use_domain_estimator_hook.ts` (887 lines)
- `apc_operator_station/src/state/transfer_line_tle_quench_use_breaker_command_hook.ts` (887 lines)
- `apc_operator_station/src/transport/molecular_sieve_dryer_resilient_stream_client.ts` (887 lines)
- `apc_operator_station/src/views/acetylene_pd_converter/FrontEndHydrogenationConsoleView.tsx` (888 lines)
- `apc_operator_station/src/views/c2_splitter_heat_pump/PolymerGradeRectifierConsoleView.tsx` (888 lines)
- `apc_operator_station/src/views/caustic_scrubber_spent/ThreeStageAcidGasTowerConsoleView.tsx` (888 lines)
- `apc_operator_station/src/views/crude_gas_five_stage/CentrifugalChargeCompConsoleView.tsx` (888 lines)
- `apc_operator_station/src/views/cryo_demethanizer_tray/ColdBoxTurboexpanderConsoleView.tsx` (888 lines)

## Running Tests
```bash
pytest -v
python -m unittest discover -s tests
```
