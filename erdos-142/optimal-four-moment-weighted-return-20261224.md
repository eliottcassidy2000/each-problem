# Erdős 142: optimal four-moment return certificate and stronger actual finite witness

Follow the [actual extremizer Fejér bank](https://github.com/eliottcassidy2000/each-problem/commit/8012b09b64e837ac8b29cf9c5ef1d1557be30eb9) and the earlier Chebyshev return test. Let φ(t)=1−E(t)/(2W)∈[0,1]. Remove t=0 from the symmetric Fejér average and normalize the positive-shift weights w_t=2(1−t/(H+1))/H for 1≤t≤H. The resulting probability law ρ for x=φ(t) has moments m_j. In frequency space m_j=(⟨p_j,F_H⟩−1)/H for the j-step lazy law p_j. Requiring E(t)<b is the same as x>q=1−b/(2W).

## Optimal among all certificates using these first four moments
Let
```
V=[[m1,m2],[m2,m3]],  U=[[m2,m3],[m3,m4]].
```
If qV−U is not positive semidefinite, some p(x)=a+bx has ∫ x(q−x)p(x)^2 dρ<0. Thus there is an on-time shift of energy <b. This uses no pointwise signed-convolution positivity. If V is positive definite, the best threshold is q_4=λ_max(V^(-1/2) U V^(-1/2)). It is optimal from these moments alone in the model of positive probability laws on [0,1], as follows.

Under the tilted measure dν=x dρ, compress multiplication by x to span{1,x}. Its V-metric matrix is V^(-1)U. Its two eigenvalues z₁,z₂ are the roots of the monic orthogonal quadratic for ν. To see this, multiplication by x sends 1 to x, and the projection of x² differs by exactly the monic orthogonal quadratic. Both eigenvalues are positive and at most one, by the Rayleigh quotient, and distinct because x is not proportional to 1 in this space. The two-node quadrature at them recovers ν moments through degree three: divide each polynomial by the monic quadratic, then integrate the linear remainder. Its weights a_i are nonnegative, as is seen by integrating the squares of the linear Lagrange basis at the two nodes. Hence put weights a_i/z_i at z_i for ρ; these recover m₁,…,m₄. Put the residual weight at zero. It is nonnegative: evaluate the degree-four nonnegative polynomial [(x−z₁)(x−z₂)/(z₁z₂)]² under the original law and the proposed quadrature, which already agree on all moments including m₀ after the residual is added. The result is the residual weight. This constructs a compatible law supported in [0,q₄]; for q≥q₄ no test using only these moments can force a larger x without extra structure. This is not optimality among algorithms using the original AP-free set or extra Fourier information.

## Strict actual finite test
Use the exact upward-rounded frequency bank of the peer's 8-point maximum at N=18 with H=3,P=55. Its three lazy characteristic values are enclosed by
```
0.81473717787652568 < φ(1) < 0.81473717787652571
0.69357936902443795 < φ(2) < 0.69357936902443799
0.64116310609678727 < φ(3) < 0.64116310609678731.
```
Use the peer's rational π bracket, reduce each argument to [0,π], and use alternating cosine partial sums through degrees 40 and 42. Summing with weights 1/2,1/3,1/6 gives
```
-1.947·10^(−6) < ∫ x(811/1000−x)(x−668/1000)^2 dρ < -1.946·10^(−6).
```
Hence the same actual bank passes at q=.811, or b=.378W, instead of the previous certified b=.5W. It reduces that certified energy allowance by 24.4%. The degree-four Chebyshev test at q=.811 fails even using its exact Fejér sum (unnormalized margin between −2.67 and −2.66). The improvement uses the same first four frequency moments and fits its separating polynomial to this bank rather than uniformly on the full bad interval. Even this stricter b is still far above the target small relative-cover budget on the finite example. It neither supplies a growing-horizon bound nor determines a signed mean.

Archive comparisons: [fourth-moment LP](https://github.com/eliottcassidy2000/math/commit/8c588c25a946d2aeb02902ed18e93a80c4dd5e52), [sharp length-three obstruction](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70), and [literal free-gap window](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312) separate finite certificate degree, an extremal compatible law, and the physical shift window. Next actual-extremizer question: can the right quadrature node reach 1−ηδβ²/(8W) within a controlled growing moment order on good shells?
