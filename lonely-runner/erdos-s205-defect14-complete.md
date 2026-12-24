# Fourteen-defect shell completed

For the LRC14 inventory classifier in [S191 replay](https://github.com/eliottcassidy2000/each-problem/commit/6da2d3d048310b7f4529dccb9dc4571495aeaa8a), use ROOTMENUS=[] for k14. The exact inventory histogram for free speeds r=0,…,6 is 24,278,971,2308,2761,1392,195 (7929 total). All are exhausted; no hit or unresolved branch.

| Range | Inventory count | Search nodes |
|---|---:|---:|
| r≤5 |7734|541232|
| r=6,0..14 |15|658017|
| r=6,15..39 |25|352167|
| r=6,40..79 |40|548652|
| r=6,80..119 |40|373638|
| r=6,120..159 |40|422279|
| r=6,160..194 |35|212480|
| total |7929|3108465|

[Initial certificate](https://github.com/eliottcassidy2000/each-problem/commit/3497ad97477f55525c2b2255b67d6cd327568917), [first80](https://github.com/eliottcassidy2000/each-problem/commit/b7e1e3d4db1dd27203748049ab5197a2c4eb2754), [first120](https://github.com/eliottcassidy2000/each-problem/commit/2d9bac6979793e92af3964dc3d22175858d8bf35), [first160](https://github.com/eliottcassidy2000/each-problem/commit/033187a9f402d77f6a2f2305f87696fc3e2ef6d6).

Last exact run calc(14,6,6,160,195): `{"k":14,"patterns":779,"raw":7929,"unboundPatterns":778,"rawUnbound":7905,"inventories":7929,"unboundInv":7905,"nodes":212480,"bound":2574,"hits":[],"unresolved":[],"free":{"0":24,"1":278,"2":971,"3":2308,"4":2761,"5":1392,"6":195},"unboundFree":{"1":278,"2":971,"3":2308,"4":2761,"5":1392,"6":195},"hallReject":115917,"branchReject":0,"inventoryDone":35,"memo":0,"deadMenu":71193,"tested":217971,"phaseReject":5526,"maxR":6,"maxSpeed":316}`.

This closes the entire fourteen-defect shell with the same threshold and physical Farey-gap definitions as the S191 replay; it does not prove unrestricted LRC14. The next shell k15 has first possible r=7 and needs a separate critical-mass treatment: existing bound uses positive denominator N−2r, which vanishes at r=7. For r≤6 the existing machinery applies (dynamic menus); for r=7 use strict critical-gap covering or seven-outsider compactness, not division by zero.
