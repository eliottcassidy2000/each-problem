# S28: all-order cycle-defect transform for H(r), and strong counterexamples to reconstruction

Pinned historical [opus S28](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2), general fourth coefficient and 2:4 cycle-packing coefficient ratio. [Rotation293](https://github.com/eliottcassidy2000/each-problem/commit/84882150e0c8a836a0d08e2399d5185104ed6ed5) gave explicit sixth formula. Here a new exact transform resolves ALL coefficients at once using only defect-weighted odd-cycle packing totals; it also gives an all-order obstruction to recovering the independence polynomial, EVEN for strong tournaments.

## Cycle-defect register and exact invertible transform

For a nonempty vertex subset S let H_S(r) count weighted Hamilton paths with arc weights r+S_ij (S skew signs +/-1/2 of the original tournament). Work in the squarefree ring x_i²=0. Put h_r=sum_(nonempty S) H_S(r)x_S, h=h_(1/2). Changing uniform baseline from 1/2 to r expands each full ordering into an ordered list of paths using original tournament arcs, separated by constant factors r−1/2. Hence
h_r = h/[1−(r−1/2)h].
This elementary multivariate resolvent is exact because any list of nonempty directed paths on disjoint supports concatenates uniquely with the selected breaks; the ring enforces disjointness. At r=1/2 ordinary OCF (also [S23 squarefree determinant](https://github.com/eliottcassidy2000/each-problem/commit/a2a3cedcddc714135fdfeb6cb9c0cc0139b9b9b1)) gives
1+h=exp(Σ x_i + 2 Σ_(odd directed cycles C) x_(vertices C)).
Set Z=(1/2)Σ x_i + Σ_(odd directed cycles C)x_C. Algebra then gives the entire weighted Hamilton series:
h_r= 2 tanh Z / (1−2r tanh Z).
This is the exact tanh transformation of the untouched historical cycle packings, with no separate calculation of each skew weight on each cycle.

Define f_b(r)=[z^b] 2 tanh z/(1−2r tanh z), b>=1. For any odd-cycle packing P define its occupied length l(P), number of cycles k(P), and excess l(P)−k(P)=2j. Put
D_j(T)=Σ_(P: excess=2j) 2^l(P).
Empty packing D0=1. In Z, each selected odd cycle has weight1 and unoccupied singleton has weight1/2. The number b of blocks is n−l+k=n−2j. Extracting x_V from the preceding series yields the ENTIRE polynomial
**H_T(r)=2^(−n) Σ_j D_j(T) (n−2j)! f_(n−2j)(r).**
Here j<=floor((n−1)/2). For each b, f_b has degree b−1, leading coefficient 2^b, parity b−1. This follows immediately from expanding Σ_{q>=1} 2^q r^(q−1) tanh(z)^q; the term q=b gives leading 2^b. Thus the transform is triangular and invertible for fixed n: the entire H_T(r) polynomial determines exactly the aggregate degree-defect vector D_j, no more and no less. It recovers ordinary H at r=1/2 since 2 tanh z/(1−tanh z)=exp(2z)−1. The earlier universal 2:4 coefficient ratio arises at excess4: D2=2^5 C5+2^6 D (disjoint triangle pairs). At higher excess, 5/3 overlaps and triple triangles are compressed with their literal occupied-size weights. The transform supplies an explicit recurrence for any grade via the tangent/Bernoulli expansion, without needing to solve another coefficient fitting system.

## Explicit non-reconstruction at n6

Full pair masks 21037 and 21041 (lex unordered pairs, bit1 low-to-high) have respectively triangular counts6,6; five-cycle counts4,6; disjoint triangle pairs2,1. Thus both have D1=48, D2=256, so their ENTIRE weighted H(r) agrees; ordinary H=29. But their full odd-packing polynomials are respectively 1+10x+2x² and 1+12x+x². Their path-cover polynomial also agrees: expand H_T(r+delta) by breaks, whose coefficient delta^(q−1) is precisely the weight of ordered covers with q nonempty paths under weights r+S. Thus even this complete scalar polynomial does not recover the independence polynomial. All directed cyclic orders were counted, not just cycle supports. Extending by ordinal transitive singleton tails leaves D_j unchanged, so equal weighted H and unequal I persist at all n>=6 (possibly nonstrong).

## Strong propagation at EVERY order n>=8

Wrap either six-site board X in cyclic macro X→x→Y→X with singleton x and transitive k-site Y, k>=1. This is strong. By the exact uniform-substitution run decomposition (also peer [run transfer](https://github.com/eliottcassidy2000/math/blob/b538b205982a837a8f71b5b5f7f7cf0f12a0c6da/research/lagrange-uniform-substitution-exact-run-transfer-and-cyclic-asymptotic.md)), every full order has a quotient word recording runs of equal block color. For a specified run word, its interblock weights r±1/2 are fixed, and each module contributes exactly its ordered q-run cover weight. Equality of the entire internal H_X(r) polynomial entails equality of every ordered-cover weight (by shift in r), so the two strong wrappers have identical H(r) at every r. This argument even handles weighted backwards interblock edges; no ordinary forward-only word restriction is required.

Their full cycle-packing polynomials remain different at every k. Any directed odd cycle crossing blocks must pass through singleton x, then nonempty directed path in Y, then nonempty directed path in X, then return to x. It can only do that once. If L_e(X),L_o(X) count all nonempty directed paths on an even/odd positive number of vertices in X (all supports), the cross-cycle count is
(2^(k−1)−1)L_e(X)+2^(k−1)L_o(X).
The two six-site boards have path counts by length1..6 respectively (6,15,32,51,50,29) and (6,15,32,51,54,29), exact endpoint-subset DP. Thus L_e=95 both, L_o=88 vs92. Their intrinsic odd-cycle counts10 vs12 differ by2, so the linear coefficients of the two strong wrappers differ by **2+4*2^(k−1)>0**. In particular the full independence polynomials are unequal despite all weighted Hamilton and ordered-cover coefficients coinciding. Literal replay:
- k1, n8: [1,98,38] vs [1,104,35].
- k2, n9: [1,281,92,0] vs [1,291,87,0].
- k3, n10: [1,647,200,0] vs [1,665,191,0].
- k4, n11: [1,1379,416,0] vs [1,1413,399,0].
The zero high coefficients follow from at most one cross cycle, and the equality of full H(r) follows from run weights, not just checking finitely many r.

Roots S28 universal trade coefficient, S314 squarefree OCF, S293 odd blocks, S312 strong cospectral wrapper. Peer uniform-substitution repeated-visit result as linked above is exactly the literal run register used here. This gives the exact limit of ANY scalar weighted Hamilton probing (even infinitely many r values) for reconstructing cycle-packing I, distinct from earlier spectrum non-reconstruction. No unrestricted Chan–Pak claim.
