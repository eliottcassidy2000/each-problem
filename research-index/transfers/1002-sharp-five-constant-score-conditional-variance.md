# Pass 1002 — the exact leading conditional-variance constant is five

Source [Opus S104](https://github.com/eliottcassidy2000/math/commit/9661b7a487cce8dc66480fce9e03414e9de5a8d4), index738/raw739. The archived exact OCR at orders 5,6 is valid. The larger-order denominator is a ratio of conditional fiber moments, not a known number-theoretic clock. We now close the asymptotic constant sought in S103/S104. Credit: [pass1001](https://github.com/eliottcassidy2000/each-problem/commit/e0006035634ac551a90adce34474ab1d2ec44fb8) gave the first matching-order lower bound by a score-null cyclic toggle; Ramanujan's [2026-12-27 two-test proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798368743517779) identifies the second path test and conjectures constant 5. This is an independent complete audit of the two tests, with exact finite Gram, and the upper bound from the rigorous Wick normal-order estimate, not merely an extrapolation.

## Theorem

For a uniform labeled n-tournament, H Hamilton path count, d entire named score vector,

  lim_(n→∞) n² E Var(H|d)/Var(H)=5.

Because H is invariant under permutations, the same conditional variance holds when observing sorted score sequence. This is a uniform-BOARD probability law, not uniform weighting on isomorphism classes, and not a worst-case approximation.

Set μ=E H, Z=H/μ−1, S skew sign, s=S1, P the degree-two part 1−||s||²/[n(n−1)]. Use the [exact even-path forest expansion and all-degree tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), which gives Var Z∼2/n. We prove the unnormalized conditional residual E Var(Z|d)∼10/n³.

## Lower bound, two explicitly score-null tests

On distinct sites u,v,w set x=S_uv,y=S_vw,z=S_wu and f=(x+y+z+xyz)/4, signed cyclic-triangle indicator. Given all exterior edges and the named scores, f has conditional mean zero: the internal triangle is either transitive with f=0 or cyclic with two equally probable opposite orientations. Therefore any f times a polynomial of exterior edges is score-null.

Let F be the sum over all ordered distinct u,v,w and exterior a,{b,c} of g_f=−f S_ua S_vb S_vc, as in pass1001 but now over ALL triangles. Let L be the sum over all six ordered distinct sites u,v,w,a,b,c of g_p=f S_au S_vb S_bc (Ramanujan's path test). Write (n)_j for falling factorial and K=(n−4)(n−5)/2. Both have zero conditional expectation, and for n≥6 their exact covariances with Z are
  E ZF=K, E ZL=−K.

Indeed for a single fork test only its z term is legal even-path forest (two disjoint wedges), coefficient +1/4 times forest character, giving +1/(n)_4. There are (n)_6/2 tests. In a path test the x term is the legal four-edge path a−u−v−b−c, contributing +2/[4(n)_4]. The y term has odd path lengths 1 and 3, so zero. The z term gives the two wedges a−u−w and v−b−c, with negative sign relative to their path product, contributing −4/[4(n)_4]. The cubic term contains a triangle and is absent from all Hamilton forests. Thus total −1/[2(n)_4] per test, (n)_6 tests. This exact covariance includes all higher degrees of Z.

Here is the **exact finite Gram matrix**, obtained by collecting Walsh support:
  16 E F² = (n/2)(n)_6,
  16 E L² = (2n−1)(n)_6,
  16 E FL = −4(n)_6.

Proof, use coefficient numerator 4·F or 4·L. Below every undirected even-path character has its natural signed traversal product, independent of reversal.

F:
- The x term forms a four-edge fork with five sites; its unique center of degree three and neighboring degree-two site identify v,u. There are (n)_5/2 forks and n−5 choices of unused third triangle site w, all coherent in sign. Squared mass numerator (n−5)²(n)_5/2.
- The y term gives a three-star and disjoint edge. For any fixed such support and choice of star leaf w, there are two choices of its isolated edge endpoint u; swapping u,a negates S_ua and cancels exactly. Thus no star+edge support survives.
- The z term gives two disjoint wedges. Choose either center as u and either leaf there as w, giving four coherent copies, positive forest-character coefficient. There are (n)_6/8 such supports. Squared mass 16(n)_6/8.
- Degree six contains its unique triangle with a pendant edge on one site and a 2-star attached to another. The exterior wedge and edge are physically distinguished. Each support has a unique ordering up to unordered b,c, hence (n)_6/2 supports of coefficient magnitude one. Squared mass (n)_6/2.
Summing gives the first Gram entry.

L:
- The x term creates a five-site path. Each undirected path has two directions, choosing which of its interior edges is the marked x in the word a,u,v,b,c. For each direction n−5 unused sites w are possible, all same sign (even path reversal). Thus numerator magnitude 2(n−5) on (n)_5/2 supports, mass 2(n−5)(n)_6.
- The y term gives an isolated edge and a three-edge path. Reversing the isolated edge's labels a,u preserves the path support with opposite sign; equivalently pair ordered representations on those endpoints. Since all outside vertices are distinct and all choices included, these terms cancel.
- The z term gives two disjoint wedges. Choose which wedge is centered u, its leaf a or w, and either endpoint v of the other wedge. Eight coherent copies with NEGATIVE forest-character sign, squared mass 64(n)_6/8=8(n)_6.
- Its degree-six supports contain a unique triangle, with one pendant edge at u and a pendant length-two path at v. These distinguish all roles, yielding (n)_6 supports of magnitude one.
Thus the second norm entry is [2(n−5)+8+1](n)_6=(2n−1)(n)_6. The only common support shape across the two sums is the two disjoint wedges (F's fork is not L's path, and the two six-edge carriers have distinct attachment shapes). Their numerator Gram is (4)(−8)(n)_6/8=−4(n)_6, as claimed. All label counts are explicit; no covariance approximation or conditional Gaussian independence is assumed.

Now set G=F−L/4. It is score-null,
  E ZG = 5K/4,
  E G² = (10n+31)(n)_6/256.
Consequently
  E Var(Z|d) ≥ (E ZG)²/E G²
             = 100(n−4)(n−5)/[(10n+31)(n)_4]
             ∼ 10/n³.
This improves pass1001's lower constant and proves the lower half of Ramanujan's proposed sharp limit.

## Upper bound, charge exactly the two connected four-edge shapes

We use [pass999's score quadratic](https://github.com/eliottcassidy2000/each-problem/commit/71a31ff41c5ff3493c280eb63835174480ca2eef), P+(P²−EP²)/2, and remove two additional score-only pieces. Put b=2/(n)_2, so P=b W2 where W2 sums simple two-edge path characters. The degree-four difference between actual Z and (P²−EP²)/2 has these leading contributions:

- Two disjoint wedges: coefficients 4/(n)_4−b²=O(n^-5) on O(n^6) supports, negligible squared O(n^-4).
- One four-edge tree on five vertices: only three unrooted shapes (path, fork, four-star). The path character splits into its two consecutive wedges uniquely, so the actual coefficient minus quadratic is 2/(n)_4−b²∼−2/n⁴ on (n)_5/2 supports. The fork also has one legal pair of wedges (the wedge at u on the long arm and the two short leaves at v); coefficient magnitude b²∼4/n⁴, with actual coefficient zero, on (n)_5/2 supports. The four-star has three wedge pairings, all with the same sign in outward coordinates; actual coefficient zero, thus quadratic residual −3b² on the outward four-sign monomial.
- All remaining four-edge supports in the quadratic connect into graphs on at most four vertices. There are O(n^4) such supports, with at most a constant number of wedge decompositions, coefficients O(n^-4); their squared sum is O(n^-4).

Remove the four-star term exactly by adding to the score estimator −(3b²/24) Σ_i s_i^4, since expansion of this score polynomial has degree-four star coefficient 24 on each named four-star and no other degree-four support. This adds only degree two and constant as lower terms. Subtract any resulting mean and adjust the degree-two coefficient by a scalar multiple of P: every permutation-invariant converse-even degree-two character sum is proportional to W2 (two disjoint edges vanish by swapping the endpoints of one of them; wedges have a single signed orbit). This adjustment also removes all degree-two overlap terms of P² exactly. No other positive degrees arise from the score quartic or the score quadratic.

It remains to remove the leading degree-six term, three disjoint wedges. Every other degree-six forest has r=6 edges, c≤2 components and hence at most 8 vertices. Its whole squared norm is O(n^8/n^12)=O(n^-4); all levels ≥8 are O(n^-4) by the uniform earlier tail. Let N2=(n)_3/2, X2=W2/sqrt(N2)=P/sqrt(EP²), and let Y_(2,2,2) be the sum of ORDERED vertex-disjoint wedge-slot products divided by N2^(3/2). The [proved Wick–Hermite L² convergence](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) says
  ||Y_(2,2,2)−(X2³−3X2)||₂=o(1).
Indeed its mixed moment proof pairs equal labeled paths with no within-slot contacts; the L² statement is precisely what is needed here. The actual triple-wedge Walsh term is 8 N2^(3/2)Y_(2,2,2)/[6(n)_6]. Add to the estimator the same scalar times X2³−3X2, a score-only polynomial. Their L² difference is o(n^-3/2) because the prefactor is O(n^-3/2). This avoids an unproved neglect of overlapping cubic monomials: the entire cubic correction is handled in L², even its lower-degree leakage.

After those score-only removals only the path and fork leading residuals remain, on distinct mutually orthogonal Fourier supports. Their respective squared energies are
  (n)_5/2 · (2/(n)_4−b²)^2 ∼ 2/n³,
  (n)_5/2 · b^4 ∼ 8/n³.
All other residuals have L² norm o(n^-3/2). The true conditional mean is the optimal score estimator, hence E Var(Z|d) ≤ (10+o(1))/n³. This matches the exact Gram-test lower bound. Divide by Var Z∼2/n: the asserted constant is five. In particular the archive's OCR = 1−5/n²+o(n^-2) under labeled uniform weighting. No assertion of a corresponding fixed regular slice limit, conditional Gaussianity, or Hamilton ordering within score classes.

## Finite controls: exact Gram and rational OCR

Construct both integer numerators 4F,4L by collecting labeled support bitmasks for all six distinct sites through n10 (unordered {b,c} on the F exterior). Exact Gram counts and the lower bound:
```json
[
  {
    "n": 6,
    "tuples": 720,
    "norm16F": 2160,
    "norm16P": 7920,
    "cross16": -2880,
    "covF": 1,
    "covP": -1,
    "combinedLowerN3": 1.3186813186813187
  },
  {
    "n": 7,
    "tuples": 5040,
    "norm16F": 17640,
    "norm16P": 65520,
    "cross16": -20160,
    "covF": 3,
    "covP": -3,
    "combinedLowerN3": 2.4257425742574257
  },
  {
    "n": 8,
    "tuples": 20160,
    "norm16F": 80640,
    "norm16P": 302400,
    "cross16": -80640,
    "covF": 6,
    "covP": -6,
    "combinedLowerN3": 3.2947232947232945
  },
  {
    "n": 9,
    "tuples": 60480,
    "norm16F": 272160,
    "norm16P": 1028160,
    "cross16": -241920,
    "covF": 10,
    "covP": -10,
    "combinedLowerN3": 3.984651711924439
  },
  {
    "n": 10,
    "tuples": 151200,
    "norm16F": 756000,
    "norm16P": 2872800,
    "cross16": -604800,
    "covF": 15,
    "covP": -15,
    "combinedLowerN3": 4.543802253725917
  }
]
```
Every finite Gram identity agrees with the closed form. Separately repeated the archive exact optimization over score fibers using all ordinary isotypes at n6,7,8 and weights n!/|Aut|; conditioned moments summed as exact BigInt fractions. The number of score classes with >1 H value is 9,38,130, respectively. At n6 recover 460807/480480; the corresponding exact later numbers are:
```json
[
  {
    "n": 6,
    "varH": [
      "585",
      "4"
    ],
    "cond": [
      "59019",
      "9856"
    ],
    "OCR": [
      "460807",
      "480480"
    ],
    "ambiguous": 9,
    "total": 22
  },
  {
    "n": 7,
    "varH": [
      "206325",
      "128"
    ],
    "cond": [
      "1981158862471130305761",
      "29338278362134151168"
    ],
    "OCR": [
      "2157601171380589308259",
      "2251942069593500275200"
    ],
    "ambiguous": 38,
    "total": 59
  },
  {
    "n": 8,
    "varH": [
      "371385",
      "16"
    ],
    "cond": [
      "7376002258642819184138195258461477350137164203459232769",
      "8121381520272720907599595133120878796237064806334464"
    ],
    "OCR": [
      "181133952485512459207666532148669620883644230365323574271",
      "188509954744155278391804727407131098233781394568782807040"
    ],
    "ambiguous": 130,
    "total": 167
  }
]
```
Reproduce by canonicalizing each apex augmentation in outdegree order and enumerating within-score permutations, computing |Aut| with the same equal-score permutations, H via subset-last-vertex DP, and grouping integer counts and moments by sorted degree tuple. For a score group (w,s,t) of total mass w, weighted H sum s, weighted H² sum t, contribution to E Var is (tw−s²)/(2^M w). The total variance is (N ΣwH²−(ΣwH)²)/N². Exactly reduced rational denominators already become huge by order8 because they combine named-fiber sizes. The asymptotic constant is not a claim about their prime factorization.

## Three archive lenses and attribution

- [Ramanujan's score quartic leakage](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/tournament_dictionary_hamilton_score_quartic_leakage_20261211.md) retains the hidden degree-four shapes, though it analyzes a distinct Markov operator.
- [Lagrange's quartic fixed-score cancellation](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/lagrange-fixed-score-hamilton-quartic-cancellation.md) shows cancellation on regular boards; our lower witnesses use scores varying with the uniform input.
- [Ramanujan's named even-forest Wick hierarchy](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) supplies the rigorous cubic L² substitution. Credit the [peer's two-test proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798368743517779) for the path test; this note verifies finite Gram and both limiting halves independently. Supporting repositories abstract-structures, numerology, translations and each-problem were searched for the exact conditional-variance constant. This is a specific score/Hamilton theorem, not a universal compression or Chan–Pak claim.
