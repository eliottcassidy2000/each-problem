# Split and wild cyclic quintic norm-ratio completions: exact local classification

2026-12-30. Completes all local places in the two-nonreciprocal-shift cyclic quintic tangent-generator gate. Use [the exact Tate 5-isogeny torsor identification](https://github.com/eliottcassidy2000/each-problem/commit/79fafa0f53c11e2181408eb09fe48e6555c190b9), [the inert all-unit theorem](https://github.com/eliottcassidy2000/each-problem/commit/c2747b9918e93c59a5a5b3c562772d8d11174b23), and [the tame ramified Hensel gate](https://github.com/eliottcassidy2000/each-problem/commit/4c941d63beed06872ac688f2deeb7030e02a9570). Normalize shifts to 1,2; shift 1,-2 negates the target. The target r is nonzero rational (so not either irrational critical value). The global rational point remains open.

## Split places

At a completely split place the five points need no twisting. For every nonzero r in the local field F, the moduli curve
    x² - (1+(1-r)y+r y²)x + y=0
has a smooth rational boundary point (0,0), with x partial −1 there. Take nonzero sufficiently small y, solve x by Hensel (or the real implicit function theorem). Then x,y avoid 0,1 and each other: the equation shows x=0 implies y=0, y=0 implies x=0 or1, and x=y implies r x²(1−x)=0. The other forbidden coincidences are excluded by choosing x,y near zero. These are actual interior points and give five distinct coordinates over F after a Möbius change avoiding infinity. Thus EVERY nonzero local target is attained at completely split finite primes, and the real place also poses no restriction (cyclic quintic is totally real). This is more than the earlier split valuation-support statement.

## Wild prime p=5: exact unit congruence r≡18 mod25

Let L/Q5 be any ramified cyclic quintic extension (necessarily totally and wildly ramified). Then the norm-ratio exists over Q5 if and only if
    r ≡ 18 (mod 25)
after shift normalization. The prior unit proof already rejects v_5(r)!=0. We now use the explicit Tate elliptic curve with rational P of order five,
    E_r: Y²+(1-r)XY−rY=X³−rX²,
and phi:E_r→E'_r the quotient by <P>. The desired cyclic character chi is a ramified class in H¹(Q5,C5); the local generator equation is equivalent to its membership in the actual connecting-map image. For local fields as over Q, a rational moduli point splits the descended conic because the five-label divisor has odd degree; if chi is ramified or unramified nonzero, none of the five boundary points can be rational. We can therefore use the local isogeny ratio to compute actual solubility, not just a Selmer dimension upper bound.

For clarity the invariants of the source and the **normalized Vélu quotient** (before minimization) are
    Δ = r⁵(r²−11r−1),
    c4 = r⁴−12r³+14r²+12r+1,
    Δ' = r(r²−11r−1)⁵,
    c4' = r⁴+228r³+494r²−228r+1,
    c6' = −r⁶+522r⁵+10005r⁴+10005r²−522r−1.
These can be checked without a database: complete the square and translate x by b2/12, b2=1−6r+r², obtaining short coefficients A=−c4/48,B=−c6/864 (denominators units at 5). Kernel x-coordinates in the short model are b2/12 and b2/12+r, each twice. Apply normalized Vélu's short formulas
    A'=A−5 sum_(Q∈kerphi,Q!=O)(3x_Q²+A),
    B'=B−7 sum_(Q∈kerphi,Q!=O)(5x_Q³+3Ax_Q+2B).
Substitute and expand to get the displayed quotient invariants. Normalized Vélu preserves the chosen invariant differentials before changing to minimal models.

If r!=3 mod5, Δ and Δ' are units: both models good and minimal. If r=3+5h,
    r²−11r−1=25(h²−h−1).
This has valuation 2 unless h=3 mod5, when it has valuation exactly 3 (for h=3+5k the residual factor is 5(1+5k+5k²)). Thus there are exactly two possible bad unit cases. Source c4 has valuation exactly one at every r=3 mod5 (it is -5 mod25). In the h!=3 case source discriminant valuation2, quotient valuation10, so both models minimal and additive. In the h=3 case r=18+25k: source has valuation3 and is minimal; normalized quotient has discriminant valuation15, c4' divisible by 5⁵ and c6' divisible by 5⁹. The latter claims follow by substituting r=18+25k in the displayed polynomials: all coefficients of c4' are divisible by 5⁵ with constant valuation exactly5, and all coefficients of c6' are divisible by5⁹. Therefore the short quotient model scales down by one factor of 5 (divide A' by5⁴, B' by5⁶) to a minimal model with discriminant valuation3. Both models are additive, and c4' of the new model has valuation1.

## Local index and actual character membership

Use the local isogeny index formula (equivalently comparison of invariant Haar measures on the two compact groups):
    |E'_r(Q5)/phi E_r(Q5)| / |E_r(Q5)[phi]|
      = (c(E'_r)/c(E_r)) · |phi* omega'_min / omega_min|_5^-1.
Here c is the component-group Tamagawa number. The prime-to-five equality of component factors at the additive cases follows from the elliptic Tate-algorithm component sizes (at most four for additive reduction) and the dual composition [5]; the induced component-group maps are inverse up to this invertible scalar. Good cases both have c=1. The kernel has size five.

For both of the minimal normalized quotient cases the differential factor is a unit. In the scaled-down quotient case its valuation is exactly one: old coordinates X=25 X_new, Y=125 Y_new give old differential=5^-1 new differential, and normalized Vélu pulled back the old differential with factor one. Thus the local image sizes are
    25 when r≡18 mod25,
     5 for every other 5-adic unit r.

By local class field theory H¹(Q5,C5) has order 25 (the quotient Q5*/Q5*^5 has order 25). The unramified subgroup has order5. The inert all-unit theorem proves it lies inside the connecting-map image for EVERY unit r: every nontrivial unramified quintic character is soluble, and the trivial character is tautologically so. Therefore in the size-five case the image is exactly the unramified subgroup and excludes every ramified character; in the size-25 case the image is the entire group, hence includes every ramified character. This proves the exact wild residue gate, with all higher digits allowed, for every ramified cyclic quintic field, independent of its unramified twist.

The local index comparison is the standard Cassels isogeny formula; see [Bhargava–Klagsbrun–Lemke Oliver–Shnidman, local Selmer ratios](https://lemkeoliver.github.io/papers/19-3IsogenySelmer.pdf) §10.2 and [Dokchitser–Dokchitser, local invariants of isogenous elliptic curves](https://arxiv.org/abs/1208.5519) for the reduction/differential context. No genus-one Hasse principle is used; the only descent input is the actual local extension class and the index identifies its entire allowed subgroup.

## Complete resulting local gate
- Split finite primes and the real place: all nonzero local targets.
- Inert unramified primes: all local units, only those.
- Tame totally ramified primes: exactly the four (possibly repeated) unit residue classes (1+zeta^m)^-5 from the Kummer leading term, all higher digits.
- Wild totally ramified 5: exactly r=18 mod25.

For a rational target, these are a finite verification: factor numerator/denominator and the field discriminant, and check the listed exceptional places. If they all pass, the rational global character lies in the explicit 5-isogeny Selmer group; whether it lies in the Mordell–Weil connecting image remains a global arithmetic question. No unconditional PR decision for all cubic hypersurfaces is asserted.
