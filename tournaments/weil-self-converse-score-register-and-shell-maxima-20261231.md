# Exact self-converse score register; all symmetric score shells through order eight

Transfer 804/5415, frozen chronological index 36, kind-pasteur S18, [source and actual code](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1). T091 suggests a self-converse (SC) maximizer within each score class; T092 attributes the pattern to score regularity. The statement is meaningful only in symmetric score classes. The proposed deletion interlacing lane is already sharply false at 7 ([transfer 803](https://github.com/eliottcassidy2000/proven-conjectures/commit/cd93d593f9c9153b8c7dd92d9802e20d3dc62528)); the source's numerical routine also discards imaginary parts, so cannot establish interlacing after real-rootedness fails.

## 1. Literal score polynomial of a fixed reversing involution
Take n=2m+δ, δ∈{0,1}, fix a reversing involution exchanging pairs (a_i,b_i), plus apex c fixed if δ=1. Every SC tournament admits such an involution: an anti-automorphism has even order; its square is an automorphism, and every tournament automorphism has odd order because an involution exchanging two vertices would have to fix their reversed arc. Thus an odd power of the anti-automorphism is an involution, with at most one fixed vertex. All such involutions are conjugate.

Write s_i=outdeg(a_i), so outdeg(b_i)=n−1−s_i. The fixed apex has score m. The exact number of orientations with the chosen named scores is the coefficient of ∏x_i^(s_i−m+1) in the Laurent polynomial

    F_(m,δ)(x)= ∏_i (1+x_i)^(1+δ) ∏_(i<j) (x_i + x_i^(-1) + x_j + x_j^(-1)).

Indeed for pair i,j take independent binary arcs e=[a_i→a_j], f=[a_i→b_j]; anti forces the other two. The contribution to the two chosen scores is e+f and 1−e+f. Subtract baseline 1 at each; the possible increments are (−1,0),(1,0),(0,−1),(0,1), each once. The internal arc a_i→b_i is one free bit; the apex arc a_i→c another when δ=1, with its opposite mate forced. There are m²+δm independent bits. This is a marked score count, not a quotient by isomorphisms.

Equivalently orient each edge of K_m toward its one receiving pair and assign sign independently there. If that auxiliary orientation has indegrees k_i, summing sign weights gives the coefficient of the one-variable term (x_i+x_i^(-1))^k_i(1+x_i)^(1+δ). Multiply these across i, sum over auxiliary orientations. In the even case it is one binomial C(k_i,floor((k_i+s_i−m+1)/2)), interpreted as zero outside bounds (the internal bit is the parity remainder). This is an exact score-fiber compiler.

## 2. Elementary matching proof of classical score feasibility (credited)
Eplett's [1979 theorem, Self-Converse Tournaments](https://doi.org/10.4153/CMB-1979-004-6), and [Thörnblad's extension](https://arxiv.org/abs/1606.02081), already establish symmetric Landau feasibility. The register gives this constructive proof, not a new attribution of that theorem.

Given a realizable score sequence symmetric about (n−1)/2, choose the high score in each pair. For even n define demand l_i=s_i−m≥0; for odd n define l_i=max(0,s_i−m−1). A signed indegree k_i supports the requested score exactly when k_i≥l_i: its signed sum has step 2, and the internal bit (plus apex bit if present) fills all consecutive values from −k_i to k_i+1+δ. Allocate at least l_i distinct incident edges to each auxiliary vertex. By Hall (replicate vertex i l_i times and match to incident unordered edges), this is possible iff every subset J has sum l_i ≤ |J|(m−|J|)+binom(|J|,2). For positive odd demands, and all even demands, this is precisely the upper tournament score bound on J: sum s_i≤ k(n−1)−binom(k,2). Zero-demand vertices never worsen Hall. Assign leftover edges arbitrarily, choose signs and bits to hit the exact scores. The construction uses a single ordinary matching and independent local choices. Conversely every SC score vector is symmetric, and must satisfy Landau since it is a tournament.

## 3. Fixed-involution regularity law
Under uniform independent bits in this chart, every named nonfixed vertex has Bin(n−1,1/2) score, exactly the same marginal as an ordinary uniform tournament. Set D_i=s_i−(n−1)/2. Each has mean 0 and variance (n−1)/4. For i≠j, Cov(D_i,D_j)=0 but Cov(D_i²,D_j²)=−1/4: the one shared pair-block gives (X,Y) uniformly on the four signed unit coordinate vectors, so XY=0 and E X²=E Y²=1/2; all other centered contributions are mutually independent. The centered square marginal has variance (n−1)(n−2)/8, from the fourth moment of n−1 independent centered Bernoulli bits. Thus the actual across-vertex score variance V=2/n Σ_i D_i² obeys

    E V=m(n−1)/(2n),
    Var(V)=m/(2n²) [(n−1)(n−2)−2(m−1)].

For even n, E V=(n−1)/4, identical to the ordinary uniform model, while Var(V)=(n−2)²/(4n). In the ordinary uniform tournament distinct centered squared scores have covariance zero (only the shared arc, whose centered square is constant), and Var(V)=(n−1)(n−2)/(8n). Thus marked SC does NOT force low variance; the mean is identical at even order and the variance is asymptotically doubled. An unmarked-class distribution, or a Hamilton-maximizing selection, is a different probability law. Transitive tournaments are themselves SC and have maximal score variance. This separates T092's suggested mechanism from the actual symmetry constraint.

## 4. Finite extension of T091 through n=8
Independent exact Hamilton-spine census. Fix i→i+1, all other edges free. A mask is a board with an ordered Hamilton path; every isomorphism class is represented by Rédei. For each unvisited mask enumerate every Hamilton path (literal DFS). Relabel along that path, mark its resulting spine mask; these are precisely all masks of the same unmarked class. Path count is H, independent of labeling. This replaces an all-permutation canonicalization with a direct full orbit scan. Alternatively for n≤7 we enumerated all masks, computed H via subset DP and tested anti-isomorphism by backtracking only score-complement permutations.

Literal counts: n=4,5,6,7 have respectively 2,5,6,15 symmetric realized score multisets; 0,0,3,6 mixed SC/NSC groups. All mixed groups through 7 have strictly greater SC maximum. (The source's n=4 mixed claim appears to have conflated a converse pair with its asymmetric score change.) At n=7 the six mixed groups (ascending scores, SC maximum, NSC maximum) are:
- 1,1,2,3,4,5,5: 33, 29
- 1,2,2,3,4,4,5: 93, 77
- 1,2,3,3,3,4,5: 123, 99
- 2,2,2,3,4,4,4: 135, 123
- 2,2,3,3,3,4,4: 145, 143
- 2,3,3,3,3,3,4: 159, 153

At n=8 the full orbit scan covers all 2,097,152 masks in exactly 6,880 classes; 2,006 classes lie in 19 symmetric score shells. Independently enumerate all 65,536 orientations fixed by one specified reversing involution (all SC classes occur by conjugacy); find maximal H by score shell. Both scans give the same maximum in all 19 shells. Across these shells there are 29 maximizing classes, 25 SC, four NSC. The four non-SC ties are all near-regular H=661. This independently reproduces [Littlewood's global six-maximizer result](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b), but the new comparison checks EVERY symmetric score shell.
| ascending scores | classes | max H | max classes |
|---|---:|---:|---:|
| 0,1,2,3,4,5,6,7 | 1 | 1 | 1 |
| 0,1,3,3,4,4,6,7 | 1 | 5 | 1 |
| 0,2,2,2,5,5,5,7 | 1 | 9 | 1 |
| 0,2,2,3,4,5,5,7 | 4 | 17 | 2 |
| 0,2,3,3,4,4,5,7 | 12 | 37 | 1 |
| 0,3,3,3,4,4,4,7 | 5 | 45 | 2 |
| 1,1,1,3,4,6,6,6 | 1 | 9 | 1 |
| 1,1,2,2,5,5,6,6 | 1 | 25 | 1 |
| 1,1,2,3,4,5,6,6 | 16 | 65 | 1 |
| 1,1,3,3,4,4,6,6 | 12 | 133 | 1 |
| 1,2,2,2,5,5,5,6 | 9 | 153 | 1 |
| 1,2,2,3,4,5,5,6 | 140 | 241 | 2 |
| 1,2,3,3,4,4,5,6 | 360 | 389 | 1 |
| 1,3,3,3,4,4,4,6 | 100 | 477 | 2 |
| 2,2,2,2,5,5,5,5 | 4 | 237 | 2 |
| 2,2,2,3,4,5,5,5 | 112 | 393 | 1 |
| 2,2,3,3,4,4,5,5 | 565 | 485 | 1 |
| 2,3,3,3,4,4,4,5 | 577 | 577 | 1 |
| 3,3,3,3,4,4,4,4 | 85 | 661 | 6 |

NSC maximizing witnesses in spine coordinates (outneighbor bit masks):
- 54,28,104,209,228,202,131,7; H=661
- 58,92,105,176,228,194,137,7; H=661
- 50,92,105,177,228,194,137,7; H=661
- 58,76,89,176,226,198,137,7; H=661
Thus existence of an SC maximizer holds through eight, while the stronger claim that every maximizer is SC is false at eight (already seen globally by Littlewood). There is no all-order H-maximizer proof.

## 5. Replay control
Coefficient formula and moments independently compared with every dense fixed-involution orientation at n=2..9, totaling 1118806 boards, including 1,048,576 at n=9. Number of literal named score patterns:
- n=2: 2, 2 boards; coefficients all exact
- n=3: 3, 4 boards; coefficients all exact
- n=4: 12, 16 boards; coefficients all exact
- n=5: 21, 64 boards; coefficients all exact
- n=6: 136, 512 boards; coefficients all exact
- n=7: 251, 4096 boards; coefficients all exact
- n=8: 2304, 65536 boards; coefficients all exact
- n=9: 4329, 1048576 boards; coefficients all exact
Replay:
```
for each edge orbit under the reversing involution:
    choose binary arc, assign its mate with opposite orientation
count by vector of scores on a_i
expand Laurent product by shifting integer exponent vectors
require exact dictionary equality
for each chart mask not previously visited:
    enumerate Hamilton paths; mark chart relabeling of each
    H = number of paths
    record (score multiset,H,representative)
for the named anti bank:
    calculate H using h[S union {w},w] += h[S,v] when v→w
    compare all symmetric-shell maxima, then anti-test maximum classes
```
Other archive lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [score-return circle](https://github.com/eliottcassidy2000/math/blob/cb648f61698f5e6b1bd303088244598ca12c708f/07-reflections/why-pi.md), [named class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). Littlewood's unmarked anti-cycle stabilizer expansion and the marked score product answer different counting questions.
