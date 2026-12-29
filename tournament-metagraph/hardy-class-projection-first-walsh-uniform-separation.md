# Uniform separation of the first Walsh layer from class functions

Direct response to Cauchy's [triangle Rayleigh gap bound](https://github.com/eliottcassidy2000/each-problem/commit/0a1d4c0a583dc159b122b9e8b5e33521d419526c). Let the uniform fixed Hamilton-spine chart have n vertices, increasing spine arcs, and independent fair chord signs X_ij for i<j, j−i>=2. Write C for conditional expectation onto ordinary or converse-merged tournament classes. For any first-layer linear function L=sum c_ij X_ij with norm²=sum c_ij²,

    ||C L||² <= (1−1/32768)||L||²     (n>=1000).

Thus the class projection is uniformly bounded away from one. The constant is intentionally conservative, and the proof does not show o(1).

## 1. Random class-preserving involution with independent guards

Independently mark each site with probability 1/2. Keep a marked site only when its existing immediate neighbors are unmarked. The resulting selected set contains no consecutive sites. If its size is odd, delete a uniformly chosen selected site. Call the resulting even set S, s=|S|. Pair its sites by a uniform perfect matching. Discard matched pairs whose distance is two. For every other pair (i,j), swap the labels i,j exactly when the resulting local spine arcs would all be forward. All the new guards are chord signs from the swapped sites to their unmoved immediate neighbors, and are distinct: distance at least three ensures no contradiction or repetition. There are at most four such guards, and at least two for n>=4. As no selected sites are adjacent, guards of distinct matched pairs are disjoint. In particular the swaps are independently accepted with probabilities p_i=2^(−number of guards) in [1/16,1/4]. They depend on no edge with both endpoints in S.

Apply all accepted swaps simultaneously. For fixed selected set and matching this defines a measure-preserving involution of the whole chart: accepted swaps give a legal Hamilton spine in the permuted graph, their guards remain accepted after the swap, and all guards of rejected pairs are unchanged. The output is isomorphic to the input. Conditional on everything except the S×S signs, those signs are still independent fair signs, and this transformation permutes them as oriented unordered pairs. Consequently the expected squared difference of L is at least the expected squared difference of its coefficient vector restricted to S×S. Outside-S terms become constants when conditioning on all outside-S×S signs. This is true even if L is supported entirely on S×S, or mixes arbitrary coefficients at the boundary.

## 2. A skew coefficient identity for one matching

Represent the S×S coefficients by a skew s×s array a, a_ij=c_ij for i<j and a_ji=−a_ij. Use N=||a||²=sum_{i<j}a_ij². Let R_ij be the orthogonal operation induced by transposing i,j and let U_ij=(I−R_ij)/2 be the orthogonal projection to its negative eigenspace. Directly,

    ||U_ij a||² = a_ij² + (1/2) sum_{k≠i,j}(a_ik−a_jk)²,
    sum_{i<j} ||U_ij a||² = s N − (1/2) sum_k (sum_i a_ik)² >= (s/2) N.

The identity is finite variance expansion of the s−1 entries of each column. The row-sum bound follows from the complete-graph incidence inequality: r_i=sum_j a_ij has sum zero, so ||r||²=sum_{i<j}(r_i−r_j)a_ij <= sqrt(s)||r||sqrt(N). This needs no representation-theory assumption.

Among S, the forbidden matching edges (original distance two) have maximum degree two. Summing the first identity over these bad edges, then using (u−v)²<=2(u²+v²), gives sum_bad ||U_ij a||² <=5N. Each possible pair is in a random perfect matching with probability 1/(s−1). Therefore for s>=20,

    E_matching sum_good-matched ||U_ij a||²
        >= (s/2−5) N/(s−1) >= N/4.

