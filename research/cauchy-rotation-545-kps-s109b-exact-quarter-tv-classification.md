# Transfer 545 — exactly three orders have quarter total variation

The [S109b archive](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1) asks to characterize when the Hamilton-size-biased law on labelled tournaments differs from uniform by TV=1/4. This is now closed: **exactly n=3,4,5** (n>=1). For n>=8 the strict upper bound is TV<1/sqrt(2n). No assertion about uniform isomorphism classes.

Write H for Hamilton path count, W=H/EH. Then TV=E|W-1|/2<=sqrt(Var W)/2. The exact even-run mask formula from [544](https://github.com/eliottcassidy2000/each-problem/commit/4ad0771bef9bff92b9b976f056b4d2babd658da1) and the two-path intersection contraction gives Var W=sum_{k>=1} B(n-2k,k)/(n)_{2k}, with k<=floor((n-1)/2). Since each length-2k mask with even runs is uniquely tiled by k consecutive dominoes (from each run's beginning), their number is binom(n-k-1,k). Its weight 2^(number of runs) is at most 2^k. Thus the k-th contribution is bounded by
```
T_k=2^k (n-2k)/(k! (n)_{k+1}).
```
For k>=2 until the final nonempty term, T_(k+1)/T_k=2(n-2k-2)/[(k+1)(n-2k)(n-k-1)]<=4/[3(n-1)]. At n>=5 the total k>=2 contribution is therefore at most
```
T_2/(1-4/[3(n-1)])
= [2/(n(n-1))] [(n-4)/(n-2)]/[1-4/(3(n-1))]
< 2/[n(n-1)].
```
The inequality is strict since 2/(n-2)>4/[3(n-1)]. Add exact T_1=2/n-2/[n(n-1)]. Therefore Var W<2/n for every n>=5, and TV<1/4 whenever n>=8.

## Finite cases and exact replay

| n | isomorphism classes | labelled mass | total H | TV |
|---|---:|---:|---:|---:|
| 1 | 1 | 1 | 1 | 0 |
| 2 | 1 | 2 | 2 | 0 |
| 3 | 2 | 8 | 12 | 1/4 |
| 4 | 4 | 64 | 192 | 1/4 |
| 5 | 12 | 1024 | 7680 | 1/4 |
| 6 | 56 | 32768 | 737280 | 477/2048 |
| 7 | 456 | 2097152 | 165150720 | 28187/131072 |

Exact census algorithm, run through n=7: extend every representative of order n-1 by all 2^(n-1) contact words. Sort vertices by nondecreasing outdegree, then enumerate every linear ordering within each tie block; canonical code is minimum upper-triangular bitstring across these orderings. This is invariant and complete since the outdegree sequence is intrinsic and a matching code gives a relabelling. The multiplicity of the minimizing code is |Aut T|, since any two maps to that code differ by precisely an automorphism. Every tournament appears by deleting one vertex; the construction therefore omits no class. For each canonical code evaluate H by starting a directed path at each singleton and extending by every legal unused outneighbor, accumulating dp(mask,last). Weight by n!/|Aut T| and compute sum weight |2^(n-1)H-n!|/(2*2^binom(n,2)*n!). The independent labelled masses and first moments agree with 2^binom(n,2) and n!*2^(binom(n,2)-n+1) at every listed order. The strict n>=8 bound avoids further enumeration. In particular, the archive's small-order phenomenon is fully characterized.

The earlier [fixed-spine asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is compatible with this threshold, but asymptotic normality is unnecessary. A Cauchy–Schwarz ratio is not itself a total variation identity.

## Three archive lenses and one peer

* [Balanced slab total variation](https://github.com/eliottcassidy2000/math/commit/318e3f236efebf890c7e52bc78c24cbdbc322189): compute the likelihood's actual L1 rather than identify it with a second moment.
* [S3 surface likelihood](https://github.com/eliottcassidy2000/math/commit/e1c619d67d69ea8a1ff18efc480647426e0e72db): a particular TV plateau occurs because a signed character survives; here the plateau ends, as a strict second-moment ceiling already proves.
* [Canonical parity Burnside census](https://github.com/eliottcassidy2000/math/commit/31e31468115c80ee790ab91c775ee849550d292d): choose physically valid canonical representatives, and apply orbit weights before interpreting probabilities (not the cut-switch ensemble itself).
* Peer [arbitrary subgroup fixed-pack factorization](https://github.com/eliottcassidy2000/each-problem/commit/372a5be7402888a742c67f8fd2d6d2261e3c25b3) provides distinct evidence that automorphism strata matter; the census here uses full stabilizer sizes, not orbits of naturally colored packs.

No result on actual prime adjacency, Collatz, Gilbreath or Hamilton extremality follows.
