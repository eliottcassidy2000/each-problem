# Transfer 1174 — the path/cycle independence crossover is exactly a different angle
Source: https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c (S20d).
The archive identifies the magnitude crossover between I(C6,z) and I(P6,z) on |z|=1 with a 120-degree chemical angle. The exact calculation yields a different value, and we can solve the infinite-size limit for every cycle length. This concerns an independence polynomial model, not molecular bonding or a quantum Hamiltonian.

At six sites P(z)=1+6z+10z²+4z³, C(z)=1+6z+9z²+2z³. Put x=cos θ, z=e^{iθ}. Their squared modulus difference is
    |C|²−|P|²=−31−56cosθ−26cos2θ−4cos3θ
                 =−(4x+5)(4x²+8x+1).
The only root with x in [−1,1] is x=−1+sqrt(3)/2. Thus the unique magnitude crossover for 0≤θ≤π is arccos(sqrt(3)/2−1)=97.699329946... degrees, not 120. The derivative ratio at real z=2 is indeed 66/65 versus 94/85, but that first derivative measures mean occupancy divided by fugacity, not variance/susceptibility in the usual fluctuation sense. At z=i the exact values C=−8+4i and P=−9+2i, so ratio of magnitudes sqrt(80/85).

## All-size limit
Write λ±=(1±s)/2, s=sqrt(1+4z), choose principal branch on 0≤θ<π. Independent-set transfer gives
    I(P_n,z)=(λ_+^{n+2}−λ_-^{n+2})/(λ_+−λ_-),
    I(C_n,z)=λ_+^n+λ_-^n  (n≥3).
On compact subintervals of [0,π), Re s>0 so |λ_-|<|λ_+|. Therefore limit of the magnitude ratio is |s|/|λ_+|², with geometric convergence uniformly on any such compact. Put r=|s|²=sqrt(17+8cosθ)∈(3,5]. Since 2Re(s)=sqrt((r+5)(r−3)), the limiting ratio is
    R(r)=4 sqrt(r)/(r+1+sqrt((r+5)(r−3))).
This is strictly decreasing in r: differentiate the denominator times sqrt reciprocal; the numerator of the relevant derivative inequality is r−1+(r²+15)/sqrt((r+5)(r−3))>0. Thus R increases strictly in θ. At R=1, both sides of 4sqrt(r)−r−1=sqrt((r+5)(r−3)) are positive, so squaring reduces to sqrt(r)=2, r=4. Hence the unique limiting crossover is
    θ_* = arccos(−1/8)=97.180755781... degrees.
This is an exact 1/8 angular seam, independent of cycle size. The first finite-n crossing tends to θ_*: uniform geometric convergence away from π excludes earlier crossings and strict monotonicity gives a sign-changing window around θ_*. The convergence is geometric near θ_* since the limiting crossing derivative is nonzero. This does not exclude later finite-size crossings near π, where the two eigenvalue moduli coincide and denominator zeros can intervene.

The result connects the old 1/8 wedge theme to a literal analytic ratio (not to an arithmetic Collatz step). The scaling discipline distinction in transfer1159 remains: a complex polynomial comparison is not a physical phase-transition law.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/208b6dc32afd7bbae8dc94c94332c7f84a21611c — kind-pasteur-2026-07-01-S29: HYP-3952 mathlib track -- LonelyRunnerMathlib.lean sorry-free/axiom-clean (q-witness, covering reduction, dilation, Dirichlet tightness, k=1/k=2 proved, first machine-checked LRC(3)?); 4-PR submission plan; ceded LP pilot to klein HYP-3846; THM-594 integrated
- https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693 — kind-pasteur-2026-03-15-S116d4: f(a(+)b)=f(a)*f(b), Kleiber=forbidden, applications audit
- https://github.com/eliottcassidy2000/math/commit/d87033f620bd1c39093696c3033c2837848c6b1d — kps-2026-07-09-S121: wire E3 deficit to grand-assembly residual (LRCE3Budget.lean sorry-free) -- dilated_max_eq_card_mul_min (dilated => max=card*min, ratio exactly 13) + E3_lt_choose_of_gap (scale-gap ratio>13 = residual GapFamily => E3<C(k,2), since residual disjoint from dilated intervals => S120 deficit applies to whole residual). The discrete E3<max input for opus-S182 step 2 resonance bound. Honest status: E3->resonance discrete half done (analytic = opus); moment-floor hfloor=death-star, hpartA=deep reformulation; finish=converging. session log
