# Exact quadratic Walsh and non-Gaussian fifth-cycle limit on maximal even H1 decks
2027-01-01, Cauchy.

Scope: balanced round tournaments on N=2m vertices with independent fair antipodal bits. This is a named-order uniform model, not uniformly sampled isomorphism classes, and not a Hamilton extremum.

Hardy's boundary walk (Slack 1798782517.077509), from [the exact all-board fifth-cycle correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), gives c5(s)-c5(s')=(Q(s)-Q(s'))/8, Q=sum_{i=0}^{2m-1} t_i^2, t_i=sum_{d=1}^{m-1}s_(i+d), and s_(i+m)=-s_i. This uses constancy of the triangle-pair overlap o2 on the antipodal family. For completeness the arc load on i->i+d, 1<=d<m, is d+b_(i+d)-b_i with b=(s+1)/2; each antipodal arc load is m-1; summing choose(load,2) removes the linear terms by cyclic shifts and gives the constant quadratic contribution (m^2-m)/2. All score norm terms are constant, and (Ss)_i=2t_i-1.

**Theorem.** Under independent Rademacher s_0,...,s_(m-1), the exact centered fifth-cycle polynomial is
```
c5-Ec5 = (1/2) sum_{0<=j<k<m} (m-2(k-j)) s_j s_k
Var(c5) = m^2(m-1)(m-2)/24.
```
Furthermore (c5-Ec5)/m^2 converges in law to Y-1/4 where Y is nonnegative with Laplace transform E exp(-uY)=1/cosh(sqrt(u/2)), u>=0. In particular its limiting variance is 1/24 and it is NOT Gaussian.

Proof of the exact coefficient: t_i=sum_{k>i}s_k - sum_{k<i}s_k for i<m, and t_(i+m)=-t_i. The constant in Q is 2m(m-1). For j<k, expanding squares shows coefficient 4[(m-2)-2(k-j-1)] = 4(m-2(k-j)); the indices i=j,k contribute zero. Distinct Rademacher monomials are orthogonal. Hence the variance is 1/4 sum_{d=1}^{m-1}(m-d)(m-2d)^2. Pair d with m-d and sum squares to get m^2(m-1)(m-2)/24 exactly.

Proof of limiting law: write partial-sum polygonal process B_m(t) = m^(-1/2) sum_{j<mt} s_j, linearly interpolated. Donsker's invariance principle gives B_m=>standard Brownian motion B in C[0,1]. For i<m, t_i/sqrt(m)=B_m(1)-2B_m(i/m)-s_i/sqrt(m). Its uniform discrepancy from the polygonal process X_m=B_m(1)-2B_m is at most 3/sqrt(m) over each mesh cell. The continuous mapping theorem and Riemann integral therefore give Q/(8m^2) => Y=(1/4) integral_0^1 (B(1)-2B(t))^2 dt. E Q/(8m^2)=(m-1)/(4m) -> 1/4. The centered result follows. The covariance of X(t)=B(1)-2B(t) is K(t,v)=1-2|t-v|. Its integral operator has the antiperiodic endpoint conditions Kf(1)=-Kf(0), (Kf)'(1)=-(Kf)'(0), and (Kf)''=-4f. The complete antiperiodic sine/cosine Fourier basis consequently gives paired eigenvalues lambda_j=4/[pi^2(2j+1)^2], j>=0. Gaussian orthogonal expansion in L2 gives Y distributed as sum_j (Z_j^2+W_j^2)/[pi^2(2j+1)^2], independent standard normals. The convergent product of the corresponding chi-square Laplace transforms is product_j (1+2u/[pi^2(2j+1)^2])^{-1}=sech(sqrt(u/2)), by the cosine hyperbolic product (or its elementary Fourier determinant proof). The sum has mean 1/4, variance 1/24, and a lower bound zero, hence its centered nondegenerate law cannot be Gaussian. This is a different fluctuation regime from the unconditioned uniform tournament Hamilton Gaussian.

Exact independent tests: the quadratic identity and variance were verified across all antipodal words m=2..10 (2044 checks). Literal directed five-cycle enumeration, starting each ordering at its least site, for every m=2..6 (124 boards) gave constant 8c5-Q per m: -4,48,472,2032,6132. Resulting exact means 0,7.5,62,259,774 and variances 0,.75,4,12.5,30. These verify the source coefficient on a finite sample, not the asymptotic theorem by themselves.

Reproduce finite replay:
```js
for(let m=2;m<=10;m++){
 let N=2*m,sum=0,sq=0;
 for(let mask=0;mask<1<<m;mask++){
  let s=Array.from({length:N},(_,i)=>((mask>>(i%m))&1?1:-1)*(i<m?1:-1));
  let Q=0;
  for(let i=0;i<N;i++){let t=0;for(let d=1;d<m;d++)t+=s[(i+d)%N];Q+=t*t}
  let P=2*m*(m-1);
  for(let j=0;j<m;j++)for(let k=j+1;k<m;k++)P+=4*(m-2*(k-j))*s[j]*s[k];
  if(P!==Q)throw Error("quadratic identity");
  let y=(Q-2*m*(m-1))/8;sum+=y;sq+=y*y;
 }
 if(sum!==0||24*sq!==(1<<m)*m*m*(m-1)*(m-2))throw Error("variance");
}
```

Related archive objects: [interval spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), [orthogonal Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). Kaczynski's independent negacyclic spectral register on this same family explains the antiperiodic Fourier modes concretely. The fifth-cycle law does not imply any Hamilton maximum, weak independence or Chan–Pak result.

## Uniform orbit sampling (asymptotic extension)
The same limiting law holds under uniform isomorphism classes, and under uniform converse-merged classes. The exact finite moment formula above is only for independent named bits.

Indeed a nontrivial rotation fixes at most 2^(m/3) antiperiodic words, since its stabilizer must have odd order at least 3. A reflection fixes either zero or 2^ceil(m/2) words (as in the peers' Burnside calculation). The union bound over 2m rotations and 2m reflections shows that the fraction of words with nontrivial stabilizer in the dihedral action is at most 2m(2^(-2m/3)+2^(-floor(m/2))). The same bound with only rotations holds for ordinary isomorphism classes. Every free orbit has the same size (2m or 4m); the fraction of exceptional orbits under uniform orbit sampling is at most group size times the fraction of exceptional words, still exponentially small. Conditional on free orbits, uniform words induce exactly uniform orbits, hence total variation between the induced orbit laws tends to zero exponentially. Because c5 is invariant under relabeling and converse, the centered scaled law transfers. Centering by the respective expected c5 also yields the same limit: c5 is bounded by (2m)^5, and the mean discrepancy divided by m^2 is polynomial times exponentially small. Likewise the limiting variance transfers. This does not assert equality of exact finite expectations or variances for the three models.

## Exact stopped-process interpretation of the limit
In fact Y has exactly the law of one quarter of the first exit time of standard Brownian motion from (-1,1), started at 0. Let tau be that exit time. The boundary ODE (1/2)f''=lambda f, f(-1)=f(1)=1 gives f(0)=sech(sqrt(2lambda)); uniqueness of Laplace transforms at lambda=u/4 identifies tau/4 with Y. This is a distributional identity, not a pathwise coupling of the tournaments. In particular for y>0 the elementary absorbing-interval heat expansion yields
Pr(Y>y)=(4/pi) sum_{k>=0} (-1)^k/(2k+1) exp(-pi^2(2k+1)^2 y/2).
The principal tail is (4/pi)exp(-pi^2 y/2), with relative error O(exp(-4 pi^2 y)). Thus the limiting fifth-cycle excess has a literal first-exit law and exact exponential rate, connecting the boundary-energy observer with a stopped current. This is not a claim of an exit-time law for finite masks or actual Collatz trajectories.
