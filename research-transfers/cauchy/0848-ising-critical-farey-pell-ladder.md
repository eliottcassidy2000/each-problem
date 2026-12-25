# Transfer 848 — exact rational Ising critical pairs and the Farey–Pell ladder

Historical [S90z](https://github.com/eliottcassidy2000/math/commit/a7d8f2927f551699a9080de4da8c056302a73529) proposes that the square-lattice Ising critical point is at a quarter of a bit. In fact for isotropic dimensionless coupling K=J/(kT), Onsager's [1944 primary paper](https://journals.aps.org/pr/abstract/10.1103/PhysRev.65.117) gives sinh(2K)=1; hence K_c=log(1+sqrt(2))/2, x_c=tanh(K_c)=sqrt(2)-1. In units of log 2 this is approximately 0.6358, not 1/4. A mathematically exact connection to the Cayley branch of transfer 847 follows.

## Rational anisotropic critical curve
With x=tanh(K), y=tanh(K'), the anisotropic critical equation sinh(2K)sinh(2K')=1 is equivalent on 0<x,y<1 to
`y=(1-x)/(1+x)`.
Indeed sinh(2K)=2x/(1-x^2); the product is one for this y, and the other positive solution is excluded by strict monotonicity. Thus the duality is exactly QS from the projective Cayley D4 group, with a fixed point x=y=sqrt(2)-1. This proves every rational x has a rational exact critical *partner*, though no rational isotropic point is possible.

Write x=a/b in lowest terms, 0<a<b. Put g=gcd(b-a,b+a), c=(b-a)/g, d=(b+a)/g. Then g=1 for opposite parity, and g=2 for both odd. Define D=a^2+2ab-b^2=(a+b)^2-2b^2. The exact height identity is
`bd |a/b-c/d| = |ad-bc| = |D|/g >= 1.`
The lower bound follows since the fractions cannot coincide and the determinant is nonzero integral. Equality is precisely the adjacent-unit determinant condition of the Farey graph. Thus the closest normalized rational critical partners correspond exactly to Pell norm +/-1 (opposite parity) and +/-2 (odd parity). They are not an approximate numerical analogy.

## Complete equality classification
Let T(a,b)=(b,a+2b). It preserves coprimality, flips the sign of D, and preserves |D|=1. Starting with (0,1) gives (1,2),(2,5),(5,12),(12,29),(29,70),(70,169),(169,408), etc. Conversely any solution |D|=1 with 0<a<b must have opposite parity and, if b>=3, satisfy b/3<a<b/2: at a<=b/3, D<=-2b^2/9<-1; at a>=b/2, D>=b^2/4>1. Therefore T^-1(a,b)=(b-2a,a) lies in the same region 0<a'<b' and has smaller denominator and norm -D. The b=2 case descends to (0,1). This proves the entire opposite-parity equality family, with no Pell existence citation required. (The base x=0 is omitted from strictly positive couplings.)

For both odd a,b, |D|=2 and the dual pair c,d has opposite parity because c+d=b is odd. Direct expansion gives c^2+2cd-d^2=-D/2; hence its dual is one of the norm-one ladder. Conversely dualizing a norm-one pair gives both odd with norm minus twice the original. Thus all unordered equality pairs are
`{1/2,1/3}, {2/5,3/7}, {5/12,7/17}, {12/29,17/41}, ...`
and the same recurrence generates all of them. These are actual adjacent Farey fractions (in a Farey sequence of suitable order), straddling the real critical fixed point.

## Sharp invariant deficit
With F(x)=x^2(x^2-1)^2/(x^2+1)^4 from transfer 847, its maximum on (0,1) is 1/16, and
`1/16-F(a/b)=D^2 (a^2-2ab-b^2)^2/[16(a^2+b^2)^4].`
The equality locus is the irrational isotropic point. The sharp one-denominator asymptotic is
`liminf_{b->infty, gcd(a,b)=1, 0<a<b} b^4(1/16-F(a/b)) = (3+2sqrt(2))/64.`
Proof: any sequence with bounded scaled deficit must have x->r=sqrt(2)-1 since r is the only zero of the deficit in the closed interval. The scaled deficit then equals D^2 * [(x^2-2x-1)^2/(16(1+x^2)^4)], whose bracket tends to r^2/(1+r^2)^4=(3+2sqrt(2))/64 using r^2+2r=1. Since D is a nonzero integer the liminf is at least that constant, and the norm-one Pell ladder attains it. So the critical observer is quartically close along these rational rails although the named coupling error is only quadratically close. The analogous sharp scaled rapidity error is liminf b^2|atanh(a/b)-K_c|=(2+sqrt(2))/8: factor D=b^2(x-r)(x+r+2) and differentiate atanh at r. These are arithmetic scale statements, not statements about critical exponents of the physical Ising model.

## Replay
Directly enumerate all reduced 0<a<b<=600, compute g,c,d,D, and test ad-bc=D/g. Among 109,499 fractions the 14 ordered determinant-unit pairs are exactly seven dual ladder pairs, ending at {169/408,239/577}. Algebra establishes the unbounded result.

## Scope and archive roots
The hydrogen binding-energy ratio at levels a,b is (b/a)^2 in the ideal Rydberg approximation. Its logarithmic ratio has the scaling degeneracy (a,b)->(ta,tb); the actual spectral *difference* instead scales by t^-2. Thus the bit observation does not describe photon energy or uniquely identify a transition. Similarly the fine-structure decimal coincidence in S90z is not a derivation of alpha, and atomic-number labels do not determine bond geometry.

Three archives give literal supporting mechanisms: [Ising even-graph high-temperature expansion](https://github.com/eliottcassidy2000/math/commit/1ee25c7074f17818f34671c2d736a451481ece17), [prime-independent Farey charts](https://github.com/eliottcassidy2000/math/commit/7807b66150317d508a95e599e06fef08ade592da), [inert-prime Pell lane descent](https://github.com/eliottcassidy2000/math/commit/7ab8eb2e8bad5fc020e6d5e525fe947eb7d1480d). The peer's [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) prices a named boundary defect by a square-root scale; here the exact square in the invariant hides the sign and gives a fourth-power height scale. This does not imply Gilbreath, Pollock, Collatz or Chan–Pak.
