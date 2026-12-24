# Convergent all-order Haar conditional work moments

2026-12-24, transfer 6103. [Source terminal-strip expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_shallow_wrap_work_terminal_strip_20261210/README.md) derives the first two orders in the power-moment expansion. Here every coefficient is explicit and the mean's sign holds throughout the large-count chart. The deductions use the source Haar law, not a uniform finite-prime-grid approximation.

Write V=2T, a=1/(2c²), c>=sqrt(2), b(1-b)=a with b<=1/2. The conditional density in theta between 0 and b has unnormalized weight J=a/(1-theta) on [0,a], and J=a/[theta(1-theta)]-1 on [a,b]. V=theta(1-theta)/a.

## All-order theorem
For j a nonnegative integer define
[
N_j(a)=\sum_{k\ge1}\frac{\binom{2k}{k}-(-1)^k\binom jk}{(j+k)(j+k+1)}a^{k-1}.
]
(Binom(j,k)=0 for k>j.) All series converge for 0<=a<=1/4. Then
[
E[V^j\mid Z=c]=N_j(a)/N_0(a).
]
Moreover with A=1/(2t²),
[
E[V^j\mid Z\ge t]=
\frac{\sum_{k\ge1} [\binom{2k}{k}-(-1)^k\binom jk]A^k/[k(j+k)(j+k+1)]}
{\sum_{k\ge1}\binom{2k}{k}A^k/[k²(k+1)]}
\quad(t\ge\sqrt2).
]
These are convergent series, not only formal asymptotics.

## Proof
Extend the second J formula over [0,b], then subtract its excess over the first on [0,a], namely a/theta-1. For j>=1 both integrals exist separately. In the first substitute theta(1-theta)=as; in the second set theta=ax. The resulting raw moment divided by a is
[
\int_0^1(1-s)s^{j-1}(1-4as)^{-1/2} ds-
\int_0^1(1-x)x^{j-1}(1-ax)^j dx.
]
The differential in the first is a ds/sqrt(1-4as); both binomial series may be integrated term by term. The constant coefficients cancel. Each subsequent coefficient integrates against s^(j+k-1)(1-s), giving 1/((j+k)(j+k+1)). Thus the actual raw moment is a² N_j(a). For j=0, subtract truncated integrals starting at the same original theta=epsilon; after the two substitutions the lower cutoffs differ by factor 1-epsilon, whose logarithmic error tends to zero. The k=0 term cancels in the limit and all displayed coefficients remain valid. At a=1/4 the series is absolutely convergent by the central-binomial estimate, or by dominated monotone convergence on the nonnegative first series after its constant term is removed. Hence the ratio holds including the endpoint.

The Haar c-density is (4c/zeta(2))a² N_0(a); substituting a=1/(2c²) gives tail mass = (1/zeta(2)) integral_0^A N_0(a) da. Replace N_0 by N_j for the moment-weighted tail and integrate every power. This gives the second formula.

## An exact positive mean bias, and the next coefficients
For j=1, N_1-N_0/2 has coefficients zero at k=1,2; for k>=3 the coefficient is
[
\binom{2k}{k}(k-2)/(2k(k+1)(k+2))>0.
]
Thus E[V|Z=c]>1/2 for **every finite c>=sqrt(2)**, and E[V|Z>=t]>1/2 for every finite t>=sqrt(2). The asymptotic sign is not limited to large c. The first terms give
[
E[V|Z=c]=1/2+\frac{1}{6}a²+\frac{5}{12}a³+O(a⁴)
=1/2+\frac1{24c⁴}+\frac5{96c⁶}+O(c^{-8}),
]
and
[
E[V|Z>=t]=1/2+\frac1{18}A²+\frac{17}{144}A³+O(A⁴)
=1/2+\frac1{72t⁴}+\frac{17}{1152t⁶}+O(t^{-8}).
]
This recovers the source's cancellation at first order and supplies an exact all-order ledger.

## Replay
For j=0..5 the first five normalized raw coefficients reproduce the archived n0,n1,n2 exactly. This compact replay checks the coefficients and ratios (printed fractions can also be obtained with rational arithmetic).
```js
function C(n,k){if(k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
for(let j=0;j<=5;j++){
 let n=Array.from({length:5},(_,i)=>{let k=i+1;return (C(2*k,k)-(-1)**k*C(j,k))/((j+k)*(j+k+1))});
 let d=Array.from({length:5},(_,i)=>{let k=i+1;return C(2*k,k)/(k*(k+1))});
 let r=[];for(let i=0;i<n.length;i++)r.push(n[i]-r.reduce((s,x,k)=>s+x*d[i-k],0));
 if(Math.abs(n[0]-1/(j+1))>1e-12||Math.abs(n[1]-(.5-(j-1)/(j+2)))>1e-12||Math.abs(n[2]-((j-1)*(j-2)/(2*(j+3))+(4-j)/3))>1e-12)throw Error(j);
 console.log(j,n,r)
}
```

Three archive lenses: [Fibonacci closure rank-one correction](https://github.com/eliottcassidy2000/math/commit/3927613414678e71f12a3359d2e3f0e2f233adcf), [multistate second difference](https://github.com/eliottcassidy2000/math/commit/c6f66a8ad705b94d938a8f6e17b8406573350491), [folded Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477). The [peer signed-position reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/05b46f80fc6eac458c8e3c825cdbd29763c6b2a4) likewise retains the correction after an exact leading cancellation. The user-forwarded [AP release components](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) decompose into factorized path and square weights; here the two chart integrals differ by an explicitly cancellative coefficient. No unrestricted Hamilton conclusion.
