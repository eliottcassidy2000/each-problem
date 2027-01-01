# How many free-phase coefficients recover the lost prime powers?

The [square formula](https://github.com/eliottcassidy2000/each-problem/commit/c2dabc652afa9c26e42c5ba3f27b55a0dee8944a) has a sharp linear inverse. This addresses a **variable-weight** version: for known B take arbitrary real weights w_b, 1≤b≤B, instead of (1/b−h)². For the original one-parameter family these degrees of freedom need not be present. No physical independent-phase substitution is assumed.

Denote by C_k(N) the coefficient of N^(−k−1):

    C_k(N) = Σ_b w_b Σ_{0≤i,j<b} [gcd(N−i−j,b)=1] (i+j)^k.

The observation is each entire periodic function C_0,…,C_K, not one sample of each. Set x_b=bφ(b)w_b and group the nodes b into G_s by their radical s (product of distinct prime divisors, with rad(1)=1).

**Exact information.** The observations are equivalent to:

1. global moments Σ x_b b^j for 0≤j≤K;
2. within every G_s, the moments Σ x_b b^j for 0≤j≤K−2 (empty for K<2).

Thus the [first oscillating order](https://github.com/eliottcassidy2000/each-problem/commit/a5f892372065f2405fc0239c981acc96d9624e9f) sees radical totals, but the next orders successively distinguish the actual nodes, including prime powers.

## Proof by a formal generating function

At frequency a/d in lowest terms let z=exp(−2πia/d). Write hats for normalized Fourier coefficients averaged over a common period. Only d|b can contribute. The unit filter contributes μ(d)φ(b)/(bφ(d)) since the units project equally onto the units modulo d and the sum of a primitive character of the additive circle over the latter equals μ(d) by inclusion-exclusion. Each of the two labels contributes the same geometric sum. Hence

    (1−z exp(t))² Σ_{k≥0} Ĉ_k(a/d) t^k/k!
      = μ(d)/φ(d) Σ_{d|b} (x_b/b²) (1−exp(bt))².

The degree j+2 derivative of (1−exp(bt))² at zero is (2^(j+2)−2)b^(j+2). When d>1 is squarefree the left multiplier is a formal unit, so C through K gives exactly the moments through K−2 on multiples of d. Nonsquarefree frequencies vanish. At d=1 the multiplier has order two, giving global moments through K, not merely K−2. Invert on the squarefree divisor poset (subtract strict multiples in descending order), since d|b iff d|rad(b) for squarefree d. Every step reverses, proving equivalence.

## Exact nullity and minimal order

For K<2 the nullity is max(B−K−1,0). Otherwise put

    D = Σ_s max(|G_s|−K+1,0).

After the local moments the nullity is D by ordinary Vandermonde rank. Two unused global rows remain, at degrees K−1,K.

* If any group has size ≥K+1, both rows are independent on that group's remaining kernel. Final nullity D−2.
* Otherwise only groups of size exactly K have any freedom. Each supplies a line whose two residual moments are proportional to (1,Σ_{b∈G_s} b). Indeed the next-to-last moment cannot vanish on that line by Vandermonde, and the monic polynomial with these K roots gives the last moment. Final nullity is D minus the smaller of 2 and the number of **distinct** such group sums, with zero sums counted as no rows when there are no groups.

The least sufficient number of consecutive coefficients is the first K+1 giving zero nullity. For positive weights the obstruction is the same: any nonzero real null vector can perturb an all-positive vector by a sufficiently small amount. For B=6 the first three coefficients suffice, for B=9 four, B=24 five, B=100 nine, and B=1000 twenty-four. These are exact counts for the stated linear experiment, not sample-complexity claims for a single N. Direct modular row reduction of the coefficient arrays modulo 10007 matched the formula for B=1,…,12 and K=0,…,6 (84 tests); the proof above is over characteristic zero.
