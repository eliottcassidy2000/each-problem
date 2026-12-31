# Mac-mini S22: a sharp first-window capacity for the resonant lattice

Source [S22](https://github.com/eliottcassidy2000/math/commit/8b7338adc9de50363fc122ffc82e165f9fa7655b), HYP-4040 / MISTAKE-095. Its correction of S21 is important: aligned near-equal speeds defeat the formerly asserted denominator band, and the bounded 164k probe is not a theorem. The LCM example proves unbounded minimum denominator, not by itself the matching upper bound. S22 also identifies the 13-lattice resonance at 14/183. Here is an exact all-height positive and negative classification on a related, *one-sided* actual core window, rather than a frozen independent phase.

## Theorem

Let b≥2, W≥b, r≥1 be integers, h=1/(b+1), and
 S={1,...,b−1} ∪ {W,W+b,...,W+b(r−1)}.
Consider the closed interval I=[h,1/b].

(i) If b does not divide W, t=1/b is a strict h-witness for all r, with clearance at least 1/b.
(ii) If W=bq, the window I contains an h-witness **iff** r≤q(b−1)+1. Strict clearance in I occurs iff q>1 and r<q(b−1)+1. At the capacity r=q(b−1)+1 exactly one time works:
 t=1/b−h/W.
At W=b, the core includes [1,b] and hence the full-circle optimum is at most h. In particular for every r≤b the global clearance is at least h, with equality exactly when W=b. This is a structured theorem for a fixed floor (b−1+r total speeds), not general LRC for that many speeds; at b=13 it covers the twelve-core and up to thirteen 13-spaced far speeds at 1/14, far past the usual 13 moving speeds.

## Proof

Every t∈I is safe for [1,b−1]: h≤t and (b−1)t≤(b−1)/b<1−h. For (i), all tail phases equal W/b mod 1 and are at distance at least 1/b from integers, as are the core phases.

For (ii), write δ=1/b−t∈[0,h/b]. Then the tail phases are the negatives modulo 1 of the increasing real progression
 x_j=(W+bj)δ, 0≤j≤r−1.
Its step bδ≤h, whereas the open forbidden interval between consecutive closed safe intervals [k+h,k+1−h] has length 2h. No two consecutive x_j can jump from one safe interval to the next. Consequently every safe tail has a common k≥0 with
 k+h≤Wδ and (W+b(r−1))δ≤k+1−h.
Thus the *entire* safe-time set is obtained by intersecting [0,h/b] with the intervals
 [(k+h)/W,(k+1−h)/(W+b(r−1))], k≥0,
and reflecting around 1/b. This is an exact named chart; in particular the permissible ratio 1+(r−1)/q is at most (k+1−h)/(k+h)≤(1−h)/h=b, proving r≤q(b−1)+1. Equality forces k=0 and δ=h/W, which proves uniqueness. Conversely δ=h/W is admissible whenever the inequality holds, since W≥b, and all tail phases lie in the stated safe interval. If q>1 and r is strictly below capacity there is room to increase δ slightly, preserving t>h while making the first tail phase strict; the other inequalities stay strict. If q=1, the core and far bank include every integer 1,...,b, so pigeonhole of b+1 points forbids strict clearance anywhere. Capacity equality also forbids a strict witness in I. This proves all assertions.

At b=13 the exact first-window capacity is 12q+1 on the lattice W=13q, with a single boundary time at saturation. Away from this lattice the witness 1/13 is independent of r altogether. The first window obstruction above capacity is not a global counterexample.

## Independent replay

Literal rational safe-window intersection: 7,296 aligned cases (b≤20,q≤8), including 152 exact saturation times, 6,650 positive-width branches and 304 empty windows; 3,120 off-lattice start controls up to b=40 each with 100 tail indices. Compare directly to the theorem (not sampling times).

```js
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],lo=(a,b)=>cmp(a,b)>=0?a:b,hi=(a,b)=>cmp(a,b)<=0?a:b;
function live(b,W,r){let I=[[[1,b+1],[1,b]]];
for(let j=0;j<r;j++){const v=W+b*j, J=[];for(let k=Math.max(0,Math.floor(v/(b+1))-1);k<=Math.floor(v/b)+1;k++){const u=[(b+1)*k+1,(b+1)*v],z=[(b+1)*(k+1)-1,(b+1)*v];for(let [l,h] of I){const a=lo(l,u),c=hi(h,z);if(cmp(a,c)<=0)J.push([a,c])}}I=J;if(!I.length)break}return I}
let checks=0,nonzero=0,edge=0,strict=0;
for(let b=2;b<=20;b++)for(let q=1;q<=8;q++)for(let r=1;r<=q*(b-1)+3;r++){
let I=live(b,b*q,r);if(Boolean(I.length)!==(r<=q*(b-1)+1))throw Error("weak");
let S=I.some(([a,c])=>cmp(a,c)<0);if(S!==(q>1&&r<q*(b-1)+1))throw Error("strict");
if(I.length)nonzero++;if(S)strict++;
if(r===q*(b-1)+1){if(I.length!==1||cmp(I[0][0],I[0][1])||cmp(I[0][0],[q*(b+1)-1,b*q*(b+1)]))throw Error("edge");edge++}checks++}
let off=0;for(let b=2;b<=40;b++)for(let W=b+1;W<=5*b;W++)if(W%b){for(let j=0;j<100;j++)if((b+1)*Math.min((W+b*j)%b,b-(W+b*j)%b)<=b)throw Error("off");off++}
console.log({checks,nonzero,edge,strict,off})
```

## Archive/peer lenses

- [Project 13 terminal-plane rounding](https://github.com/eliottcassidy2000/math/commit/f8ffad5107f752b2bdf1529f0c4ac171811538bb) preserves joint lattice coordinates rather than charging independent bounds. Here the literal shared k is the joint feasibility register.
- [Order-six one-sided tangent window](https://github.com/eliottcassidy2000/math/commit/7c3f57b6122e36780b9c27986fcacb132ccd58e0) distinguishes a one-sided actual phase interval from a symmetric spectral projection. Here the one-sided core window makes the step unable to jump the forbidden arc.
- [Tetrahedron regime classifier](https://github.com/eliottcassidy2000/math/commit/caf28081385e3817954b4744724dd4f6a57a17e4) distinguishes small-backward-arc, pivot and general regimes. The current cut likewise has an explicit off-lattice, boundary and impossible chart, not a generic algorithm for arbitrary speed gaps.
- [Gauss's seven-offset total drift tariff](https://github.com/eliottcassidy2000/each-problem/commit/cf2c7f53a10feafe932b1cdf789be0af23df0555) retains the literal circular order; here the drift cap suffices to freeze a *single* integer safe-interval label, giving an exact capacity rather than an upper desert width.

