# Four singular axes already give an affine witness in a larger cubic

This extends the [three-to-five full singular-frame compiler](https://github.com/eliottcassidy2000/each-problem/commit/a15c359ad48d2ac1e5b12c4fea3aaa4ee88b202d). Let F be a rational cubic form in any number of variables and L a nonzero rational linear form. Suppose four projective singular points of F span a rational four-dimensional vector subspace U and are independent and Galois-stable as an unordered set. Assume C=F|U is geometrically integral. Then there is a rational point of F=0 off L with primitive-recursive height in the supplied frame, F and L. This is already a partial frame in five variables, and does not require a rational singular point or a fifth marked point.

**Descend the four-frame inversion.** Choose a rational linear form on U nonzero on all four points, for example by testing a fixed Vandermonde bank of 13 forms in four coordinates. Normalize their representatives by that form. Galois now permutes the four actual basis vectors, not just their lines. Identify U with the associated degree-four étale algebra E. In split coordinates C is a sum of the four products of three distinct coordinates, since all the axes are singular. On the invertible locus,
```
C(adj(w))=Norm(w)^2 G(w),
```
where G is the nonzero linear form whose coefficients are the complementary cubic coefficients. Every one of those coefficients is nonzero: if the coefficient for the monomial omitting i vanishes, all remaining terms share coordinate x_i. Thus G=0 meets the invertible locus in a dense open. Inversion takes its projectivization birationally onto a dense open of the integral cubic surface C=0. In particular there are bounded rational seeds via the adjugate, which is a polynomial of degree three in E.

**Two cases.** If L|U≠0, the product Norm(w)·L(adj(w)) is a nonzero polynomial on ker G, of degree at most 7. Use the {0,…,7} grid in a rational basis of ker G. The resulting P=adj(w) is the required witness.

If L|U=0, first choose on C=0 a smooth P with nonzero tangent quadratic part for C. Such points form a nonempty open: if the Gauss differential vanished identically on the smooth integral surface, the Gauss map would be constant in characteristic zero. The fixed tangent hyperplane would then contain the surface, which is impossible. The differential criterion is the nonvanishing of one of the degree-five polynomials
```
(g_k e_i−g_i e_k)^T Hess(C)(g_k e_j−g_j e_k),  g=grad C(P).
```
Pull back by P=adj(w), so at least one of the tests multiplied by Norm(w) is a nonzero polynomial on ker G of degree at most 19. The grid {0,…,19} in a rational basis finds the seed by direct checks; one need not know beforehand which polynomial is nonzero.

Now restrict the ambient F to U together with a rational vector Z with L(Z)=1. The ambient tangent condition at P can be satisfied with last coordinate 1 because grad C(P) is nonzero. Choose W in this affine tangent plane. Its tangent quadratic coefficient A=∂_P F(W) has nonzero homogeneous quadratic part when W varies in the internal tangent directions, by the chosen seed. A {0,1,2} grid in those directions gives A≠0. Then A W−F(W)P solves F=0 and has L=A≠0 by the ordinary tangent identity.

All inversions, grids, field arithmetic, and tangent operations are bounded in the supplied frame. If the singular scheme has finite reduced support, potential four-frame subsets can also be recovered by bounded algebraic elimination and enumerating the finite points in a bounded splitting chart, then testing independence, stability, and the four nonzero split coefficients. This note does not claim that a frame can always be found, that infinite singular schemes have the same frame finder, or that the three-frame case is covered.

Archive parallels: [reverse-Markov density floor](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) distinguishes one needed witness from an aggregate size goal; [complementary support registers](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) preserve which named coordinate was omitted; [torus normal form and actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35) separates the torus seed from the literal tangent escape.
