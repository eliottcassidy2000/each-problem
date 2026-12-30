# Smooth obstructions to every marked quintic tangent-quartic parameter

Companion to [the converter](./quintic-tangent-quartic-triangle-balance.md) and [the support classification](./quintic-tangent-quartic-all-polar-supports.md). These examples are smooth cubic fourfolds already having rational points. They show that the *marked converter*, not rational solubility, can fail at every primitive parameter.

Let E/k be cyclic quintic, σ a generator, and F(z)=Tr_E/k(z² σ(z)) on the five-dimensional k-vector space E. It splits as Σ_i z_i² z_(i+1). Its five coordinate axes form a single degree-five point spanning P^4. The normalized polar board has one nonzero step, with entries 1/3. For any primitive α the determinant of M is the single term (1/3)^5/∏_i(α_i−α_(i+1)), nonzero. Thus no primitive α passes.

Smoothness follows from the partial derivatives 2z_i z_(i+1)+z_(i−1)²: a zero coordinate propagates around the cycle, and if all are nonzero multiplication gives 2^5=−1, impossible in characteristic zero. The fourfold F(z)−5u³ is smooth (u derivative forces u=0 at a putative singularity), contains the same marked orbit and has the obvious rational point z=u=1.

## Two-step local obstruction

Instead set F(z)=Tr_E/k(c z²σ^a(z)+d z²σ^b(z)), with c,d nonzero and a,b nonzero mod5, a≠±b. As in the support classification the only two determinant terms are the two constant-step permutations. The native condition is

    N(c)/N(α−σ^a α) + N(d)/N(α−σ^b α)=0,

up to common factor 3^−5; N denotes field norm. At a finite place v of k with unique extension w to E, w is σ-invariant. Since each σ^a generates the same cyclic group, the telescoping expression of α−σ^b α as a sum of translates of α−σ^a α gives w(α−σ^b α)≥w(α−σ^a α). Conversely the reverse inequality holds. Their norm valuations at v agree (the norm valuation at the unique prime equals residue degree times w). Hence if v(N(c))≠v(N(d)), the two terms have distinct valuations for every primitive α and cannot cancel. This applies at ramified places too.

For explicit smooth characteristic-zero coefficients take E=Q(ζ_11)^+, cyclic quintic, p=2 inert (the class of 2 mod 11 in the quotient by ±1 has order five), any generator σ, c=1,d=2,a=1,b=2. The polar orbit has degree five and full span; N(c)=1,N(d)=2^5 have different 2-adic valuations. The split cubic modulo2 is Σ z_i² z_(i+1), whose derivatives are z_(i−1)², so no simultaneous projective zero exists. Characteristic-zero smoothness follows by scaling any putative singular point over algebraic Q_2 to integral projective coordinates, then reducing. The fourfold F(z)−15u³ is smooth as well and has z=u=1 rational while its marked quintic orbit fails every primitive parameter.

## Scope

The actual transitive ordinary fifteen-node fourfold program is far more constrained. These examples only show that full-span quintic-point data alone do not assure a tangent-quartic parameter. They do not obstruct a different marked point or another geometric descent.
