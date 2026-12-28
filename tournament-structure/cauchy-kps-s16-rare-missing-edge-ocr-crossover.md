# Exact mixed path-block variance and rare-missing-edge OCR crossover

Transfer 914, [KPS S16](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). The archived score OCR and sparse comparison experiments use different observables. Here is a precisely specified probabilistic interpolation with an exact formula and a sharp near-complete crossover.

Each unordered pair independently has an arc with probability p, fair direction conditional on presence, and is absent otherwise. Let B_e~Bernoulli(p) and Z_e uniform ±1 independently. Define X_e=B_e/p−1, Y_e=B_e Z_e/p, with Y skew when the orientation is reversed. The three-valued comparison law has E X=E Y=E XY=0, E X²=x=(1−p)/p, E Y²=y=1/p. Normalize F=H/[n!(p/2)^(n−1)], where H counts actual directed Hamilton paths; E F=1.

**Exact variance.** Set w_l=((x+y)^l+(x−y)^l)/2, l≥1. With (n)_k falling factorial, the variance is the sum over k=1,...,n−1 of
```
V_k = 1/(n)_k · Σ_{j=1}^{min(k,n−k)} [
       2^j (n−k)_j/j! · Σ_{l_1+...+l_j=k, l_i≥1} ∏_i w_(l_i)].
```
This is an all-p finite formula (p>0). Proof: each normalized arc weight is 1+X±Y. Expand a permutation's path product in the orthogonal product basis of the independent pair variables. A nonempty selected skeleton must be a collection of disjoint linear paths. Reversing any selected block with an odd number of Y labels cancels it. With k edges and j blocks, each remaining labeled monomial has coefficient ±2^j(n−k)!/n!. For specified ordered lengths, the count of undirected block placements is (n)_(k+j)/(2^j j!), summing over ordered compositions. Summing the variance weights of the even-Y labelings of length l gives w_l; multiplying squared coefficients yields V_k. At p=1 the odd-length blocks vanish and the usual even-path formula returns.

**Rare-missing-edge crossover.** If p_n=1−c/n with fixed c≥0, then
```
Var(F)= 2(1+c)/n + O_c(n^(−2)).
```
The first-degree presence projection P=(2/n)Σ_e X_e has variance 2(n−1)x/n=2c/n+O(n^−2). The degree-two signed wedge projection Q=(2/[n(n−1)]) times the sum of signed oriented two-edge-wedge monomials in Y has variance 2(n−2)y²/[n(n−1)]=2/n+O(n^−2). All other terms contribute O_c(n^−2). Specifically at k=2 the X-X wedge and the two disjoint X singletons have O(n^−2) total variance. For k≥3 use (n)_k≥(n/e)^k (geometric average of the k largest factors is at least that of all n). Then (n−k)_j/(n)_k≤e^k n^{j−k}. With a singleton blocks, the product of w has an extra O_c(1/n)^a since w_1=x, and each non-singleton weight is at most C_c^l for some finite C_c (p≥1/2 eventually). The exponent k−j+a is at least ceil(k/2): singleton loss one, any length l≥2 loss l−1. Counting compositions by 2^(k−1), and bounding the other factors by 2^k, gives a geometric tail O_c(n^−2) summed over k≥3. This justifies the limit without exchanging a fixed-degree expansion with an uncontrolled tail.

The presence-only conditional predictor captures fraction c/(1+c) of the variance asymptotically, since its retained orthogonal components are the X-only skeletons and its leading term is P. The latent dense-direction-only predictor captures 1/(1+c), because conditioning on all Z_e gives the dense tournament normalized Hamilton function; Q is its leading term up to O(n^−2) mean-square correction. The *linear* centered signed-score-square predictor of the actual sparse board also captures 1/(1+c), since Q is proportional to −(||Y1||²−2Σ_e Y_e²) and the varying diagonal subtraction has variance O(n) before multiplying by the square of its O(n^−2) coefficient. This does not claim that arbitrary nonlinear conditioning on the full score vector cannot reveal additional presence information. The two orthogonal projections together capture 1−O_c(1/n) of the variance.

## Optional Gaussian consequence with previously established dense CLT

