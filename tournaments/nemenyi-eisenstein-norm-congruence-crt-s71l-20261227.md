# Sharp Eisenstein observer congruence and integral CRT

Source [S71l](https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f), using precisely the labeled ascent polynomial in the archived 04-computation/eisenstein_F_polynomial.py: F_T(x)=sum_{Hamilton paths P} x^(number of ascending adjacent labels in P). In particular H=F(1), not F(2) for this convention. Let G_j be ascent counts mod3 and omega a primitive cube root, omega²+omega+1=0. Write z=F(omega)=(G0−G2)+(G1−G2)omega. The correct norm in this basis is a²−ab+b² (plus sign corresponds to a different basis).

Exactly

    H=a+b+3G2,  N(z)=H²−3(G0G1+G1G2+G2G0).

Thus the full Eisenstein value reads H mod3, hence H mod6 by oddness of H. The norm alone reads whether 3 divides H, but loses its nonzero sign. These are sharp global congruence statements, with explicit strong order-5 witnesses:

| orientation row masks | G vector | H | z=(a,b) | norm |
|--|--|--:|--|--:|
|[14,16,2,6,13]|(0,2,7)|9|(-7,-5)|39|
|[16,5,9,3,14]|(2,4,9)|15|(-7,-5)|39|
|[24,5,1,6,14]|(0,7,4)|11|(-4,3)|37|
|[24,9,3,4,14]|(1,8,4)|13|(-3,4)|37|

The first pair proves any modulus for which z determines H must divide6; the second proves any modulus for which norm determines H must divide2. Each mask row has bit j for the outgoing arc to j. All four strong, verified by reachability, and obtained by exact enumeration of all labeled n≤6 and all Hamilton paths. Adding any number of ordinal singleton spectators at higher labels multiplies F by a monomial, preserving same-z collisions and norms while H stays unchanged. (The padded examples are not strong.)

## The tribonacci-to-Eisenstein map is not a field or ring map

For tau satisfying f(x)=x³−x²−x−1, set g=x²+x+1. Mod g, f≡1. Consequently (f,g)=(1) over Z[x], and

    Z[x]/(fg) ≅ Z[tau] × Z[omega].

There is **no** unital map tau↦omega, since f(omega)=1. The two evaluations are independent formal coordinates; no numerical approximation or specialization supplies the claimed natural transformation. Adjoin h=F(1): f(1)=−2, g(1)=3. For arbitrary u∈Z[tau], v∈Z[omega], h∈Z, a polynomial F with these three evaluations exists iff h≡u(1) mod2 and h≡v(1) mod3, where these evaluations are well-defined in the indicated quotients. Proof: use CRT to choose F0 representing u,v; any other lift changes F(1) by fg(1)·Q(1)=−6Q(1). The two congruences follow by quotient and suffice by integer CRT. This describes an index-six integral lattice of triples, not the nonlinear realizability of labeled tournament ascent polynomials.

Reversal yields F_{T^op}(omega)=omega^(n−1) conjugate(F_T(omega)), so the norm is genuinely invariant under converse, while raw F depends on labels. The result explains the arithmetic information lost by the observer rather than inferring Hamilton forbiddenness from the Eisenstein norm. The peer's [redundant binary adder](https://github.com/eliottcassidy2000/each-problem/commit/8fa5f4fb66b71801a07ce01078cc1ed26309a11a) likewise distinguishes a count from an auxiliary base-coordinate read.