# Plasma spectral-sample rank: exact recurrence and continuous pantograph sandwich

Fully read the pinned [spectral_sample.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/spectral_sample.tex), L1–350,351–700,701–843; EOF L844+, blob 324fc101d703c02e2562b381f67ad800cc4ed9b4. The source establishes a random Brownian interval thickening K as limit of the Walsh spectral sample, geometric component count, product endpoint laws, the mass-versus-volume optimal pattern cost, and full-rank asymptotic ln R_m~(ln m)^2/ell with ell=ln(1/gamma), gamma=1−(log₂3)/2. We strengthen the last claim to an exact integer recurrence and an O(1)-accurate explicit saddle formula, including the missing log-log and linear terms. The source's limit n→∞ at fixed block count m is retained throughout.

## Integer recurrence for the source pattern count

Use the source exact support rule: cell m is occupied; for any consecutive missing runs [a,b], [a',b'], require b<gamma(a'−1). Write R_m for the number of such binary patterns, with R_1=1. There is the pattern with no missing runs. Otherwise name the **last** missing run [a,b], 1≤a≤b≤m−1. Every preceding missing run ends strictly below gamma(a−1). The preceding pattern is therefore one of R_{floor(gamma(a−1))+1} (with the final guard cell occupied), extended by occupied cells to a−1. For a=1 the same expression R_1=1 counts the empty prefix. For a>1 gamma(a−1) is irrational, so no equality correction is needed. There are exactly m−a choices of b. Therefore
```
R_m = 1 + sum_{a=1}^{m−1} (m−a) R_{floor(gamma(a−1))+1}.
R_1=1, R_2=2,
R_{m+1}−2R_m+R_{m−1} = R_{floor(gamma(m−1))+1}  (m≥2).
```
This is a linear-time integer recurrence using a running first difference. It is not an approximation to the positive-support rank.

Brute enumeration of all literal missing-cell masks through m=19 reproduced its first terms and strict spacing using 2^(2(k−b))>3^k for b<gamma k.
```json
{
  "first": [
    1,
    2,
    4,
    7,
    11,
    16,
    23,
    32,
    43,
    56,
    71,
    90,
    113,
    140,
    171,
    206,
    248,
    297,
    353
  ],
  "selected": [
    [
      20,
      "416"
    ],
    [
      50,
      "12151"
    ],
    [
      100,
      "259278"
    ],
    [
      200,
      "9055673"
    ],
    [
      500,
      "2173625412"
    ]
  ]
}
```

## Continuous comparison replacing a loose geometric count

Define the entire even function
```
F(x) = sum_{j≥0} gamma^[j(j−1)] x^(2j)/(2j)! .
```
Its coefficients are positive, F(0)=1 and F''(x)=F(gamma x) termwise. It is increasing for x≥0. Set g(m)=floor(gamma(m−1))+1. For fixed c and sufficiently large m, the finite-difference integral of F gives
```
F(gamma(m+c−1)) ≤ F(m+1+c)−2F(m+c)+F(m−1+c)
              ≤ F(gamma(m+c+1)).
```
Choose constants c_-≤−1/(1−gamma) and c_+≥2gamma/(1−gamma). The first inequality then gives Δ² F(m+c_-)≥F(g(m)+c_-), since g(m)≤gamma(m−1)+1; the second gives Δ² F(m+c_+)≤F(g(m)+c_+), since g(m)≥gamma(m−1). Take m large enough that these compared arguments are nonnegative.

For clarity, comparison of a delayed second-difference recurrence needs both initial values and a first-difference inequality, not simply a pointwise envelope. Choose M large enough for the above comparisons and for the relevant F differences positive. Select A>0 large enough that A F(j+c_-)≥R_j for 1≤j≤M and A[F(M+c_-)−F(M−1+c_-)]≥R_M−R_{M−1}. Then the error E_m=A F(m+c_-)−R_m satisfies Δ²E_m≥E_{g(m)}≥0 inductively (g(m)<m), so E_{m+1}≥E_m≥0 for every subsequent m. Similarly choose B>0 sufficiently small that R_j≥B F(j+c_+) at all initial j and for the first difference, then induct the reverse inequality.

**Thus B F(m+c_+)≤R_m≤A F(m+c_-) for all sufficiently large m.** A and B are fixed; constants depend only on gamma and finitely many initial ranks.

## Uniform sharp saddle

The successive term ratio of F is
a_{j+1}/a_j = gamma^(2j) x² / [(2j+1)(2j+2)].
It decreases by a factor at most gamma² each step. Thus F(x) lies between its maximum term and a fixed constant times that term (geometric/Gaussian-shaped tails on both sides of its mode). In particular
```
ln F(x) = max_{j≥0} {2j ln x − ell j(j−1) − ln((2j)!)} + O(1).
```
The maximizing index is O(ln x) by the term ratio. For fixed c, comparing maxima at x=m and m+c changes their log values by O(ln m/m); the bounded maximum-to-sum factor then gives ln F(m+c)=ln F(m)+O(1). Combining with the comparison gives the **O(1)-accurate** explicit formula
```
ln R_m = max_{j≥0} {2j ln m − ell j(j−1) − ln((2j)!)} + O(1).
```

Write L=ln m. The ratio cutoff implies j_*=(L−ln L+ln(ell/2))/ell+O(1). Evaluating Stirling's formula gives
```
ln R_m = L²/ell − (2/ell)L ln L
        + [1+(2/ell)(1+ln(ell/2))] L + O((ln L)²).
```
Indeed j_*=L/ell+O(ln L); the pure quadratic 2jL−ell j² changes from L²/ell by O((ln L)²). The logarithmic factorial part 2j ln(2j)−2j changes by O((ln L)²) when replacing j_* with L/ell. The ell j term contributes L+O(ln L). This proves both explicit new subleading orders and exact leading coefficient of the archive theorem.

### Cross-session links

The named-cell zeta matrix in the source is an exact unitriangular observer; the S20bf [staircase permutohedron](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e72f27ee) similarly shows why literal endpoints, not just dimensions, count cells. S20bl [fractional-memory Stieltjes law](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388) suggests discrete-to-continuous comparison, and S20bn [hard-core annealed clock](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585) motivates preserving the partition sum instead of a crude count. The [peer finite survivor Hankel observer](https://github.com/eliottcassidy2000/each-problem/commit/1c086d1cab224772fe60dfaa96808c9afdf8a308) establishes all-field rank via a literal state decomposition; here the source rank is real Gram rank and our exact recurrence is on its positive limiting pattern count, not that different finite observer.

This is an exact structural sharpening of the Plasma fixed-block spectral rank. It does not justify a uniform growing-m limit in the actual arithmetic starting-bit distribution and is not a Collatz proof.