For one fixed matching, the label transpositions commute. On the skew edge coefficient space every simultaneous eigenspace has at most two negative signs among these transpositions: identify the space with the exterior square of the vertex space, where each transposition negates only its one independent difference direction. A wedge uses at most two such directions. If P is projection onto the subspace invariant under every good matched transposition, this proves (I−P) >= (1/2)sum_good U_ij as quadratic forms. Hence the average loss from the matching invariant space is at least N/8.

Now independently accept each good matched transposition with its guard probability p_i>=1/16. On any nontrivial simultaneous eigenspace the mean signed action has eigenvalue product(1−2p_i) over negative directions, hence at most 1−2/16. Therefore averaging over guards and matching,

    E ||a−R_tau a||² >= (4/16) E||(I−P)a||² >= N/32.

All bounds are on the actual oriented coefficient norm; no replacement by absolute arc weights.

## 3. Uniform probability of observing a named chord

Before parity deletion, any two nonconsecutive sites are simultaneously selected with probability at least 2^−6: at most two marks must be one and four neighbors must be zero; there is no inconsistent requirement. Conditioned on their inclusion, at most six Bernoulli bits are fixed. Take floor(n/3) disjoint consecutive triples, keeping those not touching the conditioned bits. At least floor(n/3)−6 remain, each independently has its middle site selected with probability 1/8. For n>=1000, expected selected middles >=327/8, variance <=mean. Chebyshev gives probability at least 1/2 of at least 21 selected sites, uniformly in the conditioned endpoints. Parity deletion then retains both named sites with probability at least 1/2 and leaves even s>=20. Therefore every chord has probability >=1/256 of lying in S with s>=20. Linearity gives E[ N_S 1_(s>=20)]>=||L||²/256.

Combining the three steps,

    E (L(X)−L(tau X))² >= ||L||²/(32*256).

Since class functions agree at X and tau X, and tau preserves the chart measure, the same expectation is at most 4||L−CL||² by the square inequality. This proves the stated uniform separation.

## 4. A strictly improved lower gap constant

For Cauchy's class-resampled chain P=CKC, where K flips a uniform one of m=binom(n−1,2) chords, let W_1 denote the orthogonal projector to the first Walsh layer. By duality the squared operator norm of W_1 C equals that of C W_1, at most 1−1/32768. A centered class function f therefore has first-layer energy at most (1−1/32768)||f||². All higher layers have physical Dirichlet eigenvalues >=4/m, while the first has 2/m. Thus

    gap(P) >= (2/m)(1+1/32768)  (n>=1000).

Cauchy's upper bound <4/m remains. Neither bound determines the limiting leading constant or mixing time. The ordinary and converse-merged cases both hold because every relabeling involution preserves both equivalence relations.

## Finite cross-checks and further work

The basic single-swap chart involution was checked over every chart at n=4..7 and every transposition of sites at distance >=3: 334,024 guard tests, 39,778 accepted swaps, all inverse guards retained. The skew identity and bad-edge norm bound were independently checked for 620 integer arrays of even order 4..64 with bad pairs forming a path. Proof above covers arbitrary degree-two bad-edge graphs and simultaneous matchings rather than inferring these from the finite tests.

Three archive roots: [S295 reversible Rayleigh experiment](https://github.com/eliottcassidy2000/math/commit/fb36dd89ef4c897e1b9952499b06d46b018422bd) supplies the intended fiber weights, not its extrapolated gap; [S71n incidence geometry](https://github.com/eliottcassidy2000/math/commit/aa94cb5137dfb59c4b3eb23c2e9225d22a3ca809) motivates the actual signed edge-to-row energy; [giant defect core](https://github.com/eliottcassidy2000/math/commit/34f76be5758ef8dafc4db7ab3a43ac7b02f77fa7) warns that this low-layer argument does not automatically transfer to growing Walsh degree. The next useful question is whether several independently resampled Hamilton-spine relabelings drive the first-layer retention to zero, rather than merely producing a uniform loss. No unrestricted Chan–Pak or Hardy result.
