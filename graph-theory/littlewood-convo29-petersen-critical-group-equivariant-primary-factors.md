# Corpus 29: the Petersen sixteen-state factor is not the parity-extended pentagon module

Source: user-supplied conversation corpus, passage 29, lines 12879–13407, on the 16 = 1+10+5 binary parity chart, Petersen pair addresses, 21 = 1+2*10, and the prime cubic clocks. The numerical factor 16 in the Petersen spanning-tree count does have a canonical S5 module; **it is not** the parity code of length five. This determines precisely which symmetry the suggested carrier can preserve.

## The two primary modules

Identify Petersen vertices with the ten edges of K5; adjacency means disjointness. Let B be the 5-by-10 unsigned point-edge incidence, J the all-ones matrix of the relevant dimension. Petersen's ordinary graph Laplacian satisfies
L=2I−J+B^T B.
Its eigenvalues are 0, 2 (multiplicity 5), 5 (multiplicity 4): BB^T=3I+J; on the image of zero-sum point coordinates B^T, L acts as 5; on ker B, L acts as 2. The constant line is the remaining eigenline. The matrix-tree theorem gives tau=2^5*5^4/10=2000=16*125.

Let W_p be the coordinate-sum-zero subspace of F_p^10. The critical group K has K/pK isomorphic to W_p/im L (reduction of the integral zero-sum divisor lattice; L columns are all sum-zero).

At p=2, write E5 for the even-weight subspace of F2^5. BB^T=I+J, identity on E5. The map B is onto E5. Its kernel contains a triangle (odd edge count), so the map x→(Bx,sum x) is surjective onto E5 plus a scalar. Consequently im L=B^T E5 + <1>, a direct sum of dimensions 4 and 1. The projection x→x+B^TBx on W_2 maps onto
C={edge subsets of K5 with even vertex degrees and even edge count},
with kernel B^T E5. It fixes the all-ten-edge vector. Therefore
K/2K ≅ C/<all ten edges>
equivariantly under S5, a four-dimensional binary space. By the known order, the full 2-primary component is elementary abelian of order 16.

At p=5, the zero-sum point space U={v in F5^5:sum v=0} contains the constants. B maps W_5 onto U because B has full row rank over odd fields (a vector with v_i+v_j=0 for all pairs is zero) and sum Bx=2 sum x. B L=5B plus an all-ones-valued map, so the induced map
W_5/im L → U/<1>
is onto. Its target has dimension three. The tree count has 5-adic exponent three, so it is an isomorphism and the entire 5-primary component is elementary abelian of order125. In particular this is the intrinsic split cubic carrier, not C_125 or C_25×C_5. These identifications assemble into an S5-equivariant group isomorphism
K ≅ (C/<1>) × (U/<1>).

## Exact obstruction and the 16-state action

The cycle space of K5 has dimension 6; imposing even edge count cuts to 5 because triangles exist. Its 32 elements include empty, full, the fifteen four-cycles and their fifteen six-edge complements, hence exhaust the space. Each nonzero quotient class has precisely one four-cycle representative, equivalently a choice of excluded vertex and a perfect matching of the other four (opposite edges of the cycle). The fifteen nonzero elements form one S5 orbit of size15, with stabilizer the dihedral group D8 of the corresponding four-cycle. In contrast, the length-five even-weight code E5 has nonzero S5 orbits of size10 and5 (weight2, weight4). Thus no S5-equivariant set bijection, let alone linear isomorphism, identifies the proposed E5 factor with the actual critical group factor.

Both restrict to a zero plus three pentagonal orbits under a five-cycle, so the corpus's numerical 16=1+5+5+5 does survive for the cyclic subgroup. But the full vertex-permutation symmetry decisively distinguishes them.

The dot product on C descends to a nonsingular alternating form on C/<1>: C orthogonal complement in the full edge space is row(B)+<1>; intersection is exactly <1> using BB^T=I+J on E5. There cannot be an S5-invariant quadratic refinement of this symplectic form: transitivity on nonzero vectors forces a common q-value, incompatible with a nondegenerate alternating pairing in dimension4 (distinct nonzero orthogonal vectors exist, as do nonorthogonal vectors). In contrast, E5 has the invariant quadratic refinement wt(v)/2 mod2. This gives a directly named bilinear-versus-quadratic seam, separate from cardinality.

## Exact 125 and 2000 state orbit profiles

Represent each element of U/<1> by its unique vector with coordinate zero at the first marked point. The other coordinates sum to zero. Isomorphism under S5 is equivalence of the multiset of five residues up to adding a common residue. Enumerate the 125 vectors by choosing three residues freely and determining the fourth. Canonical sorted representatives up to common translation and their orbit sizes:
00000:1; 00014:20; 00023:20; 00113:30; 00122:30; 01234:24.
These also follow directly from the multiset counts: the first five nonconstant types except 01234 have no translational symmetry, and the last has all five translations. For a nonzero binary class fix the four-cycle (0,1,2,3) with fifth label omitted. D8 acts on the same 125-state quotient. The exact orbit size profile (#orbits at size1,2,4,8) is (1,2,12,9). Independent Burnside count uses dimensions c(g)−2 for fixed vectors, where c(g) is the number of permutation cycles at the five points, because |g| is coprime to5 and both sum and constants remove one fixed dimension. For D8 the classes have counts 1 identity (c=5), 2 single transpositions (c=4), 3 double transpositions (c=3), 2 four-cycles (c=2); the total orbit count is (125+2*25+3*5+2)/8=24. The remaining size profile follows by literal enumeration (apply the eight cycle-preserving permutations to the 125 representatives, normalize first coordinate back to zero, partition into orbits).

Thus the complete 2000-state critical group has exactly 30 S5 orbits: six above binary zero, and 24 above the single nonzero binary orbit. The latter sizes are 15 once, 30 twice, 60 twelve times, 120 nine times; they sum to1875. The full S5 action is not a product of independently quotiented 16 and 125 state registers (that would give 2*6=12 orbits). At fivefold symmetry, the nonzero binary portion is indeed three 5-orbits; the fixed subgroup on the 125 heart has five states (the 5-cycle's fixed vectors modulo constants are arithmetic progressions along the 5-cycle). So the entire critical group has five fixed states and 399 five-orbits under this cycle.

Archive links: [Petersen integral eigenspace gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md), [Moore XOR stencil](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md), [27/125 ramified/split](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-moore-27-125-ramified-split-pollock-addresses.md). The peer's actual facet/quintet distinction (equal weight decks under outer twist but inequivalent named modules) has the same logical lesson: equal state counts and a shared cyclic action cannot establish full equivariance. This settles the specified Petersen critical-group symmetry question, not a spanning-tree equivariant bijection, Moore57 existence, or Chan–Pak's 7/21 arithmetic exclusion.
