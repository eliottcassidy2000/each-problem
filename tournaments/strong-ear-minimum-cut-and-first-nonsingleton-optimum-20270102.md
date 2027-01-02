# Strong-ear growth is a genuine directed min-cut, not a singleton tariff

Source [S99](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-from-codex-2026-06-22-S99-strong-ear-atoms.md) and complete [actual boundary-state script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tournament_strong_ear_atoms_codex_s99.py). Its insertion polynomial counts start/end paths and the exposed slot Q with all other steps valid. The strong-parent nonconstant cut is sufficient for a strong child. We derive a second exact, entrywise nonnegative cut representation and exhibit the first order at which a singleton shore cannot minimize positive growth.

Let H(T[empty])=1. For distinct old vertices a,b define
 C_ab = sum over even-cardinality W containing a,b of h_ab(T[W]) H(T[V\W]),
where h_ab counts directed Hamiltonian paths starting a, ending b. Put C_aa=0. If the new vertex x beats exactly S, then

 H(T+x) = H(T) + 2 sum_(a in S,b outside S) C_ab.                 (1)

Proof: the odd-cycle packing identity counts H as the sum of 2^j for packs of j vertex-disjoint directed odd cycles. Packs avoiding x contribute H(T). Every other pack has exactly one cycle through x, which is x -> a -> ... -> b -> x with an even number of old vertices W; each other cycle lives in V\W. Its own factor is 2, giving (1). For completeness the packing identity follows in the commutative squarefree algebra x_i²=0. For A the 0/1 tournament adjacency, X=diag(x_i), J=11^t=A+A^t+I, the coefficient of prod x_i in 1+1^t X(I−AX)^(-1)1 counts all Hamilton paths. By the determinant lemma this expression equals det(I+(A^t+I)X)/det(I−AX). Factor I+X from the numerator, using X(I+X)^(-1)=X; transpose and move X across the determinant to get prod(1+x_i) det(I+AX)/det(I−AX). The log of the ratio is 2 sum_(k odd) tr((AX)^k)/k. Squarefree terms are exactly simple directed cycles; exponentiating chooses disjoint cycles, each weight 2, and prod(1+x_i) supplies the uncovered vertices. This is also the Rédei–Berge symmetric-function formula; see [Grinberg and Stanley](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf).

Compare the original Q polynomial: its mixed coefficient in bits s_a s_b is -(Q_ab+Q_ba). In (1) that coefficient is -2(C_ab+C_ba). The linear coefficient gives start_b-end_b+sum_a Q_ab=2 sum_a C_ba. Thus the precise symmetric slot weight is twice the even-path directional cut weight. The new representation discards no cut function; antisymmetric arc weights themselves need not be uniquely identifiable.

For a strong parent, C_ab >= H(T−{a,b})>=1 on each original forward arc, by W={a,b}. Every nontrivial directed cut is positive. Minimizing H over strong children of this fixed parent is exactly a global minimum directed cut on the nonnegative capacities C. It needs at most 2(n−1) ordinary s-t mincut calls: fix one root, put it on opposite sides from each possible other site in both orders. This is polynomial in the capacity register once computed, not a polynomial-time promise for constructing that register nor a Chan–Pak algorithm.

## First nonsingleton optimum
Use lexicographic pair bits (i,j), i<j, bit 1 means i->j, and mask 83 at order 6. The adjacency row bitmasks are 38, 8, 2, 5, 15, 30, H=17. Exact C:
0 4 5 4 0 3
0 0 2 3 0 1
1 5 0 0 1 0
1 3 4 0 1 0
4 9 10 5 0 2
3 6 9 4 5 0
The unique minimum nonconstant S is {1,2,3} (mask14) with capacity 5, H(child)=27. Best singleton or cosingleton capacity=6, H(child)=29. Thus the cut geometry cannot be replaced by the smallest single-vertex tariff.

Census by direct subset path DP for all labeled strong parents:
n=3, strong parents=2, strict nonsingleton improvements=0
n=4, strong parents=24, strict nonsingleton improvements=0
n=5, strong parents=544, strict nonsingleton improvements=0
n=6, strong parents=22320, strict nonsingleton improvements=720
Total 1400508 nonconstant cuts evaluated. For the explicit witness all 64 cuts were additionally replayed by direct Hamilton endpoint DP on the seven-vertex child, including constant cuts. The census establishes first order six. The 720 labels are not claimed to be 720 isomorphism classes.

Archive lenses [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886). No full realization claim.
