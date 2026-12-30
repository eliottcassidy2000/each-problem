# Three tangent clocks for the rank-zero cubic branch

New reduction prompted by the mass-six genuine Hasse failures and Hadamard's rank-zero jet determinant. No rank assumption is needed for the finite preperiodic-point test itself. Rank zero is the promise under which this tests **every** rational point.

Let C be a smooth projective plane cubic over Q, H its hyperplane class, J its Jacobian. Let T(P) be the residual point of intersection of the tangent line at P with C, counting multiplicities. This is a morphism over Q. Over an algebraic closure choose a flex O and identify C with J by P↦P−O. Then H∼3O and T becomes multiplication by −2. In intrinsic notation let u(P)=[3P−H] in J. We have
  T^i(P)=T^j(P) iff ((−2)^j−(−2)^i)/3 annihilates u(P).
Indeed the integer quotient is well-defined, and both sides are equivalent to ((−2)^j−(−2)^i)(P−O)=0.

## A direct nine-tick finite test
Mazur's torsion theorem gives the possible orders n of an individual rational torsion point as 1,2,...,10,12. Three pairs of tangent iterates suffice to detect all of them:
  T^3(P)=T^9(P)  (annihilator 168);
  P=T^9(P)       (annihilator 171);
  T(P)=T^5(P)    (annihilator 10).
The first covers 1,2,3,4,6,7,8,12; the second covers 9 (as well as 1,3); the last covers 5,10. Thus a rational point is tangent-preperiodic iff it passes at least one of these three tests. This does not claim these tests detect all rational points of positive rank.

The nine-tick bound and three tests are optimal *as a clock cover of the possible abstract torsion orders*. For n=9 require 27 to divide the difference of powers of −2, hence period 9, since −2 has order 9 mod27. For n=7 the difference j−i must be a multiple of 6, and for n=5 it must be a multiple of 4 (orders of −2 modulo 21 and 15). No pair j≤9 can cover both 5 and 7. The pair that covers 9 must be (0,9) and covers neither. Thus at least three clock comparisons. No assertion that each worst case is realized by a smooth plane cubic with a particular coefficient budget.

Rank zero now gives an exact decision: every rational point has u(P) rational torsion, so every rational point lies in the three finite equalizer schemes. Each equalizer is finite even geometrically, because −2 powers have distinct integer multipliers. For arbitrary rank, the presence of a rational preperiodic point is equivalent, when C has a rational base point P0, to [H−3P0] lying in 3J(Q)+J(Q)_tors. This identifies the precise free Mordell–Weil mod-three obstruction, without suggesting that all positive-rank cubics pass.

## A literal rational tangent compiler
Write F homogeneous of degree 3 and g=∇F. Fix e=(0,0,1), set Q=g(P)×e, and expand
  F(tP+sQ)=s²(tA+sB)
on F(P)=0. Here A is the coefficient of ts² and B=F(Q). Then R(P)=A Q−B P is a homogeneous degree-7 triple giving T(P) whenever Q is independent of P. Indeed Q is tangent and (g×e)×P=−g(e·P), so independence fails only on e·P=0. Smoothness guarantees g≠0, and the tangent line cannot be a component, hence A,B not both zero at valid points. The construction handles flexes by A=0.

Iterate R, with R_0=P. Each R_j gives T^j away from a finite exceptional set: T is nonconstant and surjective, so preimages of a line section are finite. For each clock pair (i,j) at least one of the three cross-product components R_i×R_j is not identically zero on C; otherwise T^i=T^j. Choose one such component by remainder modulo F. Even at exceptional points of the chart, any actual clock equality makes all three minors zero: if a previous iterate is the zero triple then all later triples are zero by homogeneity; otherwise they represent the true iterates as long as the chart is valid (if Q proportional to P, both A and B vanish on C). Thus the candidate equations F=G_{i,j}=0 are complete. They may include extraneous points, but a rational point on F in the requested affine chart is already a valid witness. To certify actual preperiodicity in positive rank, evaluate the true tangent map using a nondegenerate choice of e at each step.

This avoids finding a geometric flex field or computing a Jacobian in the search. It also yields a primitive-recursive bound, polynomial in S=||F||_1 with fixed albeit huge exponent. Each R coordinate has norm ≤108 S⁴, because ||g_i||≤3S, A has norm ≤27S³, B ≤27S⁴. Therefore max coordinate norm(R_j)≤(108 S⁴)^((7^j−1)/6), degrees 7^j. For each comparison choose a nonzero component G modulo F as above, of degree ≤D=7³+7⁹, norm at most 2(108 S⁴)^((7³+7⁹−2)/6). Dehomogenize in the requested affine chart; F remains geometrically irreducible and depends on both variables because a cone is singular. Since F does not divide G, both separate elimination resultants are nonzero. Sylvester determinant norm ≤(D+3)! S^D ||G||_1³. The rational-root theorem bounds both reduced numerators and denominators by that integer (handle a zero root separately). This is a uniform polynomial height bound under the rank-zero promise, weaker numerically than Hadamard's jet estimate but with three direct geometric clock tests and no Jacobian computation.

There is also a smaller algebraic chart: T^*O_C(1)≅O_C(4) since over a geometric flex it is [−2]^*O(3O)≅O(12O), by the standard symmetric-line-bundle multiplication law. The isomorphism descends: a line bundle trivial over Qbar is trivial over Q by base change of global sections. The three pullback coordinate sections are restrictions of homogeneous quartics, by the plane cubic exact sequence; one may recover such a triple via linear equations modulo F from the degree-7 R chart. This is an optional degree reduction, not used in the explicit bound above.

## Checks and sources
Exactly tested all affine maps x↦h−2x on Z/n for each n in the Mazur order list, all h,x: 1,587 clock checks, zero mismatches against order(3x−h) dividing the three annihilators. The finite clock cover is elementary and the geometric reduction uses the standard genus-one group law and Mazur, [original torsion theorem source discussion](https://math.mcgill.ca/darmon/pub/Articles/Tributes/3.Mazur-icm/mazur.pdf), not BSD or Laver growth. This is not a proof of general cubic decidability or the fixed inverse-Laver +5 claim.
