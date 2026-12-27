# Pass 1101 — Tiling fiber bias has a second-order information law

Source [Kind-Pasteur March 22 S20bt](https://github.com/eliottcassidy2000/math/commit/2be8cdf498176fd92fb30d71903cd75786f8f3a8), index 837/raw 838. Its corrected identity is exact at every order: the number of distinct fixed-base-path tilings of a tournament class is H/|Aut|. The group acts freely on its ordered Hamilton paths, and relabeling each path to the fixed order identifies precisely the automorphism orbits. Summing gives total tilings 2^(binom(n,2)−n+1). The earlier ambiguous phrase about every board appearing for (n−1)! base paths is not true: a labeled board appears for exactly H(T) choices of Hamilton path.

The new result quantifies how this fibration biases the distribution of classes, all the way through second order in information divergence.

## 1. Exact change of measure

Let L be the class distribution induced by a uniform **labeled** tournament, U the uniform distribution on unlabelled classes (support size A_n=A000568(n)), and Q the class distribution induced by a uniform fixed-base-path binary tiling. For each class represented by T put G=|Aut(T)|, μ_n=n!/2^(n−1), X=H(T)/μ_n, M=binom(n,2). Then
```
L(T)=n!/[2^M G],
Q(T)=H(T)/[2^(M−n+1) G],
dQ/dL=X,     dU/dL=G/E_L G.
```
Thus the planted-path tiling distribution is precisely Hamilton size bias, not orbit-size bias. These are different changes of measure.

## 2. Second-order Rényi and Shannon laws

For each fixed real α>0, α≠1, use D_α(Q||U)=(α−1)^−1 log E_U[(dQ/dU)^α]. Then
```
D_α(Q||U) = α/n + α(5−4α)/(3n²) + o(n^−2).
D(Q||U)   = 1/n + 1/(3n²) + o(n^−2).
D(U||Q)   = 1/n + 5/(3n²) + o(n^−2).
TV(Q,U)   ~ 1/sqrt(π n).
```
All logarithms are natural. In particular the Shannon entropy of the unlabelled class seen by a uniform tiling is
```
H_ent(Q)=log A_n−1/n−1/(3n²)+o(n^−2),
```
and the expected conditional entropy of the original tiling given its class is
```
log(n!)−(n−1)log 2 +1/n+1/(3n²)+o(n^−2).
```
The latter follows since the tiling bits are uniform and the class is a deterministic map; Hardy's Burnside correction makes log A_n=M log2−log(n!)+an exponentially small error. In contrast to the huge typical fiber size (or to the actual disconnected tiling geometry in pass1100), the induced *class probability law* is close to uniform. For α=2 the effective collision diversity is A_n exp(−2/n+2/n²+o(n^−2)). No assertion is made for Rényi order infinity or arbitrary negative moments.

## 3. Proof: a small skew correction that the Gaussian limit alone misses

We use the established exact even-path forest Walsh expansion for X, and its first fluctuation law √n(X−1)→N(0,2); see [triangle Fourier expansion](https://github.com/eliottcassidy2000/math/blob/56ded0d653f88077c628a5d582601bd3477108cb/research/random_tournament_hamilton_paths_triangle_fourier_expansion_20261213.md) and [Wick-Hermite named forests](https://github.com/eliottcassidy2000/math/blob/56ded0d653f88077c628a5d582601bd3477108cb/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md). We need moments with uniform tail control, not a formal Gaussian replacement of log X.

Let δ=X−1, A its degree-two wedge term, and B the degree-four term consisting of two disjoint wedges. The expansion and orthogonality give
```
E A²=2(n−2)/[n(n−1)],
E B²=2(n)_6/(n)_4²,
E(δ−A−B)²=O(n^−3).
```
The first two variances cancel at order n^−2, so Eδ²=2/n+O(n^−3). The same archive establishes B=(A²−E A²)/2+O_L²(n^−3/2). This comparison has degree≤4, so standard Boolean hypercontractivity upgrades its error to O_L^p(n^−3/2) for any fixed p≥2. More generally the exact forest bound at degree 2k is O((C/n)^k) in squared L² norm. The Bonami inequality for homogeneous multilinear polynomials gives ||grade_2k||_p≤(p−1)^k ||grade_2k||_2. Summing the geometric bound for n sufficiently large (depending on fixed p) yields
```
||δ||_p=O_p(n^−1/2),  ||δ−A−B||_p=O_p(n^−3/2).
```
Here O_p on a norm denotes a constant depending on p, not stochastic order. In particular all fixed moments of √nδ and √nA are uniformly integrable. The Gaussian limit thus gives E A⁴∼12/n².

The key signed third moment is exact for the wedge. Let C be the signed vertex-edge incidence matrix of the complete graph and let Z be its independent Rademacher edge vector. Then A=−Z^T(C^TC−2I)Z/[n(n−1)]. The zero-diagonal matrix D=C^TC−2I has eigenvalues n−2 with multiplicity n−1, and −2 with multiplicity M−n+1. For a zero-diagonal symmetric D, E(Z^TDZ)^3=8 tr(D³): only three distinct offdiagonal terms forming a triangle survive. Therefore
```
E A³=−8[(n−1)(n−2)^3−8(M−n+1)]/[n(n−1)]³
    =−8/n²+O(n^−3).
```
The two-disjoint-wedge term contributes +12/n² to Eδ³:
```
3 E A²B= (3/2)(E A⁴−(E A²)²)+o(n^−2)=12/n²+o(n^−2).
```
All further mixed terms are o(n^−2) by the fixed-L^p bounds. Thus the required ledger is
```
Eδ=0, Eδ²=2/n+O(n^−3), Eδ³=4/n²+o(n^−2), Eδ⁴=12/n²+o(n^−2).
```
The positive 4 is easy to miss if one uses only the leading negative-chi-square wedge or only the Gaussian limit. It agrees with the earlier signed Stein correction.

For each fixed α>0, Taylor expand (1+δ)^α through fourth order on |δ|≤1/2. On the complement use fixed high moments (p>max(10,α+4)) to bound omitted expectation by o(n^−2). Consequently
```
E_L X^α = 1+α(α−1)/n
           + α(α−1)(α−2)(3α−5)/(6n²)+o(n^−2).
```
Taking logs and dividing by α−1 gives the claimed D_α(Q||L). Apply the same fourth-order expansion to X log X (bounded by polynomial growth for X≥0) for D(Q||L), and to −log X for reverse KL. For the latter tail use H≥1 and H≤n!, so |log X|≤O(n log n); the high fixed moments make the complement contribution negligible even with this bound. This yields
```
E_L[X log X]=1/n+1/(3n²)+o(n^−2),
−E_L[log X]=1/n+5/(3n²)+o(n^−2).
```

It remains to replace L with U. The ordinary [marked Burnside support bound](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md) gives E_L(G−1) exponentially small. On the nonrigid event G>1, E_L[G 1_bad] is exponentially small as well. For fixed α≥1 the adjustment E_L[X^α(G^(1−α)−1)] is exponentially small by Hölder and the uniformly bounded fixed moments of X. For 0<α<1, Hölder bounds E_L[X^α G^(1−α)1_bad] by (E_L[X 1_bad])^α (E_L[G1_bad])^(1−α), again exponentially small; E_L[X1_bad] is exponentially small by Cauchy–Schwarz. Hence replacing L by U changes the Rényi moment only exponentially little; its prefactor (E_L G)^(α−1) is equally negligible. For the forward KL, the additional term E_L[X log G] is bounded using log G≤log n!, the rare-event probability, and fixed moments of X. The reverse KL adjustment uses E_L[G1_bad] and |log X|+log G=O(n log n). These estimates prove all stated replacements.

Finally TV(Q,L)=E_L|δ|/2. The Gaussian limit and uniform integrability give √n TV→E|N(0,2)|/2=1/sqrt π. Since TV(U,L) is exponentially small, this is also the Q,U result.

## 4. Exact small-board and trace checks

Enumerated all 33,864 labeled boards of orders 3–6 (8,64,1024,32768) with exact integer subset-DP H. For the wedge A computed from scores, the exact third trace identity matched on all four orders. For n=3,4,5,6 the third centered wedge moments are 2/9,0,−.06,−.071111…, respectively. Full normalized Hamilton third moments are .222222…,0,.012222…,.001111…, showing that the large-n positive correction cannot be read from the wedge alone. Computed both forward and reverse divergences on exact H histograms; small n is not used as an asymptotic proof. The Gaussian/tail ledger is the all-order proof.

Three further lenses:
- [Sharp normal rate and signed first correction](https://github.com/eliottcassidy2000/math/blob/56ded0d653f88077c628a5d582601bd3477108cb/05-knowledge/results/tournament_hamilton_walsh_stein_sharp_normal_rate_20261211.md), whose smooth skew correction independently predicts the same positive third term.
- [Marked Burnside count and label-loss law](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md), which controls the distinct class-uniform correction.
- [Resource-budget view of orbit entropy and module census](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/euclid-crypto033-tournament-orbit-entropy-module-census.md), where retaining the full sampling law matters independently of an invariant count.

No conclusion about coverage of individual Hamilton values, exact minimal class entropy, the sparse comparison endpoint, or unrestricted Chan–Pak follows. The next useful information measure is the corresponding entropy deficit of **self-converse** tilings relative to their uniform classes, retaining the fixed reversing mark rather than assuming the ordinary wedge law.
