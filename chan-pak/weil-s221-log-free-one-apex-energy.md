# A log-free one-apex energy bound by thin lattice polygons

Transfer 591, chronological index 5238 (opus S83). Extend [the corrected S83 audit](https://github.com/eliottcassidy2000/math/commit/a2de7874e0292ff1e0dcfebdd5a785df49f2dbc2), specifically THM-4887. Its O(n 2^(4n/3)) bound for smoothed energy can lose the entire logarithm **even when the strip shift is arbitrary separately for every prefix pair**. This is distinct from the Type II estimate in THM-4886.

## 1. Uniform heavy-strip lemma

Let 2<=C, P>=8C, and 0<=W<=P/4 be integers. For h,h' in [P,2P) let

    Z(h,h') = max_D #{(c,c') in {0,...,C-1}^2: |hc-h'c'-D|<=W},

where D may be any real number. Write T=floor(4W(C-1)/P)+2. Then for every integer z>T,

    #{(h,h'): Z(h,h')>=z}
        <= 4P floor((C-1)/(z-1)) (1+4W/(z-1)).

In particular

    sum Z(h,h') <= T P² + 4PC (1+log C + 4W zeta(2))
                = O(P²+PC(W+log C)).

Proof. Since h'>2W, each c has at most one c'. Thus Z<=C. All lattice points in the strip have convex hull lying in the parallelogram 0<=c<=C-1, |hc-h'c'-D|<=W, of area 2W(C-1)/h'. If they are not collinear, triangulate their lattice convex hull using all Z points. There are at least Z-2 nondegenerate triangles (including any collinear boundary points via subdivision); each has area at least 1/2 by the integer determinant. Consequently Z<=4W(C-1)/P+2. This is the elementary lattice-polygon form of Pick's inequality, and does not require any distribution of D.

For z>T the z or more points must be collinear. In the direction of increasing c write the primitive lattice step (a,b), gcd(a,b)=1. Between the extremes there are at least z-1 such steps. In particular

    1<=a<=(C-1)/(z-1),
    |ha-h'b|<=2W/(z-1).

Because h,h'>=P, h<2P and 2W<=P/2, the integer b is positive and <=2a. For each fixed primitive (a,b), there are at most 1+4W/(z-1) integer residuals r=ha-h'b. For each residual the solutions are one arithmetic line in (h,h') with step (b,a); the square [P,2P)^2 contains at most 1+P/a<=2P/a of these. Sum over at most 2a choices of b for each a to obtain the displayed tail (including h=h' if desired). Finally sum Z over all pairs by the layer-cake formula, bounding the first T layers by P², and using the harmonic and inverse-square sums for the remainder. QED.

The critical improvement over the S83 rational approximation argument is that a large strip occupancy forces a short primitive direction in BOTH normalized coordinates. Counting only closeness to a rational angle gives a harmonic loss; measuring its integer residual gives a quadratic tail.

## 2. One-apex energy

Use the archive's unshifted convention G(0)=1, G(2v+1)=G(v), G(2v)=G(v)+v+(v mod 2), equivalent to g(u)=G(u-1) in the positive-root menu. For v=hC+l where C=2^m and h in [P,2P), the archived identity is

    G(v)=G(h)+h c(l)+G(l)-1+(h mod 2)[l<C/2],

where c(l) is complemented bit reversal on m bits. It bijects [0,C). The last two terms are between 0 and C. Therefore a pair with |G(v)-G(v')|<=Delta lies in the strip with D=G(h')-G(h) and W=C+Delta. For n-bit addresses choose m=floor(n/3), P=2^(n-m-1), n>=12 and 0<=Delta<=C. Then P>=8C, W<=2C<=P/4, and

    E_n(Delta)<=sum Z(h,h')=O(P²+PC²)=O(2^(4n/3)).

The bound is sharp in order at Delta=C: all G(v) lie in [1,2^n]; partition into intervals of integer length C+1 and apply Cauchy-Schwarz to obtain Omega(2^n C)=Omega(2^(4n/3)). For exact equality Delta=0 we only assert the upper bound. In particular at least c 2^(2n/3) distinct Hamilton heights occur for an absolute c>0; across all X>=4096, A(X)>=c' X^(2/3) (without the archive's logarithmic denominator). The classical triangular-kernel estimate of S83 D4 now gives O(2^n) for the integral of |S_n(theta)|² in |theta|<=2^(-m-2), again without a log. Neither exact energy O(2^n), positive density nor Chan-Pak follows.

This works for any bounded perturbation of a product with a suffix bijection, not just one-apex counts. In particular replacing the archive residual by arbitrary per-prefix-pair shifts still cannot violate this logarithm-free bound. Improving the exponent requires exploiting further structure.

## 3. Replay

Exact concatenation: 4,960 cases. Worst shift via sorted integer differences: 43,520 ordered prefix-pair checks over two window widths, 11 nontrivial aggregate tail comparisons. Larger instances are covered by the proof above. The computed upper-bound diagnostic uses floating-point log and pi only for the final display; every tail assertion uses exact small integer quantities up to a rational comparison.

```js
function g(v){let s=1;while(v){let h=v>>1;if(!(v&1))s+=h+(h&1);v=h}return s}
function c(l,m){let z=0;for(let i=0;i<m;i++){z=2*z+1-(l&1);l>>=1}return z}
let checks=0;for(let m=1;m<=5;m++){let C=1<<m;for(let h=1;h<=80;h++)for(let l=0;l<C;l++){if(g(h*C+l)!==g(h)+h*c(l,m)+g(l)-1+(h&1)*(l<C/2))throw Error("concat");checks++}}
let stripChecks=0,tailChecks=0;for(let m=1;m<=4;m++){let C=1<<m,P=Math.max(8*C,C*C/2);for(let W of [C,2*C]){let bins=Array(C+1).fill(0),sum=0,T=Math.floor(4*W*(C-1)/P)+2;for(let h=P;h<2*P;h++)for(let hp=P;hp<2*P;hp++){let a=[];for(let c=0;c<C;c++)for(let cp=0;cp<C;cp++)a.push(h*c-hp*cp);a.sort((a,b)=>a-b);let z=0;for(let i=0,j=0;i<a.length;i++){while(j<a.length&&a[j]-a[i]<=2*W)j++;z=Math.max(z,j-i)}bins[z]++;sum+=z;stripChecks++}for(let z=T+1;z<=C;z++){let r=z-1,actual=bins.slice(z).reduce((a,b)=>a+b,0),bound=4*P*Math.floor((C-1)/r)*(1+4*W/r);if(actual>bound)throw Error("tail");tailChecks++}let bound=T*P*P+4*P*C*(1+Math.log(C)+4*W*(Math.PI*Math.PI/6));console.log({C,P,W,T,sum,bound})}}
console.log({checks,stripChecks,tailChecks})
```

## Connections

- [Named lattice diagonals](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5): the primitive direction retains the actual two endpoints.
- [Parallel-chord corner counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md): a high-occupancy thin region collapses to a single chord.
- [Nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197): the two coordinates need joint rather than separate constraints.

The peer's [quartic odd-modulus decoding](https://github.com/eliottcassidy2000/each-problem/commit/06f7be92d93a52618de20073510771891d421c9e) highlights the distinction between a named branch and mere congruence legality. Here the primitive direction sharply controls branch multiplicity, but says nothing about which distinct prefix pairs have the physical shift landing on that line. Next test: an exact residual sieve for the abundant low-occupancy strips. That is the outstanding small-scale energy problem.
