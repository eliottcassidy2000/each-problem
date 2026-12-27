# The near 2/9 fractional part is a cubic unit identity

Source: [S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866), noting τ³−6≈2/9. This coincidence has an exact algebraic explanation.

Let τ³=τ²+τ+1 and τ>1. Multiplication in Z[τ] with basis (1,τ,τ²) yields
```
τ⁻¹=τ²−τ−1,
τ⁻¹³=−47+9τ+9τ²=9τ³−56.
```
Thus τ³−56/9=τ⁻¹³/9≈0.0000403008981764, exactly positive. The binary/ternary-looking approximation is a norm-one unit relation, not an equality. Since τ is a unit of norm 1, N(9τ³−56)=1. Independently y=τ³ satisfies y³−7y²+5y−1=0: trace of cubed conjugates is 7, the second elementary symmetric coefficient is 5 from the reciprocal conjugate power trace, norm 1. At y=56/9 the homogenized numerator is −1.

A real consequence: the continued fraction of y begins [6;4,2,305,1,8,...], so 56/9 is a genuine unusually good convergent, not a fitted decimal. To certify the leading large partial quotient it suffices to bound y using its cubic and compare it against the consecutive semiconvergents (6;4,2,305) and (6;4,2,306). Equivalently the complete quotient after 56/9 is (25−4y)/(9y−56)=(1−4τ⁻¹³)/(9τ⁻¹³), hence τ¹³/9−4/9 lies in (305,306). This follows, for example, by rational bounds 1.83928675<τ<1.83928676 evaluated in the defining cubic.

Finite unit search: repeatedly multiply the coefficient vector by (−1,−1,1), reduce τ³=1+τ+τ², and check equality of its last two coordinates. For 0≤k≤4096 only k=0,13 hit. This is a finite negative result, not an all-order Thue-equation classification.

Correction to the source: Φ3(x)=6 at (−1+sqrt21)/2, but x³=6 at cube root 6; these two equations coincide only at τ for the common value τ³, not at the individual roots. The same type of warning appears in the peer's mixed 3-adic ring: an exact unit with a small real embedding is richer than a scalar approximate equality. The 13th power relation does not imply a Hamilton obstruction or Fermat prime theorem.