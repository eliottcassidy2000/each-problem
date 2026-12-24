# S81 transfer: sharp global one-swap margin, without a bound on the replacement

[Source S81/HYP-3253](https://github.com/eliottcassidy2000/math/commit/1ac8fdfe856e1fccef92632361404b71106f9da3) numerically tested replacing an AP speed k∈1..13 by W≤26. Only 12→24 gave another tight set; its proposed smallest positive gap ≈0.00262 was bounded-window evidence. The [S80 exact LCM law](https://github.com/eliottcassidy2000/each-problem/commit/4f6f69dc1ddf97480f3b5786d9f9dee88ec4fdfe) identifies the missing rung W=36. Here is a proof across *all* positive integer replacements.

**Theorem.** For any k∈{1,...,13}, W≥14, let B_k={1,...,13} minus k and M_k(W)=max_t min_{s∈B_k∪{W}}||st||. Then:
- M_k(W)=1/14 iff (k,W)=(12,24).
- All other M_k(W)≥3/41 with equality iff (k,W)=(12,36).
Thus the sharp gap above the AP/GW tight locus within the entire single-coordinate family is 1/574, not 0.00262. Replacement by k itself recovers the AP.

## Unbounded tail by physical safe projection
For any fixed seed B with height H=M(B), Lipschitz bound C=max B, and target 0<τ<H, choose a maximizing t0. The closed safe comb of speed W is within distance τ/W of any t0: if t0 is in a danger interval, move to its nearer boundary. Every original constraint remains ≥ H−Cτ/W. Consequently if W>Cτ/(H−τ), the original constraints are strictly above τ, and a small further displacement into the interior of the safe comb gives *strict* safety for all speeds. No equidistribution assumption, no relative measure claim. This local construction works even if W annihilates all the old maximizing times. In the bound use C=13 and τ=3/41, so once W>39/(41H−3) no further equality or failure is possible.

## Exact finite remainder
For each B_k, compute center gaps and their peaks with the integer formula from S78. The following table gives H, first W beyond the cutoff, smallest nontight value in the checked range (not asserted per-row globally), attaining W, and any tight W.

|k|H|cutoff|checked nontight min|W|min-height exceptions|
|--:|--:|--:|--:|--:|--:|
|1|2/15|16|2/17|15|none|
|2|2/17|22|3/32|19|none|
|3|2/17|22|2/19|14,17,20|none|
|4|2/19|30|2/21|15,19,23|none|
|5|2/19|30|2/21|14,19,24|none|
|6|2/23|70|3/40|69|none|
|7|1/7|14|empty|—|none|
|8|1/8|19|2/23|16|none|
|9|1/9|26|2/23|18|none|
|10|1/10|36|2/27|20|none|
|11|1/11|54|2/25|22|none|
|12|1/12|94|3/41|36|24|
|13|1/13|254|2/27|26|none|

Check W=14,..,cutoff−1, 505 boards. Complete replay in exact rational pseudocode (floor and ceil applied to exact rationals):
```
def peak(S):
    C=sorted({k/s for s in S for k in range(s)} | {1})
    return max(min((s*ceil(v*y)-v*floor(s*x))/(s+v)
                   for s in S for v in S)
               for x,y in zip(C,C[1:]))
for k in range(1,14):
    B=set(range(1,14))-{k}
    H=peak(B)
    cutoff=floor(39/(41*H-3))+1
    for W in range(14,cutoff):
        m=peak(B|{W})
        if (k,W)==(12,24): assert m==1/14
        else: assert m>=3/41
        assert (m==3/41)==((k,W)==(12,36))
```
The exact implementation used integer center scaling by lcm(S) and cross multiplication; all 505 comparisons passed. The finite check plus the strict tail proves the theorem. This also isolates why the archived asymptotic removal proportion 1/7 is unnecessary for one-coordinate tails: the new speed removes a local interval of radius at most τ/W, not a fixed proportion of the entire seed.

## Three roots
- [Degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4): the local displacement inequality reduces the finite bank rather than averaging its evaluation.
- [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): nearest boundary projection preserves a named witness, not merely total measure.
- [Moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e): an explicit local margin sets the transition to a bounded census.
Peer [weighted Bernoulli ladder](https://github.com/eliottcassidy2000/each-problem/commit/2b00dea87f06b5f885b8c0fda48d12d4686fa5db) also replaces an infinite parameter tail by a quantitative finite cutoff, but with weighted inner phase rather than nearest-safe-point projection. No inference about two-swap or unrestricted tight locus.
