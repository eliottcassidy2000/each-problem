# Fifteen-node smooth-contact star charts and the exact eight-point polar factorization

30 December 2026. Assume the reciprocal PG(3,2) half-hyperplane incidence for fifteen isolated ordinary nodes, with symplectic identification Sp₄(2)≅S₆ and hence the six-object duad model. Assume all half-hyperplane rank-one curves are smooth rational normal quartics (the unresolved branch). We use the known physical incidence: H_{ij} contains exactly the eight original nodes P_{ik},P_{jk}, k≠i,j; its rank-one locus C_{ij} is a smooth degree-four curve spanning H_{ij}. The six-object permutation set and incidence are assumed from the separate PG/reciprocity work; this note concerns actual linear and polynomial constraints.

Let S_i be the star span of the five nodes P_{ij}, j≠i. For its five half-hyperplanes H_{ij}, the evaluation matrix on these five nodes is diagonal nonzero: H_{ij} excludes P_{ij} and contains the four others in that star. Thus the five node vectors are independent and S_i is a hyperplane in P⁵. This is an actual physical basis, with H_{ij}|S_i its five coordinate functionals up to scale.

## 1. No additional star nodes

Suppose S_i contained an extra P_{ab} with a,b≠i. H_{ia} contains P_{ab} and the four star nodes P_{ik} with k≠i,a. These five distinct points of C_{ia}, a rational normal quartic in P⁴, are linearly independent. Their span is H_{ia}. Since all five are in S_i, the two hyperplanes coincide; this is impossible because P_{ia} lies in S_i but not H_{ia}. Therefore S_i contains exactly its five stars. In particular the six S_i are distinct.

It follows that any three of their physical linear forms s_i are independent: for a relation supported on at most three labels, evaluate at the duad consisting of the other two labels to isolate the third (if one or two labels occur choose the other coordinate outside the support as needed). The diagonal nonzero pattern is intrinsic, unlike a numerical score constraint. Every two S_i share exactly one original node P_{ij}; every three-star intersection contains no original node. The six star hyperplanes form a Galois-stable family. This does not yet show they are independent as six.

## 2. Exact star-local cubic

In the five star-axis coordinates, F|S_i is squarefree homogeneous cubic (all five coordinate axes are singular). Its ten triple coefficients are all nonzero: for any omitted coordinate j, H_{ij}∩S_i is the P³ spanned by the four other original nodes on the smooth quartic C_{ij}. The symmetric rank-one matrix chart on H_{ij} makes this four-coordinate section a weighted Cauchy–Binet Cayley cubic with every coefficient nonzero. Indeed four points of the parameter conic in P² have every three linear vectors independent, and each corresponding 3×3 minor contributes the square of its nonzero determinant. Across the five possible omitted coordinates every triple is covered. This is the exact local input used in the [smooth-contact complete quadrilateral chart](https://github.com/eliottcassidy2000/each-problem/commit/5b97445801bc46012c01a25964994c63dec46a45).

## 3. Exactly factored normal derivative on each contact quartic

On C_{ij}, the gradient ∇F lies in the one-dimensional annihilator of H_{ij}, because the restriction F|H_{ij} is singular all along C_{ij}. Write ∇F|C_{ij}=h_{ij}·Q_{ij}|C_{ij}, with h_{ij} a fixed covector and Q a quadratic polynomial (contract the gradient with any fixed vector having h_{ij}(v)=1). This is not identically zero because the parent has isolated singularities. The eight node sites are its zeros; degree(Q_{ij}|C_{ij})=8, so those eight distinct zeros exhaust the divisor, each simple.

The restriction s_i|C_{ij} vanishes at exactly the four star nodes P_{ik}, k≠i,j, and is not identically zero because S_i≠H_{ij}. Its divisor degree four proves the zeros are simple. Likewise s_j vanishes on precisely the complementary four. Hence the sections of O_{C_{ij}}(2) with those same degree-eight zero divisors are proportional:
∇F|C_{ij}=λ_{ij} h_{ij} (s_i s_j)|C_{ij}, λ_{ij}≠0.
This is an exact global carrier condition linking the actual six star forms to each physical half-hyperplane, not merely the binary incidence register. It can also be tested as fixed quadratic equations modulo I(C_{ij}). At each original node the Hessian transports the tangent line to C_{ij} to the covector h_{ij}, with nonzero derivative of the vanishing star factor (the other factor nonzero).

The main open step remains: show six star charts glue to a descended trace-zero Segre section, or derive a different direct rational-point decoder. The proof neither asserts all fifteen-node fourfolds arise from the symmetric duad realization nor infers a point from a degree-three Picard torsor. The prior [six-object PG code] and [three quadrilateral gluing](https://github.com/eliottcassidy2000/each-problem/commit/5b97445801bc46012c01a25964994c63dec46a45) supply the marked geometry; the new constraint is the exact s_i s_j polar factorization.
