# S7066 — the missing signed grandchild is realized with two terminal spokes

Read receipt: complete ARCHIVE.md (5008 bytes), README.md (5977 bytes), audit37.cpp (1634 bytes) in [signed_children_14_42_poset_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_children_14_42_poset_20261207). Expanded archive 7066, base 2364. The archived single-spoke construction gives h_k=9+21*2^k, both children, and three of four scalar grandchildren 33,35,39+21*2^(k+2). Its all-order H=37 core obstruction rules out the remaining intercept with one spoke. We independently recover the missing scalar family with a different two-spoke core, NOT by contradicting the single-spoke audit. **Prior-result correction:** the immediately following archival package [signed_children_42_four_levels_20261207](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_children_42_four_levels_20261207/README.md) already closes four scalar levels using the same interface via a two-path partition proof, with a different seven-site intercept-37 witness. The contribution here is an independent odd-cycle proof (showing the two-path penalty D(M) equals 2E_M), alternative strong witnesses, and the exact minimum seven-vertex core census. No claim of first discovery of depth-two closure.

## Multiple-spoke spacer theorem
Pick a tournament C, a nonempty marked subset M, s>=1 transitive spacers, and terminal z. Orient the core, spacer chain, and z forward in that order except for z→r at every r in M. Set
R_M = sum_{P starts in M} H(C−V(P)),
E_M = sum_{P starts and ends in M, |V(P)| even} H(C−V(P)),
where P runs through nonempty simple directed paths, includes a one-vertex path, and H(empty)=1.

Then exactly
H(C[M,s,z]) = H(C) − 2E_M + 2^s R_M.

Proof by the odd-cycle packing formula for H (weight 2 per vertex-disjoint odd directed cycle). Any cycle not using z is wholly in the core, since the spacer arcs only go forward. A cycle using z is specified uniquely by its starting core mark, its directed path P in C, then a sorted subset of spacers. It has odd length iff |V(P)|+number of used spacers is even. Exactly 2^(s−1) spacer subsets have the required parity, but the empty subset is forbidden if the last core vertex lies in M, since that vertex has no arc to z. Empty is in the chosen parity bank exactly when |V(P)| is even. All other packed cycles are inside the unvisited core, contributing H(C−V(P)). Multiply the z-cycle choices by 2 and sum, yielding the claimed identity. For one marked vertex E_M=0 because a simple path returning to its own first vertex is impossible at even length. This explains why adding a second marked port changes the intercept even at a fixed leading response. The effect is a real two-endpoint correction, not a formal choice of offset.

## Exact witness and all-depth closure
Use seven-vertex core rows [26,72,107,96,78,83,1] with M={3,6} (zero-based row masks, bit j means i→j). By exact path enumeration H(C)=71, R(C,3)=95, R(C,6)=73, and respective even marked-end sums 12,5. Thus R_M=168,E_M=17. With s>=1 spacers the actual H is 37+168*2^s. Core is strong (the directed reachability sets all contain seven sites). Added spacers follow the core, can reach z, and z reenters the core; the whole board is strong. For k>=2 choose s=k−1, giving exactly 37+21*2^(k+2) on k+7 vertices.

At k=1 the target is 205. The eight-vertex tournament [124,245,64,198,140,92,144,37] has exactly 205 Hamilton paths and is strong by independent subset/reachability DP (it is the seven-core [124,117,64,70,12,92,16], H=29, marked set mask 37, no spacers; its allowed even-path weight is 88). Thus every k>=1 is covered.

The archived other three grandchild cores were independently checked by literal directed-path enumeration: (H,R)=(33,42),(35,42),(39,42), with k+1 spacers. Consequently all four scalar grandchildren of 9+21*2^k now occur at every k>=1. **This completes the entire second scalar level of that infinite fork.** It does not assert that the four boards are produced by simultaneous induced extensions from a single labelled parent, nor that the third level or arbitrary Chan–Pak target is covered.

## Finite replay and interface boundary
Enumerated all 32768 labelled six-vertex cores, skipping H<37 since E_M>=0. There were 6240 eligible cores and 393120 nonempty mark sets checked. No H−2E_M=37 with odd part R_M=21. At n<=5 max path count is 15 (all boards checked). Thus seven vertices are minimal for this generalized one-terminal-spacer formula with the specified constant and power-of-two clock. A deterministic 351-mask seven-vertex sample found five witnesses: the above; [56,109,49,20,34,8,61], marks20,H55,E9,R168; [72,9,19,68,107,79,6], marks6,H57,E10,R168; [108,85,16,6,41,14,60], marks5,H97,E30,R336; [94,48,122,66,40,73,18], marks40,H57,E10,R168. The first witness replay with s=1..6 yields 373,709,1381,2725,5413,10789, all strong. Sample search not needed for validity of the construction.

