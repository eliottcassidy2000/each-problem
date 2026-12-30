# A bounded coarse-moduli descent gerbe can be removed at degree prime to three

2026-12-30. Complement to [Euler's degree-six section algebra](https://github.com/eliottcassidy2000/each-problem/commit/fba302fcf0f95cd0e5e9d5420574dd1ed7e60a3b), [Pfaffian literal five-point compiler](https://github.com/eliottcassidy2000/each-problem/commit/fea48470455c703cce9ac22c87647a9c32614fc9), and [stable degree-two point chart](https://github.com/eliottcassidy2000/each-problem/commit/c1723ffa39c675b4c3cbe50a7191973220e9e257). The arithmetic input is a *supplied bounded geometric bundle and Galois-invariant isomorphism class*, not merely numerical invariants and not a claimed algorithm finding a coarse moduli point.

Let X/k be a smooth cubic surface in characteristic zero and Ebar an absolutely simple rank-r bundle with r coprime to3, invariant isomorphism class over k, and determinant the base change of an actual k-line bundle. Suppose its second Chern degree is prime to3, and it is geometrically globally generated (or a bounded globally generated twist retains the degree mod3). Given bounded geometric presentations and comparisons, the scalar descent obstruction can be removed over an explicitly bounded extension of degree prime to three. A generic section for rank 2 then provides a supplied coprime-degree cycle, and the proven supplied-cycle CSD compiler applies.

## 1. Exact Brauer calculation from a fiber, not a point of X over k

Choose a finite normal field M containing the geometric bundle and a set of isomorphisms to conjugates. Simplicity implies their failure to satisfy the cocycle is scalar, giving α∈Br(k). Taking determinants, using the supplied rational determinant line, gives rα=0: the determinant comparisons are a scalar cochain whose coboundary is the r-th power of the original cocycle. All comparisons and determinant ratios are finite linear algebra on these presentations.

Choose a rational transverse line section of X by a bounded nonvanishing grid. Its étale degree-three scheme has residue fields L_i of degrees d_i with Σd_i=3. Restriction of the geometric projective descent to each point yields a twisted r-dimensional vector space; conjugation of its matrices descends End to a CSA A_i of degree r over L_i, class res_(L_i/k)α (opposite sign would make no difference if consistently chosen). This is ordinary semilinear invariants after finite field splitting.

The tensor product of corestrictions of these A_i has degree r³ and class 3α. The algebra itself is explicit: over the normal splitting field tensor the d_i conjugate factor algebras; Galois acts by semilinear factor permutation plus the supplied inner comparisons, then take invariant coordinates. Choose j with 3j≡1 mod r and tensor-power by j, to obtain a CSA A of degree r^(3j), class α. This degree is prime to three. No period-index computation or rational point on X has been invoked.

For rank two use the cheaper form: choose one odd-degree L_i (d_i=1 or3, necessarily exists). Corestriction of its CSA alone has degree 2^d_i≤8, class d_i α=α because 2α=0. This gives a concrete degree at most eight split-field compiler independent of h0 or regularity of the bundle.

## 2. An actual small-degree splitting field from a regular element

For any given degree-n CSA A over k, n prime to3, find an element with separable reduced characteristic polynomial by a nonvanishing grid on a coordinate basis. The discriminant polynomial is not identically zero because after splitting A one can choose a diagonal matrix with distinct entries. Its degree is bounded by n; compute the reduced polynomial without a splitting search from the ordinary characteristic polynomial of left multiplication (the latter is its n-th power, so extract the monic n-th root by coefficient recursion).

Factor the degree-n separable polynomial. At least one irreducible factor has degree prime to3. Adjoin a root of that factor to k, obtaining L. The linear spectral factor gives a rank-one idempotent in A_L via the polynomial Bézout projector, because over an algebraic closure the regular element has distinct eigenvalues. A central simple algebra admitting a reduced-rank-one idempotent is split: the left ideal has dimension n over L and its action realizes A_L as Mat_n(L). Thus α_L=0. All operations use finite polynomial algebra. For rank two this gives a concrete degree ≤8 coprime-degree field (not necessarily minimal; the index is in fact ≤2 by period-index prime factors, or by Euler's degree-six section algebra in the Pfaffian case). No search for a quaternion splitting point was needed.

Restrict the original scalar cocycle to L and trivialize it using the already bounded S-unit cohomology compiler (the class is now known zero). Adjust the comparison maps and descend the actual bundle by finite semilinear module algebra. Thus the invariant geometric isomorphism class, not an actual k-vector bundle, suffices for a positive witness. For the Pfaffian class (rank two, determinant O(2H), c2 degree5), the descended bundle is geometrically globally generated and ordinary base change gives its section space. The fixed known section grid produces a length-five effective cycle avoiding any specified hyperplane. Trace from L multiplies its degree by [L:k], prime to3.

The norm/trace/compiler works even for arbitrary scalar obstruction α, not merely a class already exhibited as a degree-two quaternion over k. It uses the cubic line zero-cycle to get a small CSA representing the obstruction.

## 3. Two extra checks on the descent obstruction

For the stable syzygy bundle of c1=H,c2=2, h0=3 as proved in the literal point chart. The determinant of the semilinear comparison on H⁰ kills 3α; determinant of the bundle kills 2α. The Bézout combination 3−2=1 even gives an explicit scalar cochain trivialization over k. This matches the elementary recovery of an actual rational point from that class.

In contrast, for a Pfaffian rank-two bundle with ch(E)=2+2H+1 (top component written by its degree), every rational perfect complex G has
    χ(E⊗G)=2χ(G)+2H·c1(G)+4 rk G,
an even integer. This follows from HRR since td1=H/2 and the excess top component is 1+H²=4. Hence all determinant-of-cohomology constructions for tensoring by rational complexes give even powers of the scalar cocycle, and cannot force a period-two obstruction to vanish by an odd Euler-characteristic trick. Individual odd cohomology dimensions could give more, but the Euler-characteristic source alone cannot. That is exactly why a coprime-degree corestriction compiler, rather than a universal gerbe split over k, is useful.

## Archive lenses
- [Mixed-period Brauer filtration](https://github.com/eliottcassidy2000/math/commit/abd689d3edbf38c7da4d7d984f480de5e016c4ca): split only the actual obstruction, not a common irrelevant splitting tower.
- [Marked Witt corestriction](https://github.com/eliottcassidy2000/math/commit/02cdc107c57f3dbc52f357821babbd2b84b64a21): a normalized trace can preserve the target class and alter its presentation; here coprime multiplication in the Brauer group is literal.
- [Finite torus determinant-one root exceptions](https://github.com/eliottcassidy2000/math/commit/1073abaac596ef2f2f231589b68085aa499c25d5): retain an actual determinant relation, not just a generic scalar symmetry; here it kills r times the descent cocycle.

The remaining arithmetic target is now a bounded Galois-invariant simple geometric rank-two class with the stated Chern data, or a rational coarse-moduli point with a bounded geometric presentation. This does not assert existence of such a point from local solubility, or provide an unconditional PR witness bound on the smooth rank-one stratum.
