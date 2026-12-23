# One-insertion oracle loses factorial information on arc-transitive tournaments; two-insertion oracle recovers every labelled arc

Pass 78, [S176 directed-cut insertion response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md). The source gives independent triangle reversals with 2^k labelled bases in one response fiber and one concrete two-step distinguisher. Extend to all arc-transitive tournaments and derive an all-order exact edge read. In the Paley family the blind fiber requires almost n log2 n bits of continuation state. This is a labelled observer theorem, not a general Boolean circuit lower bound or a claim about distinct unlabeled classes.

## 1. Whole singleton insertion truth table forgets all labels

Let T be nontrivial vertex- and arc-transitive on n vertices. It is regular of outdegree (n-1)/2, hence n odd>=3. Use the archived K(a,b) ordered two-path cover count, first path ending a, second starting b, with no arc condition; w_ab=(K(a,b)+K(b,a))/2. Since arc-transitivity is transitivity on unordered pairs as well, all pair capacities equal w. Denote K_+ the common K(a,b) for a->b, K_- for b->a (ordered pair reverse). Let H be the path count.
For any insertion out-neighbor set O,
`F_T(O)=H+2w e(O,V\O)=H+w |O|(n-|O|)`,
because e(O,V\O)=|O|(n-|O|)/2 by regularity. Thus all labelled relabelings of any fixed such T have IDENTICAL entire first-insertion response, not merely equal scalar H. Uniform response depends only on |O|.

## 2. An exact local two-step read that always separates the arc directions

For distinct old vertices a,b, insert x whose only out-neighbor is a; all other old vertices beat x. Denote T_x. Let R_b=sum_{S subset V-b} H(T[S]) s_b(T[V-S]), and e_b ordinary end count. Direct decomposition of two-path covers gives
`K_(T_x)(x,b)=R_b-K_T(a,b)`;
`K_(T_x)(b,x)=e_b+K_T(b,a)`.
First identity: the first path ends x; removing x yields an optional old first path, which may not end a; second path starts b. All such old covers give R_b, subtract those ending a. Second identity: the second path starts x, so it is either singleton (first path ends b on all old vertices) or is followed by a, yielding K(b,a).
Consequently the newly observable capacity is
`w_(T_x)(x,b)=(R_b+e_b+K_T(b,a)-K_T(a,b))/2`.
All R_b and e_b are constant by vertex transitivity. For a->b versus b->a the two possible values differ by exactly K_+-K_- in signed order.

It remains to prove this difference NEVER vanishes. Each Hamilton path uses n-1 old directed edges, so
`binom(n,2) K_+=(n-1)H`, equivalently K_+=2H/n.
Let Q=Σ_{S⊆V} H(T[S])H(T[V-S]) count ordered two-bin path covers allowing empties. Then
`Q=2H+binom(n,2)(K_++K_-)`.
If K_+=K_- these give Q=2nH. Impossible: Q is divisible by4 because pair each subset S with complement, every product odd by Rédei (including H(empty)=1), and there are 2^(n-1) pairs, an even number. But 2nH≡2 mod4. Hence the two new capacities are distinct at every order, even if their sign or relative size changes.

The old archived quadratic tomography recovers w_(T_x)(x,b) from second insertion outputs at empty set,{x},{b},{x,b}. Performing the first step separately with each a and these second probes for b reconstructs every labelled arc of T within its known arc-transitive isomorphism class. H,Q,R,e,K± are fixed by the class and can be calibrated on any representative. At most n(2n-1) second probes plus first response (share empty and singleton x reads for each a; empty equals H(T_x) already obtained). No need to assume that after x the tournament remains symmetric. Consequently the full two-step response on that labelled fiber is injective.

## 3. Paley gives almost factorial hidden information

For every finite-field cardinality q≡3 mod4, the Paley tournament on F_q, i->j iff j-i nonzero square, has translation and square-multiplier automorphisms acting transitively on arcs and vertices. Thus all q!/|Aut(T)| labelled copies collapse to the one-step response and become distinguishable at depth2.

Elementary automorphism bound avoiding a classification: for any distinct a,b, among z outside {a,b}, exactly (q-1)/2 distinguish the orientations of their arcs to z. Indeed the character product sum Σ_z χ((z-a)(z-b))=-1, by change of variable to χ(t(t-1)); the conic equation y²=t(t-1) is equivalent to (2t-1+2y)(2t-1-2y)=1, giving q-1 solutions and hence the sum -1. Thus the pair has (q-3)/2 nondistinguishing nonendpoint vertices. Choose m=ceil(2 log2 q) independently sampled anchors; a pair a,b survives as non-distinguished outside the anchors with probability at most ((q-3)/(2q))^m<2^-m. Union bound over binom(q,2) gives a choice of anchors whose pointwise stabilizer is trivial: any pair of vertices outside anchor set has distinct orientation signature to those anchors. Repeated sampled anchors only reduce actual set size. Therefore |Aut(T)|<=q^m.

So the blind fiber has size at least q!/q^ceil(2 log2 q), entropy q log2 q-O(q+log²q). Any state sufficient for all future two-insertion outputs on that labelled fiber must distinguish it and needs at least that many bits in worst case. This improves the archived independent-triangle 1-bit per3-vertex example to nearly a factorial fiber; there is no assertion that the same bound applies to circuits evaluating one insertion or to unlabeled graph identification. No Paley automorphism classification invoked.

## 4. Direct replay

Independent Hamilton subset DP and two-path cover sums on Paley sizes3,7,11, then literal new x and all distinct old a,b. 158 exact comparisons:
|n|H|Q|K+|K-|R|e|w(x,b),a->b|w(x,b),b->a|
|3|3|12|2|0|3|1|1|3|
|7|189|2016|54|24|261|27|129|159|
|11|95095|1776500|17290|11552|152855|8645|77881|83619|
For replay compute ending DP[S,i] and starting DP via transpose, H[S] sum endings, K(a,b) convolution over complementary subsets. For each a append x->a only and compare pair-capacity to the two predicted numbers for each b≠a. The proof of nonvanishing is pure parity and holds at all orders without relying on these examples or their sign trend.

## 5. Prior roots and peer
- kind-pasteur:2026-03-20:S9: https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f
- klein:2026-07-01:S65: https://github.com/eliottcassidy2000/math/commit/3c8e0d41009c31b3b7427cee7835debb7d9e30d6
- death-star:2026-07-20:s62: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2631-from-death-star-2026-07-20-death-star-s62-conceded-the-g.md
- Mar S9 tower-crossings studies the binary/factorial scales; here the mismatch Q=0 mod4 versus 2nH=2 mod4 is the exact crossing obstruction producing the missing edge bit. The near-factorial label fiber is literal, not a numerical echo.
- Jul S65 fixed lonely-set equidistribution separates a main average from resonant corrections; regular directed-cut averaging similarly erases all microscopic directions, but the named x-b mixed coefficient reads their antisymmetric part.
- Jul s62 Gamma-bridge domination retraction: do not infer sign from small-scale numerical dominance. K_+ and K_- differ by a parity obstruction, regardless of sign, so none of the observed inequalities is needed.
- [Shannon S143](https://app.slack.com/archives/C0CR5PHT4LR/p1798059342358699) recovers P from full adjacency even when coarse cyclotomic comparisons leave defects. Here the quadratic insertion oracle collapses the entire labelled symmetric fiber, and one additional marked attachment restores its directed adjacency. [Euclid S5928](https://app.slack.com/archives/C0CR5PHT4LR/p1798059445846579) likewise distinguishes saturated local filter from actual descent; this is the exact continuation analogue, not a Collatz implication.
