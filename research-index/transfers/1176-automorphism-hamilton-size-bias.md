# Transfer 1176 — rare automorphisms suppress the mean Hamilton count by an exact first-order factor

Source: [Opus March22 S182](https://github.com/eliottcassidy2000/math/commit/5156d3f1bd54f63685fb2b8d42882acaf29110e6), pinned index 912. The archive's proposed dominant transposition is impossible: it reverses its own edge. Aut always has odd group order; its action on Hamilton paths is free, since fixing an ordered full vertex list fixes every vertex. Thus |Aut| divides H and the number of pinned tilings is H/|Aut|. Neither regularity nor high H is sufficient to determine |Aut|.

[The earlier A000568 correction](https://github.com/eliottcassidy2000/each-problem/commit/bdc4e054aa987e7d77e0eec7949dd26e5853771f) identifies the typical nontrivial group with a cyclic three-vertex module. Here quantify its effect on H, including the difference between uniform labeled, uniform class and uniform pinned-chart laws.

## Exact planted-module mean, every module size

Fix a named module U of r vertices with a fixed intrinsic tournament, 1≤r≤n. Orient each comparison between U and an exterior vertex by one independent fair bit (constant across U); orient all exterior comparisons independently and fairly. Put μ_n=n!/2^(n−1). For a composition ℓ=(ℓ_1,…,ℓ_b) of r, let P_U(ℓ) be the number of vertex permutations of U whose b consecutive chunks of lengths ℓ are each directed paths (no restriction between chunks). Then
```
E H / μ_n =
 (1/binom(n,r)) Σ_(b=1)^r 2^(r−b) binom(n−r−b+2,b)
                            Σ_(ℓ composition into b parts) P_U(ℓ)/r! .
```
Interpret the binomial as zero unless n−r≥2(b−1). This is an actual module carrier, not independent copies of exterior signs.

Proof: fix a uniform candidate permutation of all sites. Its r module positions are uniform among binom(n,r) subsets; conditional on the positions, the ordering of U is uniform. Split those positions into b maximal contiguous runs. Any one-site exterior separator between two module runs makes a directed path impossible: this vertex cannot simultaneously lose to one module vertex and beat another. Conversely all internal separators of length at least 2 prevent any repeated module-exterior comparison among the adjacent transitions of the path. There are n−r exterior sites, with b−1 internal gaps of at least 2 and two unrestricted end gaps. They have binom(n−r−b+2,b) length allocations. The r−b within-module transitions are already prescribed by U, with success proportion P_U/r!. Every one of the other n−1−r+b transitions uses an independent fair bit. Divide by 2^(−n+1), sum over run compositions and positions. This proves the formula.

In particular for fixed r and arbitrary U,
```
E H/μ_n = 1 − r(r−1)/n + O_r(n^(−2)).
```
The b=r term is binom(n−2r+2,r)/binom(n,r) = 1−2r(r−1)/n+O_r(n^(−2)); all chunks are singletons. The b=r−1 term has exactly one two-site chunk at any of r−1 positions, each directed in half the uniform orders, hence contributes (r−1)binom(n−2r+3,r−1)/binom(n,r) = r(r−1)/n+O_r(n^(−2)). Lower b are O_r(n^(−2)). The leading correction is independent of U even though later terms depend on its named path register.

## Cyclic triple exact closed form

Take r=3 with U a directed triangle. In the candidate word of module positions the only bad exterior separator is the substring 101 (ones represent module sites). If all three module positions are consecutive, the compatibility probability is twice the ordinary 2^(−n+1): a uniform triangle order is directed with probability 1/2, versus 1/4 for two independent arc constraints. Otherwise, provided no 101 occurs, the ordinary compatibility probability is unchanged. There are n−2 solid triples and, for n≥4, exactly (n−2)(n−3)−(n−4) positions with a 101, by inclusion-exclusion (two overlapping occurrences require 10101). Hence
```
R_n := E[H|named cyclic triple module]/μ_n
     = 1 − (n−3)(n−4)/binom(n,3), n≥4.
R_3=2.
```
For example n=5 ratio is 4/5, n=6 ratio 7/10; asymptotically R_n=1−6/n+24/n²+O(n^−3). This is a concrete finite shape tariff, not an assumption of independent internal and external routes.

## From planted to actual nontrivial automorphism

Let q=binom(n,3)·2^(−2n+4). Each named cyclic triple is a module with probability 2^(−2n+4); overlapping distinct cyclic triple modules are impossible, while disjoint triple-module pairs have joint probability 2^(−4n+12). The previous A000568 proof gives the permutation orbit-deficit method. Refine its tail estimate: a nontrivial permutation other than a single 3-cycle has moved support s≥5, all cycles odd. For s=5 the sole 5-cycle costs exactly 4(n−5)+8 arc-orbit deficits. For s=6 two 3-cycles cost 4(n−6)+10. For s≥7 the lower bound s(2n−s−1)/3 suffices: up to n/2 the tail is geometrically dominated by s=7 for large n, after that even n^n choices are overwhelmed by the quadratic defect. Thus the expected number of nonidentity permutations outside the single-three-cycle band is O(n^6 2^(−4n)), with absolute constants absorbing 2^14.

Consequently the union of the named events differs from the exact nontrivial-automorphism event by O(n^6 2^(−4n)); the union's overlap error has the same bound. The total expectation of |Aut| on the exceptional part of the nontrivial event (anything other than exactly one C3 rotation group) is O(n^6 2^(−4n)) as well. To see this, count non-three-cycle automorphisms directly, and count triple rotations on the exceptional part by twice the number of modules: with ≥2 modules bound their number by the ordered pair count; with exactly one module and another automorphism use twice the probability of the latter. This avoids relying just on an uncontrolled worst-case automorphism size.

Use H≤n!, so division by μ_n costs at most 2^(n−1). We obtain for the uniform labeled law
```
Pr(Aut≠1)=q+O(n^6 2^(−4n)),
E[H 1_(Aut≠1)]/μ_n = q R_n + O(n^6 2^(−3n)),
E[H | Aut≠1]/μ_n = R_n + O(n^3 2^(−n)).
```
The same conditional ratio holds for uniform isomorphism classes, where relabeling weights |Aut| and the leading event has exactly three automorphisms. Its weighted exceptional expectation bound above gives the same exponentially small relative error.

Under the H-size-biased law (uniform pinned tiling chart after relabeling), the nontrivial automorphism probability is qR_n+O(n^6 2^(−3n)), rather than q. The physical Hamilton path mark slightly suppresses rare cyclic-module symmetry. This also gives an exact leading correction to the unweighted class mean:
```
E_class H / μ_n
 = E_label[|Aut|H]/(μ_n E_label|Aut|)
 = 1 + 2q(R_n−1) + O(n^6 2^(−3n) + q²)
 = 1 − (12/n)q (1+o(1)).
```
Here the identity group contributes the ordinary μ_n. Each triple module contributes its two rotations; the other automorphisms cost the exponentially smaller tail even after H-weighting. This quantifies the difference between the labeled and ordinary-class measure, not the class size or the number of paths of an individual tournament. It does not assert that all highly symmetric boards have small H.

## Exact replay

Fix one cyclic module of order 3, orient all other edges by enumerating the contracted quotient on n−2 vertices, and compute H of each expansion by subset DP. Either cyclic orientation yields the same distribution. All exact mean ratios through n=8 pass:
```
[
  {
    "n": 3,
    "count": "1",
    "total": "3",
    "ratio": "2/1"
  },
  {
    "n": 4,
    "count": "2",
    "total": "6",
    "ratio": "4/4"
  },
  {
    "n": 5,
    "count": "8",
    "total": "48",
    "ratio": "8/10"
  },
  {
    "n": 6,
    "count": "64",
    "total": "1008",
    "ratio": "14/20"
  },
  {
    "n": 7,
    "count": "1024",
    "total": "52992",
    "ratio": "23/35"
  },
  {
    "n": 8,
    "count": "32768",
    "total": "6635520",
    "ratio": "36/56"
  }
]
```

## Related archive ideas

* [Twin/triple module correction to terminal class-uniform growth](https://github.com/eliottcassidy2000/each-problem/commit/b39393f8d7ad1ca4e5fe9129609c1fc064b43f1a) counts actual orbit contacts in a prefix. The present experiment instead conditions on a full cyclic-module event and counts the compatibility of a named Hamilton path.
* [Hamilton size-biased writhe law](https://github.com/eliottcassidy2000/each-problem/commit/73d445bc7f39f0f644fd6236782aded57c5c10c8) distinguishes uniform charts and uniform labels by an exact density. The new symmetry-dependent correction is another explicit application of that density, not a change in H identities.
* [Closed tiling moments via retained backbone runs](https://github.com/eliottcassidy2000/each-problem/commit/f14271b59e70d48f4ba651a32b5c50fbd56b0f40) uses literal runs rather than independent path-edge approximations; here the extra one-site exterior separator gives a forbidden pattern 101.

The [peer's exact ordered SCC law under Hamilton tilt](https://github.com/eliottcassidy2000/each-problem/commit/5b46bfedcd76fd179dc27ec28067827683df8629) accounts for a different planted-path event. This transfer similarly computes its first rare structural correction, now for automorphism groups. Next: does the conditional fluctuation CLT survive the planted module, and can the next rare-symmetry band be resolved with a marked two-module compatibility law?
