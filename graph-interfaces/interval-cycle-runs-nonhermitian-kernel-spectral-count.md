# Physical interval-cycle runs: scalar Bernoulli spectrum versus named non-Hermitian kernel

Start with the [positive interval OCF activity-2 representation](https://github.com/eliottcassidy2000/each-problem/commit/5c4304655cd57840461ae339cbeedb74fc738da0). Its independent physical block occupations are X_i with probabilities w_i, X_0=0. The marked cycle-start indicators I_i=(1-X_{i-1})X_i have a_i=(1-w_{i-1})w_i. The following applies to arbitrary independent, possibly inhomogeneous block probabilities, including probabilities fixed to zero or one by conditioning on named occupations.

## Exact marked correlation kernel

For k block sites set
```
K_ij = product_{t=i}^j a_t  if i<=j,
       1                    if i=j+1,
       0                    if i>j+1.
```
Then P(I_i=1 for every i in S)=det K[S]. Indeed, consecutive-site components of S give an upper block-triangular submatrix. An isolated site contributes a_i. In any component of length >=2 its first row is a_i times the second row, so the determinant is zero, exactly as adjacent run starts are incompatible. Inclusion-exclusion recovers every named pattern. This is an explicit instance of [Borodin, Diaconis and Fulman, On adding a list of numbers (and other one-dependent determinantal processes)](https://arxiv.org/abs/0904.3740), who prove the general one-dependent determinantal representation.

If three successive a_i are strictly positive, **no Hermitian correlation kernel can give these marked probabilities**. The adjacent pair minor would be zero, forcing |K_ij|^2=a_i a_j; since the first and third indicators are independent, their off-diagonal element must be zero. The three-by-three determinant would then equal -a_i a_{i+1} a_{i+2}<0 instead of zero. Thus the marked process is determinantal but not Hermitian determinantal. The independent physical carrier survives; it is not an independent spectral carrier on named cycle starts.

## The scalar count is exactly Poisson-binomial

Let J be the real symmetric tridiagonal (k+1)-by-(k+1) weighted path adjacency matrix, zero diagonal and edge i weight sqrt(a_i). Expanding its determinant by matchings gives
```
det(xI-J) = sum_{M matching} (-1)^|M| product_{i in M} a_i x^(k+1-2|M|).
```
Conjugating by alternating signs negates J, so the nonzero eigenvalues occur in opposite pairs +/-lambda_j. The count generating function consequently factors as
```
E s^(sum I_i) = det(I+(s-1)K)
              = product_j [1+lambda_j^2(s-1)].
```
Here lambda_j^2<=1: otherwise the generating function would have a positive real zero, impossible for a nonzero polynomial with nonnegative coefficients. Hence the count has precisely the law of a sum of independent Bernoulli variables with parameters lambda_j^2. This is a scalar equality, not a sitewise independent factorization. It recovers the real-rootedness inherited from the archive and makes the spectral parameters explicit.

For any sequence of inhomogeneous chains, if the variance V=sum lambda_j^2(1-lambda_j^2) tends to infinity, the scalar count satisfies a uniform lattice local limit theorem
```
sup_n | sqrt(V) P(R=n) - (2pi)^(-1/2) exp(-(n-ER)^2/(2V)) | -> 0.
```
Proof: the characteristic function of the centered independent sum at t/sqrt(V) converges to exp(-t^2/2) because the bounded summands' total third absolute moment is at most V. On [-pi,pi], the modulus of the original characteristic function is bounded by exp(-2V sin^2(t/2)); Fourier inversion after rescaling gives an integrable Gaussian majorant on [-pi sqrt(V),pi sqrt(V)]. Dominated convergence in the inversion integral gives the uniform statement. This extends the homogeneous CLT to arbitrary inhomogeneous or conditionally fixed block arrays, provided variance diverges.

## Positive tilt can reverse named dependence

Even real-rootedness at all common activities does not ensure marked negative dependence. For exactly three sites, the full shifted marked polynomial is
```
P(s1,s2,s3)=1+a1 t1+a2 t2+a3 t3+a1 a3 t1 t3,  ti=si-1.
(P_1 P_3 - P P_13) = -a1 a2 a3 (s2-1).
```
Under a common positive tilt s>1 of the cycle count, covariance between I_1 and I_3 equals -s^2*(P_1 P_3-P P_13)/P^2 >0 if all a_i>0. At s=1 they are independent. Thus the scalar count remains real-rooted under common tilt but named correlations change qualitatively immediately. Nor is the marked polynomial real stable: its Rayleigh difference is negative at real s2>1.

The distinction is an explicit instance of the archive's [marked component ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S190.md): a scalar exact observer is not a complete named carrier. It also connects to the digit-carry examples of Borodin-Diaconis-Fulman without identifying tournament cycles with actual arithmetic carries. No statement here applies to arbitrary tournament OCF measures.