Replay method: for each subset S compute H(S) by endpoint subset DP. For every starting mark r, enumerate directed paths on subsets S, count endpoint e; multiply by H(C−S). Sum all for R_M, restrict |S| even and e in M for E_M. Check row completeness and orientation. A separate DP on the full attached board verifies all displayed numbers, including 205. All-order theorem uses the packing decomposition, not extrapolation.

Three source-pinned lenses: [Bernoulli corrected 6→42→1806 fixed point](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/bernoulli-fixed-point.md) requires the entire divisor list; [Paley two-Fano decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md) distinguishes 14 cycles from 42 marked rotations; [−1 repair algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/repair_algebra_minus_one_and_wilson_dictionary_20261014.md) retains the primitive collision after suffix cancellation. The [Weil singleton SCC neutral interval](https://github.com/eliottcassidy2000/each-problem/commit/e401ebb06f4d36611e6c0a06b1c298f05a5373ae) similarly prices the joint marked interaction instead of multiplying two responses blindly. 

Next test: advance beyond the archive's already certified fourth level and determine whether there exists a compatible edit family retaining the named ports. General signed-child closure remains open.


## New beyond the archived four-level closure: fifth-level bank

For any distinct i,j, let e_ij be the sum of even-cardinality path complement H for paths from i to j. Then E_M=sum_{i,j in M} e_ij, e_ii=0. Every pair incurs 2(e_ij+e_ji)>=2H(C−{i,j})>=2, since its directed edge is one such path. Hence the full marked attachment height is strictly submodular for incomparable mark sets: the deficit from combining two disjoint nonempty mark edits is at least 2|A||B|, exactly 2 sum of cross-pair weights. This is independent of spacer count. It is a precise reason that marginally legal edits cannot be treated as a distributive independent union.

The fifth-layer intercepts are 257,259,...,319 with common term 21*2^(k+5). Using the same formula, found the following 29/32 literal profiles on eight or nine core sites. For each row use s=k+5−j spacers. All 29 therefore work for every k>=4; the rows with j<=6 already work for k>=2, and those with j<=5 for k>=1. Each row independently verified by literal directed-path enumeration, not merely an inferred response. The 3 remaining fifth-layer profiles are 277,293,319; this is NOT an exclusion of their scalar heights.

|Intercept|Core outgoing row masks|Marks bitmask|H(C)|E_M|j (R=21*2^j)|
|---:|---|---:|---:|---:|---:|
|257|126,232,202,112,230,4,160,41|64|257|0|4|
|259|210,224,179,231,170,65,20,96|128|259|0|4|
|261|234,212,17,214,161,14,52,100|144|473|106|6|
|263|118,204,208,21,194,222,136,9|8|263|0|4|
|265|42,80,163,6,141,218,29,75|9|489|112|6|
|267|170,164,89,146,131,92,155,36|160|511|122|6|
|269|6,184,194,85,229,141,35,73|65|513|122|6|
|271|242,68,57,131,138,154,188,6|20|423|76|6|
|273|232,5,209,198,171,206,146,2|8|273|0|5|
|275|8,149,169,50,69,147,175,25|4|275|0|5|
|279|80,125,33,21,164,201,28,79|1|279|0|4|
|281|242,164,17,183,66,212,142,20|4|281|0|4|
|283|10,80,19,166,9,23,189,55|32|283|0|5|
|285|234,8,75,48,135,214,154,14|64|285|0|5|
|287|20,297,186,401,34,9,191,51,245|144|785|249|7|
|289|56,153,171,80,4,346,407,57,159|44|1177|444|8|
|291|188,237,200,224,46,196,17,80|128|291|0|4|
|295|218,228,105,178,102,129,40,84|192|495|100|6|
|297|174,124,160,196,13,216,149,18|192|461|82|6|
|299|214,240,98,231,44,193,144,20|128|299|0|4|
|301|52,69,112,167,74,82,137,55|20|497|98|6|
|303|10,60,9,192,13,157,55,87|1|303|0|4|
|305|164,181,152,3,105,140,47,88|132|501|98|6|
|307|138,80,139,130,173,79,157,34|128|307|0|4|
|309|186,96,139,162,46,68,29,114|72|427|59|6|
|311|24,77,201,208,166,79,17,99|144|409|49|6|
|313|168,205,65,52,167,6,57,108|96|469|78|6|
|315|170,148,169,2,141,154,63,72|8|315|0|4|
|317|166,52,248,83,1,88,19,122|8|317|0|5|

Discovery: 50,000 seeded eight-site cores yielded 27 profiles (8,175,300 marks evaluated); 99,414 local flip profiles did not add the missing five. A further 16,000 nine-site random cores yielded 287 and 289 (7,772,310 marks). All 29 checked independently by enumerating each marked path and its complement H. The random search is discovery only; row masks and the identity certify all stated depths. No claim that these three absences from the sample are impossible. Next: target the remaining three with marked nine-/ten-core search and fill finite k<4 exceptions; check the next archived package in full before asserting priority.
