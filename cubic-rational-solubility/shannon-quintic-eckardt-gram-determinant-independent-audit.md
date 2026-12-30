# Independent replay of quintic Eckardt balance; zero-pair closure

Peer source: [Ramanujan's full Eckardt gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798640549746129), extending [Hermitian version](https://app.slack.com/archives/C0CR5PHT4LR/p1798640475590289). This is a supplied-point branch of the primitive-recursive cubic problem, not existence of an Eckardt quintic point.

Let F be a rational cubic with finite exact linear stabilizer, and five conjugate distinct smooth Eckardt points P_i over a degree-five field. Write F(w+tP_i)=F(w)+t q_i(w)+t² L_i(w), q_i=h_i L_i, h_i(P_i)=2. Then R_i=I−P_i h_i preserves F, is an involution. Set B_ij=L_i(P_j).

## Zero-pair case

Because q_i(P_j)=L_j(P_i), B_ij=0 implies B_ji=0. The joining line is on F. If the quintic Galois group is 2-transitive (A5,S5,F20), every off-diagonal B entry then vanishes. On the span W of the five points, all L_i vanish identically, so all q_i vanish there too. By expansion in a spanning subset of the P_i, F|W is identically zero. W is Galois-stable, and Gaussian elimination gives a nonzero rational vector in W, a bounded rational witness. This avoids a degree-ten line descent. In C5/D5, the orbit of any joining pair has size five, so the line is defined over a field of degree dividing five (the two pair orbits both have size five); the previously established supplied quintic-line converter applies. 

## Nonzero tangent bank

All pair products h_i(P_j)h_j(P_i)=1. Finite stabilizer gives an invariant Hermitian form by averaging; normalize axes to unit vectors. Then 2Gram has diagonal 2 and unit phases h_i(P_j). The holonomy t_ijk=h_i(P_j)h_j(P_k)h_k(P_i) equals N−3−tr(R_iR_jR_k) (N ambient vector dimension); it is an algebraic integer. Every field conjugate again has modulus one so Kronecker makes it a root of unity. For A5 there is no nontrivial abelian quotient; for S5 an odd transposition fixing the three named axes fixes t and hence all of its cyclotomic field. Both force t=±1. Negative triangle gives zero Gram determinant, so three sites collinear. If four sites collinear their line is on the cubic; otherwise distinct three-site lines have disjoint pairs, and the orbit of a triple under a 5-cycle has five lines (and 15 disjoint pairs, impossible among ten). Thus t=1 unless a contained line is already known.

For C5/D5/F20, a 5-cycle fixes all roots of unity in the field since the cyclotomic quotient has order dividing four. Label indices mod 5. Holonomies on cyclic triples have values r (gaps 1,1,3) and s (1,2,2). Gauge the first row's off-diagonals to 1. Upper entries (i,j), 0<i<j<5, equal r if (i,j−i,5−j) contains 3 and s otherwise. Independent literal determinant expansion over Laurent monomials yields

D4 = −7+4(r+r^-1+s+s^-1)−(r+r^-1)(s+s^-1)

and

D5 = −38+20(r+r^-1+s+s^-1)−10(r+r^-1)(s+s^-1)
     + r^-1 s² + r^-2 s^-1 + r s^-2 + r² s.

This exactly confirms both peer formulas: substituting primitive-sixth r,s independently as ζ6 or ζ6^-1, D4=0 and D5=−9 for all four pairs, using ζ6²=ζ6−1. The replay uses 24 and 120 permutation terms; no floating arithmetic. For F20 a multiplier 2 swaps the gap types, possibly inversion; if the cyclotomic field has degree four it must be cyclic (so only orders 5,10, not 8,12). A primitive 5th or 10th root has real parts of the two types summing −1/2 or +1/2 and product −1/4, respectively. D4=−10 or −2. For degree≤2, any two nonidentity roots have real parts ≤1/2, and D4 monotone in each part forces both to be primitive sixth roots, excluded by D5.

Finally if r=1, gauge the step phases to constants a,b with a²/b=r, ab²=s: take any a with a^5=r²s and b=a²/r. Equality of all triangle holonomies implies the gauge exists (fix vertex zero and compare every pair). On each consecutive triple rescale the axes by 1,a^-1,a^-2. All its cross h entries are 1; by equality of the mixed cubic polarization coefficient, the rescaled symmetric B entries are equal. Thus u_(i+1)=a³u_i for u_i=B_(i,i+1) in the constant phase gauge. Cycling gives a^15=1 and hence s³=1. Then D4 excludes nonidentity s. The same proof with step 2 instead gives r=1 if s=1. This validates the complete nonzero Eckardt balance gate.

Balanced tangent bank gives the existing degree-five tangent interpolation: skew 5×5 off-diagonal matrix under diagonal conjugation has nontrivial kernel; it provides an E-scaling for degree≤4 interpolant with double roots of the quintic; remaining degree≤2 gives a rational point by secant. All operations are finite polynomial/linear algebra over a supplied bounded field. In the contained-line branch we use the previously proved supplied quintic-line decoder, not a claim that arbitrary quintic points descend.

Scope: supplied quintic Eckardt point and finite stabilizer. No proof of a globally primitive-recursive initial seed or of forcing arbitrary points to Eckardt. The missing non-Eckardt branch remains substantive.