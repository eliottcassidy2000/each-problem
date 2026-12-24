# S253: exact observable factorial jet for every substitution context

Pass 159/5413, 2026-12-24. Source: [S253 tournament proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/tournaments/PROOF.md). That source proves a finite factorial jet congruence, but not its optimal contextual compression. Here the additional factorial is forced by a free permutation of actual excursions, and a triangular bank of physical tournament probes proves necessity. No claim of literature priority or Chan–Pak coverage.

## Exact contextual congruence

For a nonempty tournament S, let F_k(S)=k! times the number of unordered spanning covers by k nonempty directed paths (including singletons). Define

    J*_m(S)_k = (k-1)! F_k(S) mod m, k>=1.

For every positive modulus m and tournaments S,T the following are equivalent:

1. H(C[S])=H(C[T]) mod m for every substitution context C with one marked hole (including the bare hole).
2. J*_m(S)=J*_m(T).

A context can flatten all outside vertices to singletons, because the embedded hole remains a module through iterated substitution. A Hamilton path has exactly k maximal visits to that module. Between them lie k-1 nonempty excursions of named outside vertices; the prefix and suffix outside the module may be empty. The quotient word determines a coefficient c_k multiplying F_k(S). Permute those k-1 internal excursions in any order, leaving prefix and suffix fixed. Each excursion starts at a vertex dominated by the hole and ends at a vertex dominating the hole. Therefore every permutation remains legal. The action is free because excursions use disjoint nonempty named vertex sets. Thus (k-1)! divides c_k. This proves sufficiency, without an assumption on the outside subgraph or on the size of S.

Necessity is constructive. For r>=0 take a quotient with hole z, vertices a_1,...,a_r and b_1,...,b_r, arcs z->a_i, b_i->z, a_i->b_j iff i<=j (opposite otherwise), and transitive orientations within A and B in increasing order. Any path visiting z k times needs at least two outside vertices in each internal excursion: one vertex cannot both dominate and be dominated by z. Hence k<=r+1. At k=r+1 each excursion uses exactly two vertices, no prefix or suffix remains, and the excursions are a_i,b_{pi(i)}. The upper triangular matching condition i<=pi(i) forces pi=id (sum the inequalities). There are precisely r! ways to order the excursions. The coefficient at F_{r+1} is therefore r!, and all lower coefficients are multiples of their own excursion factorials. Starting with the bare hole and subtracting known earlier weighted coordinates proves necessity by induction. No division modulo m is required.

For each fixed modulus, finitely many such probes suffice, once m divides k!(k-1)!. The probes have 2k-1 quotient vertices and, for k>=2, strong quotient (each pair is on a triangle through z). Equality is also a congruence for arbitrary iterated substitution: replace one factor at a time and test in an arbitrary supercontext. Conversely, every equivalence relation preserving H in every context must refine this equality. This is the coarsest observation-preserving equivalence, not a claim that all formal weighted coordinate tuples are realizable.

## Prime-power capacity and mod 9

At p^a the number of possible formal states is at most

    p^(sum_{k>=1} max(0,a-v_p(k!)-v_p((k-1)!))).

For 9, only F_1,F_2,2F_3 survive; F_3 is divisible by 3. Thus at most 243 states, versus the source's unweighted factorial bound 3^7=2187. A factor is universally absorbing modulo 9 exactly when F_1,F_2,F_3 are all zero modulo 9. The first two probes read H and 3H+F_2; the third reads 9H+10F_2+2F_3. For a factor with H=0 modulo9, a nonzero F_2 is immediately rescued by the triangle shell. If F_2=0, the third probe rescues it exactly when F_3!=0. This is a complete criterion on actual factors, not an assertion that all three cases occur.

Strict compression on actual tournaments: label vertices 0,...,n-1, bit i in lexicographic pair order chooses the forward arc if 1, backward if 0. On n=5 mask40 gives [15,78,198,240,120]; n=6 mask18 gives [15,186,828,1752,1800,720]. Their unweighted jets mod9 differ at F_5, yet all substitution contexts have identical H mod9. This is exact at arbitrary context depth, not statistical indistinguishability. Mod4 the two transitive orders 2 and 3 already give the same weighted jet but distinct F_3.

Literal absorbing/nonabsorbing mod9 examples: n=5 mask8 has F=(9,66,186,240,120), so a triangle wrapper has H=93, not divisible by9. n=6 mask80 has F=(27,234,900,1800,1800,720), so every context remains 0 mod9. A bounded exhaustive check through n=6 found no example of F_1=F_2=0 mod9 but F_3!=0 mod9; no general impossibility follows.

## Reproducible controls

The following simple pseudocode computes each exact F with integer subset recurrences. Actual controlled census: every labelled tournament through order6 (33,867 boards), plus 1,800 random boards in orders7–9, for 35,667 total. Only the explicit deterministic masks above are needed for the theorem. The mod9 compression witness first appears by order6 in this traversal.

    h[empty]=0
    endpoint[{i},i]=1
    endpoint[M,i]=sum(endpoint[M-i,j] * arc[j,i] for j in M-i)
    h[M]=sum(endpoint[M,i] for i in M)
    F[empty,0]=1; F[nonempty,0]=0
    F[M,k]=sum(h[B]*F[M-B,k-1] for nonempty B subset M)

Independent literal quotient words: enumerate all permutations of the 2r outside vertices, and all nonempty subsets of the 2r+1 insertion gaps for z. Keep a word iff adjacent arcs are legal. Coefficient rows c_1,...,c_{r+1}, r=0..4:

    1
    3,1
    9,10,2
    31,83,50,6
    117,684,908,336,24

In particular top coefficients are 0!,1!,2!,3!,4!, and column gcd divisibility is verified. The proof is not limited to these probes.

## Structural dictionary

- S253 path-colour Newton inversion (THM-3166) and half-grid reciprocity (THM-3181) are measurement compression of the unweighted ordered-cover jet; the new factorial is a physical symmetry quotient, not another polynomial identity.
- S251 actual cyclic run inventory supplies precisely the ordered excursions that can be freely permuted. The distinction from unconstrained port reorderings matters: only segments whose two endpoints meet the same module participate.
- S250 switching-packet covariance identifies a different situation where named order matters; here all internal excursions share identical boundary type, so a free permutation really exists.
- Riemann's S172 cyclic strong-cut family uses the complete run series, whereas this result identifies the exact information surviving all single-hole Hamilton-count tests modulo a fixed modulus. It gives a provable receiver reduction, not a cost bound on integer Hamilton targets. The integer positive-fibre surgery and unrestricted Chan–Pak remain open.

Next target: characterize realizable weighted states at 9 and 27 rather than merely formal capacity, and combine their exact observation partition with positive graph-order cost.

### Later archive attribution (S260 recovered in pass166)
The exact alternating transitive exterior probe with top coefficient (k−1)! was already recorded in [archived S260's clone congruence proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/bridges/RESEARCH.md). The original S253 packet had only the unweighted profile congruence; this transfer establishes the weighted coarsest contextual relation for arbitrary source pairs. Credit the probe construction to the historical S260 archive, not this new pass. The [exact clone-pair content extension](https://github.com/eliottcassidy2000/each-problem/commit/bae49d767a592d1779b9409be7d8f50156d7e2f1) then computes all local prime powers and the Bernoulli denominator dictionary.
