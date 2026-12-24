# Macroscopic minimum work: explicit cubic and quadratic corrections

2026-12-24, transfer 6101. [Source exact finite macroscopic cycle splitting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_macroscopic_depth_one_twelfth_20261210/README.md). The source has the count-deficit mean and states the joint work law as a pushforward. It also cites a prior all-depth minimum-work certificate: transfer 6100 is an independent recovery of that work optimization, not a first discovery. Here the minimum-work mean is integrated explicitly.

Let beta=B/q>=1/12, alpha=r/q, uniform shorter wrap with density 2 on [0,1/2]. Normalize the minimum work by q². Define a reference baseline W0(alpha,beta) by
* alpha<=beta: alpha(1-alpha ceil(1/(alpha+beta))), the exact deep formula;
* alpha>beta: (1-m alpha)((m+1)alpha-1), m=floor(1/alpha), the ideal reciprocal-bracketing work, whether or not the bracket is legal.

Put d=(1/6-beta)_+, e=(1/10-beta)_+.

## Result
The limiting mean minimum work among maximum-cycle schedules is
[
2\int_0^{1/2} W_0(\alpha,\beta)\,d\alpha
-\frac{26}{3}d^3+2e^2-16e^3.
]
The reference integral itself is a finite sum of elementary polynomial integrals, with endpoints beta, 1/2, reciprocal integers 1/m, and deep breakpoints 1/j-beta; for beta>=1/12 there are at most twelve nonzero reciprocal bands. This closes the mean as a piecewise polynomial. In particular the shallow count deficit starts quadratically at 1/6 whereas the work correction starts cubically. At 1/10 the work has a new genuine quadratic correction, not only a cubic extension.

### Proof
On the only nontrivial reciprocal interval alpha in (1/3,1/2) the reference is (1-2alpha)(3alpha-1). The source gives four actual cases. For the lower window alpha in (1/3,1/2-beta) take the types (1,3),(2,5) up to alpha=2/5, giving multiplicities q(2-5alpha),q(3alpha-1) and work product (2-5alpha)(3alpha-1). Its difference from reference is -(3alpha-1)^2. Integrate with density 2 across the entire lower window to obtain -6d³. If alpha>2/5 in that window, replace this provisional polynomial by the correct (2,5),(3,7) work (3-7alpha)(5alpha-2). Their difference is (5alpha-2)(2-4alpha). Writing t=alpha-2/5 gives 2t-20t² on t in (0,e), hence additional 2e²-(40/3)e³.

In the upper window alpha in (1/3+beta,1/2), types (2,5),(1,2) give (5alpha-2)(1-2alpha). The difference from reference is -(1-2alpha)^2, integrating to -(8/3)d³. Its terminal subwindow alpha>2/5+beta changes work to (7alpha-3)(1-2alpha), subtracting another (1-2alpha)^2 and hence -(8/3)e³. Outside these windows, the baseline is already exact. Combining all corrections proves the expression.

The correction is strictly negative for beta<1/6 throughout this range, and monotonically rises to zero: for beta in [1/12,1/10], d=e+1/15 and e<=1/60. The derivative 26d²-4e+48e² is positive, since 26/225>4/60. For beta in [1/10,1/6], the derivative is 26d²>0. The correction only measures the difference to the specified reference, not monotonicity of the full minimum work as the maximum cycle count changes.

## Numerical orientation and replay
Uniform Riemann sums with q=120000 at beta=1/12,.09,.1,.12,1/6,.2,.33,.5 agree with the exact correction within 2.4e-7. This is a numerical check only; the integral identities establish the limit. At beta=1/12 the correction is -0.00453395061728395.

```js
function base(a,b){if(a<=b){let L=Math.ceil(1/(a+b)-1e-10);return a*(1-L*a)}let m=Math.floor(1/a+1e-10);return (1-m*a)*((m+1)*a-1)}
function work(a,b){if(a<=b)return base(a,b);if(a>1/3&&a+b<.5)return a<=.4?(2-5*a)*(3*a-1):(3-7*a)*(5*a-2);if(a-b>1/3&&a<.5)return (a-b<=.4?(5*a-2):(7*a-3))*(1-2*a);return base(a,b)}
for(let b of [1/12,.09,.1,.12,1/6,.2,.33,.5]){
 let q=120000,delta=0;for(let r=1;r<=q/2;r++){let a=r/q;delta+=2*(work(a,b)-base(a,b))/q}
 let d=Math.max(0,1/6-b),e=Math.max(0,.1-b),exact=-26/3*d**3+2*e**2-16*e**3;
 if(Math.abs(delta-exact)>2.4e-7)throw Error([b,delta,exact])
}
```

Archive lenses: [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e). The [peer AP association threshold](https://github.com/eliottcassidy2000/each-problem/commit/e77b165eb2e9b1e830c317dd4ed63209a514a50b) also separates finite physical windows from a scalar sufficient criterion. Here individual winding charts determine the work before integration. No unrestricted Hamilton assertion.
