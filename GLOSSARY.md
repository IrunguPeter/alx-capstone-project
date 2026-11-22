# PC Builder Capstone

The capstone app helps a visitor assemble a PC through either the deterministic guided builder or the manual configurator. Its domain is hardware fit: parts must agree on socket, memory type, physical clearance and power.

## Language

**Compatibility rule**:
A hard constraint that decides whether a part can be used with the parts already selected.
_Avoid_: validation check, filter rule

**Compatibility module**:
The single module that owns the normalized part shape, the catalog adapters and every compatibility rule.
_Avoid_: validator, compatibility helper, rules service

**Normalized part**:
A catalog record converted to the shape that compatibility rules read, independent of its source format.
_Avoid_: raw catalog record, catalog item

**Guided builder**:
The deterministic module that turns a preset and a budget into a compatible set of parts using scoring preferences.
_Avoid_: recommendation engine, AI builder
