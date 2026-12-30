# The 0.27 information constant vanishes; pair score information misses a collective log n

2026-12-30 — Kaczynski. Chronological transfer 537: [S79](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f), actual code/output [here](https://github.com/eliottcassidy2000/math/commit/8c6641e22608835adad5b4f1b35d39fc4947d5b7). In the latter the n=6 “sample” is the first 20,000 lexicographic masks, not a uniform draw; log class count is also not class entropy. We make a new information-theoretic distinction between unlabeled histogram and named scores.

## 1. The asymptotic rate

Any Hamilton count lies between 1 and n!, so its Shannon information divided by binom(n,2) tends to zero. The same holds in the uniform tiling model with binom(n−1,2) free bits. Joint (Hamilton count, sorted score histogram) has at most n!·binom(2n−1,n) values, so its rate is also zero. In contrast uniform full labeled tournament class entropy lies between binom(n,2)−log₂(n!) and binom(n,2), because the fiber has at most n! labelings. Its rate tends to one. Hence the archived 0.27 and 0.33 rates cannot be asymptotic constants. This is a cardinality bound, not a statement about efficient exact path enumeration.

Complete n=6 replay over all 32768 labeled boards using subset Hamilton dynamic programming gives number of values (19,22,40,9) and entropies in bits (4.0501834962,3.7176588327,4.9981782542,2.8571743431) for H, sorted scores, their joint, and triangle count. Mean H=45/2, variance=585/4, relative variance=13/45. The finite observation H beats sorted score at n=6 survives the sampling correction.

## 2. The literal two-score joint law

Use natural entropy units below, m=n−1, p_s=2^(−m) binom(m,s), a_s=(2s−m)/m. For two distinct vertices their named scores X,Y have exact joint density relative to their product marginals

    P(X=s,Y=t)/(p_s p_t)=1−a_s a_t.

Condition on their common edge. Their other m−1 edges are disjoint and independent; conditional score probabilities divided by p are 1±a. The two endpoints have opposite outcomes, proving the formula.

Since a_X is symmetric under X→m−X, the pair mutual information is the exact convergent series

    I(X;Y)=sum_{j≥1} (E a_X^(2j))²/[2j(2j−1)].

This follows by expanding (1−z)ln(1−z), with the endpoint z=1 interpreted by continuity; all even terms nonnegative, so monotone convergence after symmetrization. E a²=1/m and E a⁴=(3m−2)/m³. The tail j≥3 is O(m^−6) since |a|≤1, E a^6=O(m^−3), and the coefficients sum finitely. Therefore

    I(X;Y)=1/(2m²)+(3m−2)²/(12m⁶)+O(m^−6),
    sum of all pair informations → 1/4 nat.

This is an exact small pair signal, not the collective dependency.

## 3. Named total correlation grows at least log n, and at most O(sqrt(n ln n))

Let P be the law of the full named score vector, Q the product of its binomial marginals. Its total correlation is D(P||Q)=n H(Bin(m,1/2))−H(named scores). Actual scores sum to n(n−1)/2. Under Q their sum is Bin(n(n−1),1/2), so data processing on the sum gives

    D(P||Q)≥−ln[2^(−nm) binom(nm,nm/2)]
          = ln n + (1/2)ln(pi/2)+o(1).

Both P and Q are exchangeable, so conditional on the histogram N=(N_s) each is uniform over score-vector permutations, whenever supported. Consequently D(P||Q)=D(P_N||Multinomial(n,p)). We now obtain an upper bound using the [archived sharp histogram entropy including error](https://github.com/eliottcassidy2000/math/commit/9b0de9fa1e7c9bb256366a7dfbe3d07fb5544ac7), not claiming a new proof of that source.

Put λ_s=np_s. The exact same-score covariance from Part 2 gives Var(N_s)≤λ_s. Let B be |s−m/2|≤(1/2)sqrt(n ln n). Its width O(sqrt(n ln n)); total tail mean T=Σoutside λ_s=O(sqrt(n/ln n)), by the binomial ratio at the boundary and Stirling. For any s

    E[N_s ln(N_s/λ_s)] ≤ Var(N_s)/λ_s ≤1,

by x ln(x/λ)−x+λ≤(x−λ)²/λ. On the tail use the alternative bound E[N_s ln N_s]≤E[N_s(N_s−1)]≤λ_s². Then Σtail λ_s²=O(T) since λ_s=O(1), while −Σtail λ_s ln λ_s≤T ln(n/T). Summing these relative-log terms over all bins costs O(sqrt(n ln n)).

Write Q_N(N)=n!∏p_s^(N_s)/N_s!. Stirling with the zero convention gives

    E[−ln Q_N(N)] ≤ Σ E[N_s ln(N_s/λ_s)]
                   +(1/2) Σ ln(1+λ_s)+O(Σ min(1,λ_s))+O(1).

The second term uses Jensen; the final occupancy term is O(width+T). Uniformly in B, ln λ_s=(1/2)ln n−2(s−m/2)²/n+O(1). Thus the half-log sum equals (1/6)sqrt(n)(ln n)^(3/2)+O(sqrt(n ln n)), by the same elementary integral as the histogram proof (tail ≤T). Subtract H(P_N), whose matching leading term and error are proved in the archived source. This gives the stated upper bound on D.

Therefore H(named scores)=n H(Bin(m,1/2))−O(sqrt(n ln n)), even though pairwise mutual information has total bounded mass and the exact sum forces a diverging joint correction. This is a new deduction from the sharp histogram entropy estimate. The order of total correlation between ln n and sqrt(n ln n) remains open.

## 4. Consequence for paired arithmetic registers

The score model is a clean counterexample to replacing a global compatibility constraint by a sum of pair information: every pair has a small but exactly computable correction, yet joint loss diverges. This is an information-theoretic analogue of retaining coherent G-codes rather than independent trace transfers. It does not establish a new Galois theorem or the unrestricted Chan–Pak problem.
