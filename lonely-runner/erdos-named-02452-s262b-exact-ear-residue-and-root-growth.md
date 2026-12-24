# S262b — the far-ear residue law and quantitative zero-free disk growth

[Archived S262b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43497) defines the exact ear payload A_t; the nearest-root radius is a proposed stability currency. Extend S262's [certified two-point Pareto split](https://github.com/eliottcassidy2000/each-problem/commit/2772d0a5ead49ebdf32726eb4b999fc95c8bd5b6) to actual additional integer speeds.

## Exact residue-dependent operator (all fixed cores)

Let E contain zero, use seven sectors, N(t)=number of absent sectors. Write q_j=P(N=j) and G(z)=sum q_j z^j. For an added positive integer speed a define A_j(a)=P(N=j and new speed falls in a currently absent sector). Then
```
G_(E+a)(z)=G_E(z)+(1−z) Σ_{j>=1} A_j(a) z^(j−1).
```
Divide the circle into the exact open cells I=(u,v) of the core. On I there is a fixed absent set M of size j. Let F_M(x)=integral_0^x [1_{floor(7{s}) in M}−j/7] ds, periodically continued. Exact integral on I yields
```
A_j(a)=j q_j/7 + (1/a) Σ_{I of size j} (F_M(a v)−F_M(a u)).
```
Thus the complete PGF is **exactly** T G + C_r(z)/a, T G=G+(1−z)G'/7, r=a mod D, where D is any common denominator for core cut locations. This is not a mere asymptotic expansion. In particular at multiples of D the far-ear limit is attained exactly. No independence assumption on the actual speed. The bounded residue correction is the missing named ear register.

The oscillation of F_M is at most j(7−j)/49: its entire positive derivative mass on one period is j/7*(1−j/7). Consequently, on |z|=R>=1,
```
|G_(E+a)−TG| ≤ ((1+R)R^5/(49a)) Σ_I |M_I|(7−|M_I|).
```
This keeps every location-dependent interval until the final worst-case bound.

## Root theorem for the ideal ear, any positive degree d<=6

If G has no roots in |z|<rho with rho>=1, then T G also has no roots there. Indeed at nonroot z with |z|<rho write w_i=1/(z−ζ_i), where ζ_i are the roots. Their values lie in the convex disk characterized by |z−1/w|>=rho: equivalently (rho²−|z|²)|w|²+2 Re(z w)<=1 (include w=0). If TG(z)=0 then their mean equals −7/[d(1−z)]. The corresponding ζ_eff=z+d(1−z)/7 lies strictly inside rho (because d<7 and |z|<rho, |1|<=rho), contradiction. At z=1 the claim follows from positive normalization. The same half-plane argument works at |z|=rho away from original roots; when rho>1 and nearest roots are simple, TG is nonzero there as well, since (1−ζ)G'(ζ)≠0. Thus strict growth in that case. Repeated nearest roots can remain, so strictness cannot be asserted without multiplicity data. This is an ideal independent-ear theorem; finite actual ears require the explicit correction above.

## Exact finite speed thresholds

For the AP, the two high-radius competitors from S262, compute T G exactly with coefficient numerator Q_j=(7−j)q_j^num+(j+1)q_(j+1)^num over 7D. Use exact Schur recursion to verify the limit PGF has roots outside the target radius. The three limit-root brackets are respectively (1.58678,1.58679], (1.78308,1.78309], (1.78311,1.78312]. Certify a lower bound L for |TG(R e^{iθ})| by expanding square modulus as a degree-six polynomial in cosθ and applying exact Bernstein subdivisions on [-1,1]. Then Rouché bounds the original actual ear using the above error.

```json
[
  {
    "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "cells": 126,
    "tot": 880,
    "q": [
      6393816,
      4554264,
      2948088,
      1887600,
      1256112,
      566280,
      51480
    ],
    "r": 1.49,
    "lowerModulus": "9999/100000",
    "cert": {
      "ok": true,
      "count": 15,
      "max": 5
    },
    "threshold": 3285
  },
  {
    "x": [
      0,
      1,
      3,
      5,
      7,
      9,
      11,
      13
    ],
    "cells": 287,
    "tot": 2302,
    "q": [
      4859624,
      5085136,
      4057696,
      2338400,
      956424,
      332640,
      27720
    ],
    "r": 1.56,
    "lowerModulus": "5180/100000",
    "cert": {
      "ok": true,
      "count": 7,
      "max": 3
    },
    "threshold": 21451
  },
  {
    "x": [
      0,
      2,
      4,
      6,
      7,
      8,
      10,
      12
    ],
    "cells": 210,
    "tot": 1552,
    "q": [
      5285280,
      5657652,
      3460743,
      1863576,
      999999,
      360360,
      30030
    ],
    "r": 1.56,
    "lowerModulus": "4713/100000",
    "cert": {
      "ok": true,
      "count": 9,
      "max": 3
    },
    "threshold": 15896
  }
]
```

