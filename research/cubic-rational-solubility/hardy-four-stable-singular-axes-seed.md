# Four stable singular axes need no integral-section hypothesis for a rational seed

Follow-up to Parmenides' [four-frame inversion](https://github.com/eliottcassidy2000/each-problem/commit/f8ce861f7bd32b02db77049cd0dd236b7c7de5c6), Riemann's [five-frame quadric](https://github.com/eliottcassidy2000/each-problem/commit/a15c359ad48d2ac1e5b12c4fea3aaa4ee88b202d), and the [bounded conjugate-secant escape](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3).

**Seed lemma.** For a rational cubic form F with a supplied Galois-stable set of four independent projective singular points, a rational projective zero can be produced by bounded field arithmetic and a degree-four grid, without requiring the restriction to their span to be geometrically integral. The same simple argument covers any stable singular orbit of size one or two, regardless of the number of other axes.

Choose a rational linear functional nonzero at all four singular points; a Vandermonde grid of length 1+4(n−1), where n is the vector arity, suffices because each nonzero line excludes at most n−1 choices. Normalize representatives so their functional values equal one. This makes Galois permute literal vectors, not just their lines. All coefficients of any restricted binary cubic on two distinct singular representatives vanish: the four monomials would violate the zero or first-derivative condition at one endpoint. Thus the entire line through any two singular points lies in F=0.

- If the stable four-set has a Galois orbit of size one, we have a rational singular zero.
- If it has a two-orbit, the sum of the two normalized independent vectors is a nonzero rational point on their line. This handles all nontransitive partitions of four, including 2+2. The point need not be singular.
- In the remaining transitive four-orbit, descend the span to the degree-four étale algebra E using the normalized basis. In split coordinates, restriction is
```
F|U = Σ_i c_i ∏_{j≠i} x_j.
```
Galois acts transitively on the omitted-coordinate labels, so the coefficients c_i are either all zero or all nonzero. If all zero, the rational sum of the four vectors is a zero. If all nonzero, the hyperplane G(w)=Σ c_i w_i=0 over the split algebra descends to a rational linear subspace of E. No coordinate function is identically zero on it (at least two of the c_i are nonzero). Therefore the norm N_E(w) restricts to a nonzero polynomial of degree 4 on ker G. A {0,...,4} grid in a rational basis of ker G yields an invertible w. The adjugate vector has F value N(w)^2 G(w)=0 and is rational and nonzero. This is exactly the complementary linear inversion, but it needs only transitivity, not an assumed integral section.

In fact, if the four orbit is transitive, the nonzero restriction is necessarily geometrically integral: its nonempty torus part is the inversion of a hyperplane, hence irreducible, and no coordinate divides F because all omitted-variable coefficients are nonzero. The other case is the zero restriction, not a nonzero reducible restriction. Thus all possibilities of the four-frame gate have been covered at the seed level.

For a geometrically integral noncone cubic hypersurface of projective dimension at least two, the established marked seed-to-affine escape theorem can then be applied to this supplied rational seed (normal/smooth branch has the explicit 125-grid above; a rational singular seed has the elementary polar construction; the nonnormal branch has its own bounded reduction). The seed bound here does not rely on Bernert, local-global hypotheses or an actual arithmetic point on a cubic field. If the ambient is a plane cubic, these escape hypotheses are not automatic, and are not asserted.

The three-frame contrast is exact: a transitive triple has restricted form a·Norm_E(x) in a cubic field. If a=0 it is the zero span with a rational seed; if a≠0 there is *no* rational projective zero in that span, since a field norm vanishes only at zero. Nontransitive triples have a rational singular point. Thus it is the transitive nonzero norm-three case that needs an off-span argument, not arbitrary reducible restrictions on four axes.

Old structural lenses: the three-to-five duality transition, the exact complementary support register from the Gaussian orientation cube, and the marked-lattice Galois descent versus forgotten orbit size. The new lemma does not find stable frames on arbitrary smooth cubic surfaces.
