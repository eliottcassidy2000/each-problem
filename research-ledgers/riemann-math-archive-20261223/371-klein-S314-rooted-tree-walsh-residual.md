# Transfer 371 — Klein S314: exact rooted-tree Walsh coefficients, second-order Hamilton/tree split, and strong counterexamples

Source: [Klein 2026-07-16 S314 continuation 9](https://github.com/eliottcassidy2000/math/commit/eec0a38a94cfde7f2f7378f902b1115e132e05e1), chronological index3935, 371/5047. The session's archived Lean composition-defect proof supplies the 3c3 and reversal suite; no new Lean build is claimed. Its determinant-shadow question is answered exactly below for uniform random tournaments and separately for deterministic counterexamples. Related [transfer366 forest-coefficient mean closure](https://github.com/eliottcassidy2000/each-problem/commit/0d2f8ae265289a2b7f87221c7d815288d1f511fd).

## 1. All-degree rooted-tree Walsh formula

Fix independent fair skew signs X_ij=+1 when i→j, X_ji=−X_ij, use reference orientation i<j on unordered edges. τ_r counts oriented spanning trees directed *toward* root r (out-Laplacian L=D_out−A). τ=Σ_r τ_r. Means τ_r=n^(n−2)/2^(n−1), τ=n^(n−1)/2^(n−1), H=n!/2^(n−1). Write normalized variables Y_r=τ_r/Eτ_r, Y=τ/Eτ and X=H/EH; use X_ij only for the skew signs.

For a Walsh support S, if S is not a forest its tree coefficient is zero. If S is a forest with k=n−e components C, e=|S|, include singleton components. In each choose any anchor, define ε_C(v)=(-1)^distance(v,anchor), b_C=Σ_{v∈C}ε_C(v), s_C=|C|. Let σ(S) be the sign product of the arcs of S directed toward the chosen anchors. Then the relative Walsh coefficients are
```
Yhat_r(S) = n^(-e) σ(S) s_(C_r) ε_(C_r)(r) ∏_(C≠C_r) b_C
Yhat(S)   = n^(-e) σ(S) ∏_C b_C .
```
Changing any anchor flips both its sign factor and all its ε values by the same sign, so the formula is invariant. This is a signed component-imbalance selection rule. Any balanced component kills the scalar tree coefficient; one balanced component permits rooted coefficients only on that component; two balanced components kill all rooted coefficients. This complements Hamilton's more restrictive even-path support rule: trees need not be paths.

Proof: expand each oriented spanning tree product of (1±X_ij)/2. Only spanning trees containing S contribute to its coefficient. Contract the forest components: Cayley's weighted tree identity gives n^(k−2)∏ s_C containing trees (also true for k=1 with value 1). Proof of that identity is Prüfer code on k component labels: a quotient vertex of degree d contributes s_C^d endpoint choices, hence ∏s_C times (Σs_C)^(k−2). On every fixed quotient tree, each nonroot component's outgoing attachment vertex is independently uniform among its s_C sites; the root component is oriented toward r. Moving an exit within its component reverses exactly the edges on the connecting path, so its expected sign is b_C/s_C after anchoring. Multiply and normalize by the total n^(n−2) undirected spanning trees. Averaging over roots replaces s_C ε(r) by s_C b_C and sums s_C=n. This proves both formulas, including constant coefficient one and k=1.

## 2. Exact covariance and variance series

For Hamilton paths the normalized Walsh coefficient on a disjoint union of c paths of positive even edge lengths, total e=2m, is 2^c σ_path/(n)_e; otherwise zero. This follows by concatenating the path blocks with isolates in all orders; reversing an odd-edge block cancels; each even block contributes two orientations. An even-edge path has odd number of sites, and with an anchor at an end its bipartition imbalance is 1; its scalar tree coefficient therefore has exactly the same sign, n^−e σ_path.

The number of such named supports with e=2m and c components is
```
(n)_(2m+c)/(2^c c!) · binom(m−1,c−1)
```
by ordering sites, composing m into c positive half-lengths, then removing block permutations and path reversals. Parseval gives the exact positive covariance
```
Cov(X,Y)=Σ_{m≥1} Σ_{1≤c≤min(m,n−2m)}
  binom(m−1,c−1) binom(n−2m,c) / n^(2m).
Var(X)=Σ over the same indices binom(m−1,c−1) binom(n−2m,c) 2^c/(n)_(2m).
```
For the tree variance define t_1=1 and, for s≥2,
```
t_s=(1/2)Σ_{a=1}^{s−1} binom(s,a) a^(s−a−1) (s−a)^(a−1) (2a−s)^2 .
```
This is the sum of squared bipartition imbalances of all named s-site trees, by the bipartite matrix-tree count (each bipartition counted twice). Then
```
Var(Y)= n![z^n] exp(z+Σ_{s≥2} t_s n^(−2(s−1)) z^s/s!)−1 .
```
Exact series for every order, no spectral approximation.

Leading contributions: t_2=0,t_3=3,t_4=16. One size-3 component contributes (n−1)(n−2)/(2n³); one size-4 component contributes 16 binom(n,4)/n^6; two size-3 components contribute (n)_6/(8n^8). All remaining components contribute O(n^−3): for s≥3, the normalized one-component budget is bounded by (n^s/s!) s^s n^(−2s+2) ≤ e^s n^(2−s), with products summed by exponential generating bounds. Hence
```
Var(Y)=1/(2n)−17/(24n²)+O(n^−3).
Cov(X,Y)=1/n−3/(2n²)+O(n^−3).
Var(X)=2/n+O(n^−3).
E[(X−2Y+1)^2]=19/(6n²)+O(n^−3).
```
For the last two series, (n)_r≥(n/e)^r (geometric mean of largest r factors ≥ entire geometric mean) and c≤m bound the sum with m≥3 by a geometric O(n^-3); expand m=1,2 directly. Therefore the determinant shadow and H have correlation tending to one for a uniform random board, despite exact finite nonidentifiability. This is a typical fluctuation law, not an extremal statement.

## 3. The first residual is not Gaussian alone: a Gaussian plus a centered chi-square

Let s_i=Σ_j X_ij be the signed outgoing score. Let W be the sum of signed wedge products using path orientation; W=−(Σ_i s_i²−n(n−1))/2. Let D be the sum over unordered pairs of vertex-disjoint wedges of their signed product. The degree-two coefficient of X is 2/(n)_2 times W, that of Y is n^−2 times W. Difference X−2Y+1 at degree two is negligible after multiplication by n in L². The only degree-three supported tree type is a four-site star (imbalance magnitude 2, the four-site path is balanced). Its signed coefficient gives
```
Y_3 = 2/n³ Σ_i Σ_{j<k<l} X_ij X_ik X_il
     = (1/(3n³)) Σ_i s_i³
```
because Σ_i s_i=0 and X_ij²=1. The degree-four two-wedge term of X−2Y has coefficient 4/(n)_4−2/n^4, all other degree-four types having variance O(n^−3). The tail estimates just proved show that after multiplication by n only the two-wedge term and tree star term survive in L².

Moreover W²−E W²=2D+R with E R²=O(n^5). For overlapping wedge pairs with no common edges the union has ≤5 vertices, each resulting degree-four support having bounded multiplicity. If one edge cancels, degree-two supports that are wedges have O(n) possible shared-edge completions and there are O(n³) such supports; disjoint-edge supports have O(1) completions and there are O(n^4). Identical wedge contributions are the constant E W². Orthogonality gives the stated bound.

The two normalized multilinear variables W/n^(3/2) and (Σ_i s_i³)/n² (the cubic is the star sum) converge jointly to independent normal variables with variances 1/2 and 6. Here is a direct replacement proof. Replace the independent edge bits one at a time by independent standard Gaussians. Each variable has influence O(n^−2) in each normalized polynomial: an edge sits in O(n) wedges and O(n²) stars. Its derivative is degree 1 or 2 respectively; its third absolute moment is O(n^−3), by the fourth-moment bound for linear and diagonal-free quadratic forms in independent symmetric Gaussian/Rademacher variables (expand even-degree edge patterns; the paired terms and four-cycles are bounded by C times the squared sum of squared coefficients, via Cauchy–Schwarz/tr B^4≤(tr B²)^2). Taylor to second order in a bounded smooth test of the pair, using matching means and variances, gives O(n²·n^−3)=O(n^−1) total error.

Under Gaussian signs, scores have law sqrt(n)(Z_i−mean Z), with iid standard normals Z_i, because their covariance is nI−J. The Gaussian wedge polynomial differs from the centered score square expression only by the individual Gaussian edge-square terms, whose variance is O(n²), negligible at scale n^(3/2). The Gaussian star polynomial differs from the score cubic expression by repeated-edge terms 3Σ_i Σ_{j≠k}(g_ij²−1)g_ik; the all-cubic and linear terms cancel by skew symmetry. These Hermite terms have variance O(n³), negligible at scale n². The score quadratic and cubic thus converge by the ordinary bivariate iid CLT for (Z_i²−1,Z_i³−3Z_i), covariance zero; centering by the sample mean contributes only o_P(1) after normalization. This proves the joint claim.

Combining:
```
n(X−2Y+1) ⇒ (Z²−1)/2 − (2/3)sqrt(6) · G,
Z,G independent standard normals.
```
The two variances are 1/2 and 8/3, summing to 19/6 from exact second moments. As explicit converse-sensitive companion reads, let Y^op be the normalized total tree count of the converse. The odd star flips sign under converse and wedges do not:
```
n(X−Y−Y^op+1) ⇒ (Z²−1)/2,
n(Y−Y^op) ⇒ (2/3)sqrt(6) G ,
```
jointly independent in the limit. A degree-three marked asymmetry is visible here despite the archived reversal-invariant composition defect. This is only a random-board limit.

## 4. Root ranking: why exact discords coexist with asymptotic agreement

For a fixed root r the coefficient of Y_r−Y vanishes whenever r is an isolated site of S. Its degree-one part comes from a single edge incident to r, balanced component size 2, and equals −2s_r/n. For the tail, root-component size s≥2 costs at most 4s² binom(n−1,s−1) s^(s−2) n^(−2(s−1))=O(s e^s n^(1−s)); other components have the preceding scalar budgets. Sizes≥3 and size2 with additional components together have squared norm O(n^−2). Uniformly in r,
```
Y_r−Y = −2s_r/n + R_r, E R_r²=O(n^−2).
```
Thus in-arborescence rank is typically the reverse of outdegree; the out-arborescence rank of the converse is typically the same. For a specified pair, the score difference is a sum of 2(n−2) independent fair signs plus twice their mutual sign. The standard binomial concentration function bounds Pr(|s_r−s_q|≤n^(1/6)) by O(n^−1/3). Outside that window a discord requires |R_r−R_q|≥2n^−5/6, whose probability is O(n^−1/3) by Chebyshev. Hence the expected fraction of strict score comparisons with wrong or tied tree-rank is O(n^−1/3) (there may still be many such pairs). This explains why the archive's exact rank discord does not persist at positive fraction in the uniform ensemble.

## 5. Finite census and deterministic nonidentifiability

Independent labeled tree/Prüfer and permutation Walsh checks through n=7:
| n | forest supports | root coefficient checks | Cov(X,Y) | Var(Y) |
|---:|---:|---:|---|---|
|3|7|21|1/9|1/27|
|4|38|152|1/8|13/256|
|5|291|1455|76/625|4183/78125|
|6|2932|17592|49/432|5471/104976|
|7|36961|258727|12300/117649|97403409/1977326743|

277947 rooted checks; Hamilton coefficients also agree on all 40229 forest supports (off-forest supports absent by construction). The canonical tournament census using lexicographic bit0 corresponding to smaller→larger yields:
|n|unlabeled classes|strong|score-multiset,H keys|split by sorted τ vector|win-tree vs score strict discord instances|
|--:|--:|--:|--:|--:|--:|
|3|2|1|2|0|0|
|4|4|1|4|0|0|
|5|12|6|11|1|1|
|6|56|35|40|14|20|
|7|456|353|242|104|278|
Rounded or aggregate interpretation of discord is not needed. Orbit representatives affect labels, not the number of strict discord pairs. Among the 353 strong classes at seven the multiset of **paired** (score,τ_r) separates all classes (also through six). On all classes, already n=6 masks72/73 have matching sorted score and τ vector but H=15/13. That pair is not strong. No exclusion is claimed at n=8.

A strong **infinite** deterministic obstruction to identifying H from even the entire Laplacian spectrum and every named score and τ_r: use the peer's [nine-site cospectral triangle flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) with row masks
```
(156,105,58,480,202,337,389,294,23)
(154,108,57,480,202,337,389,294,23).
```
Both regular, τ_r=28114 each, det(tI+L)/t coefficients descending [1,36,576,5346,31462,120168,290782,407439,253026]. H=3281,3275, ordered two-cover sum allowing empties P2=49684,49648 (independent determinant and subset-path replay). Thus same forest polynomial but distinct H already at 9.

For all orders n=11+r, r≥0, prepend a transitive r-block to each nine-site founder to form A, then use a cyclic wrapper A→b→c→A. Both resulting boards are strong. Their Hamilton counts are H(A)+P2(A): when c occurs first among the apices it precedes all of A and b follows; when b occurs first the two apices are consecutive and split A into two paths, possibly empty. Ordinal transitive padding keeps H unchanged and multiplies P2 by 2^r, hence exact H difference 6+36·2^r. For trees, separate the 9-vertex founder's zero-sum subspace and the quotient in which the founder is one weighted site and all other vertices remain singleton. Regularity and uniform cross-arcs give an invariant direct sum, with identical shifted Laplacian spectra on the internal subspaces and identical quotient matrices. The positive left null vector is constant within the nine-site module (uniform within it satisfies internal degree balance) and determined by the common quotient up to scalar. Strong connectivity makes it unique up to scalar; the scalar is fixed by total τ, the coefficient of t in the common determinant. Thus every named τ_r agrees and every score agrees. This is an infinite strong counterexample, with modules; it is not a module-free construction.

## Replay core

Generate each labeled tree by Prüfer code, orient toward each root. For its n−1 edge constraints with signs (b_i,s_i), enumerate all subsets S and accumulate signed products in integer arrays for τ_r (these arrays are the raw Fourier coefficients times 2^(n−1)). For every permutation do the same with its ordered adjacent arcs to obtain the corresponding raw H arrays. For each forest support compare the arrays with the rooted formula times n^(n−2) and H formula times n!. Check constant coefficients and the displayed covariance by exact rational dot products. The forest supports can be gathered directly by enumerating every subset of each Prüfer tree. For the class census, lex pairs i<j, bit1 means j→i; loop masks in increasing order, mark all n! relabelings of each first unseen mask, compute out-Laplacian principal minors by exact Bareiss and H by endpoint subset DP; key by score-multiset and H and collect sorted τ vectors. For ranking use reversed Laplacian minors compared to outdegree. For the two nine-row masks use the same exact subset DP for H on every induced set; P2=Σ_S H(T[S]) H(T[V\S]) with H(empty)=1. No new Lean build was performed.

## Cross-archive lenses
- [Catalan weighted cut tree](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/research/hardy_erdos600_weighted_catalan_mass_cut_tree_20261213.md) keeps the signed component charge. Here b_C controls actual integer rooted support before statistical averaging; can a charge-sensitive quotient separate deterministic tree/H fibers?
- [Gaussian cubic score fiber/area ledger](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/kaczynski_gaussian_cubic_score_fiber_exact_area_classification_20261211.md) distinguishes cubic orientation data from degree-only data. The exact star term has a converse-sensitive normal limit here; can conditioned regular boards force a new leading residual?
- [Koizumi domino logarithmic covariance](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/research/koizumi-domino-logarithmic-fluctuation-covariance.md) separates joint resonant modes from individual fluctuations. Here the common Walsh supports yield a literal covariance series, and disjoint from them the rooted star survives.
- Peer [full ordered-cover/Kemeny split](https://github.com/eliottcassidy2000/each-problem/commit/77cf4ea8da036c3d19c511ab2e122df76acbe543) uses a cyclic strong wrapper on literal ordered-cover data; the wrapper here preserves named determinant data but not H. The inverse question is whether one can preserve both the tree vector and the whole cover polynomial while changing Kemeny on a module-free family.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The exact translation is from rooted oriented-tree constraints to Walsh forest charges; only common support contributes covariance. Asymptotic perfect correlation is not a reversible map.

No global Chan–Pak, Kemeny classification, absolute-shtuka or LRC claim.
