# Pairwise zero interactions form switch cliques; exact all-order Möbius coefficients

Transfer Opus S90, [THM-5124](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md). The source classifies two active vertices with vanishing interaction and computes the first triple discrepancy. We give the whole zero-interaction relation on active vertices and all higher coefficients of the resulting suspension cube.

Fix base B in a tournament and let A consist of vertices outside B that are active individually: H(B+v)>H(B). For distinct a,b in A write a~b when H(B+a+b)-H(B+a)-H(B+b)+H(B)=0; include reflexivity.

## 1. Exact clique relation

By the source's pair lemma, if a~b then B=Y=>{x,y}=>X, x->y, with both x,y singleton strong components adjacent in the condensation. Both a,b attach with Y=>a,b=>X and y->a,b->x. Each has the unique base triangle {a,x,y} or {b,x,y}. The hub pair is therefore uniquely determined by a alone, and equally by b. If a~b and b~c, the common b pins the very same hubs and partition of B (the adjacent singleton components determine the prefix and suffix). Then a,c have identical switch attachments to B, and the converse of the pair lemma gives a~c, regardless of their mutual arc. Thus ~ is an equivalence relation: the zero-interaction graph on active vertices is a disjoint union of cliques.

More exactly, each nontrivial clique consists of all the active vertices with the named attachment pattern at one adjacent singleton pair of B. Every such pair of vertices is compatible; no vertex can belong to two different hub positions because its unique triangle would then differ. Vertices with no zero-interaction partner are singleton classes. A base with t adjacent pairs of singleton strong components admits at most t nontrivial classes. This is a statement about the presence cube while B is fixed, not the exchange of cut bits.

Within one class, every induced subset S of switches gives the suspension S(A[S]) of THM-5124, with the same outside factor c=H(B). For nonempty S,
    H(B+S)/c = H(A[S]) + D(A[S]),
where D(T)=sum_(R subset T) H(T[R]) H(T-R) counts ordered two-bin path covers. The empty subset has H(B)/c=1 rather than 2.

## 2. All higher terms

Write F(S)=H(B+S)/c. For U a specified nonempty subset of a single class, let Delta_U=sum_(S subset U)(-1)^(|U|-|S|) F(S). Let W_full(U)=sum over odd-cycle packings covering every vertex of A[U] of 2^(#cycles). Then the exact formula is
    Delta_U = H_4(A[U]) + W_full(U) - (-1)^|U|,
where H_4 is the odd-cycle packing polynomial at 4.

Proof: by OCF, the Möbius coefficient of S->H(A[S]) is W_full(U), since a packing with support V contributes to every S containing V and its alternating sum vanishes unless V=U. For D(A[S]), each packing P with support V and j cycles contributes 2^j times the number of assignments of its j cycles and |S|-|V| leftover vertices to two named bins, namely 2^(j+|S|-|V|). So its contribution to the coefficient on U is 4^j sum_(V subset S subset U)(-1)^(|U|-|S|)2^(|S|-|V|)=4^j. Summing over all packings in A[U] gives H_4(A[U]). Finally F is H+D minus the empty-subset indicator; its correction is -(-1)^|U|.

In particular:
- On a transitive subset U, Delta_U=1-(-1)^|U|: all even coefficients vanish, all odd ones equal 2. This includes the source's zero pair and triple coefficient 2.
- On any nontransitive U, H_4>=5, so Delta_U>0 at both parities. The order-three cyclic case gives 5+2+1=8, as expected from 15-3*5+3*3-1.
- For |U|=3, zero pair coefficients are blind to the triple's cyclicity, but the third coefficient distinguishes it exactly (2c vs 8c). At even order the higher coefficient is zero precisely for transitive switch subsets. This is the complete Boolean interaction law for each clique, not just a third-order bound.

The formula is a genuine positive many-body obstruction: adding one more switch can reveal a cycle even when every pair has no interaction. It does not prove any new Chan-Pak value or constrain exchange cubes.

## Historical connections
- [Presence cube / hub rigidity](https://github.com/eliottcassidy2000/math/commit/bff8d633da86d28d439727e7a6dd458060078fd5): exact structural pair lemma.
- [Odd-cycle base dictionary](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5): 4 is now a literal coefficient read, not a chosen analogy.
- [Named cycle-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), keep physical support before summation.
- [Hardy's tanh bridge](https://github.com/eliottcassidy2000/each-problem/commit/bc3d3b1ed8963f8dbe3761881ac195ac8026d4a8) has the same squarefree set distinction. Our two-bin read multiplies weights 2x2, and the empty exception accounts for alternating parity.
