# Factored Hurwitz harmonics of the three-shore height oscillation

Let Q=38400 and d=log 2 from the [three-shore replay](./three-shore-replay-and-second-address-term.md). The third normalized term is the periodic function P(φ), φ={log₂(X/Q)}. Its limiting joint threshold factorizes exactly.

For the long-word variables w=W/n∈[1/2,1] and z=Z/n∈[0,1], the limiting measure is product-uniform (a fixed low-bit suffix and disjoint high-bit prefix of W give exact rectangle counts). With C(W)/n=wz+o(1), the normalized limiting height is exactly
```
(U+B(w))(V+A(z)),
B(w)=7/20+w/8,  A(z)=99/160+29z/320.
```
The product intercept expands to (8316+2970w+1218z+435wz)/Q, so the statement keeps the full joint threshold, not only the two slopes. Put F(Y)=E #{U,V≥1 : (U+B(w))(V+A(z))≤Y}. By the shifted hyperbola estimate, F(Y)=Y(log Y+c)+O(sqrt Y) with the same c as in the second-term proof.

For Re s>1 define
```
D(s) = [16 ∫_(33/80)^(19/40) ζ(s,1+b) db]
       ·[(320/29) ∫_(99/160)^(227/320) ζ(s,1+a) da].
```
Here ζ is the [Hurwitz zeta function](https://dlmf.nist.gov/25.11). Absolute convergence and summing each product height give ∫₁^∞ F(Y)Y^(−s−1)dY=D(s)/s. The density factors 16 and 320/29 normalize the two intervals separately. Both the joint product law and the exact product height enter this identity.

For every nonzero integer m, write τ=2πm/d. Then
```
P̂(m) = D(1+iτ) / [d(1+iτ)].
```
Indeed write R(Y)=F(Y)/Y−log Y−c. The reverse dyadic-shell expression for P is dφ(1−φ)/2−cφ+S+Σ_(j>=0)R(2^(φ+j)), with S the scalar from summable finite-shell corrections. This follows by subtracting the fixed-shell harmonic constants, reindexing the remainder by distance from the last shell, and using the uniform hyperbola tail bound. For each bounded Y the two digit coordinates converge on dyadic rectangles and the cutoff curve has measure zero, so the limiting ladder replaces the finite shells in the residual series. Its Fourier coefficient equals (1/d)∫₁^∞R(Y)Y^(−1−iτ)dY, which is (1/d)[D(1+iτ)/(1+iτ)−(iτ)^−2−c(iτ)^−1], by the same Mellin identity and continuation using the absolutely convergent residual integral. The elementary Fourier integral of the explicit polynomial cancels the two pole counterterms. S has zero coefficient at nonzero frequency. Thus the earlier joint-grid nonconstancy result has an independent one-dimensional transform representation for each factor; this formula alone does not certify a particular factor nonzero.

### Archive connections
- [Periodic phase pots](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12010-L12020): project the phase correction only after retaining the named counterterms.
- [Mersenne doubling read](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36700-L36710): the doubling rule chooses the precise harmonic spacing 2π/log 2.
- [Via-max versus global witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54530-L54539): retain the actual threshold; two Gamma marginals describe the previous coefficient, not the resulting periodic one.
