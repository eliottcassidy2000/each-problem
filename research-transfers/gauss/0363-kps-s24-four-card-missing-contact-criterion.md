# Transfer 363 — KPS March 6 S24: exact four-card criterion for missing contacts

Source [S24](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9). The archive found that removing contacts usually breaks even powers. For a fixed pair of marked roots there is an exact exception, and induced cards on only three and four sites determine it.

Let G be a simple undirected contact graph on a,b and m unmarked sites U. On each contact ij set t_ij=r+s_ij, with s_ji=-s_ij and independent indeterminates on the undirected edges. On missing contacts set t_ij=t_ji=0. Let M_ab be the signed two-root path cover from S23. Require evenness on *every induced card containing a,b*, as a formal polynomial in independent skew variables.

The following are equivalent:

1. Every rooted card has only even r-powers.
2. Every rooted card of order three or four has zero linear r-coefficient.
3. Within U, a and b have the same neighborhood C; C is a clique and there are no edges between C and U\C.

There is no requirement on the edge ab or the subgraph induced by U\C.

Proof. Write B_ij for the contact indicator. On the three-site card with additional vertex i, the linear coefficient is B_bi-B_ai; hence the common neighborhood condition is necessary. On four sites a,b,i,j, use the reversed-left path representation F_a(-r)F_b(r). For i in the common neighborhood, s_ai is an independent variable, and its coefficient in [r]M is B_bj-B_ij: the term -B_ij comes from extending a-i via j, the term +B_bj from placing j on b's path. Thus if j is in C its edge to i is forced, and if j is outside C that edge is forbidden. This proves (2) implies (3). Conversely on every card containing a vertex of U\C both paths would have to leave the root component to cover it, which is impossible; M is zero. All remaining cards have complete contacts except possibly ab, which no two-root cover can use. The complete cut-block parity theorem applies. This proves (3) implies (1). The triple and quadruple tests are sharp: two roots with the same two neighbors and the missing edge between those neighbors pass every triple but fail the four-card test.

Consequently for a connected contact graph, induced-card evenness at a fixed pair is equivalent to being complete except possibly the edge joining the pair. If required at all marked pairs (n>=3), evenness on three-site cards already forces the graph to be complete or edgeless: every site has constant adjacency to all others.

Counting consequence: in uniform independent fair undirected contacts, for fixed a,b the probability of passing all induced-card tests is
  4^(-m) sum_(k=0)^m binom(m,k) 2^(-binom(k,2)-k(m-k)).
The root-root contact is free; each C fixes exactly 2m root-incident bits and binom(k,2)+k(m-k) other bits. Distinct C events are disjoint. In a connected board the only allowed C is U. This is a formal independent-edge criterion; after fixing special numerical skew entries, accidental additional cancellations may occur. Nor is parity on a single full card by itself equivalent to (3), since a card without any spanning two-path cover has identically zero polynomial.

Archive lenses:
- [Deep-well witness versus rigidity](https://github.com/eliottcassidy2000/math/commit/840f1d5ea229933009bd441facf1a7df582f1185): local witness alone versus a complete characterization.
- [64-class tie wall](https://github.com/eliottcassidy2000/math/commit/acb9a9db957c53eb6aaf6366891fd135ebd7b0ae): marginal classes can tie until a joint boundary contact is pinned.
- [Pair-good decoys](https://github.com/eliottcassidy2000/math/commit/4974294c0e31e714493b91f495c0155fd52b9c71): passing a lower-order bank need not pass the next one.
- [Hardy's giant-module rare event](https://github.com/eliottcassidy2000/each-problem/commit/ef68f08e581d2db9899b63386b30d03ffcc6d161) similarly prices the contacts of two marks to a large shore; the present exact sum is on undirected contact graphs, not the tournament homology probability.
