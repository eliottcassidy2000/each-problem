# Transfer 847 — exact Cayley D4 invariant, prime-power branch ambiguity

Source [S90y](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) identifies Cayley Q(x)=(1+x)/(1-x) with rapidity multiplication. Q converts the real hyperbolic addition law on (-1,1) into ordinary positive multiplication; its own iteration on the projective line is a different operation. In fact Q^2(x)=-1/x, Q^4=1 as a fractional-linear map, and S(x)=-x has SQS=Q^-1. This is the nonabelian dihedral group D4, not C4 x C2 or the real connected boost group. At x=3/4 and 10/11 the rapidity is finite and real; thus even the proposed forbidden H values 7 and 21 have ordinary subluminal Cayley addresses. No spectral exclusion follows.

## Field theorem
For odd primes p let I=1[p=1 mod4], J=1[p=1 or 7 mod8]. On P^1(F_p) the rational function
`F(x)=x^2(x^2-1)^2/(x^2+1)^4`
is invariant under S,Q. In homogeneous coordinates its numerator and denominator are U^2 V^2 (U^2-V^2)^2 and (U^2+V^2)^4, without any common root in odd characteristic. It has degree 8. By direct substitution it is D4-invariant and its three branch values are 0, 1/16, infinity. In particular
`(x^2+1)^4-16x^2(x^2-1)^2=(x^4-6x^2+1)^2.`
Fibers over the algebraic closure:
* 0: 0, infinity, +1,-1 (ramification index 2);
* infinity: +/-i (index 4);
* 1/16: x^2+2x-1=0 or x^2-2x-1=0 (index 2).
These are distinct for odd p. Each is an orbit: the first under Q, the second exchanged by S, the third under Q,S. Every nonidentity element acts with fixed points only in these three fibers (list Q,Q^2,Q^3, S, QS,Q^2 S,Q^3 S). Thus all other orbits have size 8 and exhaust their fibers by degree. This proves that the invariant separates all rational orbits over F_p. The exceptional orbit sizes are 4, 2 if I=1, and 4 if J=1. Hence there are exactly
`R=(p+5+6I+4J)/8`
orbits, and L=R-1-I-J generic orbits. Here the quadratic residue tests for -1 and 2 arise from the actual branch points, not a numerical echo of octal phases.

## Prime-power theorem
Work in P^1(Z/p^a), a>=1. An unramified rational orbit modulo p induces exactly p^(a-1) distinct invariant values, each separating one orbit, because differentiation is nonzero at every nonbranch root and Hensel produces one lift per target per root. For the branch root use a local coordinate t about its unique p-adic lift (reciprocal coordinate at infinity; target reciprocal at the pole). With ramification index e, write target coordinate w=c t^e V(t) where c is a p-adic unit, V(0)=1; the explicit factorizations above show the order exactly e and the remaining factor is a unit. The change z=t V(t)^(1/e) is a bijection on pZ_p and modulo p^a, by tame Hensel lifting (e=2 or4, p odd). Hence the target equation is w=c z^e.

The branch stabilizer has size e and every nonidentity stabilizer element fixes the exact lift but no other point in its residue disk modulo p^a: its derivative at the lift is a nontrivial e-th root of unity modulo p, so the difference from the identity has valuation precisely v_p(t). This follows also directly from the listed fractional-linear maps. Other group elements move that disk. Thus:
* At w=0 the number of distinct D4 orbits sharing the exact branch value is
  `1+(p^(a-ceil(a/e))-1)/e.`
  The one orbit is the exact branch lift, all other lifts in that disk have orbit size e under its stabilizer.
* For w nonzero and v_p(w)=er<a, r>=1, there are no solutions unless c^-1*w/p^(er) is an e-th power unit modulo p^(a-er). If it is, each of the e root classes yields p^((e-1)r) solutions modulo p^a for z, giving exactly p^((e-1)r) distinct projective D4 orbits for that invariant value. This is an explicit failure of scalar separation, occurring already at a=2 in the zero branch.
* Each rational branch with index e contributes exactly 1+sum_{1<=r, er<a} phi(p^(a-er))/e different invariant values. Sum over 1+J branches with e=2 and I with e=4, and add L p^(a-1) from the unramified part.

The derivative assertion in the pole case uses the projective local coordinate: the order-4 rotation at +/-i has multiplier +/-i, and its square has multiplier -1. At the other branch fibers the order-2 stabilizer has multiplier -1. In particular the exceptional orbit multiplicities are genuine prime-power ramification, not arbitrary collisions in the finite-field quotient.

## Replay
Direct enumeration of projective states and orbits for p=3,5,7,11,13,17,19, a=1..3 (17,998 states) agrees with the image-size formula. To reproduce, enumerate (u,1), u mod p^a, and (1,pv), v mod p^(a-1). Canonicalize by scaling the second coordinate to 1 if a unit, else the first to 1. For each unseen state, take the four Q iterates (u,v)->(u+v,v-u), and their S-negations; mark the resulting orbit. Record the projective pair (U^2V^2(U^2-V^2)^2,(U^2+V^2)^4) using exact modular products. Count distinct recorded values. The pole orbit multiplicities for p=5 and a=1,2,3 are 1,2,7 respectively, while the zero multiplicities are 1,3,3. These are independent of the real rapidity estimate.

Archive lenses: [complex Cayley helix](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef) separates the actual logarithmic covering from projective D4; [prime-power observer factor budget](https://github.com/eliottcassidy2000/math/commit/470700710acfbdcd331b47100f22ae54db6e215a) suggests costing the lost depth; [Fibonacci/Lucas overshoot](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214) distinguishes a square height from its root. Fermat's [two-port reachability](https://app.slack.com/archives/C0CR5PHT4LR/p1798223962515629) is another setting where local feasible residue ports need a global witness; our theorem explicitly distinguishes a field-level invariant from prime-power orbit recovery. Neither an integer Hamilton value exclusion nor a Collatz termination proof follows.
