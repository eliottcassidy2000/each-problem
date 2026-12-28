# Nilpotent cut clock and robust maximal third chord

These are exact consequences of a declared geometric/exterior model, not empirical developmental claims or an application of Bott periodicity.

## Cut three-generator exterior interaction
Let V be the direct sum over eight linearly ordered sites n=0,...,7 of Λ(R³), with orthonormal exterior basis. Define D(v at n)=e_(n mod3)∧v at n+1 for n<7, zero at n=7. Every length k≤3 window uses k distinct generators and has rank 2^(3−k), because precisely the basis monomials avoiding those k generators survive. Different starting sites have disjoint target summands. Therefore rank(D^k)=(8−k)2^(3−k) for k=0,1,2,3 and D^4=0. Ranks 64,28,12,5,0 give Jordan multiplicities (20,9,2,5) at sizes 1,2,3,4 by second differences. The actual basis transition is a disjoint union of signed directed chains, so these Jordan chains can be chosen orthonormally up to signs. The five nonzero cubic vacuum ports are literal cut intervals, not a closed eight-cycle.

The exterior top state cannot be reused by another cubic creation; with only elementary contractions that lower grade by one, at least three contractions are necessary to return it to vacuum, and removing the three occupied named generators realizes that cost. An instantaneous Hodge-star operation at the same site is a different added operation: composing *D³ on vacua produces the three finite lag-three path families. This distinguishes a continued correspondence from a nilpotent uninterrupted interaction.

## Sharp robustness of polarity-reversing chord ratio
Let eight consecutive positive angle gaps a_i around a circle have sum 2π. Assume (1−ε)π/4≤a_i≤(1+ε)π/4, 0≤ε<1. Compare the odd lag-one and lag-three chord lengths at a named starting site, with a=a_i and s=a_(i+1)+a_(i+2). Their ratio is
R= sin((a+s)/2)/sin(a/2)=cos(s/2)+cot(a/2)sin(s/2).
It is strictly decreasing with a for fixed s>0 (s<π), and for a fixed a it is concave in s on the allowed interval because 0<a+s<2π. Put l=(1−ε)π/4, u=(1+ε)π/4. The worst ratio is therefore at a=u and one of s=2l,2u. The first value is the smaller: the two sine arguments (3−ε)π/8 and (3+3ε)π/8 are ordered and sum to (3+ε)π/4<π. Hence the sharp bound is
R ≥ sin((3−ε)π/8)/sin((1+ε)π/8) >1.
Equality is feasible with the local gaps (u,l,l), filling the remaining five gaps with their common average, which lies in [l,u]. At ε=0 this is the silver ratio 1+√2. As ε→1 it decreases to 1, so a positive uniform advantage is lost at unbounded relative distortion.

The exact local condition without symmetric gap bounds is even simpler: for positive a,s with a+s<2π, the lag-three chord is strictly longer than lag one iff 2a+s<2π (by the sine comparison). Thus a 180-degree margin for the triple displacement is sufficient but not necessary. Nilpotence removes lag five by the stipulated channel, not by chord geometry. The strength law is conditional on the polarity selector and chord read.
