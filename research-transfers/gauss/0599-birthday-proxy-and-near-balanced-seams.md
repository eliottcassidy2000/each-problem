# Transfer 599 — birthday proxy crossing and a near-balanced signed bank bound

Source [KPS S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a). The archived correction factor B(g)=1−(1−1/g)^g agrees at n=8,9 but is not a valid general energy formula.

## Exact crossing

Use the proved shell acceptance R(k,g)=A_k(g)/(2g^k). Expanding C(g,c) for c≤3 and c≤4 gives respectively
`R(3,g)=2/3+1/(3g²),   R(4,g)=1/3+2/(3g²).`
For g=2,3, R(3,g)=B(g). For every g≥4, R(3,g)>B(g). Indeed this is equivalent to (1−1/g)^(g−1)>(1+1/g)/3. For g≥11, the left side is greater than 1/e (from log(1+1/(g−1))<1/(g−1)), while the right is at most 4/11<1/e. For g=4,...,10 the exact equivalent inequality 3(g−1)^(g−1)>(g+1)g^(g−2) is directly checked by integer powers; below is a replay. Meanwhile at k≥4,g≥2, the [monotone cut refinement](https://github.com/eliottcassidy2000/each-problem/commit/c7ad7e0a3a2049e26292966307cef006de570a83) implies R(k,g)≤R(4,g)≤1/2<B(g), since (1−1/g)^g≤e^(−1)<1/2. Thus the birthday proxy undercounts degree six for all g≥4 and overcounts every higher live degree. At n=10, k=3,g=4 true numerator is 88, proxy 87.5; k=4,g=2 true 16, proxy 24. Multiplying by respective g! yields total proxy error −12+16=4 in D_10(2), not zero. No new interaction mechanism is required.

```python
assert all(3*(g-1)**(g-1) > (g+1)*g**(g-2) for g in range(4,11))
```

## Genuine collision bound for a near-balanced cut bank

The [signed multi-seam result](https://github.com/eliottcassidy2000/each-problem/commit/dd88dc3f971a4f50a540b6c51ea6e997a3ccd392) and Euler's [growing balanced-seam estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798186217249749) suggest a useful replacement for a birthday heuristic. Suppose M isolated labels, r≤M/4 marked cuts, and every absolute normalized signed row sum is at most ε≤1. Sample the r replacement labels without replacement. Write Q for the expected product of the r row signs (the fixed bridge signs have unit modulus). Then

`|Q| ≤ min(1, [(4e/3)(ε+√(r/M))]^r).`

Proof: in the exact partition-lattice formula, singleton blocks have absolute mass at most εM and every non-singleton at most M. The sum of absolute terms is consequently bounded by
`r! [z^r] exp(M ε z + M∑_(j≥2) z^j/j)`.
Divide by (M)_r. Set z=r/(Mε+√(Mr)), a positive number at most √(r/M)≤1/2. Euler's contemporaneous [sharper calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798186286103289) sets u=Mεz/r and v=z√(M/r), so u+v=1. Since ∑_(j≥2) z^j/j≤z²/(2(1−z))≤z², the full exponent is at most r(u+v²)≤r. The coefficient bound is z^(−r)e^r, while r!≤r^r and (M)_r≥(3M/4)^r. Combining gives the claim. In particular every family with ε=o(1), r=o(M), r→∞ has vanishing conditioned residual. One may replace ε by the actual arithmetic mean of the r absolute normalized row sums: the bound on the exponential majorant then follows by elementary symmetric power means for singleton choices, while the other partition blocks retain the common M bound. Explicitly for s singleton blocks the sum of their products is ≤binom(r,s)(mean row sum)^s; the remaining restricted partitions have the same bound independently of the chosen singleton set.

This extends the exactly balanced growing-seam result; it does not establish the needed balance condition on arbitrary tournament Walsh support banks. The old archived birthday scalar is not the physical collision penalty.

## Archive connections

* [Unique forced indefinite grading](https://github.com/eliottcassidy2000/math/commit/41ac5a38fc47ceeaeacee547d5bdd18a6f563b5b) separates a constrained class from a statement in all dimensions.
* [Pure-blue transpose symmetry](https://github.com/eliottcassidy2000/math/commit/69107ad2b30611916ff0e9b0d0fa39ede635f791) distinguishes retained signs from a scalar symmetry count.
* [Explicit far-peel threshold](https://github.com/eliottcassidy2000/math/commit/251c81e4da639c9b14495647964d46e413394618) similarly replaces a vague asymptotic with a stated regime where the bound applies.