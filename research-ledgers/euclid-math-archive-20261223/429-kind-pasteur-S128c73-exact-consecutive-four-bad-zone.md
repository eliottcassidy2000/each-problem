# Transfer429 — exact bad-zone endpoints for four consecutive combs

Frozen final-index4140, [S128c73/THM-1145](https://github.com/eliottcassidy2000/math/commit/092cd6c88d4b9f1ad387349a969ab155caca87c4). The archived sampled bad-zone width 0.0457 was a finite statistic, and there are two reflected runs, not one on the full circle.

Theorem. Let a>=1, speeds a,a+1,a+2,a+3. For the full a-gap I_j=((j+1/14)/a,(j+13/14)/a), call j bad if the largest surviving open component after the three other combs has length <=1/(7(a+3)). In the first half 0<=2j<a the bad indices are exactly
  ceil((10a−3)/42) <= j <= floor((4a−17+12/(a+3))/14).
The other half is its reflection j->a−1−j. Empty ranges are allowed. In particular each bad zone has asymptotic width a/21+O(1), not <=0.0457a uniformly.

Proof: for a>=420 use scaled coordinate x=a(t-j/a), t0=j/a. Limiting relative phases have centers 0,−t0,−2t0,−3t0 mod1. On first half the largest circular center gap G=max(t0,1−3t0) (when t0<=1/3 immediate; when t0>=1/3, sorted gaps 3t0−1,1−2t0,t0,1−2t0, max=t0). The actual tooth phases each shift by at most 3/a from the limiting phases, for x in [0,1]. Shrinking the widest limiting good interval by 3/a at each end therefore leaves an actual interval of scaled length >=G−1/7−6/a if positive. A bad gap requires G<=2/7+6/a, hence .23<t0<=.30 for a>=420. In this range each foreign comb has exactly one tooth meeting I_j, at scaled center x_e=(a−ej)/(a+e) and radius a/(14(a+e)), e=1,2,3. Indeed adjacent centers differ by (t0+1/a)/((1+e/a)(1+(e+1)/a))>.22, all radii <=1/14, and other teeth are outside the interval. The first tooth can straddle the left boundary but still crosses it; the last is interior.

The four scaled pieces are max(0,L1),L2,L3,L4:
  L1=(12a−42j−3)/(14(a+3)),
  L2=a(j−a/7+9/14)/((a+2)(a+3)),
  L3=a(j−a/7+11/14)/((a+1)(a+2)),
  L4=(14j−2a+13)/(14(a+1)).
The threshold is a/(7(a+3)). From L1 the lower bound j >= (10a−3)/42 follows. From L4 the exact upper bound j <= (4a−17+12/(a+3))/14 follows; the upper bounds from L2,L3 are respectively (4a−5)/14 and (4a−11+4/(a+3))/14, both weaker. Conversely every allowed integer is in the described range of t0 and all four inequalities hold. Reflection proves the other half. Finite a=1..419 is verified by the attached exact integer-grid replay extended through 450. This is an all-a result for the consecutive quadruple, not a bound for unequal gaps; the restricted global certificate is given separately in [428](https://github.com/eliottcassidy2000/each-problem/commit/6a4cb923fa3304227d742e081ffcd416584d93d3). The exact asymptotic 1/21 is a new integer address width, unrelated to a Hamilton path count of 21.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function profile(a,j){let D=[a,a+1n,a+2n,a+3n].reduce((d,v)=>d/gcd(d,14n*v)*(14n*v),1n),l=(14n*j+1n)*(D/(14n*a)),r=(14n*j+13n)*(D/(14n*a)),cuts=[];for(let v=a+1n;v<=a+3n;v++){let h=D/(14n*v);for(let i=l/(14n*h)-1n;(14n*i-1n)*h<r;i++){let s=(14n*i-1n)*h,t=(14n*i+1n)*h;if(s<r&&l<t)cuts.push([s>l?s:l,t<r?t:r])}}cuts.sort((x,y)=>x[0]<y[0]?-1:1);let p=l,L=0n;for(let [x,y] of cuts){if(x-p>L)L=x-p;if(y>p)p=y}if(r-p>L)L=r-p;return [L,D]}
let fails=[];for(let a=1n;a<=450n;a++){let got=[];for(let j=0n;2n*j<a;j++){let [L,D]=profile(a,j);if(7n*(a+3n)*L<=D)got.push(String(j))}let expect=[];for(let j=0n;2n*j<a;j++)if(42n*j>=10n*a-3n && 14n*j*(a+3n)<=(4n*a-17n)*(a+3n)+12n)expect.push(String(j));if(got.join()!=expect.join())fails.push([String(a),got,expect])}if(fails.length)throw Error(JSON.stringify(fails));console.log('450 speed starts verified')
```
