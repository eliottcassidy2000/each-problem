# The root-residual class information has a sharp constant

For a uniform labelled n-tournament T, let C be its isomorphism class and R its named root's incident sign word. The [exact information reduction](https://github.com/eliottcassidy2000/each-problem/commit/929ff9d1a1f80fd8fabf48ac9e44ddf2efba7e1a) expresses I(R;C) as the expected relative entropy of the empirical score histogram against Bin(n−1,1/2). In bits,

    I(R;C) ~ [1/(2 ln 2)] sqrt(ln n / n).

This refines the matching-order argument of [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798739378607929). The estimate is not a result for nonuniform priors or pinned Hamilton-spine charts.

## One occupied score bin costs almost exactly half a nat before normalization

Let N=n−1, j be a score, x=j−N/2, p=2^(-N) binom(N,j), Z its empirical count among all n vertices, and μ=np. Write D=Z−μ and φ(v)=v ln v−v+1, with φ(0)=1. The total information in nats is (1/n) times the sum over j of E[μ φ(Z/μ)].

For each fixed 0<ε<1, uniformly over |x|≤(1−ε) sqrt(n ln n)/2, Stirling gives μ≥n^{c(ε)} for some c(ε)>0 and p=O(n^(-1/2)). The exact two-vertex covariance is −(r_j−r_(j−1))²/4, where r is the binomial mass with N−1 trials. Since r_j−r_(j−1)=−4xp/N, we obtain E D²=μ(1+o(1)) uniformly on that window. The relative covariance cost is O(p x²/n)=o(1).

For clarity, the uniform fourth-moment bound also follows directly from the named arcs. Condition on the internal arcs of any r≤4 selected distinct vertices. Their contributions from outside this set are independent. Given a selected vertex's internal outdegree k, its conditional score probability divided by p is
```
2^(r−1) (j)_k (N−j)_(r−1−k) / (N)_(r−1)
    = 1 + O((|x|+1)/n).
```
Here each falling factorial has at most three factors. Put δ=(|x|+1)/n. In the centered fourth moment, a singleton occurrence costs O(pδ) conditionally, while a repeated occurrence costs O(p). Patterns with four, three, two, and one distinct vertices therefore cost O(μ⁴δ⁴), O(μ³δ²), O(μ²), and O(μ) in total. Since μδ²=o(1), E D⁴=O(μ²) on the window. This conditioning is on at most six arcs, not on the unmarked score histogram.

On |D|≤μ/2 the expansion of μφ(1+D/μ) is D²/(2μ)+O(|D|³/μ²), with expected error O(μ^(-1/2)) by the second and fourth moments. Outside, use 0≤φ(v)≤(v−1)² for all v≥0. The tail's quadratic cost is bounded by E D⁴ divided by a constant times μ³, hence is O(1/μ). Consequently each central bin contributes 1/2+o(1) nats before the 1/n normalization.

## The edge of occupancy determines the constant

Set L_n=sqrt(n ln n)/2. The inner window |x|≤(1−ε)L_n contains (1−ε+o(1))sqrt(n ln n) bins. Every bin, including the intermediate band out to (1+ε)L_n, has E[μ φ(Z/μ)]≤Var(Z)/μ≤1 by negative pair covariance and the preceding global inequality. Thus the intermediate band contributes at most (2ε+o(1))sqrt(ln n/n) nats after normalization.

For the outer band, return to E[(Z/n) ln((Z/n)/p)], bounded above by p ln(1/p). The elementary binomial mode bound gives −ln p≤ln(N+1)+N D_Ber(j/N || 1/2)≤C(ln n+x²/n), since the binary relative entropy divided by (j/N−1/2)² is bounded on [0,1]. Hoeffding and integration of the squared-distance tail then bound the entire outer contribution by O_ε((ln n) n^(-(1+ε)^2/2)), which is o(sqrt(ln n/n)). For this split use the nonnegative φ contributions; their expected pointwise values equal the expected original KL summands exactly, since E Z=μ.

The inner sum, nonnegative outer contribution, and intermediate estimate sandwich the coefficient between (1−ε)/2 and (1−ε)/2+2ε in nats. Let ε tend to zero, then divide by ln 2. The constant comes from the count of bins containing many vertices in expectation; using only the fixed central-limit window would miss the sqrt(ln n) factor.

Archive comparisons: [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) respects labelled versus class averaging; [signed sparse Green kernel](https://github.com/eliottcassidy2000/math/commit/c868d89f4dc70e5be4368eacebce0e188a62cebc) isolates a small dependence register before summing; [modal heptad spectra](https://github.com/eliottcassidy2000/math/commit/e602c4af2f2d9fd8050f2b6334681d8d81c27383) are a contrasting coarse class observer whose modal scalar value does not resolve the marked class.
