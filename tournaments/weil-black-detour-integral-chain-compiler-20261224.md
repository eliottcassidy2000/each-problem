# Integral chain conservation and exact two-shore compiler for black detours

Chronological entry 4835, opus:2026-10-20:S47, [source](https://github.com/eliottcassidy2000/math/commit/4e876a86c5d0cf7d069c9f1db36810d3b685cf93), THM-4732. Distinct from the archived XOR parity and size exclusions: retain the directed chain, not just its support. Roots: January path-homology legal merges, October tetrahedral opposition, S46 symmetric-mask reflection, and Lagrange's named path-cover floor [peer](https://github.com/eliottcassidy2000/math/blob/76cffb7de2ec4729fae0bdc105cec3e28107ca18/research/lagrange-strong-module-depth-sharp-hamilton-cover-floor.md).

Fix orientations of the complete graph basis. Write a tournament as its signed ±1 edge vector T and each directed Hamilton path as chain P with entries ±1 on its support, zero elsewhere. A literal K move is exactly T'=-T+2P. For any itinerary P_1,...,P_l of valid moves,
    T_l=(-1)^l T_0+2 sum_{i=1}^l (-1)^(l-i) P_i.
Consequently for odd l and target K_P(T_0), equality is equivalent to P_1-P_2+...+P_l=P over the integers, not just F_2. Applying the incidence boundary gives exact endpoint token conservation. For even l returning to T_0 the alternating chain is zero. This is a telescoping identity; it is not sufficient for arbitrary itineraries unless the moves are valid at their respective boards.

Three-move compiler: let P be directed in T and U=K_P(T). Choose Q any directed Hamilton path of T, S any directed Hamilton path of U. Then at most one middle path can work, with signed chain
    R=Q+S-P.
Every edge coefficient is 0 or ±1. To see this, express P,Q relative to orientation of T, with support bits p,q; S has sign (2p-1) relative to T on its support s. Then r=q+(2p-1)s-p=(p xor q xor s)(2q-1). This also proves R's directed edges agree with K_Q(T); no separate orientation search is needed. Its support is exactly the XOR of the three supports. Thus a literal three-step detour exists for Q,S iff the R support is an undirected Hamiltonian path and its boundary is the final endpoint difference of a directed path on that support. The boundary is obtained without building the middle board:
    ∂R=(e_endQ-e_startQ)+(e_endS-e_startS)-(e_endP-e_startP).
An undirected path with ±1 coefficients is directed from one end to the other iff every interior divergence vanishes and the two endpoints carry opposite unit divergence. This follows by propagating the first edge orientation. Hence the support and boundary checks are necessary and sufficient.

If all moves must be black, require Q black in T, R black in K_Q(T), S black in U. The last check is equivalent to being black on the preceding board since reversing all nonpath arcs commutes with the positional reflection-converse test. For each surviving Q,S, this gives exactly one detour, and every detour appears once. Complexity O(H(T) H(U) n²) for literal masks/blue tests after endpoint path lists are known, without enumerating a third path list for every Q (or searching its possible orientation). For valid middle paths the integer identity is sufficient for exact labeled target, not merely equal class.

Exact independent replay: all path-fixed boards n=3,4,5 and 79 boards at n=6 selected by orientation mask divisible by13. Compared endpoint compiler with forward enumeration of Q and R, independently checking S in the second board and all three black statuses.
|n|boards|Q,S pairs|valid|black detours|
|---:|---:|---:|---:|---:|
|3|2|6|6|0|
|4|8|120|58|16|
|5|64|6208|1432|756|
|6|79|68327|5675|4990|
All agree. Total 74,661 pair checks. The middle boundary is essential because XOR alone can leave an undirected path with wrong signs. The formula is a map from the actual physical words, not a proof that every non-PB closed blue line admits a black detour. In particular the two small-order hostile cases F5 and F7 remain.
