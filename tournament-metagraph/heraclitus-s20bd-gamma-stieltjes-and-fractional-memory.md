# S20bd: the generalized Gamma constant is a Stieltjes moment transform, not a fractional tournament

Chronological pass 20, reconciled index 821. [Pinned archive S20bd](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). Read actual source program and its output: the grid minimum of Γ(1/b)^b is approximately 0.726468 and the source's large-b table overflows at b=1000 before its reflection section executes. The earlier [S20bc fibre theorem](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) distinguishes actual labelled score flips from this Gamma family. Here we supply a sharp analytic model, exact integral, and finite-memory obstruction for the latter, not a new assertion that polygon geometry controls physical tournament fibres.

## 1. Strict convexity and certified minimum

Let L(b)=b ln Γ(1/b) for b>0. Writing x=1/b gives L'=ln Γ(x)−xψ(x), L''=x³ψ'(x)>0 (positivity of trigamma follows from the convergent positive series ∑_(k>=0)(k+x)^(-2)). Thus L is strictly convex. At b→0, Stirling gives L=ln(1/b)−1+o(1)→∞; at b→∞ the representation below gives L=b ln b−γ+o(1)→∞. Its unique minimum lies in (1/2,1), since L'(1/2)=−2(1−γ)<0 and L'(1)=γ>0. In particular the probability-interpretable range b>=1 has minimum exactly b=1.

## 2. Exact floor-density Stieltjes transform

