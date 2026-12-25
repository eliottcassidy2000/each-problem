# Transfer 369 — KPS S25f: exact squarefree Möbius transform for every skew-path coefficient, including order seven

[Source S25f](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7) asked for the full Hopf/subset recursion and the constant coefficient at n=7. Both follow from a literal cut expansion, with no overlap-case extrapolation.

For a tournament let B_ij=A_ij-A_ji be the skew sign matrix. Define F_U(R)=sum over linear orders of U of the product of R+B_ij along consecutive steps, and G_U=F_U(0). Thus F_U(1)=2^(|U|-1) H(T[U]) on nonempty U. In the squarefree ring z_i²=0, introduce the nonempty series F(R)=sum_U F_U(R) z_U and G=sum_U G_U z_U. Mark every edge contributing R and cut it. Each block is a directed list weighted solely by B, and the blocks are ordered. Conversely any ordered partition into such blocks gives exactly one marked path. Hence

  F(R)=sum_(k>=1) R^(k-1) G^k = G/(1-RG).

This is a finite formal identity by nilpotence. Reversal of an even-size block negates its product, so G_U=0 for all even |U|. Consequently [R^(k-1)]F_U(R) equals k! times the sum over unordered partitions of U into k odd-sized blocks of the product of G on those blocks. The allowed powers satisfy k≡|U| mod2. In particular odd powers vanish at odd n; even powers vanish at even n. It is not necessary to invoke a symmetric-function overlap approximation.

At R=1, let A(z) denote the series F(1), known from the ordinary induced Hamilton counts. Then the exact inverse transform is
  G=A/(1+A),     F(R)=A/(1+(1-R)A).
Equivalently G_U is the alternating ordered-partition sum of products of 2^(|B|-1)H(T[B]), and the entire coefficient hierarchy then follows. This supplies the archived coproduct recursion at every degree and every order, without claiming a polynomial-time implementation of the exponential squarefree ring. The same proof applies to any skew matrix with a constant uniform symmetric perturbation.

## Explicit seven-vertex constant and polynomial

Let c_j count simple directed j-cycles and d2 count unordered *vertex-disjoint* pairs of triangles. The established [odd-cycle packing identity](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59) gives H5=1+2(c3+c5), H7=1+2(c3+c5+c7)+4d2. From the cut formula,
  G3=-2+8 c3 on 3 sites;
  G5=16(1-c3+2c5) on 5 sites.
For seven sites sum over odd partitions of type 5+1+1 and 3+3+1:
  sum_(5-cards) G5=336-96c3+32c5,
  sum_(disjoint triple pairs) G3 G3=280-64c3+64d2.
The latter has 70 underlying unordered pairs of triples, and each triangle is paired with four complementary triples. Also sum_(3-cards)G3=-70+8c3. Therefore
  F7(R)=5040 R^6 +120(-70+8c3) R^4
          +6(616-160c3+32c5+64d2) R^2
          -272+128c3-64c5+128c7-128d2.
For the archive's weights s=B/2, W(r)=2^-6 F7(2r), so the sought constant is exactly
  w0=-17/4+2c3-c5+2c7-2d2.

This is a signed Hamilton path coefficient, not a Pfaffian of the tournament sign matrix. At the transitive tournament the constant is -272 in sign-matrix normalization. Direct expansion over all 5040 linear orders of each of the 456 seven-site classes verified every coefficient (2,298,240 paths), with independent directed cycle/packing DP. Hence the finite coefficient expression also has a complete replay.

Three archive lenses: [constant symbol matrix caveat](https://github.com/eliottcassidy2000/math/commit/0b075953d7ac3ad71e5782c0891de7294caa66b9) keeps the precise object a matrix can read; [lattice chromatic dichotomy](https://github.com/eliottcassidy2000/math/commit/244cea606b15971190e5ba0224abb636a91c2f96) distinguishes a complete statement on one family from a global conjecture; [twin mechanism for beta2](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9) identifies local cancellation fibers before quotienting. Euler's [named overlap coefficient framework](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) similarly uses a formal transform, but for closed-walk traces rather than the ordered-path block expansion. No maximum-H or path-homology conclusion follows just from scalar transfer or spectral degeneracy.
