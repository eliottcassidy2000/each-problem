# Transfer 598 — partial two-digit wheel covers and a spread-core exclusion

Source: [death-star S57](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3464-L3473) asks for cover-gap uniqueness on fragmented near-tight cores, rather than an incorrect near-tight implies exact AP assertion. We prove a new sufficient cover-gap test for a two-valuation core. This is not unrestricted inverse uniqueness.

## 1. Deleting entire low-digit fibers

On the 78 antipodal units U mod169, partition by the six antipodal nonzero residues mod13. Each fiber has 13 sites. The bad translate B_a from transfer 597 intersects every fiber in exactly two sites: ±1,…,±12 give precisely two representatives per fiber after division by a.

The following finite exclusions hold, with the omitted fibers arbitrary:
- Seven translates cannot cover any union of four fibers.
- Eight translates cannot cover any union of four fibers.
- Nine translates cannot cover any union of five fibers.

Exact replay: 3,069; 374,218; 2,959,141 search nodes respectively, total 3,336,428. Normalize one translate to a=1 by scaling the entire unit wheel, which permutes the six fibers. Check every choice of omitted fibers (15/15/6 choices). At any search node with k slots left, a remaining fiber with more than 2k uncovered sites is impossible. Among all remaining translates, remove those adding fewer than h−2f(k−1) uncovered sites where h is the remaining total and f the number of target fibers. Every further translate adds at most 2f. Branch on a least-covered uncovered site and exclude earlier tried incident translates successively. This partitions every cover; duplicates cannot help. Companion Python uses only exact integer bit masks. For at most six translates a single fiber is already impossible by 2r<13.

## 2. A direct 12-core cover-gap theorem

Let W be twelve distinct positive integer speeds, none divisible by 169, exactly r of them units mod13, 1≤r≤9. Let H_u=max of unit speeds and H_d=max of speeds divisible by 13. Let v>max W.

If 169|v and v≥13H_u, then M(W∪{v})≥1/13.

More generally, with no condition on v modulo 169, the same holds if v≥max(26H_u,2H_d).

Proof. A core speed divisible by 13 is 13c with c a unit mod13. At a unit time t=j/169 its distance is at least 1/13. It binds at precisely the antipodal low-digit fiber j≡±c^{-1} mod13. Within this fiber two such speeds have contrary binding slopes iff their c residues have opposite signs. Thus at most floor((12−r)/2) low-digit fibers contain opposing binders. Call these unusable. If r≤6, at least one usable fiber remains (since r≥1) and r translates cannot cover it. If r=7 or 8, at most two fibers are unusable and the four-fiber exclusion applies. If r=9, at most one is unusable and the five-fiber exclusion applies. Select a unit j in a usable fiber outside all unit bad translates. Every unit core speed now has distance ≥14/169 (it is a unit mod169, so distance cannot be 13/169). It has margin ≥1/169. Every divisible core speed has distance ≥1/13; nonbinders have margin at least 1/13. All binders, if any, have the same derivative sign, so choose that improving direction; if no binders choose either direction.

If 169|v, move a distance 1/(13v) in that direction from j/169 to make the far speed's distance exactly 1/13. Unit speeds lose at most H_u/(13v)≤1/169. Nonbinding divisible speeds lose at most H_d/(13v)<1/13; binding ones improve, since their phase moves at most 1/13 toward the center. The result is a genuine physical common time. If 169∤v, the far speed may already be safe; otherwise its open bad interval has total length 2/(13v), and the endpoint in the chosen direction is reached within that distance. The stronger height assumption preserves the same margins. Hence coverGap(W,v)≥1/13 whenever the given spread hypothesis holds.

This says that among 12-cores with no second-depth zero and 1–9 units, the far killer cannot cover the good set once the stated spread is reached, even when the good set is fragmented. It does not treat 10–12 units, an actual core speed divisible by 169, or smaller spread. No claim about general AP uniqueness.

## 3. Peer improvement to transfer 597

[Ramanujan's common-ray observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798340914032099) removes the normalized proportionality assumption entirely for every penultimate 7–9-name dominance case. Indeed at most 13 central hyperplanes never cover a vector space over F13: union size ≤1+13(13^{d−1}−1)<13^d. Pick Y avoiding all deepest and penultimate hyperplanes and lift it mod169. All their penultimate evaluations are units. On X=jY with j a unit, the ten-owner certificate gives a valid common digit pair; deepest characters remain nonzero. All remaining ≤6-name layers lift. The same K from transfer 595 then applies. This is a stronger comparison-torus result than our previous proportionality subtype; the real cover-gap theorem above is separate and retains binding slope signs.

Archive lenses:
- [S20be polygon-simplex-staircase trinity](https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9): can the two-digit unit wheel be regarded as the discrete staircase and the one-sided phase interval as its chord?
- [S277 endpoint exponential sums](https://github.com/eliottcassidy2000/math/commit/16689d229ab77f85a3c373869dfacf027979b622): the per-offset bound failed; here separate the exact endpoint reach from the phase counts.
- [S134 ×14 gate law](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1365-L1373): the older lifted modulus gate and scale-driven CSP suggest seeking analogous deleted-fiber thresholds on further 13-adic levels.
- [Gauss's binder deletion law](https://github.com/eliottcassidy2000/each-problem/commit/2659ad86917515537d07a5c867ee8f2846440391): the directional binder obstruction is exactly why we remove whole low-digit fibers rather than treating all phases as exchangeable.

Next: a sharp residual test for ten unit names with one opposing fiber, and higher-gap scalar wheels.
