# A finite-order complex pair at the bridge triple collision

Use the [triple-collision scaling formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798316433349569). This note supplies a specific nonreal-zero witness in the limiting entire family, rather than assuming its zeros move off axis. With the notation there, take τ=70a₀²/κ<0. Along q=q₀+τ/k² the bridge polynomials have a conjugate nonreal pair for all sufficiently large k, at displacement O(k^−3) from the real center w_c(q). More precisely a pair of scaled zeros converges to a fixed nonreal conjugate pair of the limit, so their distance from the real axis has order k^−3. This gives neither a numerical smallest k nor the sharp threshold or sufficiency above q₀.

Put s=a₀t and z=−ρξ/a₀³. The limit apart from the constant A₀/a₀² is
`F_A(z) = (1/2πi) ∮ exp(t)/(t³+At−z) dt,`
where A=κτ/a₀²=70 and the contour encloses all three roots. At distinct roots this is precisely the exponential divided difference of the scaling formula; repeated roots follow by the contour. The change between z and ξ is nonzero and real. For large |z| take a circle of radius proportional to 1+|z|^(1/3), with the constant large enough that the denominator has magnitude at least R³/2. Thus F_A is entire of order at most 1/3.

Expand the resolvent first in z and then in A on a sufficiently large contour, or use the power-series inverse Laplace rule. For j≥0 the exact coefficient c_j=[z^j]F_A is
`c_j = Σ_(n≥0) (−A)^n binom(n+j,j)/(3j+2+2n)!.`
At A=70, the alternating tails from index 20 onward decrease in magnitude for j=0,1,2. Exact alternating brackets give c₀>21/1000, 0<c₁<123/10^6, c₂>178/10^8. Hence
`F_A'(0)^2−F_A(0)F_A''(0)=c₁²−2c₀c₂<0.`
A real entire function of order <1 with only real zeros has a genus-zero Hadamard product, and hence satisfies the nonnegative Laguerre inequality away from its zeros by the sum of inverse squares. Here F_A(0)>0, so some zero is nonreal. Local uniform convergence of the peer scaling then supplies the pair by Hurwitz. Even without that factorization, the strictly negative inequality transfers by convergence of derivatives and already proves eventual nonreal-rootedness along this explicit q_k. Strictness also makes the same sign persist for A in a neighborhood of 70.

## Exact replay of the sign witness

```javascript
const C=70n, J=20, fac=[1n];for(let j=1;j<=70;j++)fac.push(BigInt(j)*fac.at(-1));function bin(n,j){let z=1n;for(let i=1;i<=n;i++)z=z*BigInt(j+i)/BigInt(i);return z;}
function partial(n,j){const D=fac[3*n+2+2*j];let s=0n;for(let i=0;i<=j;i++)s+=bin(n,i)*(-C)**BigInt(i)*(D/fac[3*n+2+2*i]);return [s,D];}
const [a0,d0]=partial(0,J+1),[a1,d1]=partial(1,J),[l1,f1]=partial(1,J+1),[a2,d2]=partial(2,J+1);
if(!(a0*1000n>21n*d0 && l1>0n && a1*1000000n<123n*d1 && a2*100000000n>178n*d2))throw Error('bracket');
if(!(123n*123n*1000n*100000000n<2n*21n*178n*1000000n**2n))throw Error('Laguerre test');
console.log('A=70: strict negative Laguerre expression');
```
