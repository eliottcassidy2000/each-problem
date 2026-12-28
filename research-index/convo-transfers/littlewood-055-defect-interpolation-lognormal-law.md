# Convo passage 55 — the defect interpolation has an exact lognormal limit

Full passage 27,629–28,076 read. The source develops the square-matrix decomposition into one-way orientation and missing/reciprocal defect axes, information weights 1+2+1, alternating rank, and local Hamilton response. Its immediately following convex-order statement (read for context) says that replacing fair orientations with fair missing/reciprocal pairs preserves mean and increases spread. Here we determine the exact second moment and the whole limiting distribution of this interpolation.

## Model and exact moment

For each unordered pair independently choose one orientation with total probability 1−θ (fair direction), or an equal-bit defect with total probability θ (fair missing vs reciprocal). Let H count directed Hamilton paths, µ=n!/2^(n−1), X=H/µ. Each directed arc occurs with marginal 1/2, so E X=1. Let P be the fixed path order 1,...,n, Q a uniform random order. If they share s edges in the same directed sense and r unordered edges in opposite senses, requiring both Hamilton paths has probability 2^(−2(n−1)+s+r)θ^r, since both opposite arcs occur exactly with probability θ/2. Thus
E X²=E_Q[2^s(2θ)^r].
Expand 2^s=(1+1)^s, (2θ)^r=(1+v)^r, v=2θ−1. Mark a subset S of the n−1 consecutive edges of P. For any sign choice prescribing whether Q includes each marked edge forward or backward, the marked directed paths form a compatible order iff each consecutive run of marks has a single common sign; otherwise a shared vertex has two incoming or two outgoing prescribed arcs. When compatible, contracting each run leaves n−|S| supervertices, so the probability of the prescribed orders in Q is (n−|S|)!/n!. Summing over the two signs for each run gives the exact formula
E X² = Σ_(S⊂[n−1]) [Π_(runs R of S)(1+v^|R|)]/(n)_{|S|}.
At θ=0 only even runs survive (ordinary tournament Walsh energy); at θ=1/2 every run contributes 1 (unrestricted binary matrix); at θ=1 each run contributes 2 (symmetric digraph). This holds across the three types without mixing their opposite arc constraints.

Independent direct enumeration of every loopless four-state pair matrix at n=3,4 and θ in {0,1/4,1/2,1}, versus the run formula:
[
  [
    3,
    0,
    1.3333333333333335,
    1.3333333333333333
  ],
  [
    3,
    0.25,
    1.5416666666666676,
    1.5416666666666667
  ],
  [
    3,
    0.5,
    1.833333333333333,
    1.8333333333333333
  ],
  [
    3,
    1,
    2.6666666666666665,
    2.6666666666666665
  ],
  [
    4,
    0,
    1.3333333333333337,
    1.3333333333333335
  ],
  [
    4,
    0.25,
    1.6406249999999918,
    1.640625
  ],
  [
    4,
    0.5,
    2.041666666666662,
    2.0416666666666665
  ],
  [
    4,
    1,
    3.249999999999999,
    3.25
  ]
]
The finite moment equality is not an inference from simulations.

## Full first-order asymptotic, uniformly in 0≤θ≤1

Put A=1+v=2θ and B=1+v². For k marked edges with no two consecutive, their contribution is binom(n−k,k) A^k/(n)_k. For k marks with precisely one adjacent pair and all others isolated, their contribution is (k−1)binom(n−k,k−1) B A^(k−2)/(n)_k. For k≤n/4, expand the first ratio as (1−k²/n+O((k⁴+k³)/n²))/k!, by expanding Π_{i=0}^{k−1}(1−k/(n−i)) and bounding the pairwise remainder. The second ratio is 1/[n(k−1)!]·(1+O(k²/n)); this follows directly by canceling the falling factorials. Terms with at least two adjacency bonds have total count fraction O(k⁴/n²) among all k-subsets: use a union bound over two bonds, sharing one vertex (O(n) triples, probability O(k³/n³)) or disjoint (O(n²) quadruples, probability O(k⁴/n⁴)). All run weights lie in [0,2^k] and binom(n−1,k)/(n)_k≤1/k!, so their total weighted remainder is O(n^-2). All k>n/4 terms are superpolynomially small by the factorial tail Σ 2^k/k!. These estimates are uniform in A∈[0,2], |v|≤1; use the displayed polynomial terms at A=0 rather than any division by A.

