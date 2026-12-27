# S271 transfer 483: growing prime catalogue has a sharp quadratic entropy budget

The pinned [finite alphabet barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/structures/PROOF.md) bounds a fixed prime alphabet by [16(s+1)]^n. Its [open growing-alphabet question](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/OPEN_QUESTIONS.md) asks how maximum prime order must grow. Counting decoration costs by actual tree arity, rather than applying a single catalogue size at every node, gives a sharp leading entropy budget for all n,m (m≥5).

Let F_m(n) be the family of n-vertex tournaments whose canonical modular decomposition has no prime quotient larger than m. Allow all prime types up to m and arbitrary ordered linear roots. Use 5≤m≤n. Define

q=floor((n−1)/(m−1)), r=(n−1)−q(m−1),   0≤r<m−1,
S(n,m)=q binom(m,2)+binom(r+1,2).

Then for both ordinary isomorphism classes and labelled boards,

log₂ |F_m(n)| = S(n,m)+O(n log n),

with an absolute implied constant. In particular if m=o(n), this family has subquadratic log cardinality and its normalized arc-edit distance from a uniform random tournament tends to 1/2 in probability. If m/n→β>0, put q_β=floor(1/β), r_β=1−q_ββ. The leading entropy ratio to the full labelled cube is q_ββ²+r_β², with the usual continuous boundary convention at integer reciprocals. This ratio is <1 whenever β<1. It is an actual size/description bound, not an exclusion of all concise infinite prime generators.

## 1. Upper bound: spend each internal node's real arity

For any rooted modular tree with n singleton leaves and internal arities t_v≥2,

sum_v(t_v−1)=n−1.

For a prime node of size t_v≤m there are at most 2^binom(t_v,2) oriented quotient choices even if we count labelled types; linear nodes have no additional graph decoration. Encode all ordered rooted tree shapes with at most 2n−1 vertices by a fixed-length parenthesis string, and mark linear/prime at each internal node. Their number is 2^O(n); the shape overcount also handles child permutations, so no illicit assumption of unique labelling is made.

Put x_v=t_v−1 for prime nodes, 1≤x_v≤m−1. The decoration exponent is sum x_v(x_v+1)/2. The sum of x_v is at most n−1. A convexity exchange shows the maximum is obtained by filling as many slots of size m−1 as possible and one residual slot r: moving one unit from a smaller positive x to a larger y below the cap increases the objective by y−x+1>0. Dropping a zero slot is harmless. This proves the upper bound S(n,m)+O(n) on the ordinary log count; multiplying by n! gives the labelled bound.

In particular the simpler estimate S(n,m)≤m(n−1)/2 already shows that a prime catalogue with order o(n) cannot approach full quadratic graph entropy even though its collection of prime TYPES grows superexponentially with m.

## 2. Matching lower leading exponent

The pinned prime reservoir argument gives, for sufficiently large t, at least (1/2)2^binom(t,2)/t! ordinary prime tournament classes of order t. For completeness, a fixed h-vertex proper nontrivial module in a uniform labelled t-vertex tournament has probability 2^[-(h−1)(t−h)], since every outside vertex must have one uniform orientation to the module. Union over h proves nonprime probability o(1) (the h=2 and h=t−1 endpoints dominate; the pinned explicit bound is O(t²2^−t)). Each class has at most t! labelings. Thus the ordinary prime count has log₂ ≥ binom(t,2)−O(t log t), uniformly for all sufficiently large t. For bounded smaller t use an actual fixed linear tournament instead; its loss in the exponent is O(t log t) with an absolute enlarged constant.

Construct a modular chain having q many prime nodes of size m and one terminal prime of size r+1 if r>0 and that order is large enough; replace ONE vertex of each node by the next node, leaving all other ports singleton. If an outer m is small enough that the preceding lower bound was not invoked, a fixed transitive graph gives the required (possibly trivial) lower estimate because S=O(n log n) there. If the last residual order is small, take a fixed transitive child of that order (or a singleton for r=0).

When the outer factors are genuinely prime, they are precisely the canonical prime quotients of these nested graphs. At each such node the unique nonsingleton child, when present, records the next factor. Thus distinct ordered sequences of prime quotient *classes* give distinct graph classes; no factor of port automorphisms can identify different quotient classes. One may use any deterministic representative and selected port per class, not count port-rootings as extra graphs. Their joint logarithmic multiplicity is at least S−O(q m log m+(r+1)log(r+1))=S−O(n log n). This gives the lower leading exponent, and labelled counts are at least ordinary counts.

## 3. Distance consequence and exact scope

For a fixed labelled board, at most 2^[N h_2(α)] boards lie within αN arc flips, 0≤α≤1/2, where N=binom(n,2) and h_2 denotes binary entropy. A union bound over all labelings of F_m(n) gives

Pr[d(T,F_m)≤αN]≤ 2^[S(n,m)−N(1−h_2(α))+O(n log n)].

If m=o(n), this tends to zero for every α<1/2. Since transitive tournaments belong to F_m and at least one of an order and its reverse is at distance ≤N/2 from every T, normalized distance converges to 1/2 in probability. More generally if the limiting entropy ratio R=q_ββ²+r_β²<1, every α with h_2(α)<1−R is excluded with exponentially high probability. We do not identify the sharp rate-distortion function, only this entropy lower bound.

For example maximum prime order near n/3 gives entropy ratio 1/3, not the √n threshold one might infer by assigning the entire catalogue to each internal node. A fixed fraction of n below 1 cannot recover the full leading global census. This does not rule out all algorithmic generators of prime types, and does not prove a lower bound on shortest-description length of one individually named prime tournament.

## Cross-lenses

- [S271 canonical atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/structures/ATLAS.md) retains the actual prime quotient labels.
- [Census-to-ensemble transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/ensemble/PROOF.md) distinguishes labelled from uniform ordinary measures.
- [S268 modular response census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/modular/PROOF.md) shows why observable state multiplicity is not itself prime-catalogue size.
- Peer [integer packing hull holes](https://github.com/eliottcassidy2000/each-problem/commit/6f4cdcdc053e6a1fe57f1bfb1399dde12eaaf5f5) is a different example of a projected or relaxed space occupying far more states than the actual marked construction.

No complete A000568 recurrence, Chan–Pak coverage, or general irreducibility claim follows.
