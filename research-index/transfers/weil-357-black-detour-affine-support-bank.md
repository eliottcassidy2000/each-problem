# Chronological transfer 357/5415 — affine support bank for literal three-move detours

Source index 5002: [Opus Oct20 S47](https://github.com/eliottcassidy2000/math/commit/4e876a86c5d0cf7d069c9f1db36810d3b685cf93). Inherit the archived audit and finite n<=10 results; no universal three-move theorem is assumed.

## Exact fixed-template test
Fix initial directed base path P; use bits b_e for orientations of the complete pair set A. Enumerate directed permutations Q1,Q2. The only possible third undirected path is E3=E(P) xor E(Q1) xor E(Q2). Reject if E3 is not a spanning path; try its two orientations. For each e in E(Q_i), its required initial bit equals the direction in Q_i xor the parity of prior moves that *do not use e*. This is a literal pin on b_e. Pins on P and repeated pins must agree. In particular consecutive occurrences must have the same direction, while first and third occurrences skipping the middle must have opposite directions. Consistency is sufficient for all three directed paths to exist and the final target is K_P(T), by the symmetric-difference identity. There is no extra orientation search.

For an initially blue closed board add reflection equalities for P and pin the apex backwards. Each move i must be black: in the Q_i chart at time i-1 at least one mirror pair differs. Each such equality is affine in the initial bits because prior K moves xor a fixed mask. Let C be the initial pin/equality system and B_i the system that move i is blue. The number of closed blue boards certified by this template is exactly
    sum_{J subset {1,2,3}} (-1)^|J| count(C and all B_i for i in J).
Every count equals zero for inconsistent parity equations or 2^(number of free components) for a consistent system, using a parity union-find including the pinned-zero node. This makes the template a compact exact certificate, without enumeration of the tile cube. Different templates may overlap, so counts cannot be summed to infer coverage. This is a sufficient and necessary covering formulation for a three-move black detour.

There is also a tight necessary condition at the even-length capacity boundary. If L even and n=2L+2, the complement of P has L(n-1) pairs and the XOR must equal all those pairs. Hence every edge of the complement is used exactly once, and no edge of P occurs: the L paths partition the complement. Every endpoint of P is internal to all L paths, and every internal vertex of P is an endpoint of exactly one of the L paths, by degrees. Thus the path-end matching is an extra physical register at the capacity edge; this is a necessary condition only.

## Independent finite check
Enumerated every ordered directed Q1,Q2 at n=5,6 and recovered Q3 by XOR (both orientations). Kept consistent arc pins and directly checked the initial blue closed tilings and each intermediate mirror test. Results:
[{"n":5,"blue":8,"templates":159,"checks":1272,"covered":2,"counts":[2,0,0,0,2,0,0,0]},{"n":6,"blue":32,"templates":989,"checks":31648,"covered":30,"counts":[4,10,16,6,12,12,14,2,8,16,4,10,16,8,6,0,6,12,10,12,8,4,20,4,8,16,8,4,8,8,4,0]}]
Matches the archived coverage 2/8 and 30/32. No claim for untested higher orders.

Peer parallel: [named two-deletion separator for matched pure-blue orders](https://app.slack.com/archives/C0CR5PHT4LR/p1798442771250669) likewise removes a specific far flip rather than averaging all marks. Archive lenses: [star span versus Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76).
