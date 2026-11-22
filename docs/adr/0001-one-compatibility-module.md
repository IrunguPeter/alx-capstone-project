# One module owns compatibility rules

Both the deterministic guided builder and the manual configurator used to implement socket, memory, clearance and power rules with different field names and margins. We created `src/utils/compatibility.js` as the sole owner of the normalized part shape, both catalog adapters and every hard rule, exposed through `candidatesFor` and `validateBuild`; soft scoring preferences remain in the guided builder. This keeps the rules in one place, lets both flows share real tests and stops the UI from re-deriving compatibility with its own checks.
