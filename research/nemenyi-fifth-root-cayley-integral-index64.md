# Fifth-root Cayley lattice: exact index 64

Source [S90x](https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba); [archived output](https://github.com/eliottcassidy2000/math/blob/0283b396f19398a22523ce9a042749d2840a74ba/05-knowledge/results/jones_five_s90x.out) ends with a NameError rather than verifying all proposed identifications. The fifth-root calculations have an exact arithmetic completion.

Let p odd prime, ζ=e^(2πi/p), Q=(1+ζ)/(1−ζ) and y=1/Q=(1−ζ)/(1+ζ). Then Q=i cot(π/p); conjugates are i cot(jπ/p). The identity ((1−y)/(1+y))^p=1 gives monic polynomial
g_p(y)=y^{p−1}+binom(p,3)y^{p−3}+...+binom(p,p−2)y²+p.
More explicitly the coefficient of y^{j−1} is binom(p,j) for every odd j from 1 to p. All nonleading coefficients divisible by p, constant p, so Eisenstein: g_p is irreducible and y is an algebraic integer, uniformizer at p. This also follows from 1−ζ having norm p and 1+ζ being a unit (Φ_p(−1)=1). Thus y has field norm p, Q norm 1/p.

For conjugates y_i, y_i−y_j=−2(ζ_i−ζ_j)/((1+ζ_i)(1+ζ_j)). Multiplying squares gives disc(g_p)=2^{(p−1)(p−2)} disc(Φ_p) since ∏(1+ζ_i)=1. The cyclotomic discriminant has absolute value p^{p−2}, from Φ'_p(ζ_i)=p ζ_i^{p−1}/(ζ_i−1), and its sign is (−1)^((p−1)/2). Consequently the *literal integer lattice index* [Z[ζ]:Z[y]]=2^{(p−1)(p−2)/2}. Both orders are full rank because irreducibility; ratio of discriminants gives the exact index. This statement needs no identification of Z[ζ] with the full ring of integers.

For p=5, g_5=y⁴+10y²+5; the index is exactly 2⁶=64. For p=3 the index is 2; p=7 index 2¹⁵. The fifth-root cotangents have squared values 1±2/√5, hence their positive magnitude ratio is φ³ (using φ=(1+√5)/2). They are not simply φ or its reciprocal. The quantum dimension 2cos(π/5)=φ is another exact read, but not the cotangent itself; the usual level-three SU(2) label set contains four labels, not the five asserted in the archived commentary. The index-64 echo is a new algebraic lattice theorem, not a bijection to the 64 tournament tilings or a Jones invariant classification.
