# S252: exact microcanonical entropy and Gaussian fluctuations of the golden tournament stem

Archive [S252 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/SYNTHESIS.md), [golden geometry proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/golden/PROOF.md). Pass 158, actual index5307. The archived canonical stem T_n has consecutive forward edges and all longer arcs backward. Its directed cycles are exactly consecutive intervals; we retain the entire number-of-packed-odd-cycles distribution rather than just the Fibonacci or tribonacci evaluation.

## Exact coefficient formula

Write Z_n(x)=Σ_k c_(n,k)x^k, counting unlabelled collections of vertex-disjoint odd cycles on the literal labelled stem (no isomorphism quotient). The archive gives

    Σ_(n>=0) Z_n(x) z^n=(1−z²)/(1−z−z²−(x−1)z³)
                         =1/(1−z−x z³/(1−z²)).

This is also the tiling decomposition into unbooked singleton positions and booked odd intervals of length >=3, each weighted x. Expanding by k booked intervals yields

    [x^k] Σ_n Z_n(x) z^n = z^(3k)/( (1−z)^(k+1) (1−z²)^k ).

Thus c_(n,0)=1 and for k>=1

    c_(n,k)=Σ_(0<=j<=(n−3k)/2) C(j+k−1,k−1) C(n−2k−2j,k).

This retains exact cycle-packing multiplicity. In particular maximum possible packing floor(n/3) is literal: take consecutive disjoint triangles.

## Pressure, mean and variance at every positive fugacity

For real x>0 define λ>1 by

    x=(λ−1)^2(λ+1).

This is a strictly increasing bijection between λ>1 and x>0. The simple dominant pole of the rational generating function is z=1/λ. Its residue gives

    Z_n(x)=K(x) λ(x)^n (1+O(θ^n)),
    K(x)=(λ+1)/(3λ+1),

