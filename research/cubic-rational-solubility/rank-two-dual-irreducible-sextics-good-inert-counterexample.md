# A smooth rank-two gate with two irreducible sextics and a good inert obstruction

30 December 2026. Combines the [rank-two exceptional triangle](https://github.com/eliottcassidy2000/each-problem/commit/02dcf2afe773b7f89e9bf4812e56639738f7f61b) with the [two-sextic factor compiler](https://github.com/eliottcassidy2000/each-problem/commit/df17520bd94abf0a4ff5b545eb99c8d7715c55d0). The obstruction is at an odd inert prime with a full-spark residual rank-two B, not a scalar valuation obstruction or a zero reduction of B. We do not assert realizability as the unsigned cofactor of an actual transitive Singer chart.

Take K=Q(θ), θ³+2θ²−9θ−2=0, with discriminant 62², cyclic cubic. Both 5 and 7 are inert, as is checked by testing all residues. Define the Q-linear map in this basis by
```
B(1)=0,   B(θ)=2+2θ+4θ²,   B(θ²)=4+2θ+θ²,
λ=−27/2=N(−3/θ).
```
The scalar needed for N(Bz)=λN(z) is a global norm, not merely a local norm-unit. The two nonzero columns are independent, so rank is two. Modulo 5, using σ(z)=z⁵ on F125, the displayed map is exactly I+σ−2σ² (evaluate at 1,θ,θ²). In the three split embedding coordinates all nine entries of this circulant are nonzero, and all complementary minors have magnitude 3 up to sign. Thus the rank-two full-spark guard holds at 5 and in characteristic zero.

Also modulo 5 the [exceptional member identity](https://github.com/eliottcassidy2000/each-problem/commit/02dcf2afe773b7f89e9bf4812e56639738f7f61b) gives
```
−2 [N(Bz)−λN(z)] = N((I−2σ−2σ²)z).
```
The map inside this norm is 3I−2Tr. It is invertible over F5 (eigenvalues 2 on the constants and 3 on the trace-zero subspace). No nonzero z in F125 therefore solves the reduction. Scale any Q5 projective point to a unit of K at this inert place and reduce, contradiction.

## Two irreducible sextics and a smooth genus-one gate

Use w=t(2+3θ)+(−22+3θ²) as the trace-zero binary line, and put f(w)=N(w)−N(Bw)/λ. Let # denote the cubic adjugate. The native polar sextic f(w#) and cyclic-projection sextic −4s₂(w)³−27 f(w)² have the following ascending coefficient lists mod 7:
```
polar       2,4,3,2,6,6,6
projection  4,0,5,5,5,4,6.
```
For reproduction reduce products by θ³=2+9θ−2θ², use Tr(1,θ,θ²)=(3,−2,22), s₂(u)=(Tr(u)²−Tr(u²))/2, u#=u²−Tr(u)u+s₂(u), and N(u)=u·u#. Interpolation at t=0,…,6 suffices. For the polar polynomial the remainders of t^(7²)−t and t^(7³)−t have ascending lists (1,3,2,2,6) and (5,5,5,5,1); for the projection polynomial they are (3,2,1,6,6,2) and (6,0,0,2,5,1). All four gcds with the respective sextic are constant; the two remainders at 7⁶ are zero. Both polynomials are irreducible over F7 and hence over Q, with nonzero leading coefficient. The projection sextic is squarefree and implies the plane cubic is smooth: any affine singularity in the trace-zero projection would give a multiple discriminant root, and the leading term rules out such a root at infinity. The external kernel point 1 is not on the cubic.

Thus rank two, odd inert full-spark reduction, and even an explicit scalar norm witness coexist with smoothness, irreducibility of both sextics, and a local obstruction at the very same full-spark residue place. It separates deterioration of the norm ratio from failure of a scalar norm or zero-map test. Arithmetically valid abstract gate only: the physical cofactor chart is the missing guard.

Archive lenses: [quadratic boundary tilt](https://github.com/eliottcassidy2000/math/commit/5a7868ccfe7b1331b23d23c2551b6427c553a886) keeps the actual local boundary; [common residual cancellation](https://github.com/eliottcassidy2000/math/commit/08836a65ba777e55d5f52a18513974cb89139adc) separates a leading scalar from its surviving residual; [binary-form discriminants](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723) distinguish exact factor type from the coefficient count.
