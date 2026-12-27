# Transfer 1934 — second-floor Boolean certificate through n=36

Source https://github.com/eliottcassidy2000/math/commit/6a4ec27de9f45f51c4dcc779f95b4c8704d2446f (Codex S570 / HYP-2082).

Transfer 1925 covered the minimal antipodal transversal bank with the first floor 1/n. We now certify the stronger proposed second floor 2/(2n−1) within that same bank, not arbitrary lifts.

For each n=4,...,36 set Q=2n−1. A bank member selects one speed from each {i,Q−i}, i=1,...,n−1. Collect exact endpoints (jQ±2)/(Qv) mod1 over v=1,...,Q−1, with 0 and 1 appended. At endpoints and rational open-cell midpoints, form the allowed Boolean subcube of selections using integer test Q min(va mod b,b−va mod b)≥2b for t=a/b. Each allowed cube is a product of nonempty allowed bit sets. Remove contained cubes. Recursively branch on prefixes; if one cube contains the entire prefix subcube, charge its exact power-of-two cardinality. Any uncovered leaf has M<2/Q. The partition is exact and finite, including isolated equality points.

Results:
n=4: endpoint count 38, maximal accepted cubes 4, tree nodes 13, below second floor 2
n=5: endpoint count 68, maximal accepted cubes 7, tree nodes 23, below second floor 3
n=6: endpoint count 102, maximal accepted cubes 11, tree nodes 35, below second floor 3
n=7: endpoint count 146, maximal accepted cubes 15, tree nodes 59, below second floor 2
n=8: endpoint count 204, maximal accepted cubes 23, tree nodes 65, below second floor 2
n=9: endpoint count 258, maximal accepted cubes 28, tree nodes 81, below second floor 2
n=10: endpoint count 326, maximal accepted cubes 36, tree nodes 109, below second floor 2
n=11: endpoint count 410, maximal accepted cubes 45, tree nodes 147, below second floor 2
n=12: endpoint count 486, maximal accepted cubes 52, tree nodes 179, below second floor 2
n=13: endpoint count 582, maximal accepted cubes 66, tree nodes 201, below second floor 2
n=14: endpoint count 686, maximal accepted cubes 79, tree nodes 237, below second floor 2
n=15: endpoint count 786, maximal accepted cubes 84, tree nodes 305, below second floor 2
n=16: endpoint count 902, maximal accepted cubes 96, tree nodes 451, below second floor 2
n=17: endpoint count 1038, maximal accepted cubes 114, tree nodes 341, below second floor 2
n=18: endpoint count 1168, maximal accepted cubes 133, tree nodes 437, below second floor 2
n=19: endpoint count 1298, maximal accepted cubes 137, tree nodes 591, below second floor 2
n=20: endpoint count 1460, maximal accepted cubes 161, tree nodes 473, below second floor 2
n=21: endpoint count 1602, maximal accepted cubes 175, tree nodes 607, below second floor 2
n=22: endpoint count 1766, maximal accepted cubes 194, tree nodes 827, below second floor 2
n=23: endpoint count 1958, maximal accepted cubes 215, tree nodes 641, below second floor 2
n=24: endpoint count 2118, maximal accepted cubes 225, tree nodes 835, below second floor 2
n=25: endpoint count 2312, maximal accepted cubes 252, tree nodes 1035, below second floor 2
n=26: endpoint count 2520, maximal accepted cubes 283, tree nodes 783, below second floor 2
n=27: endpoint count 2706, maximal accepted cubes 288, tree nodes 1031, below second floor 2
n=28: endpoint count 2932, maximal accepted cubes 321, tree nodes 1227, below second floor 2
n=29: endpoint count 3158, maximal accepted cubes 342, tree nodes 1023, below second floor 2
n=30: endpoint count 3366, maximal accepted cubes 364, tree nodes 1359, below second floor 2
n=31: endpoint count 3602, maximal accepted cubes 389, tree nodes 1689, below second floor 2
n=32: endpoint count 3872, maximal accepted cubes 430, tree nodes 999, below second floor 2
n=33: endpoint count 4114, maximal accepted cubes 452, tree nodes 1591, below second floor 2
n=34: endpoint count 4358, maximal accepted cubes 469, tree nodes 2095, below second floor 2
n=35: endpoint count 4650, maximal accepted cubes 502, tree nodes 1241, below second floor 2
n=36: endpoint count 4902, maximal accepted cubes 523, tree nodes 2117, below second floor 2

Across 68,719,476,728 assignments exactly 68 are below the second floor, and these are precisely the previously certified tight 1/n members, including AP dilations. n5 and n6 additionally have {1,3,4,7} and {1,3,4,5,9}; after n6 only AP and doubled AP occur. The n36 check certifies 2^35 assignments in 2,117 search nodes. Thus no minimal transversal in the whole range has open-gap clearance in (1/n,2/Q). This is stronger than just LRC on the bank and sharpens the source's small-box audit. It says nothing about representatives outside the minimal bank; indeed the next transfer S573 addresses lifts with a genuine open-gap example.

Arithmetic comparison is exact: gcd-reduced endpoint fractions, cross products bounded far below 2^53 for n≤36, and BigInt for masks and counts. The same cube recurrence supplies an independently implementable replay. No random sampling or unproved cutoff is used.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c722eb212a00d77a2a8d35311960c13fece02ce4 — kps-2026-07-09-S120: SMART PIVOT off superseded union-ledger (g>1 gcd count, klein-S214/boxeph: B5>union) to the LIVE E3-budget ingredient. LRCE3Budget.lean sorry-free: schurCount_lt_choose_of_not_dilated (non-dilated => E3<C(k,2), strict deficit off AP extremum, = opus schurTriple_card_le + my schurCount_eq_choose_iff_dilated) + dilated_of_schurCount_eq_choose. THM-671 part 6 (ii) where boxeph names my LRCSchurRigidity the top of the dichotomy. Reverted fiddly dangerCard_gcd (variable-g, superseded route). session log
- https://github.com/eliottcassidy2000/math/commit/8e373952a59a81d1334814aafef25bf17d232b8d — klein-2026-07-07-S163: LINE METAGRAPH IS RIGID (HYP-4871) -- L1 line graph = folded m-cube; L1' iso-quotient trivial (agreement set = base path, path rigidity; L(n) = 2^{m-1}, all orbits size 1, census n=4..6); L2 no anti-blue, #black even; chaos = fiber-1 deterministic skeleton + quasi-random bulk (ratios 0.55-2.6, extremes 68x all fiber-1); script + out + reflection + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/ff4d8152bb92a45bd367b6bac6110dcd70803152 — mac-mini-2026-06-17-S4: LRC arc-width lemma (THM-526, PROVED) — W(A)>1/(98m) => M(A u {14m})>=1/14 with explicit witness, discharges large-parked-runner direction; closes (size-12 cores subset {1..13} covering 2..13) u {14m} unconditionally for all m; 8-reframing creative ledger (HYP-2578); lesson: existence needs a witness not a description. T843, reflection

The aliasing tail, folded line graph and parked-runner arc-width certificate concern different compression resources. Here the product of allowed representative choices is literally a cube on physical slopes, not an abstract metagraph quotient.
