# S688 — exact chromatic law for two rotated Eisenstein lattices

Source [S688](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69083-L69088). The rotation-field formula by itself does NOT imply a 4-chromatic spindle; the color phase of the junction is decisive. Here we classify the ENTIRE two-lattice unit-distance graph, including all unintended cross edges.

Write E=Z[ζ6], K=Q(sqrt(−3)). For a positive Eisenstein norm N, choose α on the unit circle with

    Re(α)=1−1/(2N),   Im(α)=sqrt(4N−1)/(2N).

Its rotation field is Q(sqrt(−(4N−1))), as in the source. Let G be the induced unit-distance graph on E UNION αE, including all unit edges of both lattices and between them. Then

    chi(G)=4 if 3 divides N, and chi(G)=3 otherwise.

No Heegner class-number hypothesis is involved.

## All cross edges
If α∉K then E∩αE={0}. For x,y in E, x≠0≠y, suppose |x−αy|=1. The cross term is α y conjugate(x)+its complex conjugate. Write y conjugate(x)=t+s sqrt(−3) with rational t,s. Since α is in a different imaginary quadratic field, sqrt(3(4N−1)) is irrational. Rationality of the squared distance forces s=0. Hence t is a rational algebraic integer, i.e. an integer. Let R=|x−y|²∈Z_nonnegative. The distance equation becomes

    1 = |x|²+|y|²−(2−1/N)t = R+t/N.

If R≥2 then t<0, making the left expression |x|²+|y|²−(2−1/N)t≥2, impossible. If R=1 then t=0, impossible because x,y nonzero. Therefore R=0, x=y, and |x|²=t=N. Conversely any x of norm N satisfies |x−αx|=1. This classifies EVERY nonorigin cross edge exactly: it joins corresponding named norm-N points. The edges involving the common origin are just ordinary unit edges of their respective lattices.

## Chromatic count
The ordinary triangular lattice E is uniquely 3-colorable up to permutation of colors: adjacent elementary triangles share two vertices, forcing the third, and the triangle adjacency graph is connected. In coordinates a+bζ6 one proper coloring is a−b mod3, and |a+bζ6|²≡(a−b)² mod3. Fix origin color zero in both lattice copies.

- If 3 divides N, then 4N−1≡2 mod3, so α∉K. Every norm-N point has origin color in both copies. Since N is represented, a cross edge contradicts every 3-coloring. Four colors suffice: recolor the norm-N vertices of the second lattice a fourth color. They belonged to an independent color class, and are precisely its nonorigin cross-edge endpoints. The other vertices retain their old colors.
- If 3 does not divide N and α∉K, then N≡1 mod3. All cross-edge endpoints have nonzero ordinary color. Use the ordinary lattice coloring in the first copy and swap the two nonzero colors in the second. Every classified cross edge is now proper. An integral equilateral triangle forces three colors.
- If α∈K, the union is contained in the 3-colorable full Eisenstein field by the residue-valuation argument in [S687](https://github.com/eliottcassidy2000/each-problem/commit/d813269fa259af70f9d8b56bea53ab8ad466e2b0); and the integral triangle gives equality. This case cannot have 3|N as already noted.

Thus the first 4-chromatic rotation N=3 is not special because of class number one, but because of the mod-3 phase. For example N=4 is an Eisenstein norm and introduces Q(sqrt(−15)), a non-Eisenstein rotation field, yet its entire two-lattice graph is 3-colorable. N=9 introduces Q(sqrt(−35)), outside the cited Heegner list, and gives a 4-chromatic graph. Conversely an arbitrary finite union of several rotated lattices can have other constraints, so this does not settle the unrestricted chromatic number of the plane.

The four-color lower bound can also be witnessed finitely: choose a connected finite patch of elementary triangles in each copy from the origin to a named norm-N point. Such a patch propagates the uniquely forced phase; then include the single corresponding unit cross edge. This recovers the Moser-spindle mechanism at every represented N divisible by three, without requiring that the rotation field have class number one.
