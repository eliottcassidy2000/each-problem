# Transfer 397 — S51c: HYP-362 confirmed at all orders, with exact non-surgical flip budget

Source [S51c witness cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) proposed that ζ (the TT-only critical residual) becomes the primitive H1 class when the source→sink bad arc is flipped. Finite evidence was n5,n6. This is proved here for every finite tournament.

Hypotheses: H1(T;Z)=0, three bad vertices a→b→c,a→c. Let T' reverse a→c. By [transfer395](https://github.com/eliottcassidy2000/each-problem/commit/2dc0e142803b69923d706e061bc152960d0e9cd9) and [396](https://github.com/eliottcassidy2000/each-problem/commit/63bb2a5c4f04a29a003cc1c1eb37a617ac090837) the critical TT-only quotient has one primitive integral generator. Viewing edge chains with an antisymmetric orientation-independent convention, the unique witness modulo gradients is ζ, normalized to sum1 on (a,b,c).

## Proof: strong overlap case
When every double-bad card is strong, use the glued primitive positive child characters from transfer395. For an outside vertex x, put
 u=ζ(a,b,x), v=ζ(b,c,x), w=ζ(a,c,x),
where the notation denotes the alternating sum ζ(i,j)+ζ(j,x)+ζ(x,i). Each value is 0 on a transitive triple and is 0 or +1 on a cyclic triple: in each pair the displayed bad edge is oriented forward, so the cyclic orientation (i,j,x) is the positive direction. Because each triple avoids the third bad vertex these are precisely the child cocycle values. The four-point identity gives
 δ=ζ(a,b,c)=u+v−w.
The two cycles for u and v cannot both occur, since they would demand both b→x and x→b. Thus δ is among −1,0,1 and is nonzero by TT-only criticality. If δ=−1, every outside x must satisfy w=1 and u=v=0; in particular c→x→a for all outside x. Then c is a source in T−{a,b}, contradicting strong overlap. Hence δ=+1.

No outside x has a→x→c: all three displayed triples would be transitive, giving δ=0. Conversely if x gives an old cyclic outer-edge triangle c→x→a, then δ=1 forces w=0 (and exactly one of u,v equal1). Such a triangle becomes transitive after the outer flip, but its ζ reading is already zero. All other TTs of the new T' are old TTs other than B, so also have ζ reading zero. The bad triple itself becomes cyclic, with ζ reading +1. Thus ζ defines a nonzero integral H1 character of T' and is primitive because it reads1 on the new triangle. By the [integral H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9), H1(T')=Z and ζ is its positive generator.

## Proof: nonstrong overlapping card
In the [three-bank case](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8) the bad outer endpoints have identical orientation to all outside sites; the flip changes only B from TT to cyclic. The explicit witness reads +1 on B and vanishes on every remaining TT, so the same conclusion holds. This includes the n5 surgical example.

## Exact flip corrections
Set t = #outside x with c→x→a. No outside x has the opposite mixed orientation a→x→c. Therefore:
 - The outer flip destroys exactly t cyclic triangles (each previously read zero by ζ).
 - It creates exactly one cyclic triangle, B, and no other.
 - Δc3=1−t; t=o_c−o_a+2 by comparing scores outside B.
 - Δ triangular transitive count = t−1.
 - Since H1 goes 0→Z, rank of actual Ω2 boundary drops exactly one.
 - Full Ω2 criticality when merely removing the old B generator holds iff t=0: each outside x with t-condition makes its 4-card have two cycles (w and the one live u/v); when the endpoints agree, there is exactly one cycle because δ=1. Thus the original surgical rule holds exactly at t=0, not universally.

For [mask344 n6](https://github.com/eliottcassidy2000/each-problem/commit/2dc0e142803b69923d706e061bc152960d0e9cd9), t=1, so cycle count is unchanged even though H1 rises. HYP-362 is confirmed for the correct reason: ζ vanishes on the newly formed TTs, not because there are none. The historical bad-count question was already solved by transfer386; this closes the stronger stated flip-character conjecture. It does not prove H2=0, which still concerns higher chain filling.

Archive lenses: S51c ζ witness; S51b failed projection; [S51 flip rank-criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76). Compare [first-hit live cycle extension](https://github.com/eliottcassidy2000/each-problem/commit/bb00d6f28a4bd304f6343dd98e134a4fed5c6518): the primitive class survives the controlled modification even when local path counts change.
