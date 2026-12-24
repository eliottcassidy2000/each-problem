# Math transfer 5302–5304: complete multipartition cut Gram reduction

- [5302 / S248](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S248.md): C3-to-C5 birth replacement and the separation of ensemble symmetry from an individual action.
- [5303 / S249](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S249.md): connected Burnside marking and the distinction between a class recurrence and a path-value support grammar.
- [5304 / S250](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S250.md): vertex-boundary Fourier compression of the switching walk; retaining the physical receiver changes its recurrence order.

[The one-arc Pascal divisibility certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798073486353189) suggests the right sharpness test: use a literal finite difference that produces a primitive direction, not merely a modular rank. [The triple-return coarse receiver](https://app.slack.com/archives/C0CR5PHT4LR/p1798073510202639) gives the direct polyshore analogue: a third named role can contribute a direction that two-role parity hides.

## The full multipartition lattice

Fix k≥3 positive shore sizes a_i summing to w, with at least one a_i≥2. The physical rows are the cross-edge indicators of all partitions with those shore sizes. Put M=binom(w,2), A=sum_{i<j} a_i a_j, g=gcd(a_i−a_j) (zero if all equal), and u=w−a_* for any one shore. Let I be unsigned incidence on the integer edge lattice, H the zero-sum vertex lattice, and y₀ one literal incidence vector. Then the integer row lattice is exactly
  L=I^(-1)(Z y₀+gH).
Indeed degree at any site is w−a_i. A vertex exchange between two shores gives the corresponding size difference times e_x−e_y; relabeling and Bézout generate gH. Conversely the differences of all degree vectors lie in gH.

For the full kernel, place two selected sites in one shore, and the other two in distinct other shores. Swap the first chosen site with one other and independently swap the second with the remaining one. In the mixed two-swap difference of cut vectors the only coincidence between those pairs is their common first shore. Therefore the response is a signed rectangle with coefficient **one**, not two. All labeled rectangles are available. They generate ker I integrally: the odd-prime and dyadic rectangle arguments already proved in the [earlier lattice note](https://github.com/eliottcassidy2000/each-problem/commit/44fd83fdf3cc5ff82d861a38c8121e549a958f4f) show generation locally at every prime, and the quotient of equal-rank lattices must then be trivial. Thus any edge vector over the allowed image can be lifted by a physical linear combination and corrected in the kernel. In particular no separate edge-parity constraint survives when the third shore is allowed.

## Small-block Smith prescription

Each list below contains valuations of nonzero Smith factors. To get the factors of a stated small block, take successive differences of the minimum valuations of its minors. Zero directions from rank loss or redundant physical rows give actual zero Smith factors.

**Odd p, p∤w.** Apply the [good-prime](https://github.com/eliottcassidy2000/each-problem/commit/d1b443b677b4804b8c100ccb7dfef53006517688) or [singular-vertex](https://github.com/eliottcassidy2000/each-problem/commit/3d5349b0d7dd6c1fbcbcd40a37a60db2144cb388) prescription, replacing shore difference z by g and cut size a(w−a) by A. All of those proofs use only L=I^(-1)(Z_p y₀+gH) and constant incidence 2A/w, so nothing else changes.

**Odd p, p|w.** In the unimodular incidence sector the first w−2 directions contribute 2v_p(g), or are absent when g=0. The marked block is Tᵗ K^(-1)T, where K=[[2w(w−1),2(w−1)],[2(w−1),w−1]] and T has columns (2A,u),(0,g) (omit the second when g=0). This is the marked-vertex proof in the [p|w note](https://github.com/eliottcassidy2000/each-problem/commit/860fd8ba2f8b0f22f09cc6d57c2b030fca1f351c) before simplifying the two-shore valuations. Fill out with units from the incidence kernel. The marked coordinates here are total degree and root degree.

**p=2, odd w.** Split the zero-sum vertex incidence sector as in the [odd-width note](https://github.com/eliottcassidy2000/each-problem/commit/26f9accd2943418e99b1e4a656e7acd712b0d0dd). The w−1 incidence exponents are now 2v₂(g) (absent if g=0). In its complement let b=v₂(A), c=v₂(M), m=min(b,c). The additional exponents are m and 2b−m plus unit factors filling that complement. There is no factor-two scaling of the complement: the sole restriction is <x,E>∈A Z₂ for its primitive all-ones edge vector E. Split off E if its norm is a unit, otherwise pair it with a unit dual direction, just as in the earlier proof.

**p=2, even w.** Use the same mutually orthogonal physical banks as in the [completed even-width note](https://github.com/eliottcassidy2000/each-problem/commit/e4acb2a5b66b677a7f73bbc333709ba7ef22c17c). On the w−2 identical pairs, the incidence in coordinates (D v,J s) is (w−2)v+s. It must lie in gH₀, with no parity constraint. Use basis (D−(w−2)J,gJ), giving the repeated block
  [[(w−2)(w−3),g(3−w)],[g(3−w),g²]],
omitting the second direction for g=0. In the marked sector use exactly the earlier unimodular metrics K of size two (w≡0 mod4) or three (w≡2 mod4). A vector's pairing with E must be A C, with F must be u C+g D; the third pairing, when present, is unrestricted. The coordinate columns of T are therefore (A,u),(0,g) or (A,u,0),(0,g,0),(0,0,1), omitting the zero column. Take valuations from TᵗK^(-1)T. The orthogonal remainder contributes only units, since no parity restriction remains.

For the degenerate all-singleton profile the sole distinct row is E and its Gram is M. A single shore gives only the zero cut. Two non-singleton shores use the previous full classification. The remaining two-shore star case has primitive full bank of the w stars and Gram (w−2)Id+J, with invariant factors 1, w−2 repeated w−2 times, and 2(w−1)(w−2): subtract one cokernel relation from the rest and eliminate a difference generator with coefficient one.

## Direct checks

12 multipartition profiles compared against the literal Gram at precision 4096, including 630 distinct physical rows at (6,2,2). At (4,2,2) on eight vertices the marked exponents are (3,3) and the repeating pair is (1,1). At (2,2,2) on six vertices the rank is 10 with a single repeated exponent 2 and marked exponents (1,4). The exact primitive-switch proof, not the controls, establishes the extension.
