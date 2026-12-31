# Exact single-module substitution register: the S664 OCF boundary problem

The actual [S664 source](https://github.com/eliottcassidy2000/math/blob/5c8f59f163397085306c2d21d35ea8b52620b3df/07-reflections/triune-cycle-everywhere-s664.md) asks for an OCF deletion/substitution continuant. Here is an exact finite complete invariant for one substituted tournament module, with explicit separating contexts.

For M of order n let C_k(M) count ordered lists of k nonempty disjoint directed paths covering its vertices exactly once. Equivalently
```
C_0(empty)=1, C_0(nonempty)=0,
C_k(S)=sum_{nonempty A subset S} H(M[A]) C_{k-1}(S minus A).
```
Define s_k(T,v) by counting all words on V(T) minus v (each once), plus k indistinguishable occurrences of v, with no consecutive v and each consecutive distinct pair an arc of T. Substitution of M for v gives exactly
```
H(T[v<-M])=sum_{k=1}^n s_k(T,v) C_k(M).
```
Indeed cut an actual Hamilton path at changes between the module and outside vertices. Each maximal module run is a nonempty directed path, and their ordered list plus the projected word reconstructs the path uniquely. Conversely every such pair glues since cross arcs are uniform.

**Complete converse.** For each k=1,...,n take a host with special v, k-1 out-neighbors x_i, k-1 in-neighbors y_i, and x_i -> y_i. Orient other edges arbitrarily. The word v x_1 y_1 v ... x_(k-1) y_(k-1) v is legal, so s_k>=1. More than k v-slots are impossible: every slot other than the final one must use a distinct out-neighbor. This is a triangular system with nonzero diagonal, over Q, and exact substitution counts in these hosts recover all C_1,...,C_n. Thus equality of the ordered path-cover register is equivalent to equality of H in EVERY one-module host, and hosts of order at most 2n-1 suffice. The recursive register is canonical; no arbitrary ordering of the module vertices is needed.

**Odd-cycle packet form.** Using the archive's identity H(U)=sum_P 2^|P|, where P runs through vertex-disjoint collections of directed odd cycles of length >=3 (as in S664), the same register has an exact transform. Set
```
F_M(z)=sum_P 2^|P| z^(n - sum_{c in P} (|c|-1)).
C_k(M)=sum_{j=1}^n [z^j]F_M(z) k! S(j,k),
```
where S(j,k) is a Stirling number of the second kind. Expand the product of H on the ordered blocks of each ordered partition. A fixed P reduces to j atoms, contracting each chosen cycle into one; assignments of these atoms to k nonempty ordered blocks are precisely the surjections. The transform is triangular with diagonal k!, hence F is the same complete invariant. In particular H=F(1) loses all the packet lengths, and even the ungraded independence polynomial can lose them. The direct cover proof above does not depend on the odd-cycle identity.

**Explicit collision.** For five vertices 0..4, encode arcs i->j (i<j) by bit 1 in lexicographic pair order, bit 0 meaning j->i. Masks 69 and 76 both have H=15, but their ordered cover rows are respectively
```
15 78 198 240 120
15 90 210 240 120
```
They differ already in the triangle host v->x->y->v, with s_1=3, s_2=1. Substitution counts are 123 and 135 (direct seven-vertex subset Hamilton DP independently verifies both). At five sites no two cycles are disjoint; the ungraded odd-cycle independence polynomials agree (1+7z), yet the graded F distinguishes the pair. No claim about multiple nonuniform ports, simultaneous substitutions, or global reconstruction.

Replay: compute H(S) by dp[S,i]=sum_{j in S minus i, j->i} dp[S minus i,j] (singleton base 1), then sum over i. The ordered cover recurrence above evaluates every row. For the collision insert the five-vertex block as 0..4, x=5, y=6, with all module vertices ->5, 5->6, 6->module. This is a complete literal replay.

Connections: [S659 symmetric-deck derivative](https://github.com/eliottcassidy2000/each-problem/commit/38fb6e56038dcdacca598000718dff6187a27e0e), [S660 score-prescribed reattachment](https://github.com/eliottcassidy2000/each-problem/commit/6bfc353778a16ec5ae51fb229729cb23e8a80ac2), [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md). The sum/product/fraction sequence here is literal: cycle packing, collapsed atom count, and ordered run boundary.