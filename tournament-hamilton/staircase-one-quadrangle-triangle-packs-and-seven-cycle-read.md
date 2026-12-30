# One marked quadrangle among staircase triangle packs

Let T_k be the paired staircase of the [staircase cycle proof](https://github.com/eliottcassidy2000/each-problem/commit/6f6592112a1ecd0becf563d89747ef92b03055c8). Its pair indices carry an increasing order on each shore; E_i→O_j off the diagonal, O_i→E_i on the diagonal. Work with vertex-disjoint directed cycles up to cyclic rotation. Define B_k(x) to count one distinguished directed quadrangle and any number of disjoint directed triangles, with weight x per triangle. Then
```
 Σ_k B_k(x) u^k/k!
 = exp(u+x u²+x²u³/6) · (u²/2 + u³/2 + x u⁴/3 + 7x²u⁵/120).
```
In particular [x]B_k(x)=20 binom(k,4)+60 binom(k,5). This is a joint register, not the product of the two scalar cycle counts, and no real-rootedness claim is made for B_k.

## Pair-support proof

Any cycle uses a doubled pair carrying a return O_i→E_i. A triangle uses precisely one doubled pair and one singleton. Given which pair is doubled, the singleton is on the E shore if its index is greater than the doubled index and on the O shore if smaller. A quadrangle on two pairs uses both fully and has exactly one ordering (start at the first O vertex, follow its return, cross to the other O vertex, then follow that return). A quadrangle on three pairs has one doubled pair and two singletons; the doubled pair can be any of the three, and increasing shore order uniquely gives the cycle as in the cited proof.

The sole quadrangle's connected component in the graph of intersecting pair supports can attach at most one triangle at each singleton port. Any attached triangle has its own fresh doubled pair and its support ends there; it cannot chain to another triangle. At a shared singleton, the attached triangle must use the opposite shore from the quadrangle. Thus the singleton index must be strictly between the quadrangle's doubled index and the triangle's doubled index.

* With zero attachments there are one on two labels and three on three labels.
* With one attachment, the order of the quadrangle double, attached double, and shared single has two allowed patterns (middle singleton). Inserting the other singleton into four available places gives eight on four labels.
* With two attachments, first distinguish the two ports. If their doubles are both above or both below the quadrangle double, the two ordered pairs interleave in six ways each. If they lie on opposite sides there is one order for either choice of the lower port. Divide 6+6+1+1 by two to forget the auxiliary port order, giving seven on five labels.

Outside that component, the triangle-only pair-support components are the known empty singleton, single-triangle pair and two-triangle bridge. Their labelled-set EGF is exp(u+xu²+x²u³/6). Multiplying gives the formula. For [x]B the four-pair contributions are eight from an attachment and twelve from disjoint two-pair components; the five-pair contribution is sixty from disjoint three-pair and two-pair components.

## First missing cycle coefficient on any tournament

For an arbitrary tournament adjacency matrix A, write D_{3,4} for the number of disjoint triangle–quadrangle pairs. Direct determinant expansion gives
```
 [z^7] det(I−zA) = −c_7 + D_{3,4}.
```
Each permutation cycle has sign −1 after the powers of −z are included. There are no 1- or 2-cycles in the adjacency matrix, so only 7 or 3+4 can contribute. Thus the spectrum and the *mixed* register determine c_7, while the triangle-only polynomial discards it. Equivalently D_{3,4}=Σ_{|S|=4} c_4(T[S]) c_3(T−S); this uses the named four-set before summing. It complements the [seven-site cospectral separation](https://github.com/eliottcassidy2000/each-problem/commit/7bfad2f47f614491536f656e098bbe0e1920f5f5) and does not assert unmarked spectral recovery.

Independent direct enumeration using the least cycle vertex as start for k=2..6 gives (c_3,c_4,[x]B,[x²]B) = (2,1,0,0), (6,6,0,0), (12,18,20,0), (20,40,160,17), (30,75,660,582).

Archive cross-checks: [opposed apex patterns](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/opposed-cycle/PROOF.md) track physical cycle supports; [Petersen sheet repair](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/petersen-sheet-sections-and-sharp-triangle-repair.md) keeps the endpoint ports during alignment; [rainbow carry matching](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_two_rainbow_full_carry_cover_thm2648.py) preserves individual colors before certifying compatibility. The present compatibility rule is the literal opposite shore at a shared singleton.
