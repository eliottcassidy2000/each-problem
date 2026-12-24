# S336 — a two-slot inverse for every hub-free intercyclic strong class

Source: [All-order intercyclic classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/INTERCYCLIC_CLASSIFICATION.md). For n>=6 the hub-free classes with no two disjoint directed triangles are A_(a,b)=1^a 2 1^b (a,b>=1,a+b=n-3) and B=1^(n-4)20 plus its converse. All A classes at fixed n have the same H=1+3*2^(n-3). We derive the whole odd-cycle and optional-slot polynomials of A, and prove that at any fixed integer slot count z>=2, the pair (H,Q(z)) distinguishes every hub-free intercyclic strong tournament **up to converse except at order seven**, without any class census or bound on n.

Use the source's core labels x,y (x→y) and z0 (the unique digit 2, with x→z0→y), and E,L of lengths a,b on either side of z0 in the spine. Every leaf beats x and loses to y. Relative to z0, E→z0→L. Put P=(1+t)^(a+b), E_t=(1+t)^a, L_t=(1+t)^b, and count cycles by their length via C(t)=sum_l c_l t^l, without distinguished start.

**Exact cycle polynomial.**
 C_A(t)=t²[P+E_t+L_t-3]+t³[2P-E_t-L_t].

Proof: the spine is transitive; cycles with two core vertices xy use one arbitrary nonempty subset of leaves, in its increasing order; cycles on xz0 use a nonempty late subset; those on yz0 use a nonempty early subset. There is no cycle with only one core vertex: x loses to every leaf, y beats every leaf, z0 alone belongs to a transitive spine. On three core vertices start at x. If x→z0 is the first edge, z0 must go straight to y (a late leaf could not return to y without using x) and y goes through an arbitrary nonempty leaf subset then to x. If x→y is first, the cycle must follow a nonempty early subset to z0 and a nonempty late subset to x; otherwise no path visits all three cores. These are all types and each chosen subset fixes its order. Their contributions are respectively t²(P-1), t²(E_t-1), t²(L_t-1), t³(P-1), t³(E_t-1)(L_t-1), which sum to the formula.

No two disjoint odd cycles can occur by intercyclicity. The odd-cycle packing formula in the source therefore gives
 Q_A(z)=z^n+z^(n+1)[C_A(1/z)-C_A(-1/z)].
In particular H=1+3*2^(a+b) as in the old table.

**Strict split law.** For fixed a+b, only the E_t+L_t term in C depends on the split. At t=1/z in (0,1), the split-dependent part of Q(z) is the positive constant z^(n+1)t² times f(a)+f(b), where
 f(k)=(1-t)(1+t)^k-(1+t)(1-t)^k.
Forward differences are
 Delta f(k)=t[(1-t)(1+t)^k+(1+t)(1-t)^k],
 Delta² f(k)=t²[(1-t)(1+t)^k-(1+t)(1-t)^k].
For k>=1 the latter is nonnegative, zero exactly at k=1, strictly positive at k>1 (divide the two positive terms, giving ((1+t)/(1-t))^(k-1)). Thus as a increases toward the balanced split, a<=b, f(a)+f(b) strictly decreases whenever a+1<=b-1: Delta f(b-1)>Delta f(a) since b-1>a>=1 and the summed Delta² terms include a positive term except the impossible tiny case a=1,b=3, where b-1=2 and the only Delta² is at1. In that case the difference is zero, so treat it separately: a=1,b=3 and a=2,b=2, total four. The two profiles at n=7 tie for all z. For s=a+b>=5, every move toward balance crossing an actual distinct unordered split has b-1>=3 or a>=2, and strict inequality holds. For s=3 there is just one split up to exchange. Hence:
- n=6: only one unordered A split.
- n=7: the two different unordered A splits give identical **entire** slot polynomials, providing an exact exception.
- n>=8: Q(z) strictly decreases with proximity to balance and distinguishes the unordered split, so no other exceptions occur.

Converse exchanges a,b: reverse the spine and interchange x,y, which retains digits 1 and 2 in this convention. The source proves the ordered splits distinct as unrooted classes. Thus the theorem of slot inversion holds for n>=6 **except at n=7**, where even the full polynomial misses two nonconverse types. The H values of A and B never coincide, even between different orders, by reduction modulo 3 (A=1, B=0); within each row the count strictly increases with n. The source classifies B up to its two converse representatives, so H already chooses their pair. For n>=8 binary search on a=1,...,floor((n-3)/2), using the explicit Q formula, recovers the unordered split at any specified z>=2.

Example n=10,H=385: the six source classes give Q2=21424,20824,20536,20536,20824,21424 in order a=1,...,6. Exact subset-DP controls of Q(1),Q(2),Q(3) on 19 pairs a,b<=5,a+b<=7 (57 evaluations) agree with C_A's polynomial. The n=7 exceptional equality follows algebraically from Delta² f(1)=0 at every z>1 and polynomial identity on infinitely many z. No full unmarked spectrum inverse is implied.

## Archive lenses
[S55](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S55.md): dyadic re-entry and residual scores; here H loses split information while Q restores it except a precise finite exception.
[S215](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S215.md): cyclic caps and finitely many path-cover evaluations, contrasting our exact 2-slot sufficiency on this restricted band.
[S246](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S246.md): shared-core exchange intervals and boundary capacity, here early/late exchange is a monotone arithmetic observable, but one exact neutral step persists.
The [peer's first six-deck collision](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c) highlights a similar distinction between an entire small observer and actual graph type. Our finite exceptional collision is exact for every slot evaluation, not just a numerical test.
