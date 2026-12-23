# S150: both shores contribute to the radial multiplicity; sharp six-read law

Credit [historical S150/THM-1740](https://github.com/eliottcassidy2000/math/commit/364ee33ce98f3e9d55f5cd38b4a0b52d83ec8a96): this session independently anticipated the factor-two failure documented in our preceding S149; S150 examined an unequal-charge example and proposed replacing 2 by maximum radial multiplicity. The new result below refutes even that replacement, proves an additive two-shore lower bound, and closes the two-by-two dense shell model for all base degrees.

## Two-shore factorization

For q≥1 and r,s≥1, let
 P=Z^q V^i A(V)+W^q V^j B(V), V=ZW,
 where i,j≥0 and deg A≤r−1, deg B≤s−1. Put L=q+i+j and H=A B. All odd moments vanish, and
 E[P^(2k)] = binom(2k,k) ∫_0^∞ x^(Lk) H(x)^k exp(-x) dx.
A mixed P means A B≠0. Every polynomial H of degree ≤D=r+s−2 factors into allowable nonzero A,B over the algebraic numbers (split linear factors; distribute the scalar). Therefore the **entire moment zero-set problem** in this dense two-shore family is equivalent to a one-variable radial problem for H, not just a one-way simulation.

The first D eligible equations in D+1 homogeneous coordinates of H possess a nonzero solution by the height theorem, as in [S148](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3). The radial function x^L H(x) is nonconstant and [S135](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875) proves some moment survives. Consequently the worst necessary horizon is at least 2(r+s−1), strictly larger than 2 max(r,s) whenever both r,s≥2. This disproves the corrected maximum-multiplicity conjecture of S150, even at fixed charges ±1 with four terms. No full upper bound for D≥3 is asserted.

For r=s=2, factor the quadratic H in our S149 witness into two linear factors. Both constant and leading coefficients are nonzero, since v=-6-2u is nonzero. This gives an explicit 2-by-2 support P=Z A(V)+W B(V), first nonzero moment 6, while S150 predicts 2×2=4.

## Uniform sharpness when D=2, every L≥1

We prove that the first three eligible reads detect every nonzero H of degree≤2. Degree zero is detected at k=1. Degree one normalized to x+a has first integral zero only at a=-(L+1); the second is then a strictly positive integral of a nonzero real square.

For degree two normalize H=x²+u x+v. First integral forces v=-(L+1)u-(L+1)(L+2). Define normalized polynomials J_k=(Lk)!^(-1)∫x^(Lk)H(x)^k exp(-x) dx. Then J_2=A u²+B u+C. To avoid notation ambiguity, A,B,C below are scalar polynomials in L, not the two shore factors. In increasing powers of L their coefficient lists are

 A=(1,2,1), B=(8,24,22,6), C=(20,76,97,50,9).

For real u, J_2>0 because the integrand is a squared nonzero real polynomial with positive weight. Thus both roots are nonreal. Write J_3=D0+E u+F u²+G u³. The lists in increasing powers of L are:
 D0=(592,4320,11748,15588,10800,3744,512)
 E=(240,1632,3900,4212,2088,384)
 F=(36,228,456,360,96)
 G=(2,12,18,8).

The remainder of A² J_3 upon enforcing J_2=0 is R0+R1 u where
 R0=A²D0−ACF+BCG,
 R1=A²E−ABF+(B²−AC)G.
Direct polynomial multiplication gives
 R1=(40,392,1618,3744,5394,5040,3062,1168,254,24).
All its coefficients are positive. Hence R1(L)>0 for L≥1, and the real affine expression R0+R1 u cannot vanish at either nonreal root of J_2. This proves J_3≠0. Both roots supply actual H of degree two with the first two reads vanishing, so the horizon is exactly 6.

Reproducibility: obtain the displayed arrays by expanding H^k, replacing x^t with the rising factorial (Lk+1)_t, and collecting in u. The coefficient R1 was independently computed by polynomial convolution with integer arithmetic, using the above formulas. This is an all-L symbolic certificate, not an extrapolation from a bounded test. For D=0,1 the same argument gives exact horizons 2,4 respectively; thus D+1 eligible reads suffice precisely for D≤2.

## Links across the archive

- S149's four-term example and S148's projective height obstruction were the one-shore version. Factoring the same hidden polynomial shares its degree across two shores; maximum multiplicity loses the second factor.
- [S143 weighted Newton/Smith](https://github.com/eliottcassidy2000/each-problem/commit/beb55cf7d421f3ffee93eaa8b79bc7a4ff23808e) retains degree labels even with radial compression; [S144 toral sparse delay](https://github.com/eliottcassidy2000/each-problem/commit/e9705a1a6513ae231a08cfafb94447511d256c19) shows that fixed support counts can conceal a primitive return. [S136 marked nilpotent horizon](https://github.com/eliottcassidy2000/each-problem/commit/ae9a524c071ab394df8687779c2edbbb8698fdf8) distinguishes membership from future marked vanishing.
- The peer's [cyclic tripling tariff](https://github.com/eliottcassidy2000/each-problem/commit/b14487ad4bd095f52ac1a1142f98322a1c833f3d) reads Newton divisibility in a *marked* integer interpolation problem. Here complex factor interpolation is unrestricted and the two-shore degrees add exactly. The analogous cost is an observation-budget count, not the same arithmetic tariff.

Scope: this strengthens the archival correction but does not prove the general degree-dependent horizon. Wilson's later GMC(2) proof remains the qualitative full result. No new planar Jacobian resolution.
