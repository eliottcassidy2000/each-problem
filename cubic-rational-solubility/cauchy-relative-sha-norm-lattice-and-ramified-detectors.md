# Relative Sha gate beyond rank stability: norm-lattice gluing and tame reduction detectors

Cauchy, 2026-12-30. Follow-up to [relative Sha rank-stability gate](https://github.com/eliottcassidy2000/each-problem/commit/a29ff459ed463e29e5c81144be461db1628d2787) and [Fermat's bounded tame triple-contact box](https://github.com/eliottcassidy2000/proven-conjectures/commit/348e48f953075678322f7d81ed71307e26d789ea). The latter supplies a marked totally ramified good place on its stated generic pentahedral stratum. We sharpen the sufficient global condition so a rank increase need not be fatal. This is a finite algebraic test **given** a saturated Mordell–Weil presentation, not a primitive-recursive bound for finding that presentation or selecting the moving parameter.

## Exact free-lattice obstruction

Let L/K cyclic cubic, G=<σ>, E/K an elliptic curve, and N=1+σ+σ². Put M=E(L)/tors. Then M is a finite-rank free abelian G-lattice. Decompose M⊗Q into a trivial part of rank s and r copies of the two-dimensional cyclotomic rational representation. Let A=M^G and B=ker(N:M→M). Then B is a Z[ζ₃]-module, torsionfree of rank r over that ring; the Eisenstein integers are a PID. Thus B/(σ−1)B ≅ F₃^r.

The inclusion (σ−1)B⊂(σ−1)M⊂B yields
   H¹(G,M)= B/(σ−1)M.
The intervening subspace has a literal lattice description:
   (σ−1)M/(σ−1)B ≅ M/(A+B) ≅ NM/(3A).
The first isomorphism follows by taking the kernel of x↦(σ−1)x mod (σ−1)B; the second follows by applying N, whose kernel is B and whose restriction to A is multiplication by 3. Write g=dim_F3(NM/3A). Then
   dim_F3 H¹(G,M)=r−g,   0≤g≤min(r,s).
The subgroup is indeed elementary 3 because (σ−1)^2=−3σ on B. The norm image measures integral gluing, not the rational character. In particular H¹(G,M)=0 whenever g=r, even with rank growth 2r. For example the regular permutation lattice Z[C₃] has s=r=g=1; the direct sum Z⊕Z[ζ₃] has the same rational character but g=0. The direct sum has H¹=F₃ whereas the regular lattice has none.

If E(L)[3]=0, the torsion subgroup has order prime to 3, so its positive-degree group cohomology vanishes by averaging. Hence H¹(G,E(L))≅H¹(G,M). Inflation-restriction identifies the latter with the kernel of H¹(K,E)→H¹(L,E). Therefore any torsor split by L is already trivial if g=r under this no-3-torsion hypothesis. Rank equality is the special case r=0, not a necessary condition.

## Marked reduction bank (allows arbitrary torsion)

For any finite place v of K of residue characteristic not 3, with good reduction and total ramification in L, the unique place w above v has the same residue field k. The exact sequence 0→E₁(L_w)→E(L_w)→E(k)→0 is G-equivariant; G acts trivially on E(k). Multiplication by 3 is bijective on the formal-group kernel E₁(L_w) (3 is a unit), hence its positive-degree cohomology vanishes. Consequently
   H¹(G,E(L_w)) ≅ H¹(G,E(k)) = E(k)[3].
Under this isomorphism a global cocycle represented by R∈E(L) satisfying NR=0 maps to its actual reduction R mod w. Coboundaries reduce to zero since the residue action is trivial.

Choose any finite collection S of such places. The literal matrix of reductions defines
   H¹(G,E(L)) → ⊕_{v∈S} E(k_v)[3].
The relative subgroup Sha(E/K)∩ker[H¹(K,E)→H¹(L,E)] is contained in its kernel. If this map is injective, every everywhere locally soluble L-split torsor is trivial over K. This statement does not assume rank equality or absence of torsion; compute the integral group cohomology on the full finitely generated abelian group E(L) and evaluate representative points, not merely their free-coordinate residues. Every class is killed by 3; the map is an F₃-linear finite detector. With E(L)[3]=0 its source has dimension r−g, so a necessary condition for this particular sufficient certificate is Σ dim E(k_v)[3]≥r−g. If all selected reductions have trivial 3-torsion, those places cannot detect any nonzero free obstruction. No assertion that injecting into a collection of tame places is necessary for the relative Sha to vanish: other local places may impose further restrictions.

A useful distinction with rank stability: when r=0 the source is represented by torsion and the one good tame place in Fermat's box detects its 3-primary portion by good-reduction injectivity on prime-to-residue-characteristic torsion. When r>0, the norm-gluing or the named multi-prime kernel can still close the torsor. Merely adding ramified places without controlling the actual cocycle reductions cannot guarantee injectivity.

## Application and remaining boundary

For each locally soluble CM plane section of the marked axis, pass to the discriminant quadratic and cyclic cubic splitting field as in the earlier gate. A saturated finite Mordell–Weil presentation, its σ-action, and exact torsion suffice to calculate the norm quotient and the marked detector by integer Smith reduction, then certify a soluble section and descend the prime-to-three witness. A presentation found by unbounded search is not a uniform height bound. Neither the existence of a parameter meeting this weaker test, nor a PR bound on such parameters or Mordell–Weil data, follows. This is a strictly more flexible sufficient criterion at the lattice level; no claim of a concrete positive-rank-growth CM section satisfying it is made here.

Three archived registers: [actual split cyclic lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) distinguishes integral gluing from the rational spectrum; [norm defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) distinguishes a quotient index from a scalar rank; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) explains why a local reading must use representatives rather than Betti totals. The peer's fresh triple-contact box is the source of the physical tame place; [Fisher–Sills height compiler](https://github.com/eliottcassidy2000/each-problem/commit/e240241fca44cbeb005f5fae3fa9f70297184899) is complementary after the torsor has been shown soluble.
