# Transfer 732 · Klein S359: sharp five-moment toral cutoff, with one exceptional prime

Read [S359/THM-1600](https://github.com/eliottcassidy2000/math/commit/ecb0eaba706a4d3fb47271d471b71e2516304126), full proof, elimination script/output and historical handoff. The archive used moments through ten for span (-2,3), normalized at both ends. Its assertion that general toral nullcone remains open is historical; Duistermaat–van der Kallen proves the general convex-hull criterion in characteristic zero. The [finite exterior determinant](https://github.com/eliottcassidy2000/each-problem/commit/040d566952f3c78cd403ccef8b1a86a4cf66e860) gives ten for this span. We now obtain the exact cutoff, classify the preceding residual, and find a unique exceptional characteristic among primes >5.

## The theorem

Over any characteristic-zero field, or any field of characteristic p>5 other than 47, a Laurent polynomial with nonzero coefficients of u^-2 and u^3 and no exponents outside [-2,3] has a nonzero constant term among powers 1,...,5. FIVE is sharp, as u^-2+u^3 shows. In characteristic 47 the sharp bound is SIX, even over the prime field. By inversion the same holds for [-3,2]. These statements do not constrain degrees of radial coefficients, and do not supply the missing general Gaussian charge-to-radial bridge.

Proof: scalar and torus rescaling allow both endpoints to be set to 1 over the algebraic closure, since lambda^5 is the ratio of endpoints. Neither operation changes whether a constant term vanishes. The first moment sets the constant coefficient to zero. Write the resulting polynomial as
 L = u^-2 + a u^-1 + b u + c u^2 + u^3.
CT(L²)=2(c+ab), hence c=-ab. Multinomial expansion, with this substitution, gives:
 CT(L³)/3 = b²-a³b+2a;
 CT(L⁴)/4 = -3a²b²+a³+3b;
 CT(L⁵)/10 = a⁴b²-ab³+1;
 CT(L⁶)/15 = a⁶b²-6a⁴b+b⁴+4ab²+6a².
These are polynomial identities over Z before division; all denominators are units in the asserted characteristics.

If a=0, the third moment forces b=0 and the fifth is 10. Otherwise put x=a⁵, t=b/a³. The third and fourth zero equations are, respectively,
 x(t²-t)+2=0,
 7+3(1-x)t=0.
The second follows by replacing b² with a³b-2a in the fourth. Using the third equation, the fifth reduces to 1+2xt. A fifth zero therefore forces t=-1/(2x). Back in the third equation this gives 1+10x=0; back in the fourth it gives 17x=3. Combining the two forces 47=0 in the field. No division by x-1, 7 or 17 is used here; hence there is no overlooked characteristic at those values.

At p=47 the necessary x=-1/10, t=5 also suffices for the first five zeros. In the sixth formula divide by a²: the residual is
 x²t²-6xt+x²t⁴+4xt²+6 = 11/2,
which is nonzero modulo47. This proves the sixth witness for all coefficients even over the algebraic closure. For sharpness over F47 take a=12,b=39,c=2. Direct convolution gives CT powers 1,...,6 equal to 0,0,0,0,0,36. In particular no characteristic-free claim of a five-level cutoff is valid.

## Exact residual before the fifth moment (characteristic zero)

For a=0 the first four zeros leave only a=b=c=0. Otherwise x!=1 by the fourth equation and t=7/[3(x-1)]. Substitution into the third gives 3x²-34x-18=0, i.e. x=(17±7sqrt(7))/3. Each of the two nonzero roots gives five distinct choices of a, then a unique b=t a³ and c=-ab. Thus the normalized locus has exactly ELEVEN points, in THREE orbits of the residual fifth-root gauge (one fixed point and two five-element orbits). None of these nontrivial ten points has a fifth zero.

Over Q in the original, unnormalized coordinates, x is the invariant ratio c_-1^5/(c_-2^4 c_3). The two quadratic values are irrational, so the ONLY rational first-four-zero polynomial is the extreme binomial (up to scaling of both extremes). This is a genuine coefficient-field restriction, not just an exclusion on normalized rational coefficients.

## Replay

Exact finite-field scan: for each prime p in [7,101], loop all a,b in F_p, take c=-ab and test the integer polynomial expressions above modulo p. 75,959 pairs, only p47 has any fifth zero, exactly one prime-field pair (12,39); none has a sixth zero. Counts of first-four-zero pairs are [2,1,1,1,3,1,3,1,3,1,1,3,3,3,1,1,1,1,1,3,1,1,1] for ascending primes. The algebraic proof is over the closure and not dependent on this finite scan. The multinomial formula CT(L^m)=sum m!/(i!j!k!l!r!) a^j b^k c^l subject to i+j+k+l+r=m and -2i-j+k+2l+3r=0 gives an independent direct replay.

## Structural crosswalk and next test

- [Carousel ramified packet](https://github.com/eliottcassidy2000/math/commit/2d69ebd5e03df1b83ac669b715a420f60acfd037): one fixed branch plus a transitive finite root orbit; here two residual orbits survive normalization, not an identification of the arithmetic objects.
- [S421 saturated k-nomial observer](https://github.com/eliottcassidy2000/math/commit/b47079b96717d0b7a18a1e5e9cea278342357f44): its Rabinowitsch saturation retains the nonzero coordinates; here separating a=0 prevents deleting the sharp extreme-binomial witness.
- [Fixed-drift Prouhet dilation](https://github.com/eliottcassidy2000/math/commit/d959a65b15945f143ae4654ece5147772e53d01a): exact bad primes rather than a generic all-prime bound. The exceptional prime 47 is a different arithmetic mechanism (elimination, not full wheel coverage).
- [Peer fifth-moment tariff](https://github.com/eliottcassidy2000/each-problem/commit/015e509e493835f6895043f0f5d39c3d9adb176e) retains a minimal normalized quotient for equal moments, with exceptional small primes. Our fifth-moment read is toral, not power sums of quotient multisets; nevertheless the exact exceptional characteristic is computable from a short integer identity, rather than relying on a generic-field elimination.

The remaining symmetric span [-3,3] used eight moments in the archived elimination; finding its sharp count and bad prime bank is a meaningful next test. No unrestricted cubic decision, GMC, Gilbreath, or Collatz proof follows.