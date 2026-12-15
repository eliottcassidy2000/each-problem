# The capped Mersenne two-unit lane is impossible at the anchored wall

Read the [either-color terminal collar](https://github.com/eliottcassidy2000/abstract-structures/blob/cb665889ef48a52ff4f7cfe0b37ea9323e381e55/cards/marked-ray-escape/gilbreath-first-failure-terminal-collar.md), the [unanchored all-wheel Mersenne ramps](https://github.com/eliottcassidy2000/math/blob/2ae2d2299969c46826c6ffc4498c4ed80b06cf23/research/gilbreath_mersenne_two_unit_all_wheel_ramps_20261214.md), and the [first dyadic mismatch](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/marked-ray-escape/gilbreath-dyadic-shift-first-mismatch.md). Here the input is the actual consecutive odd primes starting at 3, and the integers in the top row are half-gaps, not gaps.

**Theorem.** Suppose the first wall failure has height M−1, where M=2^k, k≥2, and a physical larger-parent route starts at M+1 (exactly two units of loss). If its last earlier 1 is at depth s, the **s+1 newest half-gaps in the marked support** are all 1 mod M and at least one is **≥2M+1**. The extra gap from the final skipped sibling need not be capped or read.

**Proof.** The terminal collar requires the rightmost site of row s to have height M before paying 1. If s=0 the first failure must have depth ≤2 by the first mismatch at displacement 1, which the direct prefix rules out. Otherwise the positive first raw sibling forces the other unit to be paid immediately. At all rows from 1 to s the route is at height M and all intervening tolls are zero. Its row-one support therefore consists of multiples of M: descending through the cone, neighboring parent values agree mod M since their differences are known multiples of M, and the marked parent seeds the residue 0 in each row. Hence all raw gaps in the support have one residue 1 mod M, since it contains M+1.

Assume all these gaps are ≤2M; their only values are 1 and M+1. If the support includes a prime ≤5 and the failure depth is at least 2, its start is no later than raw index 2, and the support contains index 2, of value 2. That contradicts residue 1 mod M. Thus all its prime vertices exceed 5. If k is even, the two half-gap letters are respectively 1 and 2 mod 3. The nonzero jumps must alternate on the two allowed prime residues, so row one is constant M and row two is zero wherever it exists. A marked height M then requires s≤1.

If k is odd, M+1=0 mod 3. Only one unit gap is possible: two jumps of the same nonzero size modulo 3, with only stationary steps between them, hit zero. There must be exactly one unit gap, or the row-s value is zero. Modulo 5, M+1 is a unit, so no four consecutive M+1 gaps are possible. Thus s≤6. If the unit gap is at index t inside the marked support of s+1 gaps, both t and s−t are at most 3. Subtracting the common unit and dividing by M turns the raw row into a binary row, all ones except at t. After s≥1 differences its height is the Lucas bit [t is a submask of s], since the all-ones part disappears. For s=4,5,6 no submask t has both t and s−t ≤3: the eligible submasks are respectively {0,4}, {0,1,4,5}, {0,2,4,6}. Consequently s≤3, uniformly for both parities of k.

For s≤3 choose the least dyadic P≥s+1. The first mismatches for P=1,2,4 are respectively at top indices 1,0,0. The terminal-collar parity test bounds d by P plus its first mismatch index (the bound is weak enough for either final color). So d≤4. The first five top half-gaps (1,1,2,1,2) give wall (1,0,1,1,1). This eliminates the capped lane. In particular the off-wall all-wheel ramps cannot be inserted into the anchored wall while keeping this raw cap.

## Quantitative replacement for a single cap test

The same 3×5 wheel gives exact long-run lower envelopes on *every* actual block of L half-gaps above prime 5 that are 1 modulo M, without assuming a wall failure. Write g_j=1+Mt_j, t_j≥0, and H=#(t_j≥2). Keep the prime residue itself as a state in A=(1,2,4,7,8,11,13,14) modulo 15. For an ordered edge u→v, its least admissible quotient c is the unique integer in [0,14] such that v=u+2(1+Mc) mod 15. The costs c and [c≥2] lower-bound the actual quotient and heavy-gap indicator. The two potentials below, ordered by A, give exact finite bounds:
```
M mod15   p/q      potential h                  p'/q'    potential h'
1         7/8      -10,-6,-13,-1,-12,0,-7,-3    1/6     -1,-3,-4,0,-5,-1,-2,0
2         1/1      -1,0,-1,-1,0,0,-1,0          1/8     -4,-1,-7,-5,-2,0,-6,-3
4         1/1      -2,0,-1,0,-3,-2,-3,-1       1/8     -4,-1,-2,0,-7,-5,-6,-3
8         1/1      -1,0,-1,-1,0,0,-1,0          1/6     -3,-3,-4,-5,0,-1,-2,-2
```
All 64 directed edges including loops satisfy q c ≥ p+h(v)−h(u), and q'[c≥2] ≥ p'+h'(v)−h'(u). So qΣt_j ≥ pL−range(h), and q'H ≥ p'L−range(h'). The slopes are exact in this wheel, not proposed actual prime frequencies. Witness cycles (close back to the first shown state), in order of M mod15, are
```
sum slope:   (1,7,11,13,2,4,8,14); (1,7,2,4,14); (1,4,14); (1,4,7,11,13)
heavy slope: (2,4,8,7,11,13);      (1,7,13,4,11,2,8,14);
             (1,11,13,8,7,2,4,14); (1,4,7,8,11,13).
```
Thus at least floor(L/8) half-gaps are ≥2M+1, with the improved floor(L/6) in the other two phases. This weights the orange band by the raw unit-quotient cost rather than just its color. In the hypothetical first-failure lane, the [archived spectral mismatch theorem](https://github.com/eliottcassidy2000/math/blob/2ae2d2299969c46826c6ffc4498c4ed80b06cf23/research/gilbreath_unconditional_power_mismatch_spectral_filter_20261214.md) also forces L=s+1≥d^(1−ε) up to an ε-dependent factor, so the wheel calls for many large raw gaps, not just a single escape from the cap.

The span bound can also be used by itself on any such very long residue run. If L≥n^0.9 and its last prime is p_n, the average half-gap is (1/2+o(1)) log p_n, by the [short-interval PNT as in Heath-Brown's proof of Huxley's theorem](https://doi.org/10.4153/CJM-1982-095-9). For example use uniform intervals of length p_n^θ for a fixed θ between 7/12 and 0.8, or tile the long run by consecutive such short intervals and bound the final covered excess; intervals reaching below p_n/2 are covered by the ordinary PNT. The wheel therefore implies M ≤ (1/(2μ)+o(1)) log p_n with μ=p/q. This is a diagnostic for a residue run and not a quantitative bound on the last first-failure depth. In particular no lower existence of such long runs is asserted; the archive's short-interval residue-marker test gives a separate asymptotic obstruction when its fixed-period hypotheses hold.
