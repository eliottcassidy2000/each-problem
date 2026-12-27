# Pass 1001 — sharp order of the Hamilton variance left after revealing every score

Source [Opus S103](https://github.com/eliottcassidy2000/math/commit/61d3ab0abdfc32b077916ef493f122dd9818f3f8), index737/raw738. The archive retracts the universal shadow claim and gives finite optimal score OCR at n≤7. Its inference “n times residual grows on three rungs, therefore not O(1/n)” is invalid. The previous [quadratic score-shadow transfer](https://github.com/eliottcassidy2000/each-problem/commit/71a31ff41c5ff3493c280eb63835174480ca2eef) establishes an O(n^-2) upper bound on the conditional residual fraction, and exact n8 fraction 0.03912791909930422 (labeled uniform optimal full-score OCR 96.0872080900696%). The following proves the matching order LOWER bound, even when every labeled score is available.

## Theorem: the rate is exactly Theta(n^-2)

Let X be a uniformly labeled n-tournament, H its directed Hamilton path count, d its entire named score vector, μ=E H=n!/2^(n−1), and Z=H/μ−1. Then

   E Var(H|d)/Var H = Theta(n^-2).

More precisely the liminf after multiplying by n² is at least 2/3. The upper bound is the quadratic estimator of pass999. This lower bound applies to **any** measurable score-only predictor (not just the quadratic score or a fixed-degree polynomial), because the following witness has zero conditional expectation identically.

## A local score-null test with exact Hamilton covariance

Use skew signs S_ab=±1, S_ba=−S_ab. For three distinct marked sites u,v,w write x=S_uv, y=S_vw, z=S_wu, and define f=(x+y+z+xyz)/4. This equals +1 on one cyclic triangle, −1 on its reversal, and 0 on all six transitive triples. If all arcs other than these three are known and the full score vector is known, the internal score of each of the three vertices is fixed. Either the internal tournament is noncyclic (f=0) or the two opposite cyclic orientations are equally likely (f has mean zero). Thus f is exactly invisible to the conditional expectation on scores, even multiplied by any function of the exterior edges.

Choose three further distinct sites a,b,c outside the triangle, with {b,c} unordered. Set the score-null test
  g_(u,v,w;a,b,c) = −f · S_ua S_vb S_vc.
Its squared norm is E f²=1/4. Its four Fourier characters have supports:

* x term: connected four-edge fork, center v of degree 3 and adjacent degree-two u;
* y term: three-edge star centered v plus the disjoint edge u−a;
* z term: exactly two vertex-disjoint wedges w→u→a and b→v→c;
* xyz term: contains the triangle, plus the three outside edges.

The [exact Hamilton even-path forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) kills every support except the third (the fork and star branch, the last contains a cycle). On the third, the coefficient of the product of the two directed path characters is 4/(n)_4. With our convention S_wu S_ua · S_bv S_vc = −z S_ua S_vb S_vc, so the third character in g has the same sign. Its coefficient is 1/4 of this character. By Walsh orthogonality
  E[Z g]=1/(n)_4
EXACTLY, including all higher-degree terms of H. In particular the cubic term in f does not introduce contamination from length-six Hamilton forests. No conditional limit theorem or assertion that the four-path chaos is independent of all scores is necessary.

## A large bank with controlled overlaps

Partition 3m labeled sites into three disjoint m-sets A_i,B_j,C_k, where m=floor(n/3), and take the m² triples {A_i,B_j,C_(i+j mod m)}. They are edge-disjoint since any two named sites from different parts determine the third. Any leftover sites are allowed as exterior sites. For each triple choose the ordered u,v (six choices, w remaining), then a and unordered {b,c} outside the triple, all distinct. Let G be the sum of all resulting tests. There are

  M = 6 m² (n−3) binom(n−4,2) ~ n^5/3

such tests; E[G|d]=0 by linearity, and E[ZG]=M/(n)_4.

The norm cost is surprisingly small: ||G||₂²≤M/4, the cost if the terms were orthogonal. Here is a literal Fourier support proof, with all coefficients of magnitude 1/4.

For the four-edge fork term, the unique edge joining the two internal vertices of degrees 2 and 3 is u−v. Since our triangle bank is edge-disjoint, that edge identifies its unique triangle. Then u,v,w, a and unordered {b,c} are recovered from the support. Thus fork supports have multiplicity one.

For the two-wedge term, the two centers u,v are identifiable. Their common edge u−v belongs to the source triangle, hence fixes that triangle uniquely. Its third vertex w lies on one of the wedges and identifies its center u, so again the source is unique. (If the third vertex is absent there is no such term.)

For the star+isolated edge term, the star center v is fixed. The triangle must contain v and one of the two endpoints of the isolated edge, u or a. There is at most one triangle for either choice, since the bank is edge-disjoint. If both choices occur, the associated signed characters are opposite: both give the product of the three outward star signs at v and S_ua on the isolated edge, except the second replaces S_ua by S_au=−S_ua. They cancel. Hence star+edge supports contribute **no more** squared mass than the sum of individual masses. In particular there is no untracked coherent growth.

Finally a six-edge term contains the source triangle plus three exterior edges consisting of a disjoint edge and a wedge. Any second source triangle would have to be edge-disjoint from the first, thus lie entirely in the exterior edge set, which is triangle-free. Its support therefore identifies the source triangle, then the exterior monomial and roles. This also has multiplicity one. The three four-edge support shapes are different, and no degree-six support overlaps a degree-four one. Combining all four terms proves ||G||₂²≤4M/16=M/4.

Apply Cauchy-Schwarz after the full score projection:
  E Var(Z|d) ≥ (E[ZG])² / E[G²] ≥ 4M/(n)_4².
Since Var Z=2/n+O(n^-2) by the earlier uniform Walsh-tail theorem, this gives
  liminf n² E Var(H|d)/Var H ≥ (4/3)/2 = 2/3.
Together with the O(n^-2) upper bound, this settles the rate in the uniform labeled model. The leading constant and conditional limit law are still open. Conditioning on sorted scores gives the same expected variance for H, since H is invariant under labels and the labeled score conditionals are transported by permutations.

## Exact independent controls

Constructed the Fourier dictionary above from signed arc names (using integer numerator 4·G) at each n=6…16. Group equal edge support bitmasks and sum signed coefficients. Direct counts:
```json
[
  {
    "n": 6,
    "G": 72,
    "norm16": 240,
    "nonzero": 240,
    "lowerConstant": 0.12
  },
  {
    "n": 7,
    "G": 288,
    "norm16": 1056,
    "nonzero": 1056,
    "lowerConstant": 0.14
  },
  {
    "n": 8,
    "G": 720,
    "norm16": 2736,
    "nonzero": 2736,
    "lowerConstant": 0.1306122448979592
  },
  {
    "n": 9,
    "G": 3240,
    "norm16": 12096,
    "nonzero": 12096,
    "lowerConstant": 0.2582908163265306
  },
  {
    "n": 10,
    "G": 5670,
    "norm16": 21600,
    "nonzero": 21600,
    "lowerConstant": 0.2232142857142857
  },
  {
    "n": 11,
    "G": 9072,
    "norm16": 34992,
    "nonzero": 34992,
    "lowerConstant": 0.1925
  },
  {
    "n": 12,
    "G": 24192,
    "norm16": 92736,
    "nonzero": 92736,
    "lowerConstant": 0.29619834710743803
  },
  {
    "n": 13,
    "G": 34560,
    "norm16": 133632,
    "nonzero": 133632,
    "lowerConstant": 0.2578512396694215
  },
  {
    "n": 14,
    "G": 47520,
    "norm16": 184896,
    "nonzero": 184896,
    "lowerConstant": 0.22592791823561054
  },
  {
    "n": 15,
    "G": 99000,
    "norm16": 384000,
    "nonzero": 384000,
    "lowerConstant": 0.3113301533631204
  },
  {
    "n": 16,
    "G": 128700,
    "norm16": 501600,
    "nonzero": 501600,
    "lowerConstant": 0.27629513343799056
  }
]
```
Column norm16 is 16 E[G²]; lowerConstant is n³ times the witnessed normalized-H residual variance lower bound with the actual dictionary norm. Every nonzero coefficient numerator was ±1; star collisions cancel as in proof. At n6 also enumerated all 32,768 labeled boards, evaluated the dictionary and H by subset/last-vertex DP. Every one of the 2,932 named score fibers has exactly zero sum of 4G. Direct totals:
```json
{
  "N": 32768,
  "S": 0,
  "S2": 7864320,
  "SH": 589824,
  "fibers": 2932,
  "covNormH_g": 0.2,
  "norm2": 15
}
```
The covariance 0.2 equals M/(n)_4=72/360 and norm²=15≤18. To reproduce, for each source triangle and outside selection form the expansion with four sign monomials above, add their ±1 coefficients to the dictionary for 4G, and sum squares divided by16. Direct test evaluate each character as parity of intersection of edge mask with orientation bits; because every degree is even, the opposite global sign convention has no effect. Use the same score dictionary as pass998 and sum G by named score key. No floating point estimate was used to infer the lower bound.

## Three archive lenses and peer overlap

- [Lagrange's fixed-score quartic cancellation](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/lagrange-fixed-score-hamilton-quartic-cancellation.md) proves vanishing on the regular slice, but not the full uniform score-conditioned variance. The test above deliberately uses random exterior contacts and cyclic sign flips, which may remove that special-slice degeneracy.
- [Ramanujan's Wick-Hermite forest bank](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) keeps two named wedges separate. The new test cancels unwanted local degrees but retains precisely one valid wedge pair.
- [Latin-row matching/lift cycles](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/chanpak_midpoint61_latin_20261125/LATIN-CYCLES.md) retains physical branch labels in a different Moore-graph model. Here the simple addition-Latin chart supplies edge-disjoint triangle supports without any assumption of Moore57 existence. [The neutral-flip secondary variance](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/2026-12-25-ramanujan-neutral-flip-secondary-variance.md) similarly separates projection and residual, but measures count of neutral flips, not conditional Hamilton variance.
Supporting repo searches on conditional variance, score neutrality and Walsh motifs returned no direct proof of this lower bound. This is a bulk squared-error theorem for uniform boards, not a fixed regular-score residual law, worst-case bound, or a solution to Chan–Pak.
