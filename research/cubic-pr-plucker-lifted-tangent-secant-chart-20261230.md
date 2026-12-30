# Marked Plücker divisor compiler for the lifted cubic tangent/secant bank

Status: geometric chart construction complementing the fixed-format atlas, using the identities and codimension claims of Astra §§3.1–3.4. It is not a proof of the arithmetic seed bound or IΣ₁ formalizability of the original source.

## 1. The seven actual line divisors

Over the line field M choose six disjoint exceptional lines E_1,...,E_6 and the line L_12 of class h-E_1-E_2 in the blowup-of-P² notation. These seven effective line divisors are an integral basis of Pic X because h=L_12+E_1+E_2. The hyperplane class H is 3h-ΣE_i, hence a fixed combination. For a basis divisor D, its frame coordinate is a nonzero element of O(D) or its dual (choose one convention once), NOT a formal lattice symbol.

The following simple linear-system bound avoids an unbounded rational-function search in atlas comparisons. For a principal Cartier divisor A-B with A,B effective and having bounded presentations/multiplicities, choose a form G vanishing sufficiently along every component of B. For a line in P³ one can take a plane containing it, raised to its required multiplicity; for general bounded Cartier divisors use a bounded-degree ideal generator vanishing on the support raised to the multiplicity. The form G is nonzero on X. Its degree k is bounded by the sum of these degree/multiplicity products. If div(f)=A-B, then fG is regular as a section of O_X(k), since X is normal, and is represented by a homogeneous form of degree k (the cubic hypersurface restriction map is onto, by the vanishing of H¹(P³,O(k-3))). Solve the linear equations for a form F vanishing to the specified divisor order; the surviving space for the *exact* divisor A-B is one-dimensional because global units are constants. Thus F/G realizes the comparison, with coefficients bounded by determinant arithmetic. For basis/Galois comparisons A,B are fixed integer combinations of the 27 lines and hyperplane sections. This also works on the corresponding fixed affine patches by rational substitution. It recovers the actual principal function, not just divisor-class equality.

## 2. A physical determinant for a line character

For a marked line ell=span(u,w) choose two independent field vectors u,w. On the ordinary secant domain put Q=s(y,z). The named bilinear Plücker determinant

    R_ell(y,z)=det[y,z,u,w]

is the incidence of the secant line with ell. On the ordinary locus (distinct inputs, line not contained in X), its divisor is exactly

    pr_1^*(ell) + pr_2^*(ell) + s^*(ell).

To justify multiplicities, use the finite flat three-point intersection over the line Grassmannian. The norm of the canonical section of O(ell) on that intersection has zero divisor the Schubert incidence hyperplane. It has multiplicity one at a general transverse incidence, and the equality of Cartier divisors extends on the Grassmannian open by normality. Pull back to the ordinary pair chart: the intersection cycle is y+z+Q even when Q coincides with an input. The norm product of the three pulled sections yields the asserted divisor equality. This gives a concrete bundle isomorphism

    s^*O(ell) ≅ pr_1^*O(H-ell) ⊗ pr_2^*O(H-ell),

with actual determinant multiplier in local frame charts. Use the seven line characters and the fixed principal comparisons in §1 to express H-ell in the basis. For a point lying on a line, a canonical divisor section vanishes; one must use a nonvanishing local frame instead of dividing by that section at the point. Choose from a finite Cartier chart bank using the actual line ideal and the smoothness of X. The identity of Cartier divisors ensures the multiplier extends as a unit on those charts; saturation and localization compute the reduced expression. This is the literal torus isogeny dual to S(D)=(D.H)H-D. All determinant coefficients and principal function degrees are bounded independently of coefficient heights.

For the tangent use

    d=l_P(v)w-l_P(w)v,     R_ell(P,d)=det[P,d,u_ell,w_ell],

where l_P=∇G_3(P). The determinant is homogeneous degree three in P and bilinear in v,w. The intersection cycle is 2P+Q, and the same norm identity gives J(ell)=3H-2ell with vector frame degree two. This is precisely the source's J(D) for the basis characters of degree one. Tensor powers and duals provide all other characters. This proof does not require choosing new geometric sections by brute force at each tangent.

## 3. Fixed tree, actual descent

Compose three tangent and nine binary-secant levels. Each step is a fixed coefficient operation on a bounded bank of patches and rational maps; their number and degrees are bounded by absolute constants (they can be very large). Keep the chart domains, denominators, and the exact line-field action. The homogeneous cocharacter is the source's 114*4^9(D.H).

An individual split lift need not be equivariant for arithmetic Galois. It is incorrect to assume that its arbitrary determinant normalizations descend. Instead compare transports of the composed isomorphism on the ordinary total domain. After splitting and identifying the pulled-back frame bundle with the starting frame bundle, the ratios are units. Astra's codimension-two argument and normality show that these units come from the starting chart, independent of the vector variables. Algebraically extract this ratio in the starting function field by exact rational-function reduction (or evaluate at one generic grid vector where the denominator is nonzero). Those comparisons satisfy the cocycle identity since they are ratios of actual identifications, so they descend the starting torsor P with type the composition of J and 2S. The lift on its frame space then descends as well. This uses a finite Galois action of bounded order, not the choice of a rational point on P. Finite descent charts are obtained by restriction of scalars with the explicit comparison maps/equations, and invariant affine charts from finite orbit products; all of this is in fixed geometric format.

For a supplied label P over L satisfying (3), the descended starting fibre is split by the source's evaluation argument. At a label, its comparison cocycle is a finite cochain in the line splitting compositum; invert its finite prime support and solve the coboundary in the S-unit module as in the previous finite torsor compiler. This gives an actual starting frame over L with bounded height. If a local principal ratio is undefined at a given point, choose a chart where the Cartier frame and evaluation are defined before extracting the cocycle. A fixed dense chart bank can be refined to cover the ordinary locus by effective elimination; it must not discard the special starting divisors used in §3.5.

This provides a route to the bounded initial torus/vector format required in [9f34c79](https://github.com/eliottcassidy2000/each-problem/commit/9f34c79677f4cb30df5ecba1881f8672b892bf3e): it retains the physical line restrictions, not just Plücker degrees. The claim relies on Astra's geometric codimension and homogeneity results, and on the earlier bounded splitting-field/S-unit algorithms. The uniform exceptional-prime list in §3.5 now has an algebraic input format: fibre smoothness, emptiness, geometric integrality and dimension-drop failures are constructible on this bank; after stratifying in characteristic zero their exceptional vertical loci can be excluded by elimination over the number ring. The effective finite-field Lang–Weil constants are determined by the resulting degrees. This does not certify the global arithmetic Selmer twists or the extra analytic central derivative estimate.

Source: [Astra §3, equations (4)–(8)](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). The determinant construction is a concrete implementation of the source's incidence norm, rather than a new claim about cubic surface rational points.
