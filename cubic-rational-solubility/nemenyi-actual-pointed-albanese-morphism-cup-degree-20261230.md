# Actual pointed Albanese morphism: degree from the marked cup algebra

2026-12-30. Extends [the quotient and lift graph compiler](https://github.com/eliottcassidy2000/each-problem/commit/9ffaac7c79c703fbacdf5a4fb3b47be59bb47f51). Input: smooth projective geometrically integral H/k, the actual curve C⊂H and quotient A=Jac(C)/B from that construction. A basepoint h0 is supplied, or a geometrically connected k-defined pointing locus R whose image in the Albanese torsor is constant and supplies the origin as in Astra §8.1. The latter is a geometric hypothesis on the actual pointed locus, not inferred from its equations alone. Work temporarily over a bounded extension containing a point of the complete-intersection curve if required for the Abel map.

## The cohomological graph tariff

Let d=dim H and L_H, L_A be the very ample bundles of the actual supplied projective models. Let i:C→H and j:C→Jac(C) be the inclusion and Abel map, q:Jac(C)→A. For the actual normalized Albanese map a, the degree-one identity

  i* a* = j* q* : H¹(A,Z) → H¹(C,Z)

holds because the composition a i differs from q j only by a translation, which acts trivially on integral cohomology. Integral weak Lefschetz makes i* injective. Thus the pullback on H¹ is the unique integral solution of that marked matrix equation. Construct the cohomology diagrams via the explicit common mapping-cylinder embedding of the prior proof. It suffices to know the 2-skeleton for this part.

The Chern class c1(L_A) belongs to H²(A,Z)=∧²H¹(A,Z). Compute its coordinates through the actual projective embedding, then evaluate the resulting quadratic cup expression in the recovered degree-one classes of H. The output α is exactly a*c1(L_A). Translation does not change it. Let β=c1(L_H), obtained by its own embedding. To compute the graph degree, extend the compatible topological calculation to the full real dimension 2d, for example by classical effective semialgebraic CAD triangulation preserving the finite cylinder diagram. Integral cup products and the fundamental top homology generator read

  D=|〈(β+α)^d,[H]〉|.

The graph is isomorphic to H and the Segre hyperplane class is L_H⊗a*L_A, ample, so the signed evaluation is positive with the complex orientation. Either orientation suffices after absolute value. This determines D using only PR combinatorial and algebraic operations. The arithmetic coefficients of a were not assumed. Variable dimension causes no unbounded search: the compatible CAD complexity and the arithmetic of simplicial complexes are PR.

## A bounded parameter bank without a graph Hilbert polynomial

In the Segre embedding of H×A, an integral d-dimensional projective graph of degree D has a Chow form on d+1 blocks of hyperplane coefficients, each block degree D. This is a bounded coefficient projective space. Any such actual form F gives its support via the first-order condition

  x lies in graph iff for every (d+1)-tuple of hyperplanes containing x, F=0.

Indeed a point outside the projective d-fold admits a codimension d+1 linear subspace through it disjoint from the d-fold (generic projection from that point, or the elementary incidence dimension count). Conversely each such subspace through a graph point meets the graph. Thus the support condition can be used as a universal polynomial test with bounded format; no unbounded degree search for its ideal is required. Effective ACF elimination obtains the reduced closed support, and one can test that it is smooth geometrically integral, contained in H×A, and projects bijectively and unramified to H. Properness upgrades this to an isomorphism. On the candidate coefficient charts require F to have precisely the incidence zero locus of that support. If the degree is smaller than D, only a fixed power of the unique Chow form can pass this last test; allowing these finitely parameterized powers is harmless. Require the graph to take h0 to 0 or every point of R to 0. Such projective forms exist for the actual a and need not be rationally searched.

The locus of normalized maps is discrete: a connected family of maps H→A with fixed value at a point is constant by rigidity of morphisms to abelian varieties. When R supplies the origin, it has a geometric point, so the same rigidity applies. The incidence condition determines the projective polynomial up to a fixed power and scalar, hence the admissible Chow-coefficient locus is constructible and zero-dimensional. If necessary stratify the bounded family of supports by effective algebraic elimination before testing smoothness and tangent rank; this is a finite bounded algebraic procedure. Sample all geometric candidates by finite-field-polynomial/factoring methods over the number field, with no rational-point search. For each compute a* on H¹ by the common-cylinder test and compare with the uniquely determined pullback above.

The selected map is unique: the universal property of the Albanese torsor factors any normalized map through an abelian homomorphism A→A, and the H¹ action determines this homomorphism by its integral lattice action. The actual a satisfies the test. Therefore the selected graph descends over k by uniqueness, and descending its homogeneous vanishing spaces gives equations over k. This uses the supplied constant-origin property, not descent merely by equality of degree.

Consequently the actual (A,a), its split s, and the (22) tariff M are all bounded geometric constructions following receipt of H, the source's actual pointing, and its finite input equations. This closes a presentation interface, not the upstream proof constructing H and its simultaneous arithmetic lift, and not the missing positive-height theorem for general cubics or an IΣ₁ verification.