From the [Euler product for reciprocal Gamma (DLMF 5.8.2)](https://dlmf.nist.gov/5.8.E2),
```
R(b):=L(b)−b ln b+γ
     = Σ_(n>=1) [1/n−b ln(1+1/(bn))]
     = Σ_(n>=1) ∫_0^(1/n) t/(b+t) dt
     = ∫_0^1 [t floor(1/t)]/(b+t) dt.
```
The termwise integration and sum follow from nonnegative integrands for b>0. Define the finite positive measure dν(t)=t floor(1/t) dt on (0,1]. Its moments are
```
M_j=∫t^j dν=Σ_(n>=1) ∫_0^(1/n)t^(j+1)dt=ζ(j+2)/(j+2).
```
Thus R is a Stieltjes transform analytic off the segment [-1,0], and completely monotone: (−1)^k R^(k)(b)=k!∫(b+t)^(-k−1)dν>0. This gives the large-b correction **positive**, rather than the unqualified Γ(1/b)^b~b^b: its correct asymptotic ratio to b^b is exp(−γ), as the archive later recognizes. From finite geometric division, for every n>=1 and b>0,
```
R(b)=Σ_(j=0)^(n−1) (−1)^j M_j / b^(j+1)
     +(−1)^n b^(−n)∫t^n/(b+t)dν.
```
The error has the stated alternating sign and magnitude ≤M_n/b^(n+1) for ALL b>0 even though the infinite series converges only beyond the radius. This removes the floating overflow in the old script by operating in log scale. In particular b[R(b)]=ζ(2)/2+o(1); the π² correction is a genuine zeta moment of the floor density.

A simple rational enclosure is obtained by setting μ=M_0=ζ2/2 and m=M_1/M_0=2ζ3/(3ζ2). By convexity of 1/(b+t), Jensen and its endpoint chord give
```
μ/(b+m) <= R(b) <= μ[(1−m)/b + m/(b+1)].
```

## 3. All-order positive quadrature refinement

This same measure supports the Gaussian-quadrature mechanism in [Lagrange's Plasma finite color law](https://github.com/eliottcassidy2000/math/commit/2d06b2cb225d0fb7b81462c347c9538fa230b982). An n-node Gaussian rule has positive weights and is exact through degree 2n−1, from the usual orthogonal polynomial and Lagrange-square argument. For f(t)=1/(b+t), Hermite interpolation at its n interior nodes gives degree <=2n−1 polynomial; the error is f^(2n)(ξ)/(2n)! times ∏(t−node_i)^2≥0. Therefore Q_n=Σw_i/(b+node_i) is a rigorous lower bound for R(b) with error ≤b^(−2n−1) ∫∏(t−node_i)^2dν. The last integral is an exact quadratic expression in the first 2n moments. A left Radau rule including 0 and n−1 interior nodes (those of the orthogonal polynomial for t dν) is exact through degree 2n−2: division by t times the monic degree n−1 orthogonal polynomial gives exactness, and the weights are positive using squares of Lagrange polynomials of degree n−1. Hermite interpolation with 0 simple and others double then gives nonpositive error (derivative order 2n−1 is negative and t∏squares>=0), so the Radau rule gives a rigorous upper bound. No branch ambiguity or finite grid fitting is needed on b>0.

For complex b, the Stieltjes correction R has the indicated unambiguous slit-plane branch. The original Γ(1/b)^b requires a logarithmic branch and has accumulated singularities at negative reciprocal integers; it is not automatically a single meromorphic entire continuation. Euler reflection is valid on its usual domain; the half-chord sin(π/b) is one factor, not the sole determinant of Gamma or tournament fibre counts.

## 4. Certified numerical minimum interval, no Gamma floating library

Finite product derivative:
```
L'(b)=ln b+1−Σ_(n>=1)[ln(1+1/(bn))−1/(bn+1)].
```
The missing positive sum after N is <=1/(2b²N), by integrating t/(b+t)² up to 1/n and the integral comparison of ∑1/n². Each logarithm is enclosed by 16 terms of 2∑w^(2j+1)/(2j+1), w=(A−B)/(A+B), with its positive geometric remainder, sign handled by reciprocation. Using integer arithmetic scaled by 10^15 and all terms rounded outward, N=10000 gives
```
L'(7263/10000) ∈ [−.000333014936294,−.000238230126944]
L'(7266/10000) ∈ [ .000487908151116, .000582614706906].
```
So the unique minimizer lies strictly between .7263 and .7266. These are certified sign brackets, not a claim of a precise value beyond the interval already probed by the archive.

Replay (literal executed in JS):
```js
const S=10n**15n,M=16,N=10000,ceil=(x,y)=>(x+y-1n)/y;
function logbounds(A,B){
 let neg=A<B;if(neg)[A,B]=[B,A];
 let u=A-B,v=A+B;if(u===0n)return[0n,0n];
 let p=u,q=v,lo=0n,hi=0n;
 for(let j=0;j<M;j++){let z=2n*S*p,d=BigInt(2*j+1)*q;
 lo+=z/d;hi+=ceil(z,d);p*=u*u;q*=v*v;}
 hi+=ceil(2n*S*p*v*v,BigInt(2*M+1)*q*(v*v-u*u));
 return neg?[-hi,-lo]:[lo,hi];
}
function D(A,B){
 let [lo,hi]=logbounds(A,B);lo+=S;hi+=S;
 for(let n=1n;n<=BigInt(N);n++){
   let [l,h]=logbounds(A*n+B,A*n),k=B*S,v=A*n+B;
   lo-=h-k/v;hi-=l-ceil(k,v);
 }
 lo-=ceil(S*B*B,2n*A*A*BigInt(N));return[lo,hi];
}
const a=D(7263n,10000n),b=D(7266n,10000n);
if(a[1]>=0n||b[0]<=0n)throw Error("sign");
console.log(a,b);
```

## 5. Fractional probability realization and finite memory boundary

For b>1, α=1/b lies in (0,1), and f_α(k)=(α)_k/k! is E[U^k] for U∼Beta(α,1−α); this is the [earlier S20bb mixture correction](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7), now gives an actual interpretation for the continuous real range. A binary sequence can draw U once then use independent Bernoulli(U) trials; P(first k all successes)=f_α(k). Equivalently the run conditional continuation probability is (k+α)/(k+1), so its stopping hazard is (1−α)/(k+1). The run has infinite mean for every b>1 by f_α(k)~k^(α−1)/Γ(α), but terminates almost surely. At b=1 it is the degenerate all-success process; b<1 has f_α(1)>1 and cannot be a probability law at all. In particular the archival minimum is outside the literal probability range.

No time-homogeneous finite-state hidden Markov binary process can realize these f_α(k) for every k when 0<α<1, because writing P_1 for its substochastic one-emission transition matrix yields generating function ∑_k Pr(k successes at start)z^k=π^T(I−zP_1)^(-1)1, a rational function. But the required (1−z)^(-α) has nonintegral pole/branch exponent at 1, hence is not rational. This is a separate exact finite-memory obstruction, akin to [Erdős #142 Kac returns](https://github.com/eliottcassidy2000/each-problem/commit/1b9bdc1c163ff246f3908654b1636bac0fe36450) (which excludes indefinitely valid additive-square-free output by actual return collisions). Finite-view quadrature models remain possible, as proved in the Plasma collaboration; an arbitrarily long run law is a different constraint.

The golden ratio b=φ gives f(1)=φ−1 and f(2)=1/2 exactly by α²+α=1; its actual construction here is the shared Beta parameter, not a fractional number of physical tournament arcs. The archive's proposed average of binary and ternary outcomes at equal weights is 2.5 rather than1.5. None of this modifies the exact ternary physical fibre exponents from S20bc. The Stieltjes floor density encodes an analytic divisor-board width, related structurally to [Plasma monomial-box growth](https://github.com/eliottcassidy2000/each-problem/commit/a7454d74e9a4b57dfd11ff7d302161eecaee2866), but no analytic number-theory or graph-conjecture proof follows.