uniformly on compact positive x intervals, for some θ<1. The proof of the pole gap below also supplies analytic perturbations about x and their derivatives. The prefactor follows by substituting ρ=1/λ into −(1−ρ²)/(ρ D'(ρ))=(1+ρ)/(3+ρ), with denominator D=1−z−z²−(x−1)z³.

Under the probability law assigning a packing with k cycles weight x^k/Z_n(x), put K_n=k, μ=x d(log λ)/dx and ν=x dμ/dx. Direct differentiation gives the exact formulas

    μ=(λ²−1)/(λ(3λ+1)),
    ν=(λ²−1)(λ²+6λ+1)/(λ²(3λ+1)^3)>0.

Thus E K_n=μ n+O(1), Var K_n=ν n+O(1), by one and two logarithmic derivatives of Z_n. μ rises strictly from 0 to 1/3, matching the physical packing cap. At x=1, λ=φ and μ=1/(3φ+1)=.17082039325..., ν=.04105244940...; at x=2, λ is the tribonacci root, μ=.19877654471..., ν=.03922412433.... At x=3 the binary growth λ=2 gives μ=3/14 and ν=51/1372; the factor 17 in ν is the literal λ²+6λ+1 at this point, not an inference concerning Fermat primality. The x=2 weighted partition function equals H(T_n) by the inherited odd-cycle identity, but we do not identify individual weighted packings with individual Hamiltonian paths unless a separate bijection is supplied.

## Exact microcanonical asymptotic, not just a mean

For k/n in any fixed compact interval of (0,1/3), choose x=x(k/n)>0 uniquely from μ(x)=k/n. Uniformly in that interval,

    c_(n,k) =
      K(x) λ(x)^n x^(−k) / sqrt(2π n ν(x)) · (1+O(n^−1/2)).

In particular the exponential entropy per vertex is log λ−(k/n)log x, at a specified density, and the subexponential prefactor retains its curvature. At each fixed x>0 the full weighted packing distribution satisfies both a central limit theorem and a local limit theorem:

    (K_n−μn)/sqrt(nν) -> N(0,1),
    P(K_n=k)= exp(−(k−μn)^2/(2nν))/sqrt(2π nν)+O_x(1/n),

with the local additive error uniform over integer k.

### Self-contained pole gap and Fourier proof

Use the positive tile expression 1/(1−z−x z³/(1−z²)). For |z|<=ρ=1/λ, the absolute value of the tile sum z+x e^(it) z³/(1−z²) is at most ρ+xρ³/(1−ρ²)=1. Equality for a zero of the denominator requires every summand to align positively. The singleton term forces z=ρ real positive, then the cycle term forces e^(it)=1. Strict inequality holds for |z|<ρ. Hence t≠0 modulo2π has no pole on or inside radius ρ, and t=0 has precisely one simple pole on the circle (the derivative of the positive tile sum is nonzero). Uniformity away from t=0 on compact x intervals follows by continuity/compactness of zeros; one can enlarge radius by a fixed factor albeit staying below1. Near zero the implicit-function theorem supplies one simple analytic pole and an analytic prefactor K(x e^(it)); all other poles remain uniformly farther out. Cauchy's coefficient bound after subtracting this pole proves the claimed exponential remainder, uniformly on a small complex parameter neighborhood. The same argument allows derivatives by Cauchy estimates.

Coefficient inversion is

    x^k c_(n,k)=(1/2π)∫_(−π)^π Z_n(x e^(it)) e^(−ikt) dt.

The central characteristic factor is

    log λ(x e^(it))−log λ(x) = i μ t − ν t²/2 + O(t³).

The prefactor changes by O(|t|). For fixed compact x range, ν has a strictly positive minimum. For small |t| the real part is at most −c t²; contributions outside |t|<=n^(-2/5) are exponentially small after factoring λ(x)^n (using also the uniform pole gap away from zero). Within that window change variables t=u/sqrt(nν). The cubic error is bounded in the integrated Gaussian by C n |t|³ exp(−c n t²), giving O(n^-1) absolute integral error; the prefactor difference has the same bound. At the tilted choice μ=k/n the linear phase cancels, leaving the Gaussian integral 1/sqrt(2π nν). This proves the uniform relative O(n^-1/2) microcanonical result, since K,ν stay bounded away from zero on the compact interval.

For fixed x do the same integral retaining exp(−i(k−μn)t), of absolute value one, which makes the additive Gaussian error uniform in k. Division by Z_n(x) gives the local limit estimate, and the characteristic function expansion at t=O(n^-1/2) gives the CLT by the continuity theorem. This is not a finite extrapolation of recurrence coefficients.

## Exact replay

```js
const max=100,fac=[1n];
for(let n=1;n<=max;n++)fac.push(fac.at(-1)*BigInt(n));
const C=(n,k)=>k<0||k>n?0n:fac[n]/fac[k]/fac[n-k];
let dp=[[1n]],checks=0;
for(let n=1;n<=max;n++){
 let z=dp[n-1].slice();
 for(let l=3;l<=n;l+=2)for(let k=0;k<dp[n-l].length;k++)
   z[k+1]=(z[k+1]??0n)+dp[n-l][k];
 dp.push(z);
 for(let k=0;k<=Math.floor(n/3);k++){
  let v=k===0?1n:0n;
  for(let j=0;k>0&&3*k+2*j<=n;j++)v+=C(j+k-1,k-1)*C(n-2*k-2*j,k);
  if(z[k]!==v)throw Error("coefficient");checks++;
 }
}
console.log(checks); //1750
```

1,750 exact coefficient controls through n100. The limit statements are analytically proved, not inferred from those controls.

## Structural roots

S252's golden A4 triangle overlap and H17 example now carry a full distribution parameter; S251's bounded packing induction distinguishes the tractable interval conflict graph from arbitrary reentry; S249 connected diagram recurrences separate weight choices from labelled moments. Parmenides's blocked Euler seam and weighted determinant work provides a different condition of positive closure multiplicities; the simple interval packings here admit a scalar renewal pressure without losing the exact marked count. The answer is a theorem on this canonical stem only, not a proof of general tournament path-count Gaussianity or of the five-core covering conjecture.
