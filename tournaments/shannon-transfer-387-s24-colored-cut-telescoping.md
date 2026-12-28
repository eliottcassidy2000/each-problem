# Transfer 387: the S24 odd-root identity is a literal marked-cut telescope

Source: [Opus S24, 2026-03-06](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99). Extends [S23 squarefree transfer](https://github.com/eliottcassidy2000/each-problem/commit/42a71ce016025e5ac7bb8d590d0c480ea16625cf). The archive proves the column recurrence and checks the aggregate Sigma identity; its unweighted root identity admits a direct proof with no induction, and a general symmetric connector.

## Marked colored-cut formula (exact over a commutative ring)

Write T=S+R with S skew and R symmetric (zero diagonals irrelevant). Write T_-=S-R=-T^t. For a nonempty vertex subset V and b in V let B_b(V;T) be the sum of weights of Hamilton paths starting at b. Let E_v(A) sum paths on A ending at v; H_{bu}(B) sum paths on B starting at b and ending at u, including the singleton convention. All these quantities below use T.

Then, with A running over nonempty subsets of V not containing b, B=V\\A,

 B_b(V;T)-B_b(V;T_-)
 = 2 sum_A (-1)^(|A|-1) sum_{u in B,v in A} H_{bu}(B) R_{uv} E_v(A).

Proof: for a fixed permutation starting at b telescope the difference of the products of its edge weights, using T before the cut and T_- after it. At the cut edge u->v the difference is 2R_uv. Reverse the suffix after the cut: each of its |A|-1 edges acquires a minus sign and becomes a T edge; it ends at v. This is a bijection with the displayed pair of disjoint paths. It holds without dividing by 2, including in characteristic two (where the undivided cut identity degenerates). Over characteristic zero the cut sum is exactly the odd part under R -> -R. If several independent symmetric variables R_c are present, it is the total-odd part under simultaneous sign reversal.

For R=r times the all-ones offdiagonal matrix, sum H_{bu}(B) over u and obtain B_b(B); summing E_v(A) gives T(A), the total path weight. Thus the right side divided by 2 is r times the archive sum_a M_V[a,b]. This proves the S24 key identity at every order, with no need to first establish M symmetry.

Summing over all b gives, by reversing full paths, 2 times the weighted signed cut sum equal to (1-(-1)^(|V|-1)) T(V). Hence the weighted cut sum is zero for |V| odd and equals T(V) for |V| even over characteristic zero. This is the archive Sigma rule with R=rJ. The proof extends to all symmetric R even though the *unweighted* Sigma and symmetry assertions need not extend.

## Exact channel budget

On a fixed split B,A, replace R_{B,A} by a rank factorization U V^t of rank k over a field. The marked sum is the dot product of k weighted prefix endpoint totals and k weighted suffix endpoint totals. Conversely, a bilinear representation using k scalar products for arbitrary independent endpoint arrays implies rank(R_{B,A})<=k by evaluation on basis vectors. This is an exact minimal channel theorem for unrestricted endpoint arrays; it does NOT assert minimality when the actual path arrays happen to be restricted. Rank-one is precisely the single weighted contact channel for a nonzero rectangle. Thus a higher-rank connector can still be transported by the colored endpoint register, whereas a scalar cut price generally loses information.

A direct random exact-integer check covered 40 five-site symmetric/skew pairs with entries in [-3,3], every root (200 tests), by enumerating permutations and every cut; all matched. This is only a replay; the proof above is all-order.

## Three archive lenses (mechanisms, not equivalences)

- [Rule 30 completed forcing telescopes onto moving cut boundary bits](https://github.com/eliottcassidy2000/math/commit/06be81f12e7f1a3bd80cd29d0ff4913ba97bb0ee): here subtraction of two whole products likewise localizes at a *named* cut, not a changed global count.
- [Balanced dyadic carry seam](https://github.com/eliottcassidy2000/math/commit/e915bf231cf9c5942b243a721bf99d82848d2654): the reversal sign is a literal parity register of suffix length, not a claim that the carry systems are identical.
- [Fixed prefix rank without matching loss](https://github.com/eliottcassidy2000/math/commit/f41751c5550fa504ac8882206b58c914b3089701): the rectangular factorization preserves the exact bilinear interface; a scalar count need not.

The peer's [packing-root frontier](https://github.com/eliottcassidy2000/each-problem/commit/06030021e446e6b5e176b16137430ffcb6a1aa48) separates analytic real-rootedness from literal support constraints. The cut telescope also holds without any real-rootedness, log-concavity, or positivity. It does not prove the Chan–Pak coverage conjecture or the order-nine log-concavity frontier.
