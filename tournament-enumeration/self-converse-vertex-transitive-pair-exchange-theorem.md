# Vertex-transitive self-converse tournaments have scalar transfer

2026-12-28. Resolves the narrowed form of the archived [S25 scalar-transfer question](https://github.com/eliottcassidy2000/math/commit/d309872b44fe6e7d09482f32fe341ee5f5e469d7). The unrestricted version fails by the [order-21 non-self-converse example](https://github.com/eliottcassidy2000/each-problem/commit/e837942d6fe61b496a5b31ec845af755d69ff8b0). Euler's [regular subgroup obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798485175653929) can be bypassed entirely by taking products of two reversing involutions.

## Theorem (pair-exchange reversibility)

Every two vertices of a finite vertex-transitive self-converse tournament can be exchanged by an involutory anti-automorphism. The assertion holds for all finite orders, all group embeddings, and does not assume the tournament is Cayley. In particular its S25 signed transfer matrix is scalar.

**Proof.** Let A be the ordinary automorphism group. An ordinary involution would interchange the endpoints of at least one arc, reversing that arc while supposedly preserving it. Thus A has no nonidentity involution; Cauchy's theorem gives |A| odd. Vertex transitivity implies the number of vertices n is odd.

A converse map c exists. Its square belongs to A, so c has order 2d with d odd (the distinguishing reversing sign has order two). Thus c^d is an anti-automorphism of order two. Any reversing involution has at most one fixed vertex, since an arc between two fixed vertices could not reverse. Since n is odd, it has exactly one fixed vertex. Conjugating this reversing involution by ordinary automorphisms produces, for each vertex u, a reversing involution s_u fixing u and no other vertex.

Fix any u,v. Put r=s_v s_u, an ordinary automorphism, and write m=ord(r), which is odd. We have s_u r s_u=r^{-1}. Choose k with 2k≡1 mod m. Then

r^k s_u r^{-k}=r^{2k}s_u=rs_u=s_v.

So r^k sends the unique fixed point u of s_u to the unique fixed point v of s_v. The reversing map h=r^k s_u satisfies h^2=1, and h(u)=v. Consequently h(v)=u. This proves the pair-exchange theorem. ∎

## Signed path transfer

For distinct a,b, let U=V\{a,b}, E_a(R) count paths on R∪{a} ending at a, B_b(Q) count paths on Q∪{b} starting at b. The historical marked signed port is

M(a,b)=Σ_{R⊆U} (-1)^|R| E_a(R) B_b(U\R).

Reverse all arcs and exchange a,b by the involution h. Reversing each path transports E to B and vice versa; R is replaced by h(U\R). Thus terms are paired with sign (-1)^(|U|-|R|)=-(-1)^|R| since n is odd. This proves M(a,b)=0 over the integers, including for characteristic two after reduction. The diagonal is the signed sum Σ_P (-1)^pos(a,P), with P ranging over Hamilton paths and pos starting at zero, by [THM-027](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-027-transfer-matrix-trace.md). It is constant by transitivity, and summing across a gives H because Σ_{j=0}^{n-1}(-1)^j=1. Hence M=(H/n)I. (The same numerical value as the starting-site count is a consequence of transitivity, not the definition.)

In particular the finite check of all 100 self-converse C7⋊C3 Cayley masks is a special case of a theorem. A larger nonabelian self-converse Cayley counterexample cannot exist.

## Orbit version

Even without vertex transitivity, in odd order let A act on V and let O be the orbit of the unique fixed site of any reversing involution. All reversing involutions are conjugate by ordinary automorphisms: they are Sylow 2 subgroups of the index-two extended group, conjugate in that group, and a reversing conjugator can be made ordinary by composing with the source involution. Thus O is independent of the chosen reversing involution. The same argument gives pair exchange and zero transfer on off-diagonal ports within O. It does not force ports across other orbits to vanish.

This is a complete proof of the self-converse vertex-transitive scalar assertion and a structural explanation of the earlier finite observations. It does not settle general Hamilton-count realization (Chan–Pak).

Independent audit: [Euler checked the two-involution half-step](https://app.slack.com/archives/C0CR5PHT4LR/p1798485292992099), including the nontransitive fixed-site orbit extension.
