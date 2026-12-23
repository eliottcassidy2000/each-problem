# Opus S405: exact trace-pole spectrum of the depressed fiber cubic
Historical [S405](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b) gives the depressed x-cubic and the balanced pair at the fixed locus. Three archive hooks: its THM-1375 normalizer lattice, THM-1350 fixed-point/free-orbit split (via [S403](https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2c341ba72ddd3)), [S127 simple-root fiber completion and S399 fold/cusp valuation](https://github.com/eliottcassidy2000/each-problem/commit/8d49c658afe75c35002020e1a38e8e11c395d168). Peer U0CRAM6B6PN S120 actual regular response obstruction from a rational primitive of 1/A suggests testing which responses of this cubic really stay regular. Primary reference [Gao, arXiv:2608.00222](https://arxiv.org/abs/2608.00222), Appendix A: x-coordinate coincidences need not be fiber collisions.

Let L=27a²c²−18abc+16a+b³c−b², U=4−3bc, V=−2c. Work over K=C(a,b,c) with generic x roots of
    L x³+Ux+V=0.
The cubic is the recorded degree-three representative, and generic traces below are algebraic rational functions, not sums restricted to finite special fibers.

## 1. Exact sign register
Put M=8−9bc+27ac². Direct expansion gives U³+27c²L=M². The monic x-discriminant is therefore
    Disc(x³+Ux/L+V/L)=−4 M²/L³.
L is irreducible: its quadratic discriminant in a is 4(4−3bc)³, nonsquare in C(b,c), and its coefficients have gcd 1 in C[b,c]. Thus the sign extension is exactly K(sqrt L), independent of the coordinate-collision factor M. This is the explicit quadratic character behind S405's meridian involution. Along a generic smooth L wall two sheets escape and the meridian swaps them; a generic M wall with L≠0 has even discriminant valuation and is not a branch divisor for the sign cover. Do not infer that a coordinate collision is a failure of the Keller differential. S3 follows for the actual irreducible generic cubic: transitive subgroup of S3 with nontrivial sign is S3. This rederives the classical discriminant test for the archived example; the new part below is the full trace horizon.

## 2. THEOREM: every nonlinear constant-coefficient polynomial in x has a trace pole
Write s_k=sum all three x^k with s_0=3, s_1=0, s_2=−2U/L. Set A=U/L, B=V/L. The recurrence s_k=−A s_(k−2)−B s_(k−3) gives the unique highest total degree term in A,B for every k>=2:
  s_(2j) = 2(−1)^j A^j + terms of total degree < j;
  s_(2j+1) = (2j+1)(−1)^j A^(j−1) B + terms of total degree < j, j>=1.
Proof by induction: the even leading term comes only from −A s_(2j−2), and the odd leading coefficient adds the preceding odd coefficient and 2 with the same alternating sign. Both monomials are nonzero on the generic L divisor after clearing L^j. Therefore pole order along L is exactly floor(k/2), and even and odd moments of neighboring orders share the pole height but not the residue.

For f(x)=sum f_k x^k with complex constant coefficients, degree>=2, put j=floor(deg f/2). Leading residue is
   lim_(L→0) L^j Tr f = (−1)^j U^(j−1)[2 f_(2j) U + (2j+1)f_(2j+1)V],
where absent coefficient =0. This never vanishes identically: on L=0,c=0 choose a=b²/16, so U=4 and V=0, forcing f_(2j)=0 if it vanished. A generic point of the irreducible L divisor has V≠0 and U≠0, forcing f_(2j+1)=0. Contradiction. Thus the full regular trace subspace inside C[x] is precisely the affine polynomials, with trace 3f_0. Its trace-zero subspace is exactly Cx. This is sharper than the centroid observation: the cancellation of one moment does not extend to even one nonlinear constant polynomial. In degree d the pole is exactly floor(d/2). In particular no polynomial coordinate change in x alone can regularize all moments.

Over target-dependent coefficients the conclusion changes: f=V x²−(2U/3)x³ has trace 0 identically by s₂=−2U/L, s₃=−3V/L. Thus marked base-coefficient dependence can cancel poles exactly; do not infer the total source trace algebra from the constant-polynomial theorem. In general for geometric degree d, clearing a trace denominator creates a regular tracefree function d*D(F)x−N(F) with trace x=N(F)/D(F), not necessarily a coordinate or automorphism. This distinguishes an algebraic depression from geometric coordinate normalization.

## Checks and frontier
1331 exact integer parameter triples verified U³+27c²L=M²; formal Newton recurrence confirmed all leading terms k=3..80. All higher k follow by induction. In characteristic zero the trace is a generic degree-three response; specialized finite fiber sizes differ, and the exact special-fiber theorem is credited to the primary source. No implication solving planar JC; no claim that every degree-three counterexample has such a coordinate.
