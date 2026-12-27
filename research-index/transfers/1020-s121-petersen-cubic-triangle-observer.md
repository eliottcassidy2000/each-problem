# Transfer 1020 — the Petersen register is recovered at the third triangle moment

Pinned archive index 756/raw 757, [Opus S121](https://github.com/eliottcassidy2000/math/commit/1ba5093ef9ee87fe90ab878def344eb4a647d922). The ten arc endpoints at order five are exactly the vertices of the Petersen Kneser graph KG(5,2), with 15 disjoint-pair edges. This is not the ordinary odd-cycle packing conflict graph: vertex-disjoint cycles are stricter than arc disjointness. At order five no two directed triangles are vertex-disjoint. We find a literal probabilistic reconstruction that makes the Petersen bridge more than a count.

## 1. A universal third-moment theorem

Take a uniform random tournament on n labeled vertices, with independent fair edge signs. For each named unordered triple A let T_A be the indicator that it forms a directed triangle. Every T_A is Bernoulli with p=1/4. Distinct T_A,T_B are independent: if their supports share at most one site, they use disjoint arc variables; if they share two sites, conditioning on the shared arc leaves both success probabilities 1/4 and leaves the other arc variables independent.

For three DISTINCT triples A,B,C, the centered triple moment is
```text
E[(T_A−1/4)(T_B−1/4)(T_C−1/4)] =
 −1/64  if A,B,C are three different faces of one four-set;
 0      otherwise.
```
To prove this, direct the three signed arc variables around any cyclic ordering of A. The triangle indicator is (1+u v+v w+w u)/4 (it is one exactly when all three cyclic signs agree). Consequently every summand in the centered product has two distinct arc variables from each triple, six arc factors in total. For nonzero expectation every distinct sign variable must occur an even number of times. Each variable appears at most once per centered factor, so it occurs twice and the three wedges must share different arc variables pairwise. This requires each pair of named triples to meet in two vertices, with the three shared arcs distinct. Given A={p,q,a}, B={p,q,b}, the third triple must contain a,b and one of p,q; equivalently the three are faces of the same four-set.

On four vertices at most two directed triangles exist: the triangle count is 4−sum_v binom(d_v,2), and the four outdegrees sum to six, making the binomial sum at least two. Thus the joint all-one probability for a three-face bank is zero. Pair independence means the centered triple moment equals that joint probability minus 1/64, as claimed. In all other cases no nonzero Walsh summand exists.

This also gives the entire third centered moment of the unmarked triangle count C_3:
```text
Var(C_3) = (3/16) binom(n,3)
E[(C_3−E C_3)^3] = (3/32)binom(n,3) − (3/8)binom(n,4).
```
The diagonal term is the standard Bernoulli third moment; the terms with exactly two equal triples vanish by independence. Each four-set contributes four unordered triples of faces and each ordered triple contributes −1/64. For n=5 this is −15/16; it becomes increasingly skewed relative to small-order shapes, but is not a claim of non-Gaussian limiting behavior.

## 2. The Petersen graph from black-box third moments

At n=5, label each triple by its complementary pair e. The third-moment tensor above is −1/64 precisely on three distinct edges e,f,g of K_5 having a common endpoint. There are 5*binom(4,3)=20 such triples of arc coordinates, among the binom(10,3)=120 distinct coordinate triples. Every other triple moment vanishes, and every distinct pair covariance vanishes. In particular two kinds of independent three-sets of the Petersen graph look identical to the graph restricted to those points (both have no edges): a 3-edge star of K_5 and a triangle of K_5. Their cubic triangle observables are different.

Recover the five original labels from the tensor without giving their names: maximal sets of four coordinates with every triple moment negative are exactly the five stars. Indeed three negative coordinates share one endpoint and a fourth making every triple negative must share that same endpoint, by taking two of the original edges whose intersection is only that endpoint. Two arc coordinates are incident in K_5 iff they belong to one recovered star. Complement this incident-pair graph to recover Petersen adjacency. Thus the full geometric arc-pair register is invisible at degree two but reconstructed at degree three, up to a permutation of the original five labels.

This is also the ordinary Lie-algebra incidence relation: the basis F_ij=E_ij−E_ji of so(5) is indexed by these ten unordered pairs. Two distinct basis vectors commute precisely when their pairs are disjoint; in the intersecting case their bracket is a nonzero signed third basis vector. So the recovered Petersen edges are the commuting basis pairs, rather than an asserted cycle-packing identity. The inclusion so(n)↪so(n+1) has vector-space complement of dimension n, with these new incident pair generators.

## 3. All-order reconstruction of the triple-coordinate labels

For n≥5, the same tensor recovers the underlying labels from the unlabeled set of triangle coordinates, not just at order five.

1. Join two distinct coordinates iff there exists a third with negative triple moment. This is exactly the Johnson graph J(n,3), i.e. same-two-site incidence. If they share two sites, their union is a four-set and any other face supplies the third coordinate. The converse follows from the theorem.
2. Every maximal clique of J(n,3) is either the triples containing one fixed pair ("star") or the four triples of one four-set ("top"). Indeed choose adjacent A=P∪{a},B=P∪{b}; a common neighbor either contains P or lies inside P∪{a,b}. If there is a neighbor of the second kind not containing P, then no vertex outside their four-set can lie in the clique, since it would contain P and meet that neighbor in at most one label. Otherwise all members contain P. Both full cliques are maximal for n≥5.
3. The tensor distinguishes these two kinds even at n=6, where both sizes are four: every distinct triple of top members has negative moment, whereas every distinct triple of star members has zero moment. The star has size n−2≥3. Thus the stars recover the unknown original pairs.
4. Two distinct pair-stars share a triangle coordinate iff their original pairs share a site. The star intersection graph is consequently the line graph of K_n. Its maximal cliques of size n−1≥4 are exactly the original vertex stars (the other maximal cliques are triangles of K_n, size three, by the elementary pairwise-intersecting pair classification). These recover the n vertices and all original pair labels. Each triangle coordinate is recovered as the unique three-set containing its three pair labels.

It follows that the automorphism group of the named third-moment tensor, for n≥5, is precisely the permutation group S_n acting on triples. Inclusion of the tensor rules out the exceptional complement symmetry of the Johnson graph at n=6. No automorphism of a particular realized tournament is inferred; this is a symmetry of the joint probabilistic observer across the uniform ensemble.

## 4. Reconcile the three order-five OCR conventions

An exhaustive 1024 labeled tournament census gives mean H=15/2, Var(H)=285/16, as S121 says. Grouping by the exact sorted score vector, only the fiber 12223 has variable H: counts 120,120,40 at H=11,13,15. The other eight score vectors each have a unique H. Its mean is 87/7, and the overall expected conditional variance is 15/28. This gives
```text
1−OCR_full = (15/28)/(285/16)=4/133.
```
For the scalar squared-score *linear regression*, only the degree-two Walsh component of H is recovered. Its 30 wedge coefficients each have magnitude 3/4; the 60 four-edge path coefficients have magnitude 1/8. Their energies are 135/8 and 15/16, summing to 285/16, so 1−R²_linear=1/19. Indeed sum of squared scores is exactly the signed sum of wedges plus constant, and this is proportional to the degree-two projection. This reconciles the separate archived 18/19 claim, which used a linear predictor rather than full score-fiber expectation. Uniform weighting of the 12 isomorphism classes instead has Var(H)=206/9 and residual 2/3, giving 1−OCR_iso=3/103. No one of these conventions can be substituted for the others.

Direct enumeration also checked all 45 pairs of distinct triangle indicators (64 joint successes among the 1024 boards) and all 120 distinct triples: 20 zero-joint-success stars, 100 with exactly 16 joint successes, matching the tensor. For the H check, used the standard endpoint subset recurrence dp[mask,v]=sum_{u in mask−v,u→v} dp[mask−v,u] and grouped by sorted row sums. Isotypes were deduplicated by the least arc mask over the 120 relabelings of each board. The structural argument does not depend on the census.

## Cross-index

- [Petersen–Kneser–Cayley S116](https://github.com/eliottcassidy2000/math/blob/487440876d03015a756a148d7c0bd749e3f7a120/04-computation/petersen_kneser_cayley_s116.py) explicitly warns against its historical conflation of the disjoint-pair and cycle-conflict carriers. The cubic tensor gives a corrected literal bridge.
- [Tetrahedral frieze and ternary MC3](https://github.com/eliottcassidy2000/math/blob/487440876d03015a756a148d7c0bd749e3f7a120/research/tournament-simplex-frieze-pfaffian-and-mc3-ternary-return.md) detects a four-site Pfaffian-three obstruction by a switched determinant chart. Here four-site information first emerges from a third rather than a second moment.
- [OCR exact rational archive](https://github.com/eliottcassidy2000/math/blob/487440876d03015a756a148d7c0bd749e3f7a120/04-computation/ocr_exact_rational.py) uses squared-score regression, explaining its denominator 19 rather than the conditional denominator 133.

This complements Hardy's recent Pfaffian coefficientwise spectral law: exact marks, including a third moment retaining the shared tetrahedron, can preserve information a scalar spectrum or pair histogram does not. A further challenge is whether a fourth-degree mark can read actual orientation information beyond this uniform-ensemble label recovery; the current operator contains no individual tournament orientation data. Searched abstract-structures, numerology, translations and each-problem for the Petersen/Pfaffian terms; no relevant excerpts returned. No conclusion about existence of the degree-57 Moore graph, Pollock or absolute shtuka.
