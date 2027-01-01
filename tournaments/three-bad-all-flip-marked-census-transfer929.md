# Transfer 929 — complete three-bad classification and flip-size distribution

Source [Opus S51b](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) tests the failed local projection. The [existing integral residual theorem](https://github.com/eliottcassidy2000/each-problem/commit/63bb2a5c4f04a29a003cc1c1eb37a617ac090837) resolves that rank issue. This note extends [transfer928](https://github.com/eliottcassidy2000/proven-conjectures/commit/aa0498d385e89c798b6adaa9cb358bb5108e5d94) from the surgical subfamily to every H1-zero tournament with exactly three positive H1 deletion cards. Credit Hadamard for the simultaneous outer-flip and general enumeration insight, including independent exhaustive order-seven census. Here is an independent cohomological sufficiency proof, an exclusion of the coarse-three family by connected live triangles, and the new complete flip-size polynomial and conditional distribution.

## Inputs

Use the [integral carousel classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/982f2365fac4bf3a6ae3fcb7fd6b1d35a0cb892e), [positive-parent deletion isomorphism](https://github.com/eliottcassidy2000/each-problem/commit/84b6fa4183905239337b00abaf2125cd0b0d5404) when both parent and card are positive, the [three-bad gluing theorem](https://github.com/eliottcassidy2000/each-problem/commit/f5342786efca6a5b7f74a4545c59707046ad31c5), and the [full mixed projection theorem](https://github.com/eliottcassidy2000/each-problem/commit/63bb2a5c4f04a29a003cc1c1eb37a617ac090837). H1-positive means H1=Z; in a positive carousel substitution the live cyclic triangles are exactly those meeting three distinct carousel modules. They represent the positive generator; cycles lying in a module are dead. Every two distinct modules of a carousel share a live cyclic triangle (each coarse arc lies in one), so the hypergraph of live triangles connects all vertices.

## 1. Full outer flip

Write the three bad vertices as a->b->c, a->c. Glue the canonical child cochains with a common outside gauge. For the resulting antisymmetric edge cochain f, every TT except abc reads zero, and every directed cyclic triangle other than abc reads either zero or +1 in its cyclic orientation by restriction to a positive child. Let d=f(ab)+f(bc)-f(ac), nonzero by the gluing theorem. If some x has a->x->c, then the entirely transitive four-card reconstructs abc, impossible. By full mixed projection there is an external TT on ac, so some x has a and c with identical x-contact. Its four-card must contain precisely one cyclic triangle, either abx or bcx; in that listed orientation it is positive, and tetrahedron identity d=f(part abx)+f(part bcx)-f(part acx) forces d=+1. For every remaining x with c->x->a, the two cyclic triples are acx and one of abx or bcx, both positively oriented in the given order. The same identity d=1 forces acx to have value 0 and the other to have value 1.

Reverse a->c to c->a, obtaining P. Every newly transitive triple formerly was acx with zero value. All other TT constraints in P hold for f; the former abc is now a live directed triangle with nonzero cochain value. Hence P is positive and abc represents its canonical generator. Exactly ONE cyclic triple in P uses edge c->a, namely abc, since a->x->c in the old T was forbidden for all outside x.

## 2. Classification and converse

Rotate the canonical carousel quotient of P so c lies in B0 and a in Bs, 1<=s<=m in q=2m+1. The endpoints are in different blocks since abc is live. Every coarse block B_(m+1),...,B_(m+s) contributes all its vertices as cyclic third vertices through c->a. Thus s=1 and B_(m+1)={b}. Unlike the surgical case, both marked endpoints c,a may be arbitrary sites in their blocks.

Coarse q=3 is impossible. Write its two other blocks X,Y, with P arcs X->Y, and T differing by the unique reversed cross arc a->c. In T-b, any cyclic triangle crossing X/Y necessarily uses a->c, and was proved dead in the glued child cochain. But T-b is positive, so its live triangle hypergraph is connected and must meet both nonempty shores through a crossing triangle. Contradiction.

Conversely begin with ANY positive q>=5 substitution, arbitrary marked c in B0, a in B1, singleton b in B_(m+1), reverse c->a to form T. Deleting a or c leaves the unchanged positive P-card (deleting a singleton block from an odd carousel of size>=5 preserves strong local transitivity, hence positivity by the classification; otherwise a surviving nonempty block suffices). In P-b, B0 and B1 merge as a module because b was the only outside block distinguishing them. Flipping within that merged module keeps its positive H1. Thus T-b is positive too.

To prove T itself zero without examining rooted crossing components, choose ANY x in B2. In T, b,c,x is a cyclic triangle (b->c->x->b), and all other triples of the tetrad a,b,c,x are transitive: a->b, a->c, a->x, c->x, x->b. The tetrahedron relation kills bcx in T. But bcx is a live triangle in T-a=P-a: it is live in P, survives deletion of a, and both P and P-a are positive so the deletion map is an isomorphism; therefore bcx cannot be dead in P-a. If T were positive, T-a -> T would also be an isomorphism, contradicting the tetrad relation. Hence T has H1=0. At most three bad cards are possible; the marked triple determines the unique reverse flip. Rotation is fixed by the ordered marked edge. This proves a bijection, including the genuinely nonsurgical boards.

## 3. Exact flip-size polynomial and rarity

Let A(x)=sum_{j>=1} t_j x^j, t_j=2^{binom(j,2)}/j!, and let g count the cyclic triples CREATED when flipping P's arc c->a into T's a->c (equivalently the transitive triples gained on repairing T into P; one triple is lost). The only such triples have third site in B0 or B1: an outneighbor of c within B0 or an inneighbor of a within B1. Therefore the marked-block EGF is x(1+A((1+z)x)): each nonmarked site chooses the orientation to the mark, contributing 1 or z, and its remaining internal tournament is arbitrary. Ordinary blocks retain A. The complete bivariate EGF is

    S(x,z) = x^3 (1+A((1+z)x))^2 A(x)^2/(1-A(x)^2).

At z=0 this gives transfer928's exact surgical law. At z=1, 1+A(2x)=A'(x), so the unweighted total is x^3 A'(x)^2 A(x)^2/(1-A(x)^2). This is an enumeration of boards, not of nonunique flip witnesses, because the three bad cards name the unique reversed outer arc. Unlabeled enumeration replaces each marked block by the ordinary generating function of isomorphism classes of pointed tournaments (with outdegree or indegree at the mark recorded by z), and each ordinary block by its usual OGF. No division by q.

Counts n=5..12, from independent exact integer block-composition evaluation:
5: 120
6: 4320
7: 124320
8: 3709440
9: 130338432
10: 6191700480
11: 487526181120
12: 78430596710400

Exact gain polynomial at n=5: 120; n=6: 2880+1440z; n=7: 58800+50400z+15120z^2. The earlier independently exhausted n<=6 bank matches both unweighted and zero-gain coefficients. Hadamard's independent order-seven rank replay also matches the total 124320, zero-gain 58800 and no failed outer flip; my attempted duplicate full order-seven replay was stopped without claiming completion.

For n large the giant-block expansion from transfer928 applies with the marked-size multiplier j. At leading scale q=5, all blocks except one have size1. A giant marked block has weight (n-4)t_(n-4) and can occur in either marked position. A giant ordinary block has weight t_(n-4) and two positions. The leading total / n! is therefore 2(n-3)t_(n-4), with remainder O(n t_(n-5)). Indeed the same giant composition bound applies with at most n times the small remainder size as extra mark weighting; at fixed remainder size this costs O(n), and large remainder is exponentially dominated. Consequently conditioned on three bad cards, the law of g differs in total variation by O(n 2^(-n+5)) from

    (1/(n-3)) delta_0 + ((n-4)/(n-3)) Bin(n-5, 1/2).

For a giant ordinary block the gain is zero; for a giant marked block the independent edges at the mark give that exact binomial. In particular the surgical proportion is asymptotic to 1/(n-3), while typically gain is about n/2. The source's incorrect projection and surgical extrapolation now have a complete structural replacement, with actual rank-criticality but a very different physical flip profile.

Three archive lenses: [marked Pascal deletion ranks](https://github.com/eliottcassidy2000/math/commit/157ded17f94464bbb52c5f1015921d1cc54dce42), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), and [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The degree-marked binomial is the extra observable distinguishing the full family from its surgical subfamily. This settles the specified three-deletion census, not general H2 vanishing or Chan–Pak.
