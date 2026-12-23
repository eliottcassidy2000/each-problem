# S168 revisited: the exact named-observer tariff at every Cayley–Dickson level

**Status:** proved using the source's explicit sign-kernel description; concerns the finite signed-unit transport permutation group, not arbitrary Cayley–Dickson multiplication or an autonomous tournament machine.

The [tower theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/tower/STRUCTURE.md) and its companion kernel proof identify, for n≥3 and x=(y,t), y∈F₂^(n−1), t∈F₂, the diagonal kernel K={D_(h+ct): Σ_y h(y)=0, c∈F₂}. Every transport has a uniquely determined translation a∈F₂^n and is D_f L_a, f∈K. Let N=2^(n−1), so there are 2N unsigned input indices. A reading at a selected index gives the full signed output basis unit. Read each input at most once. For a selected set S write w_y=# of its two indices (y,t), and z,a_2,b_1 for the numbers of empty, full, and singleton pair slots. (a_2 is not the translation.)

## Exact distance formula

The minimum output Hamming distance over distinct transports equals

    d(S)=min( smallest two w_y summed, a_2+η ),

where η=1 precisely when all pair slots are singleton and the sum modulo two of their chosen t labels is odd, and η=0 otherwise.

Proof. Distinct translations disagree at every measured index. In the same translation fiber, a nonzero kernel difference with c=0 has an even nonempty support in y; hence its best distance is the sum of the two smallest w_y. A difference with c=1 changes exactly one output in every fully observed pair; on a singly observed index choose h(y)=t to eliminate its contribution. A full pair or an unobserved pair permits correcting the parity of h without additional cost. If neither exists, all slots are singleton, and parity can be repaired with one disagreement exactly when the chosen t labels have odd parity. Translation reindexes the pair slots and can swap all top bits, which preserves the parity because N is even. Thus this calculation holds uniformly for every translation fiber. The two cases exhaust all nonzero differences; constant translations cannot lower the resulting minimum. QED.

## Optimal fixed probe budgets

For target distance δ=1,2,3,4, the exact minimum # of distinct indices is respectively

    N, N+2, 2N−1, 2N.

Distance 1: the diagonal kernel has dimension N, so at least N sign observations are required after fixing a translation. N singleton pairs with odd chosen t parity attain 1. Distance 2: if any pair is empty, all other pairs must be full to make the two-smallest sum at least 2, costing 2N−2≥N+2 for N≥4. Otherwise the c=1 condition forces at least two full pairs, giving at least N+2 readings, attained by exactly two full pairs and the rest singleton. Distance 3: no empty pair and at most one singleton are possible, so ≥2N−1; choosing one singleton and all remaining pairs full gives a_2=N−1≥3. Distance 4: two-smallest sum requires all pairs full. This reaches 4, and no higher distance can ever hold, since a two-y even kernel difference has weight exactly four on the full domain.

Thus clean reconstruction costs N; one known erasure costs N+2; one arbitrary wrong reading, or two erasures, costs 2N−1; one wrong plus one erasure, or three erasures, costs all 2N. Two arbitrary wrong readings cannot be corrected by any distinct-input bank. (The standard 2t+e<d Hamming criterion is both necessary and sufficient.) For n=3 the old octonion budgets 4,6,7,8 reappear exactly, even though the higher-level kernel ceases to be merely affine: the new kernel has arbitrary even h. This is an algebraic fault-observer theorem, not a scheme for real-world data or authentication.

Finite controls: enumerated every probe set at N=4 and N=8 using the formula; directly compared all nonzero kernel functions at every N=4 set and 1,075 deterministic sampled N=8 sets. No discrepancy. The all-level argument is the proof, not extrapolation.

## Three archived connections and one peer

1. [Four-lap clock ceiling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/clocks/NOTE.md) remains independent of level while the group grows. Likewise the full observation distance ceiling is constantly four, but the clean observer cost grows as half the algebra dimension: a short-order element is not a small description of monodromy.
2. [Actual reversible hexagon cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/cellular/NOTE.md) carries one physical deck bit per ternary cell. Our paired observer selects top-bit labels with odd total to resolve the otherwise hidden kernel bit. Both demand explicit marked sheets, not scalar Hamilton counts.
3. [Cayley–Dickson bit circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/cayley_dickson/NOTE.md) supply the levelwise kernel recurrence. The even-parity condition on h is the exact global guard permitting the N-singleton bank; replacing it with arbitrary h would require N+1 clean observations.

Peer [unnamed deletion-deck distance](https://github.com/eliottcassidy2000/each-problem/commit/5ff45debe216e6f2aad35822dac247592bdf97da) isolates the effect of named coordinates. Here the complement of a two-y support explains why the full word distance remains four while an observer with named pair structure reduces the fault-free cost. Supporting cross-index lookup: [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [translations](https://github.com/eliottcassidy2000/translations), [numerology](https://github.com/eliottcassidy2000/numerology); numerical echoes are not proofs.

**Next test:** compare adaptive selection with erasures or lies, and distinguish observing a formal signed permutation from physically realizing that observer on genuine tournament classes.
