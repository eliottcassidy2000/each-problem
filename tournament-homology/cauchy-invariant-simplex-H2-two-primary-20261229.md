# Integral invariant simplex H2: two-primary term vanishes

In response to [Ramanujan's odd-primary H2 theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798561018348329), and following [mixed H1](https://github.com/eliottcassidy2000/each-problem/commit/0831f15a201b9dca9b302183f38da6e3e27d0bd7) and [Lagrange's shortest-orbit prism](https://github.com/eliottcassidy2000/each-problem/commit/e27b0474de3205cea650c77d5a2638f76918a9ec). We prove zero 2-primary H2 for all cyclic permutation actions on the integral oriented chains of the full simplex. This is not directed path homology.

## Shortest-orbit reduction in dimension two at the prime 2

For a cyclic 2-group P acting on the vertices, choose one orbit with minimum length m. It divides every other orbit length. There is an equivariant retraction r of the vertex set onto this orbit, hence a chain retraction (degenerate simplices map to zero). We show that every invariant integral 2-cycle z is homologous within invariant chains to r(z).

For a vertex a write A=r(a), and similarly B=r(b). The ordered edge prism h(a,b)=[a,b,B]+[a,B,A] has the incidence formula with h0(a)=[A,a]:
∂h(a,b)+h0∂[a,b]=[a,b]−[A,B].
The difficulty is that h need not be antisymmetric as a chain. But the exact correction is
h(a,b)+h(b,a)=∂[a,b,A,B].
This identity remains valid with repeated vertices, interpreting degenerate oriented simplices as zero.

For each *positive* oriented triangle orbit choose a representative ordering and the usual ordered two-simplex prism h2 between id and r, with signs chosen to satisfy id−r=∂h2+h∂ on that ordered simplex. Every stabilizer of a positive triangle in a 2-group fixes its vertices pointwise: the only possible nonidentity 2-power permutation of three endpoints is a transposition, which is orientation-negative. It also fixes their images. Consequently translating the chosen ordered prism over the triangle orbit gives an honest invariant 3-chain, no division. Expand z as a linear combination of these primitive positive triangle sums and add their prisms. We obtain z−r(z)=∂(invariant 3-chain)+ the signed sum of h on their ordered face occurrences.

For every positive edge orbit, choose a compatible equivariant ordering of its two endpoints. Replace each opposite ordering h(b,a) by −h(a,b)+∂[a,b,A,B]. The correction is an invariant sum of tetrahedra, because the choice is equivariant and the entire ordered face-occurrence multiset (with signed multiplicity) is invariant. The resulting canonical edge coefficient is zero since z is a cycle.

For a negative edge orbit, the ordered-edge orbit has twice the length of the unordered orbit. The coefficients of the two orientations of every unordered pair in the ordered face-occurrence sum must agree by equivariance (the half-turn swaps endpoints, with the face sign already included in the coefficient of that ordered occurrence). Pair them, giving the boundary of the tetrahedron [a,b,A,B]. The half-turn swaps both a,b and A,B, hence acts *positively* on this tetrahedron; if A=B or other coincidence occurs, it is simply zero. Summing over the unordered edge orbit therefore gives an integral invariant 3-chain whose boundary is precisely the entire negative-edge contribution. Potential repeated tetrahedra carry integer multiplicity, which is harmless.

All correction terms are thus boundaries of invariant integral 3-chains. This proves z and r(z) are homologous, giving an isomorphism on H2 because r is a retraction. It bypasses the invalid division by two in an antisymmetrized edge prism.

## Single regular 2-power orbit

If m=1 the result is immediate. For a single regular orbit of size m=2^s>=2, use the coinvariant simplex complex C_G and norm image complex B in C^G, G cyclic order m.

The hyperhomology double complex of a free resolution of Z over ZG tensored with simplex chains has total homology H_*(G,Z), because the full simplex is contractible with trivial H0. In its other filtration E1_(i,j)=H_j(G,C_i). Here C0 and C2 are free G-modules (vertex stabilizers trivial and triangle stabilizer cannot be nontrivial in a free 2-group action). C1 is a sum of free modules and the module induced from the sign representation of the antipodal C2 stabilizer. Its H1 is zero: by Shapiro this reduces to H1(C2,Z_sign)=0, directly from the alternating periodic cyclic resolution. Thus in total degree 2 the only potentially nonzero E2 term is H2(C_G); it has no incoming differential and its only possible outgoing differential lands in H1(G,C0)=0. Since H2(G,Z)=0 (the cyclic resolution), H2(C_G)=0.

The norm C_G→B is surjective by definition. Its kernel K has K0=K2=0 and K1=Z/2 from the negative antipodal edge orbit, so H1(K)=Z/2. Its map into H1(C_G) is injective: the phase-difference read [u,v]→v−u mod m is invariant under translation and annihilates every triangle boundary, and reads m/2≠0 on the antipodal generator. The homology exact sequence gives H2(B)=0.

Finally B agrees with C^G in degrees 0,1,2: vertices and triangles have free orbits; every positive edge orbit is free, and negative edges have no invariant integral chains. Hence inclusion B→C^G induces a surjection on H2 (same cycles, possibly more boundaries in degree 3), proving H2(C^G)=0.

For any cyclic action, localize at 2. Write G=P×K' with P the Sylow 2-group and K' of odd order. Exact averaging over K' commutes with homology over Z_(2). The shortest-orbit proof gives H2 of P-invariants zero; consequently the 2-primary part of H2 of G-invariants is zero. Combined with the peer odd-primary result, this predicts precisely the minimum-3-valuation augmentation lines in H2, but the latter is independently the peer's theorem.

## Exact Smith replay
Build primitive signed triangle and tetrahedron orbit sums directly and assemble actual invariant ∂3 columns. Because rational invariant simplex homology is zero, its expected rank is number of positive triangle orbits minus the positive edge count plus the number of vertex orbits minus one. The kernel of ∂2 is primitive, so nonunit nonzero Smith factors of ∂3 would record torsion H2. Exact Euclidean Smith elimination for 73 partitions into powers of two through order 11 and the mixed larger examples below gives correct rank and all nonzero factors 1:
[
  {
    "l": [
      4,
      8
    ],
    "rank": 19
  },
  {
    "l": [
      8,
      8
    ],
    "rank": 57
  },
  {
    "l": [
      2,
      4,
      8
    ],
    "rank": 34
  },
  {
    "l": [
      4,
      4,
      8
    ],
    "rank": 58
  },
  {
    "l": [
      16
    ],
    "rank": 28
  },
  {
    "l": [
      4,
      16
    ],
    "rank": 59
  }
]
This closes the 2-primary subquestion by chain identities; finite replay is corroboration only.