In particular AP plus **every** a>=3285 clears radius1.49, strictly above the old AP radius1.48859; the hybrid plus every a>=15896 clears1.56, strictly above its old1.55621, and the odd-spread core plus every a>=21451 clears1.56. These are conservative uniform thresholds, not claims of minimum cutoffs. The bound is integer-computed as floor((1+R)R^5 Σj(7−j)/(49L))+1. This overturns any general suggestion that sufficiently far ears must drive roots toward [-1,0]; finitely located resonances can still do so.

## Bernstein proof/replay

For integer numerator Q and R=a/b, define P_j=Q_j a^j b^(6−j), normalization D0=7D b^6. Then |TG|²=[Σ P_j² +2Σ_{k>=1}Σ P_jP_(j+k) T_k(cosθ)]/D0². Subtract L² by cross multiplication, transform x=2u−1. If monomial coefficients in u are C_j, multiply the Bernstein coefficients sum_{j<=i} C_j binom(i,j)/binom(6,j) by positive 60; all-positive certifies strict positivity. At failure bisect via de Casteljau, keeping positive scales. Tested certificate node counts 15,7,9 including internal nodes as in table.

```js
function binom(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function mincert(q,a,b,c,d){let P=q.map((v,i)=>BigInt(v)*BigInt(a)**BigInt(i)*BigInt(b)**BigInt(6-i)),T=[[1n],[0n,1n]];for(let k=2;k<=6;k++){let x=Array(k+1).fill(0n);T[k-1].forEach((v,i)=>x[i+1]+=2n*v);T[k-2].forEach((v,i)=>x[i]-=v);T.push(x)}let C=Array(7).fill(0n);for(let k=0;k<=6;k++){let g=0n;for(let j=0;j<=6-k;j++)g+=P[j]*P[j+k];for(let i=0;i<T[k].length;i++)C[i]+=g*T[k][i]*(k?2n:1n)*BigInt(d)**2n}C[0]-=BigInt(c)**2n*(7n*2522520n*BigInt(b)**6n)**2n;let Y=Array(7).fill(0n);for(let k=0;k<=6;k++)for(let j=0;j<=k;j++)Y[j]+=C[k]*binom(k,j)*2n**BigInt(j)*((-1n)**BigInt(k-j));let B=Array.from({length:7},(_,i)=>Y.slice(0,i+1).reduce((s,v,j)=>s+v*binom(i,j)*(60n/binom(6,j)),0n));function certify(B,depth){if(B.every(x=>x>0n))return true;if(B[0]<=0n||B[6]<=0n||depth>=14)return false;let L=[B[0]*64n],R=[B[6]*64n],X=B;for(let k=1;k<=6;k++){X=X.slice(1).map((v,i)=>v+X[i]);L.push(X[0]*(1n<<BigInt(6-k)));R.push(X.at(-1)*(1n<<BigInt(6-k)))}return certify(L,depth+1)&&certify(R.reverse(),depth+1)}return certify(B,0)}
const cases=[{"x":[0,1,2,3,4,5,6,7],"q":[6393816,4554264,2948088,1887600,1256112,566280,51480],"a":149,"b":100,"c":9999,"d":100000,"tot":880,"threshold":3285},{"x":[0,1,3,5,7,9,11,13],"q":[4859624,5085136,4057696,2338400,956424,332640,27720],"a":156,"b":100,"c":5180,"d":100000,"tot":2302,"threshold":21451},{"x":[0,2,4,6,7,8,10,12],"q":[5285280,5657652,3460743,1863576,999999,360360,30030],"a":156,"b":100,"c":4713,"d":100000,"tot":1552,"threshold":15896}];
for(let e of cases){if(!mincert(e.q,e.a,e.b,e.c,e.d))throw Error("Bernstein");let a=BigInt(e.a),b=BigInt(e.b),top=(a+b)*a**5n*BigInt(e.tot)*BigInt(e.d),bot=b**6n*49n*BigInt(e.c);if(Number(top/bot+1n)!==e.threshold)throw Error("threshold");console.log(e.x,e.threshold)}
```

## Three archive lenses and one collaborator

* [S41 signed endpoint phase primitive](https://github.com/eliottcassidy2000/each-problem/blob/6d43cbedf59d916d070527401c3296abcb79cc83/lonely-runner/erdos-named-02296-s41-observer-translation-quadratic-phase-law.md): the old physical endpoint owner becomes an exact residue-polynomial correction, not a radius estimate.
* [S31 balanced residue lanes](https://github.com/eliottcassidy2000/each-problem/blob/f08453a47508d0f7729eacf06b76365833df78ee/lonely-runner/erdos-named-02286-s31-cyclotomic-off-resonance-test.md): common denominators can force exact decorrelation; here a≡0 mod D forces the ideal ear exactly.
* [S257 moment dual](https://github.com/eliottcassidy2000/each-problem/commit/21163da617a80fa021c551dcee39dc605f863c98): the whole coefficient form and the six missing-sector atoms are the real state.
* [Klein's named Weyl carrier](https://github.com/eliottcassidy2000/each-problem/commit/0a59039d4ad12d52d1c89c812d7433f3dde1cbff) demonstrates off-resonance weighted error can grow when core itself grows. The present result holds fixed E, with explicit fixed-core cell total; it cannot be uniformized by forgetting core length/phase.

No LRC proof; this precisely closes an ideal operator and controlled actual extension case.
