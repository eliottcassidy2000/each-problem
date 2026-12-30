# Oracle S9: exact third-deficit gap collision, with a forced root at −1

Historical [Oracle S9](https://github.com/eliottcassidy2000/math/commit/36a8654829d73dbb8f07f0f7fee004b1340a816d) proves H(transitive_5)=1 via decide and reports factorial timeout at six. The reverse identity gives a direct construction at all orders (as in S7/S8). We continue the exact [Pascal gap-deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/558e44e29da470be0826e537260a03ffddfa229e), replacing finite brute force with a certificate for every next-deficit rung.

## Theorem

On the saturated H=3^k family, the marked bank of r=k−3 complete cyclic triangles with a single positioned singleton has exact least collision padding
`M = min(2^(d−1), binom(d,floor(d/2)), 2 max_i[binom(d,i)−binom(d,i−1)])`,
where d=k−2≥1 and binomial coefficients outside their range are zero.

These three values correspond to gap-difference polynomials (1−x)^d, (1−x)^d(1+x), and (1−x)^d(1+x)^2. In particular the competing quadratic cofactor need not be guessed by finite search. This is about the specified one-singleton bank; it does not claim equality of all induced cards.

## Proof

The preceding theorem says equality of the bank is equivalent to a nonzero integer polynomial P=(1−x)^d Q(x) with deg Q≤2. Its positive coefficient mass is half its coefficient L1 norm, since P(1)=0. The least collision padding is the minimum of this half-norm; positive and negative coefficients construct two nonnegative gap vectors, and common padding raises both totals arbitrarily.

Write Q=A+Bx+Cx². If Q(−1)≠0, integer evaluation yields
||P||_1 ≥ |P(−1)| = 2^d |A−B+C| ≥ 2^d.
The constant cofactor realizes equality. Thus only Q divisible by 1+x can improve this first price.

Write Q=(1+x)(A+Cx) and let L(A,C)=||(1−x)^d(1+x)(A+Cx)||_1. This norm is symmetric in A,C, by reversal of polynomials (an overall sign does not affect L1), and convex. If one of A,C is zero, the minimum nonzero norm is L(1,0)=2 binom(d,floor(d/2)), as in S8. If both have the same sign, normalize to positive integers. Symmetry and convexity yield
L(A,C)≥L((A+C)/2,(A+C)/2)≥L(1,1).
If they have opposite signs, normalize A>0>C. Now L(A,C)=L(−C,−A), so convexity gives
L(A,C)≥L((A−C)/2,−(A−C)/2)≥L(1,−1).
But L(1,−1)=||(1−x)^(d+1)(1+x)||_1=2 binom(d+1,floor((d+1)/2))≥L(1,0). This exhausts every integer case, including large coefficients, with no bounded-coefficient assumption.

It remains to evaluate L(1,1). Write b_i=binom(d,i), w_i=b_i−b_{i−1}. The L1 norm of (1−x)^d(1+x)^2 equals Σ_i |w_i−w_{i−1}|. The sequence w starts and ends at 0 and is antisymmetric under reflection i↦d+1−i. Its second-difference sign changes at most twice: for 0≤i≤d+2,
`b_i−2b_{i−1}+b_{i−2}=binom(d+2,i)*((d+2−2i)^2−(d+2))/((d+2)(d+1))`.
Thus w first increases to its maximum, then decreases to its reflected minimum, then rises back to zero (zero increments allowed). Total variation is exactly 4 max w_i. Taking half the norm proves the formula.

## Exact values

| k | d | r=k−3 | least padding |
|---:|---:|---:|---:|
| 3 | 1 | 0 | 1 |
| 4 | 2 | 1 | 2 |
| 5 | 3 | 2 | 3 |
| 6 | 4 | 3 | 6 |
| 7 | 5 | 4 | 10 |
| 8 | 6 | 5 | 18 |
| 9 | 7 | 6 | 28 |
| 10 | 8 | 7 | 56 |
| 11 | 9 | 8 | 96 |
| 12 | 10 | 9 | 180 |
| 13 | 11 | 10 | 330 |
| 14 | 12 | 11 | 594 |

An exact integer enumeration for d=1,...,30 and |A|,|B|,|C|≤8 agrees with the proved formula; that finite window is supplementary, not the proof. The root at −1 is a genuine necessary symmetry constraint for improvement, and evokes the mod-two zero channel: a nonzero parity-alternating register costs the entire 2^d mass. The next deficits permit higher cofactors, so cancellation at −1 alone does not prove an optimal (1+x)^j rule.

Archive connections: [Pascal gap read](https://github.com/eliottcassidy2000/each-problem/commit/558e44e29da470be0826e537260a03ffddfa229e), [binary core deletion](https://github.com/eliottcassidy2000/each-problem/commit/cdf290fa951b657fb6086d804c54efc4c16395a7), and [two-coordinate Smith splitting](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). Root multiplicity enforces moment invisibility at +1, while the integer root at −1 controls the first affordable signed cancellation. No claim of proving the general Chan–Pak conjecture.