The [dense score-fluctuation CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) identifies the normalized dense wedge term as asymptotically N(0,2) after multiplication by √n. In the coupling Y_e=B_e Z_e/p, for any wedge of distinct edges the replacement Y_eY_f→Z_eZ_f has mean-square error E[(B_eB_f/p²−1)²]=p^−2−1=O_c(1/n). Different unordered wedge edge sets are orthogonal by the independent Z signs. Therefore the variance of the normalized Q replacement error is O_c(n^−2). The dense wedge depends only on Z and is independent of P, which depends only on B. For c>0, the missing-edge binomial count has variance asymptotic to cn/2 and obeys the usual triangular-array binomial CLT, hence √n P→N(0,2c); for c=0 it is zero. The already bounded remainder is negligible by L². Consequently √n(F−1)→N(0,2(1+c)). This final consequence uses the cited dense CLT, whereas the exact variance and OCR crossover above do not.

## Numerical controls of the exact positive formula

Evaluated the formula using the composition DP W(k,j)=Σ_l w_l W(k−l,j−1), W(0,0)=1. Numerical values below are illustrative controls, not the asymptotic proof:
```
[
  {
    "c": 0,
    "n": 10,
    "p": 1,
    "total": 0.1926543209876543,
    "presence": 0,
    "wedge": 0.17777777777777778,
    "tail": 0.014876543209876542
  },
  {
    "c": 0,
    "n": 30,
    "p": 1,
    "total": 0.06646722595847493,
    "presence": 0,
    "wedge": 0.06436781609195402,
    "tail": 0.0020994098665209067
  },
  {
    "c": 0,
    "n": 60,
    "p": 1,
    "total": 0.03331015470009416,
    "presence": 0,
    "wedge": 0.0327683615819209,
    "tail": 0.000541793118173251
  },
  {
    "c": 0,
    "n": 100,
    "p": 1,
    "total": 0.019995133736147627,
    "presence": 0,
    "wedge": 0.019797979797979797,
    "tail": 0.00019715393816783366
  },
  {
    "c": 1,
    "n": 10,
    "p": 0.9,
    "total": 0.5078869831356085,
    "presence": 0.19999999999999996,
    "wedge": 0.21947873799725653,
    "tail": 0.07084994609857141
  },
  {
    "c": 1,
    "n": 30,
    "p": 0.9666666666666667,
    "total": 0.1449477956793307,
    "presence": 0.06666666666666665,
    "wedge": 0.06888351305916603,
    "tail": 0.007254573324990478
  },
  {
    "c": 1,
    "n": 60,
    "p": 0.9833333333333333,
    "total": 0.06951031226534268,
    "presence": 0.03333333333333344,
    "wedge": 0.033888566990782895,
    "tail": 0.0017424294730416204
  },
  {
    "c": 1,
    "n": 100,
    "p": 0.99,
    "total": 0.041014424224949844,
    "presence": 0.020000000000000018,
    "wedge": 0.02019995898171595,
    "tail": 0.0006165056452129517
  },
  {
    "c": 3,
    "n": 10,
    "p": 0.7,
    "total": 1.9123518296468394,
    "presence": 0.7714285714285716,
    "wedge": 0.36281179138322,
    "tail": 0.5168869770391294
  },
  {
    "c": 3,
    "n": 30,
    "p": 0.9,
    "total": 0.34056422989151924,
    "presence": 0.21481481481481476,
    "wedge": 0.07946643961969632,
    "tail": 0.024032372363493003
  },
  {
    "c": 3,
    "n": 60,
    "p": 0.95,
    "total": 0.14991633418585595,
    "presence": 0.10350877192982466,
    "wedge": 0.036308433885784926,
    "tail": 0.00483440545680765
  },
  {
    "c": 3,
    "n": 100,
    "p": 0.97,
    "total": 0.08572997154890506,
    "presence": 0.061237113402061914,
    "wedge": 0.021041534486108834,
    "tail": 0.0015954603190593464
  }
]
```
The p=1 input recovers the known dense even-block variance. The crossover shows why losing only O(n) physical comparisons among O(n²) pairs changes the dominant score-only explanation: each missing-pair fluctuation lies in the presence channel. It is not a claim about sparse biological/attention networks, or a deterministic Hamilton-count realization.
