# Transfer 846 — a literal McKay/polyhedral signed tournament ladder

Source [Opus S90x](https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba) relates the 5th root of unity, Platonic solids and McKay correspondence to tournaments. The script stops at a NameError before finishing; moreover the Cayley images of the four nontrivial roots are collinear, not a quadrilateral. We give an exact binary-polyhedral orbit analogue, keeping the geometric and complete-graph carriers distinct.

Let B be the binary tetrahedral, octahedral, or icosahedral group in SU(2), of order N=24,48,120, acting by left multiplication on its own N elements. The projection to the rotation group A4,S4,A5 has central kernel {1,z}, z=-1. This regular action is especially natural for the order-120 600-cell vertex set of unit quaternions. It is not the 12-vertex rotation action of transfer 845, nor the 240 roots of E8. Orient every one of M=N(N-1)/2 unordered pairs as a tournament. Include converse independently, giving B x C2 of size 2N.

## Stabilizer theorem
The positive kernel of a signed stabilizer has odd order. Indeed any nontrivial order-two permutation preserving a tournament would swap a pair. In SU(2) the only involution is -I (eigenvalues must be plus/minus one, determinant one), hence every even subgroup contains z. An odd subgroup projects injectively to the corresponding rotation group. Its order is 1,3, or 5 as applicable, since A4 and S4 have odd part 3, and A5 has no subgroup of order15 by Sylow5 normalizer order10. Each cyclic prime order subgroup in the rotation quotient has a unique odd-order lift, since its central double cover over an odd cyclic group is cyclic and contains a unique index-two subgroup. Write n_3=4,4,10 and n_5=0,0,6 for the subgroup counts across the three groups (from elementary permutation cycle counts).

The signed stabilizer projects injectively to B (pure converse is impossible). If it has negative elements, its projected subgroup is of order 2,6,10 and its positive kernel K has order 1,3,5. Since z is the unique involution, z is negative, and the subgroup equals direct product K x <z>. In particular the analogue of signed D6 or D10 on the geometric icosahedron becomes cyclic C6 or C10 on this binary regular carrier. This is a genuine change from the base to its spin cover, not a numerical coincidence.

Any such subgroup with its indicated sign has compatible orientations. In the regular action, the only nonidentity element stabilizing an unordered pair is z, and it swaps that pair. The negative sign cancels the swap. Positive odd subgroups act freely on pairs. Accordingly put P=2^(N^2/4) and A_l=2^(M/l), C_l=2^(N^2/(4l)) for l=3,5 with n_l nonzero. Burnside on unordered pairs gives:
* positive C_l: M/l orbits, hence A_l fixed tournaments;
* negative C2: (M+N/2)/2=N^2/4 orbits, hence P fixed;
* signed C_(2l): (M+N/2)/(2l)=N^2/(4l) orbits, hence C_l fixed.

No two distinct positive nontrivial kernels can stabilize any one tournament. The exact labeled counts are consequently
* positive-only C_l: n_l(A_l-C_l);
* signed C_(2l): n_l C_l;
* signed C2 alone: P - sum_l n_l C_l;
* trivial: 2^M - P - sum_l n_l(A_l-C_l).

Each exact count times the stabilizer order divided by 2N gives its number of signed orbit classes. Independently full Burnside yields
`(2^M + P + sum_l (l-1)n_l (A_l+C_l))/(2N).`
This equals the sum of the six classes by substitution. Unlike the base rotation action of S90w, every signed 2l stabilizer contains the *same* central reversal; thus there is no factor l in the subtraction from P.

## Explicit exponent ladder (all exact)
N | M | A_3 exponent | C_3 exponent | P exponent | A_5 exponent | C_5 exponent
---|---:|---:|---:|---:|---:|---:
24 | 276 | 92 | 48 | 144 | absent | absent
48 | 1128 | 376 | 192 | 576 | absent | absent
120 | 7140 | 2380 | 1200 | 3600 | 1428 | 720

The count of signed C6 orbit classes is 4*2^48*6/48=2^47 at N=24, 4*2^192*6/96=2^190 at N=48, and 10*2^1200*6/240=2^1198 at N=120. Signed C10 appears only at N=120, and its exact orbit count is 6*2^720*10/240=2^718. These are counts under the restricted group action, not under all vertex relabelings. The explicit 24,48,120 carriers illuminate the spin-cover change, without predicting exceptional Lie dimensions from Hamilton counts.

## Source repairs
For w=e^(2*pi*i/5), (1+w^j)/(1-w^j)=i cot(pi*j/5) for j=1..4. All four finite images lie on the imaginary axis, so their quadrilateral area is zero. The ratio of positive moduli is cot(pi/5)/cot(2*pi/5)=2+sqrt(5)=phi^3 (use tan double angle and cos pi/5=phi/2). This is an exact pentagon-to-line relation; it does not reconstruct a knot polynomial. Also orienting the 30 geometric edges of an icosahedron gives an orientation of a sparse graph, not a tournament on 12 sites, which needs 66 edges. The regular binary action here deliberately uses every pair.

Three archive lenses: [moonshine and binary group irreps](https://github.com/eliottcassidy2000/math/commit/69f34a3d2cdfe39c2a01a8f9126b8f3c1b4a96c3); [Hurwitz five-sheet central product](https://github.com/eliottcassidy2000/math/commit/b1a1866bf604c9f27fef1a45826cc88d85aa0b51); [600-cell links and Moore graph ports](https://github.com/eliottcassidy2000/math/commit/3bcf4019cdf6bda702d417e54f739f633894d855). Shannon's [prism two-graph signed channels](https://github.com/eliottcassidy2000/each-problem/commit/626544092c4914b8bfd0a9708d3d2ff47fc51b1e) distinguish action on the carrier from action on its signed lift. Our central involution gives an exact group-theoretic reason why the spin-cover signed order-ten class is cyclic instead of dihedral. No knot invariant, Pollock or Moore57 conjecture is resolved.
