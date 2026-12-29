# A forest-count alphabet and sharp entropy scale for fixed-spine score compression

Session source [Kind-Pasteur May29 S5](https://github.com/eliottcassidy2000/math/commit/33bde01e2c7ac542899957e4ded83701687a19bb) is a bookkeeping-only reset of the session-state JSON and contains no mathematical result to import. Rather than fabricate a theorem there, this transfer takes the preceding session's [exact fixed-spine score-fiber flow dictionary](https://github.com/eliottcassidy2000/proven-conjectures/commit/5d52ed3c2e897cd087a24cf8be63e44bd75a7e59) and asks precisely what information a reset to the named score register retains. It gives an exact alphabet formula and a sharp asymptotic capacity distinction.

## Theorem 1 (all-order alphabet count)

Let G be any finite undirected multigraph, with an arbitrary fixed orientation of each nonloop edge. For every binary mask of its edges record the signed divergence of selected edges as a vector of integers on the vertices. Then the number of distinct divergence vectors is **exactly the number of unrooted edge-subset forests of G**. Parallel edges are distinct choices; loops contribute no divergence and cannot belong to forests. This is the graphical-zonotope lattice-count identity, with an elementary path-based proof below. The count is not the number of masks and is independent of the chosen edge orientations.

For a descending-spine tournament chart on n labels, the available chords form G_n=K_n minus the path P_n. The named score vector is the transitive baseline plus the selected-chord divergence. Consequently its exact alphabet size is the number f(G_n) of spanning-or-not unrooted forests of this chord graph. In particular the counts through n=7 are 1,1,2,8,52,478,5706 (including n=1,2); the score-fiber census is not an accidental sequence. Direct independent edge-subset forest enumeration through seven (union-find cycle rejection) reproduces all seven counts.

### Proof by integer interval fibers and contraction

Choose nonloop edge e=u->v and delete it. Write D_0 for the divergence alphabet of G-e. Project by contracting u and v: replace their two divergence coordinates by their sum. The projected set is exactly the divergence alphabet D(G/e); edges that become loops contribute zero and parallel edges remain distinct.

Consider a fixed projected vector. Its fiber in D_0 has all coordinates fixed except delta_u,delta_v, whose sum is fixed. The possible values of delta_u are an integer interval. Indeed take two charts x,y in the fiber with delta_u(y)−delta_u(x)=t>0. Direct each differing edge in its residual direction (forward if toggling adds flow, reverse if toggling subtracts). This difference subgraph has divergence +t at u, −t at v, and zero elsewhere. There is a directed path from u to v: otherwise the reachable set from u has positive net divergence but no exiting arc, a contradiction. Toggle the edges of this path to increase delta_u by exactly one and decrease delta_v by one, leaving the projection unchanged. Repeat using the remaining differing edges until the value t is reached. This realizes every intermediate integer value by actual binary masks.

Adding e to G-e takes, in every nonempty projection fiber, an interval of delta_u values and its translate by one. The union increases the number of distinct vectors by exactly one. Thus

  |D(G)| = |D(G-e)| + |D(G/e)|.

The forest count satisfies exactly the same deletion-contraction recurrence by splitting forests according to whether they contain e and contracting in the second case. For graphs consisting only of loops and isolated sites both counts are one. This proves the equality. The argument is constructive and applies to the actual integral masks, not only a real convex polytope or an upper bound from linear rank.

## The alphabet is much larger than the effective information

Write m=binom(n−1,2), let X be a uniform binary chart (all m chord bits independent and fair), S its named score vector. Use base-two logarithms for information. The exact leading scales are

  log₂ |range S| = n log₂ n + O(log n),
  H_α(S) = (n/2) log₂ n + O(n) for every fixed α>=1, including α=1 and α=∞.

In particular the capacity of the possible score alphabet is asymptotically twice its Shannon entropy at leading order. The largest fiber has exactly the exponential scale 2^[m−(n/2)log₂ n+O(n)]. This is the amount of chart ambiguity that remains under a severe but natural score-only reset; it is not a class-count estimate.

### Alphabet proof

The forest count is at least the number of spanning trees of G_n. On the zero-sum subspace of R^n, its Laplacian is nI-L(P_n). Let lambda_1,...,lambda_(n−1) be the nonzero path Laplacian eigenvalues, all at most 4. The matrix-tree theorem gives, for n>=4,

  tau(G_n) = n^(n−2) product_{i=1}^{n−1}(1−lambda_i/n)
           ~ e^(−2) n^(n−2).

Indeed sum lambda_i=2(n−1) and sum lambda_i²=O(n), so the logarithm of the product tends to −2. (The asymptotic expansion is for n→∞; small disconnected orders do not enter it.) On the other hand every edge-subset forest of G_n is a labeled forest on n vertices. Join a new labeled root to the least vertex of each component: this embeds all such forests injectively into the labeled trees of K_(n+1). Cayley's formula bounds their number by (n+1)^(n−1). Taking logarithms gives the asserted scale without requiring a fine forest asymptotic constant.

### Uniform-chart entropy proof

Expose chord bits in increasing order of their lower endpoint i, grouped by row. Conditional on all earlier row data, the prescribed value of d_i forces a particular sum of its k=n−i−2 untouched higher-endpoint bits (where k>=0; the last row has none). Those bits remain independent fair bits because the earlier row events involve disjoint coordinates. The conditional probability that the score at site i has its required value is at most the largest atom of Bin(k,1/2). Multiplying bounds the probability of any prescribed full vector by

  Π_(k=1)^(n−2) [binom(k,floor(k/2))/2^k].

The central binomial estimate O((k+1)^−1/2), followed by Stirling, bounds its logarithm above by −(n/2)log₂ n+O(n). Hence the min entropy H_∞(S)=−log₂ max_s Pr(S=s) is at least (n/2)log₂ n−O(n).

For the matching Shannon upper bound, the individual label score is an integer random variable of variance at most (n−1)/4: it is a sum of independent fair edge indicators, with fixed contributions from the spine. Add independent uniform jitter on [−1/2,1/2] to any integer variable Y. Its differential entropy in bits equals H(Y), since the translated densities occupy disjoint unit intervals; its variance is Var(Y)+1/12. The Gaussian maximal differential-entropy inequality therefore gives

  H(d_i) ≤ 1/2 log₂(2πe·((n−1)/4+1/12)).

Entropy subadditivity over labels gives H(S)≤(n/2)log₂ n+O(n). Rényi entropies of order α≥1 lie between H_∞ and H_1, completing the result. Since max fiber = 2^m max_s Pr(S=s), the largest-fiber formula follows directly.

The entropy lower bound is uniform in α>=1 via monotonicity; the support alphabet at order zero has the different scale already proved. No entropy assumption about uniformly selected unlabeled tournament classes is being made.

## Connections and guardrails

Three archived roots: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes distinct signatures from compressed measurements; [deletion–contraction pivot depth](https://github.com/eliottcassidy2000/math/blob/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0/05-knowledge/results/nc_deletion_contraction_s25.out) suggests counting the actual contractible coordinate; [cycle-space and even graphs](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) separates the real cut register from the integral fiber. The [peer's partial superparticular ratio code](https://github.com/eliottcassidy2000/each-problem/commit/326053a46286a406b2a95fafd6f6afb40c52cc91) exhibits a distinct but analogous separation between log-alphabet size and Shannon entropy. Here the score dependence is physical finite chord divergence and forest deletion–contraction, rather than arithmetic prime-register entropy.

The [prior local-generator theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/5d52ed3c2e897cd087a24cf8be63e44bd75a7e59) describes motion within any one of these fibers. This transfer counts the possible fibers and prices the maximum fiber size in information units. No equivalence of every individual fiber with a forest, no general score-class count from sorted scores, and no general Hamilton/Chan–Pak result follows.
