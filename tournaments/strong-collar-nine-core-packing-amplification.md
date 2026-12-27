# A nine-site core improves the exponential Hamilton-to-packing ratio

Let P_T(x) count vertex-disjoint families of actual directed simple odd cycles (length at least three), with weight x per cycle. Write sigma(T)=P_T(1). The [Rédei–Berge specialization for tournaments](https://arxiv.org/abs/2307.05569) gives H(T)=P_T(2). In particular this sigma counts distinct cycles even when their vertex supports agree.

Take m ordinal copies of an arbitrary nonempty tournament B as the block A, and orient A -> u -> L -> A where u is a singleton and L is transitive of size r>=1. The output W is strong. This generalizes the [triangle-collar formula](https://github.com/eliottcassidy2000/each-problem/commit/edf2a80184e3dcd4769f5bf11d5523555646de0d).

For each packing F in B, let Q_{B-V(F)}(z) count all directed paths on arbitrary subsets of its residual board, by number of vertices, including the empty path. Set R_B(x,z)=sum_F x^{|F|} Q_{B-V(F)}(z). Then
```
P_W(x) = P_B(x)^m + x/2 [
  (2^r-1)(R_B(x,1)^m - P_B(x)^m)
  - (R_B(x,-1)^m - P_B(x)^m)].
```
Old packs split among the m ordinal copies. Any new cycle uses u, then a nonempty L-path, then a nonempty A-path avoiding all old cycles. In A, within-copy paths concatenate in a unique forward order, so the path weights multiply. Subtract the empty A path and take the even part of the L and A sizes because u contributes the extra vertex. Only one new cycle can enter a packing.

For x>0, R_B(x,1)>P_B(x) and R_B(x,1)>|R_B(x,-1)| because the empty packing allows paths of either parity. Hence for fixed B and bounded r>=1 the Hamilton-to-packing ratio is asymptotic to 2[R_B(2,1)/R_B(1,1)]^m. This formula gives a finite core optimization problem, not an upper bound for all strong tournaments.

## An explicit stronger rate

Let B be the cyclic interval tournament on Z/9 with forward steps 1,2,3,4. Its exact marked polynomial is
```
R_B(x,1) = 18820 + 12186 x + 1560 x² + 22 x³.
```
Thus R_B(1,1)=32588 and R_B(2,1)=49608. The per-vertex growth base (49608/32588)^(1/9)=1.0477969074... exceeds the triangle base (12/11)^(1/3)=1.0294284984.... Taking m=floor((n-2)/9) and r=n-9m-1 realizes this exponential lower bound at every n>=11, up to a positive constant factor.

Replay recipe: enumerate H[S] by extending a directed path one vertex at a time; count C[S], the odd cycles on exactly S, by closing such paths at their smallest starting vertex. Let D[S] count packs covering exactly S, with D[empty]=1. For v=min(S), use D[S]=x sum_{U subset S: v in U} C[U]D[S-U]. Then R_B(x,1)=sum_S D[S]sum_{A subset V(B)-S} H[A]. This reproduces the four coefficients above. A direct traversal of the 11-site collar (m=r=1) independently gives sigma=17630 and H=P_W(2)=52875. In a separate exhaustive labeled search of b<=6 the best rates are attained at (R_B(1,1),R_B(2,1))=(11,12),(28,32),(98,120),(328,432) for b=3,4,5,6; b=1,2 have ratio 1. The order-nine result is a witness, not a global optimum.
