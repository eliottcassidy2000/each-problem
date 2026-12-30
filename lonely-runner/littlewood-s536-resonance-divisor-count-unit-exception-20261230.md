# Transfer 1740 (S536): exact full-support residue count, exception to parity vacuity, and a one-runner reduction

Source [S536 n18 channel caveat](https://github.com/eliottcassidy2000/math/commit/11d61ff0fdb7cdded41f142693bcf9926cbaa513) imports [S534o’s parity-vacuity argument](https://github.com/eliottcassidy2000/math/blob/11d61ff0fdb7cdded41f142693bcf9926cbaa513/07-reflections/lrc-n18-proof-attempt-parity-vacuity-prime-power-s534o.md). Its computational statement is close to right, but the literal universal claim is false: there is an exact exceptional family, and it has a smaller arithmetic problem. We count **unweighted full-support resonances**, not a signed inside-debt sum, which may cancel even when its support is nonempty.

## 1. Divisor-marked count for every modulus

For positive integers v_1,…,v_k and M≥2, let

`Z_M(v)=#{(c_1,…,c_k)∈{1,…,M−1}^k: Σ c_i v_i=0 mod M}.`

Set z_d=# of speeds divisible by d, for every d|M. Then the exact integer formula is

`Z_M(v)=(1/M) Σ_{d|M} φ(d)(M−1)^{z_d}(−1)^{k−z_d}.`

Proof: apply the additive root-of-unity filter on Z/M. For a character of order d, the single-variable sum over nonzero c is M−1 if d divides v_i, and −1 otherwise (subtract the c=0 term from the full geometric sum). Multiply, then group the φ(d) characters of exact order d. This keeps the full divisor board and does not require independence of coefficient phases. The formula also works for composite M with several distinct prime factors. At M=2 it reduces to parity of the number of odd speeds, as expected.

For M=9,k=17, write a=z_3,b=z_9. Then

`9 Z_9=8^17 + 2(−1)^(17−a)8^a + 6(−1)^(17−b)8^b.`

This is an exact marked count independent of the representatives of each gcd class.

## 2. Complete vanishing classification for M≥3

Call a speed a unit if gcd(v_i,M)=1. A unit contributes any nonzero residue as c_i varies; a nonunit can contribute zero (take c_i=M/gcd(v_i,M) when v_i not divisible by M, or any c_i when divisible). Then:

* If there are no units, take each nonunit contribution zero.
* If there are at least two units, their two nonzero terms can sum to any specified residue for M≥3. Fix arbitrary nonzero coefficients for the other units and choose zero contributions for all nonunits. The two units cancel the resulting sum.
* If there is exactly one unit u and a nonunit v_j not divisible by M, choose c_j=1 and let the unit cancel its nonzero residue, with all other nonunits zero.
* If there is exactly one unit and every other speed is divisible by M, no solution exists, because the one unit term cannot be zero.

Thus Z_M=0 **iff exactly one speed is a unit and all others are multiples of M** (including the one-speed case). This is valid for every M≥3, not merely prime powers. In particular for M=9 the primitive family

`{1,9,18,27,…,144}`

has seventeen speeds and no full-support resonance. It is a counterexample to the archive’s universal "vacuous for every primitive set" claim, although generic samples almost never see this sparse family. The computed firing rates in the source remain consistent with the exact characterization. All other speed configurations have nonempty support. This does **not** prove that the signed full-support contribution is nonzero; the coefficients may carry canceling signs and valuation weights.

## 3. The exceptional family is an exact one-runner quotient

Suppose the speeds are u, M w_1,…,M w_(k−1), gcd(u,M)=1. For h≤(M−1)/(2M), the full speed set has a safe time at threshold h **iff** the reduced speeds w_i alone have one at that same h. Necessity: scale the full time by M. Sufficiency: let τ be safe for all w_i. Test the M points t_j=(τ+j)/M for j=0,…,M−1. The M-multiple speed distances remain fixed. The distinguished runner positions u t_j form exactly a translate of the M-point equispaced grid, as u is a unit. One grid point is within 1/(2M) of 1/2, hence its nearest-integer distance is at least (M−1)/(2M)≥h. Select that j. This is the exact source-layer projection; it needs no independence assumption.

In particular at n=18,M=9 the exceptional resonance-free family reduces to a sixteen-moving-runner threshold 1/18 problem, rather than a pure parity miracle. The reduced threshold is weaker than the standard sixteen-mover conjecture threshold 1/17; this note does not claim that the reduced problem is solved. The special case of a single reduced speed connects to the [exact two-runner resonance trapezoid](https://github.com/eliottcassidy2000/each-problem/commit/2fa9989c0788f8d4eed522aad10a44820a1ef2d7).

The step down a prime-power rung is not just a unit-group histogram. [Reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) suggest retaining the owner of the only unit and the actual divisor counts. This correction removes an overgeneralization and gives an exact modular support theorem; unrestricted n18 LRC remains open.
