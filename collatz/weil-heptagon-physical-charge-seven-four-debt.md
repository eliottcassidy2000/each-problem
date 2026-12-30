# Physical heptagon charge and the 7/4 debt are distinct: exact aligned-block test
2026-12-30. Supplement to [heptagon adjacency](https://github.com/eliottcassidy2000/each-problem/commit/da4e1a2fad7ed20dc6eef8dfa7be5163a9a8c9b6) and the [shifted-gain budget](https://github.com/eliottcassidy2000/each-problem/commit/56b5f8f57a48215471a1f53e8ef23dbef89af778). This is a literal comparison of ordinary integer trajectories, not a universal Collatz proof.

## A physical stress test of the symbolic sharpness word

The repeated eight-shortcut parity word 11101010 has five odd steps and no pair of consecutive high seven-windows. Its exact shortcut map is F(n)=(243n+283)/256. The parity-cylinder condition for one copy is n=199 mod256; direct replay of 199 yields 190. For every m>=1, the integers n satisfying
    13n = 283 mod 256^m
are exactly those realizing m initial copies. The one-copy test follows from invertibility of the parity-vector address modulo 2^8 and direct calculation. The induction uses 13F(n)-283=(243/256)(13n-283); this preserves the precise integrality condition at every smaller modulus. Every positive representative starts >=199, and each completed block contracts the distance to the nonintegral fixed point 283/13. Consequently each completed block strictly DECREASES height. Still the budget 7O-4L increases by 3 per block.

The initial positive representative can be made arbitrarily large by adding multiples of 256^m. For a fixed m all visited heights then grow unboundedly and the shifted gain tends to 1. Hence no bounded additive potential correction can force every such physically contracting block to pay the 7/4 debt: after m copies the uncorrected debt is 3m and the potential difference is bounded. This does not rule out a first-descent-conditioned budget, a seed-dependent correction or the separate finite threshold-XOR reduction. Every constructed segment already descends at its first block boundary; no positive integer repeats this word for ever.

## 37 named charge classes give a stronger conditional convergence theorem

Partition a shortcut tape in any one fixed phase into disjoint blocks of eight. With s odd bits in a block, charge e=max(s-5,0). The 37 charged parity classes modulo 256 comprise 28 of charge 1, 8 of charge 2, one of charge 3. Every charged block contains two adjacent high seven-windows, but the reverse implication fails at five odd bits. In particular it is not necessary to charge all adjacent high pairs.

If eventually all aligned blocks in just ONE phase have e=0, the ordinary orbit reaches 1. Indeed a word of at most five ones has slope <=243/256 and offset numerator <=1688 (maximize by taking all five ones at the last positions: 648+432+288+192+128). Thus every starting n>1688/13 strictly decreases. More directly within any of its residue classes n=b+256k, b in 1..256, k>=0, the output-start difference decreases with k by at least 13 per increment. Replay on the representatives leaves exactly seven nondecreasing cases:
    1->1, 2->2, 7->8, 9->10, 18->20, 19->20, 25->26.
All are on or lead to the ordinary 1-2 cycle by direct iteration. A positive phase-sampled sequence strictly decreasing except at these verified cases must reach one of them. This is an unconditional theorem about the specified no-charge tails, stronger than requiring no consecutive high seven-windows anywhere.

## A lower physical charge for nondecreasing distinct segments

For m aligned blocks E=sum e, total odd count O<=5m+E. With Y=4n+1, the exact shifted identity gives
    Y_end/Y_start = (3^O/256^m) G <= (243/256)^m 3^E G,
    G=product_(8m actual inputs n_i)(1+1/(4n_i+1)).
If Y_end>=Y_start and the input heights are distinct, their smallest possible ordered list is 1,...,8m. Each factor is decreasing in n, so this list maximizes G. From the cited sharp telescoping law C_1(x)>7/8, the reverse inequality
    (1+1/(4x+1))^4 <= (x+7/8)/(x-1/8)
holds for all positive x; its denominator is positive and follows by the same equivalence in the prior proof. Thus
    G^4 <= (64m+7)/7,
    E >= m log_3(256/243) - (1/4)log_3((64m+7)/7).
This explicitly uses the physical spacing, not independent parity. For any hypothetical nonrepeating trajectory, positive distinct inputs tend to infinity, so each fixed aligned phase has lower asymptotic charge per block at least log_3(256/243) = approximately 0.047438. No upper bound on this charge is supplied.

For a hypothetical nontrivial cycle, the prior [heptagon paper] verifies every start <=605 reaches 1, so there are no input heights below 606. Repeating an integer number of cycle laps and taking an integral number of blocks gives
    E/m >= log_3(256/243)-8 log_3(1+1/2425),
a positive necessary cyclic charge. This uses the slope bound without pretending inputs remain distinct across repeated laps.

## Exact replay and interpretation
Scan n=1..256, apply 8 ordinary shortcuts, count odd bits and verify the affine offset by recurrence c'=p*c+bit*2^i. The charge multiplicities and seven nondecreasing uncharged cases above are independently reproduced. For the repeated parity word the offset is 283. The cycle checks on the seven low cases are finite direct iteration.

Three archive lenses: [multi-macro telescoping](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz_multimacro_cycle_telescoping_height_fence_20261225.md), [first coefficient crossing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-first-coefficient-crossing-exact-beatty-maximal-correction.md), and [Gilbreath seven-gap cones](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-seven-gap-all-order-parity-unit-calibration.md). The [peer's balanced heptagon forest](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d46d7deee37ddab831) is a comparison of actual named classes. A new global idea must bound occupations of the 37 charged residue classes on physical orbits AFTER accounting for arms that already descended. No such exhaustion, 7/4 pointwise contraction, or convergence proof follows here.
