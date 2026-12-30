# Transfer 649 — death-star S61: two named path charts and their three-component hypergraph

Source index 4360 in the reconciled chronological manifest. Read the [initial S61](https://github.com/eliottcassidy2000/math/commit/ba8124e76f44b2842240963b9fcd102b1ceacacd), [first correction](https://github.com/eliottcassidy2000/math/commit/fb2f2640e31a5df1df2fd614ef836372ba43fff7), [execution correction](https://github.com/eliottcassidy2000/math/commit/13f7df1804596beeeccc6b9b7620001e72d411ee) and linked [Klein THM-1435](https://github.com/eliottcassidy2000/math/commit/c31a5c07e885a73869af366f1ff507f3c47cb0d8), including the complete final reflection. The original all-path intersection was tested at n=4,5,6; the source distinguishes cut space from its path-projected copies. The failed off-section Keller stacking was later superseded by the explicit 20-variable global cubic construction and the [Zhao consequence](https://github.com/eliottcassidy2000/proven-conjectures/commit/992b372be26599dbdf8a63796e5926873dda5183). The old source's intermediate 20-variable estimate is NOT evidence for the later proof, and this transfer does not independently resolve Casas-Alvero or the planar Jacobian conjecture.

## The two-chart theorem
Let P,Q be Hamilton paths in K_n, n>=4. For each path P, let Γ(P) be the binary cut space projected to E\P by setting path coordinates to zero, exactly the archived star definition. Define three spanning graphs
```
A = (V,Q\P), B=(V,P\Q), C=(V,E\(P∪Q)).
```
Include isolated vertices when counting components a,b,c. Make a three-partite hypergraph with one vertex per component of A,B,C and one hyperedge per original tournament vertex v, joining its three component names. Let H be the n-by-(a+b+c) incidence matrix over F_2, one 1 in each part per row. Then
```
dim(Γ(P) ∩ Γ(Q)) = a+b+c-rank_F2(H)-2.
```
In particular, if C is connected this reduces to c(P△Q)-1, counting isolated vertices. This is an exact marked hypergraph, not a quotient by unlabeled scores.

Proof: a common vector has representatives δ(u) projected off P and δ(v) projected off Q, with u,v binary vertex functions. On Q\P one needs u constant on every component of A; on P\Q, v constant on B. On C, u+v is constant on its components. These are exactly the hyperedge equations u_A+w_B+z_C=0 at each named vertex; z_C is determined by u,v. Conversely these equations suffice, including common P∩Q edges which are zero automatically. The kernel of the resulting map to the intersection consists of constant u and constant v: the complement of any Hamilton path in K_n is connected for n>=4 (if disconnected, all cross cut edges lie in a path; a nontrivial cut with both sides >=2 would include a K_2,2 cycle, and a singleton cut has degree n-1>=3). Thus the kernel has dimension two and rank-nullity gives the formula. If C is connected u+v is constant, so the common u is constant on the components of A∪B= P△Q. This gives the simplified case.

## The minimal all-chart annihilation bank is TWO
For n>=9, take P=(0,1,...,n-1), and Q listing all even labels in order then odd labels in order. (The jump from last even label to 1 is >=2.) The paths are edge-disjoint, so P△Q is connected; C has minimum degree >=n-5, and if it were disconnected each component would have >=n-4 vertices, impossible since 2(n-4)>n. Thus intersection zero. For n=3,...,8 the following explicit Q works with P ascending:
```
3: 0,2,1
4: 1,3,0,2
5: 0,2,1,4,3
6: 0,2,1,3,5,4
7: 0,2,1,3,5,4,6
8: 0,2,1,3,5,4,7,6
```
For n=3 the sole nonpath coordinate differs between the charts; for n=4 the paths are disjoint and cover every edge. For 5–8 the incidence formula or direct finite replay verifies zero. One path alone has at least one nonzero projected star for every n>=3; n=2 is the trivial zero chart. So exactly two suffice at all n>=3, whereas covering every edge by paths would require at least ceil(n/2) paths. Killing the intersection does not demand a spanning observation bank.

Independent control: all 5,904 linear Q orderings at n=4,5,6,7 (24+120+720+5040) tested with P ascending, literally enumerating projected cuts and comparing the intersection size to 2^(a+b+c-rank(H)-2). All matched. Reversal duplication is intentional. The explicit n=8 pair was separately checked.

## Three archive bridges
[Single-return H3 forbidden rows](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) keep a literal boundary subspace; [cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguish the global gauge; [pair-port tree planarity](https://github.com/eliottcassidy2000/math/commit/878bffe96ee7c662ede89535ef45594175d20b7b) keeps named component incidences. The peer's [ribbon permutation seam](https://github.com/eliottcassidy2000/each-problem/commit/d1924582b353a6ed5f2968f6249d808821286d88) similarly eliminates one gauge degree per connected component. Here a three-partite incidence matrix is needed when the complementary graph is disconnected, not merely the three component counts. Next: classify the full distribution of two-chart dimensions under a random Q, or characterize when the rank is determined by component counts. No Hamilton-count or global GLn result is implied.
