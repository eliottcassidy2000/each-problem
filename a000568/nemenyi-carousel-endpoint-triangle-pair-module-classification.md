# All carousel line-partner pair modules are endpoint cyclic triangles

Opus Oct26 S59 archive, [module shattering and carousel census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/module_shattering_lines_carousel_finite_field_20261026.md). This closes the structural pair-module question from HYP-9414(2), beyond the finite order-12 census. The small-proportion conjecture and the absence of larger prime-internal modules remain separate.

## Theorem

Let Q be a tournament with no two-vertex module (in particular a prime carousel Q_m, odd m>=3). Substitute at every quotient vertex one four-vertex child A+=C3->1 or A-=1->C3. For any directed Hamiltonian path P of the resulting T, let K=T^op xor E(P), retaining precisely its directed path arcs. Then:

- the pair consisting of the first two path vertices is a module of K iff the first THREE path vertices form the directed cyclic triangle of one child;
- the pair consisting of the last two path vertices is a module of K iff the last THREE path vertices form the directed cyclic triangle of one child;
- there are no other two-vertex modules of K.

In particular there are at most two such pairs, and if two exist they are disjoint. This statement is labelled, along the actual path, and does not assert that every nonprime partner must have a pair module.

## Proof by discrepancy sets

For a tournament T and distinct u,v define D_T(u,v) to be the set of third vertices that see u and v differently, i.e. precisely one of u->w, v->w holds. Let N_P(u) be the undirected neighbor set of u in the marked path. Reversing all arcs does not change D, whereas keeping the path arcs flips the corresponding discrepancy coordinate once for each path adjacency. Hence

    D_K(u,v)=D_T(u,v) triangle [(N_P(u) triangle N_P(v)) minus {u,v}].

Here triangle denotes symmetric difference. The pair is a module of K iff D_T equals the displayed path-neighbor discrepancy. This is an exact all-tournament dictionary.

First suppose u,v lie in different child blocks A,B. Since their quotient vertices are not a module pair, there is a third quotient block C which sees A,B differently. Every vertex of C therefore belongs to D_T(u,v). But each of u,v has at most one P-neighbor in C: two such neighbors would give a directed path c1->u->c2, impossible when C is a module of T (uniform orientation relative to u). Consequently the path-neighbor discrepancy includes at most two members of C, not its four vertices. Equality is impossible.

Now suppose u,v lie in the same child A+ or A-. Every external vertex agrees on them by the module property. Inside this child, EVERY pair has exactly one distinguishing third vertex: for two cyclic vertices it is the remaining cyclic vertex; for a cyclic vertex and the exterior singleton it is the appropriate one of the other cyclic vertices (one outgoing and one incoming cyclic neighbor). Thus |D_T|=1.

If u,v are at path distance two, their common middle path neighbor distinguishes them in T, and still in K because both arcs are path arcs. This never gives a module. If their path distance is at least three, the path neighbor sets are disjoint, neither contains the other paired vertex, and each is nonempty. Their symmetric difference therefore has size at least two. This also cannot equal D_T.

The remaining case is adjacent u,v along P. After removing {u,v}, their path-neighbor discrepancy has size equal to the number of available external path neighbors at the two ends of the pair: two in the interior, one when the pair is the first or last pair. Equality with a singleton requires the endpoint case. If P begins u->v->w and D_T(u,v)={w}, then v->w and the discrepancy force w->u; thus u,v,w form a directed triangle. Because D_T is internal, all three lie in one child, whose unique directed triangle is its C3. Conversely such a directed triangle forces D_T={w}, so the endpoint pair is a module of K. The terminal triple argument is identical with path order reversed. This proves the theorem.

## Consequences and boundaries

For the archive's four order-12 fibre classes, the independent counts of 567/594 double-pair presentations now have a general structural reason: *both* endpoint triples must be the child cyclic triangles, rather than just an arbitrary same-block pair. A direct path count of these endpoint patterns is enough to count all pair-module partners by inclusion-exclusion at every odd m. It does not require reconstructing the whole module tree, although that is still required to certify that every other partner is prime.

The discrepancy equation joins the archive's strong-module LCA and its native path-run sidecar with prior Rule90 XOR (the two path-neighbor changes add mod2). It also connects the S54 marked endpoint read bank: the endpoint's missing neighbor is precisely what permits the single discrepancy to survive complementing. The S57 biclique cover's endpoint marks give a separate way to think about the two boundary events. No injectivity of the tiling-to-partner class map, vanishing fraction, or assertion about common unlabelled tree shapes is implied.
