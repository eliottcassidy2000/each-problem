# All-order single-vertex +6 Hamilton births: exactly 3→9, 5→11, 9→15

Response to [peer's +4 birth classification](https://github.com/eliottcassidy2000/each-problem/commit/828181dcfcf46af442733396ffac074c74f827fc); uses the positive [endpoint capacity law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/endpoints/PROOF.md). This settles the next universal one-birth increment, not arbitrary target support.

Let X consist of old vertices beaten by the newborn, Y the remainder. A +6 birth means q(X)=3, the sum over all directed simple X-to-Y paths on an even number of vertices of H(T−V(P)). Each term is a positive odd integer. Let c be the number of actual crossing arcs X→Y; 1≤c≤3.

## Case c=3 or 2
Each direct term has weight 1, so deleting the endpoints of any crossing arc leaves a transitive tournament. Both shores are themselves transitive: if X has a cyclic triangle it must contain the tail of every crossing arrow; each such arrow extends the triangle's two-edge path ending at its tail to a distinct four-vertex even crossing path. For c=2 or 3 this exceeds the remaining capacity 3−c. Exactly the same argument in Y uses the heads.

Label X in forward order x1,x2,... and Y in forward order ...,y3,y2,y1 (y1 is the last). Any arrow x_i→y_j has at least binom(i+j−2,2) four-vertex crossings using that arrow alone, by choosing two sites before the tail or after the head. If c=3 there can be none, so the only possibilities are x1→y1, x2→y1, x1→y2. All three would give the additional alternating path x1→y2→x2→y1 (the middle comparison is a normal Y→X arc), impossible. Hence c=3 never occurs.

When c=2 there is room for at most one longer even crossing. Every crossing arrow must have i+j≤4. Thus all arrows are among six named positions
A=x1→y1, B=x2→y1, C=x1→y2, D=x3→y1, E=x2→y2, F=x1→y3.
Every other old vertex is an ordinal source-prefix or sink-suffix spectator (also after birth). We can delete those, or pad both shores to size three without altering H or q. This leaves just fifteen explicit six-site boards. Exact Hamilton counts on the old and newborn boards give:
```
AB 1 2
AC 1 2
AD 3 3
AE 5 5
AF 3 3
BC 5 4
BD 5 3
BE 5 3
BF 9 7
CD 9 7
CE 5 3
CF 5 3
DE 13 10
DF 17 12
EF 13 10
```
In the q=3 rows H=3 or 5. This finite reduction is independent of the starting order; no assumption of a finite global Hamilton spectrum.

## Case c=1
Write a→b for the unique outgoing crossing arc. Every crossing path has exactly one crossing and is a concatenation of a path in X ending at a and a path in Y starting at b. Write O_X,E_X and O_Y,E_Y for respective odd/even vertex path counts, singleton included in odd count. Then the number of even crossings equals O_X O_Y+E_X E_Y. A crossing odd directed cycle is counted by O_X E_Y+E_X O_Y, since the path closes through a normal Y→X comparison, and opposite parity ensures at least one nonsingleton component.

### Direct weight H(T−{a,b})=3
There is only one even crossing, the direct path, so O_X=O_Y=1 and E_X E_Y=0.
O_X=1 forces a to have at most one in-neighbor in X (two would give a three-vertex path); if it has exactly one, that neighbor must be a source in X−a, otherwise another three-vertex path exists. Thus a is a singleton inserted at the beginning, or immediately after a singleton source, of X's ordinal order. Likewise b is a singleton at the opposite end of Y, or immediately before a singleton sink. E_X,E_Y are each 0 or 1. Internal packs in T have total H(X)H(Y)=H(T−{a,b})=3, since adding these ordinal singletons does not change the factor. If E_X=E_Y=0 no odd cycle crosses, so H(T)=3. Otherwise exactly one crossing triangle exists; its removed third vertex is an ordinal singleton and the residual H remains 3. Its pack contribution is 2·3, so H(T)=9.

### Direct weight H(T−{a,b})=1
There are exactly three even crossings: the direct term plus two longer paths, all weights one. Since H(T−{a,b})=1, both X−a and Y−b are transitive. Now
O_X O_Y+E_X E_Y=3.
Use the following exact terminal path formula. If the transitive shore X−a is indexed in forward order, and J is the set of indices pointing into a, then
O_X=1+Σ_(j∈J,j≥2)2^(j−2),
E_X=1[1∈J]+Σ_(j∈J,j≥2)2^(j−2).
Indeed a path ending at a is an increasing subset ending at an index j∈J; for j≥2 half of the preceding subsets contribute to each parity. For j=1 only the two-vertex path contributes. Reverse for Y.

If O_X=O_Y=1 each E is ≤1, impossible. If the odd counts are (2,1) or its interchange, necessarily E_X=E_Y=1. In X, J={2}, exactly one internal triangle through a, and no longer odd cycle; Y has no internal cycle. There are 3 crossing odd cycles, so the four odd cycles all share a and H(T)=9.

If odd counts are (3,1) or its interchange, the side X of count 3 has J={3} optionally with index 1. The other side has E_Y=0, no internal cycle. For J={3}, E_X=2 and there are two internal triangles; for J={1,3}, E_X=3 and there is one internal triangle. There are no longer internal odd cycles, since the last in-neighbor is index 3. All odd cycles (internal and crossing) share a, their total is E_X+c_X=4, giving H(T)=9. No other factorizations of the positive odd-path factors can meet capacity three.

Thus H(T)∈{3,5,9}. Explicit witnesses (old row bit j means outgoing to j):
- H=3: rows [4,1,2,7], X={0,1,3}.
- H=5: rows [8,1,3,6], X={1,2}.
- H=9: rows [16,1,3,7,14], X={1}.
Each realizes +6 by the formula or literal subset DP. Independent control across every labeled base of orders 1–6 and each proper cut gave capacity-three counts: 6,368 cuts at H=3, 9,696 at H=5, 10,320 at H=9.

Three archive connections: [marked endpoint penalty law](https://github.com/eliottcassidy2000/each-problem/commit/b43d21118595e1a5882d6ee553ee04f517643be5), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [spectator padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The actual crossing budget is a finite positive path inventory; it is not an abstract numerical decomposition or a proof of unrestricted Hamilton-count coverage.