Summing the isolated terms gives e^A−(A²+A)e^A/n, and the one-pair terms give B e^A/n. Since B=A²−2A+2,
**E X² = e^{2θ}[1+(2−6θ)/n+O(n^-2)].**
For θ=0 this includes the known leading tournament variance 2/n; for θ=1/2 it gives e(1−1/n), agreeing with the exact expression Σ_(k=0)^(n−1) (1−k/n)/k!; for θ=1 it gives e²(1−4/n). The limiting relative variance is e^{2θ}−1.

## A single literal scalar carries the limiting fluctuations

For each pair e write δ_e=A_ij+A_ji−1 in {−1,0,1}, with probabilities θ/2,1−θ,θ/2. Define the positive product observer
Y_n=Π_e(1+2δ_e/n)
for n≥3. It depends only on the counts of missing and reciprocal pairs, not on any orientations. Exact moment reads:
E Y=1,
E Y²=(1+4θ/n²)^M,
E[XY]=(1+2θ/n)^(n−1).
The last equality follows by conditioning each path on the presence of its own directed arcs: conditional on one prescribed directed arc being present, E δ_e=θ (only reciprocal cases contribute +1); all other pair-factors have expectation 1. This conditioning is per named path, not an independence hypothesis about H itself.

Both of the last two moments tend to e^{2θ}, exactly the limit of E X² above. Thus E[(X−Y)²]→0, uniformly in θ. In fact the expansions give
E[(X−Y)²] = e^{2θ}[(2−4θ+4θ²)/n + O(n^-2)].
The product approximation error is explicitly at the tournament fluctuation scale, and no high Walsh-degree tail estimate is required here.

Take θ fixed. Let D_n=Σδ_e (net surplus of reciprocal over missing pairs), M=binom(n,2). Taylor expansion uniformly in each |δ_e|≤1 gives
log Y_n = 2D_n/n −2Σδ_e²/n²+O(1/n).
The second term converges in probability to −θ by the elementary variance bound, and the independent bounded-variable CLT gives 2D_n/n → Normal(0,2θ). Therefore
**H/µ converges in distribution to exp(Normal(−θ,2θ))**
for θ>0, and converges in L² to 1 at θ=0. This is a fully specified lognormal law of mean one; it proves the first two moments but not convergence of every higher moment. In particular uniform random directed graphs (θ=1/2) have log-variance 1, symmetric graphs (θ=1) log-variance 2, and tournaments (θ=0) collapse to deterministic normalized count. This is a precise asymptotic distinction between the source's orientation and defect axes. It does not claim that a scalar read determines individual H counts.

## Relation to the original program

The convex-order statement is strengthened to a limiting distribution and a named product observer, while deterministic Chan–Pak coverage remains separate. Large random defect fluctuation does not imply a connected family of actual tournaments with H increments ≤2. Compare [random-tournament Walsh limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [full signed cycle index](https://github.com/eliottcassidy2000/each-problem/commit/872f9b04098cb839fe112d61abc941f92ee5dd29), and [fixed-mask two-ended receipt](https://github.com/eliottcassidy2000/each-problem/commit/61f143a171ecf04c4454a4faef3c8a8c65ec3588). The alternating-form rank under matched defects and integer response identity are different structural features; this theorem retains the actual independent sampling law and concerns asymptotic fluctuations, not a deterministic high-degree bound for cospectral regular pairs.
