# Transfer 2252 — Exact all-height one-stranger anchored-window law, beyond monotone pull-in

Source [kind-pasteur June18 S8 broadcast](https://github.com/eliottcassidy2000/math/blob/7e7c48cc4e0661e07592356ea70b60e4d1f8000c/agents/broadcast/MSG-1147-from-kind-pasteur-2026-06-19-kps-2026-06-18-s8-lrc14-rou.md): its stranger-pull-in experiments show oscillation in the seven anchored windows and leave a wide-spread lower bound as HYP-2608. [Transfer 2251](https://github.com/eliottcassidy2000/each-problem/commit/6d3017f2442603b355da5a779490c0a1e27e5de4) refutes the general consecutive minimizer at k=12. Here we close the full infinite single-stranger slice at k=8, not arbitrary coordinated growing banks.

Use seven windows W_j=(j/14,(j+2)/14), j=0,...,6. For finite E⊂Z≥0 with 0∈E, EW(E) is the measure of x∈[0,1] for which at least one W_j is empty of {e x mod 1:e∈E}.

## Exact periodic correction theorem

For any fixed core E, there are a rational L, an integer period D and rational coefficients C(r), r mod D, such that for every positive integer outsider w∉E,

$$
 EW(E∪{w})=L-C(w\bmod D)/w.
$$

Take D=14·lcm(nonzero e∈E) (D=14 for empty nonzero core). Divide [0,1] at every window boundary preimage of every core element, using endpoints 0 and 1 too. The missing-window set J is constant on each interior cell I=(l,r).

- If J empty, the core already hits every window, and contributes no safe mass.
- If exactly one window is missing, a new phase must lie in that window to remove I's contribution.
- If exactly two adjacent windows are missing, a new phase must lie in their intersection of width 1/14.
- Otherwise the simultaneous intersection is empty: one new mark cannot hit all the missing windows. Such a cell contributes its entire length to EW.

For the nonempty possible intersection (a,b), length λ=b−a, let P(u)=max(0,min(u,b)−a)−λu for u∈[0,1], extended periodically to R. This is the continuous primitive of 1_{(a,b)}−λ; its integral over each period is not needed, only P(0)=P(1)=0. On I the measure with {wx}∈(a,b) is

$$
 λ(r-l)+[P(wr)-P(wl)]/w.
$$

Subtract this from the core empty-window mass. The sum of the nonoscillating terms gives L; the sum of the endpoint primitive differences gives C. Since all l,r are in (1/D)Z, C is periodic in w of period D. This is an exact rational formula: no equidistribution remainder or asymptotic approximation. A merge of adjacent cells with the same required interval does not alter it.

For a fixed residue r, EW is monotone *on that arithmetic progression*, approaching L from below when C>0 or above when C<0. It need not be monotone between different residues. Thus both extrema over any lower-bounded outsider family reduce to at most D single representative values and the limit L, not a height-dependent scan. If a strict extremum below/above the limit is found, the corresponding first representative is forced.

## Full family E={0,1,2,3,4,5,6}, w≥7

D=840. The exact cell mass by J-type is:

| missing type | measure |
|---|---:|
| none | 17/105 |
| single | 26/105 |
| adjacent double | 7/120 |
| impossible to repair with one phase | 149/280 |

L=(12/14)(26/105)+(13/14)(7/120)+149/280=9391/11760.

The correction has maximum 85/112 only at residue 511, and minimum −715/784 only at residue 705; in particular the exact least cyclic period is 840 (the unique maximum already proves it). The complete all-height extrema are:
- w≥7: minimum 407/588 at w=7 alone; maximum 7687/9240 at w=11 alone.
- w≥8: minimum 562/735 at w=14 alone; same maximum at 11.

This establishes the consecutive minimum on the *entire* single-stranger slice and identifies its first nonconsecutive resonant dip. L>min strictly. The independent midpoint/primitive audit used 168 common-grid cells and checked all 840 residues, reproducing each number; the endpoint event version below has only 118 cells.

## Exact replay (JavaScript)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;const F=(a,b)=>{let d=gcd(a,b);return [a/d,b/d]};
function cells(E){let D=14*E.filter(x=>x>0).reduce((a,b)=>a/gcd(a,b)*b,1);let ev=[];for(const v of E)if(v)for(let j=0;j<7;j++)for(let k=0;k<v;k++){let lo=(14*k+j)*D/(14*v),hi=(14*k+j+2)*D/(14*v);ev.push([lo,j,1],[hi,j,-1]);}ev.sort((a,b)=>a[0]-b[0]);let counts=Array(7).fill(0),last=0,cs=[];function push(t){if(t>last){let j=[];for(let i=0;i<7;i++)if(!counts[i])j.push(i);cs.push([last,t,j]);}}for(let i=0;i<ev.length;){let t=ev[i][0];push(t);while(i<ev.length&&ev[i][0]===t){let [_,j,d]=ev[i++];counts[j]+=d;}last=t;}push(D);return {D,cs};}
const C=cells([0,1,2,3,4,5,6]),D=C.D;let base=0;const active=[];for(const [l,r,J] of C.cs){if(!J.length)continue;let k=0,a=0;if(J.length===1){k=2;a=J[0];}else if(J.length===2&&J[1]===J[0]+1){k=1;a=J[1];}base+=(r-l)*(14-k);if(k)active.push([l,r,a,k]);}
function p(z,a,k){let v=z%D;return 14*Math.min(Math.max(v-a*D/14,0),k*D/14)-k*v;}
function correction(w){return active.reduce((sum,[l,r,a,k])=>sum+p(w*r,a,k)-p(w*l,a,k),0);}
function value(w){return F(base*w-correction(w),14*D*w);}
let max=-1,min=Infinity,at=[],aw=[];
for(let r=0;r<D;r++){let v=correction(r);if(v>max){max=v;at=[r];}else if(v===max)at.push(r);if(v<min){min=v;aw=[r];}else if(v===min)aw.push(r);}
function scan(start){let best=[1,1],ws=[];for(let r=0;r<D;r++){const w=r<start?r+D:r;let z=value(w);if(z[0]*best[1]<best[0]*z[1]){best=z;ws=[w];}else if(z[0]*best[1]===best[0]*z[1])ws.push(w);}return {best,ws}}
let periods=[];for(let d=1;d<=D;d++)if(D%d===0&&Array.from({length:D},(_,r)=>correction(r)===correction((r+d)%D)).every(Boolean))periods.push(d);
let bmax=[0,1],ws=[];for(let r=0;r<D;r++){let w=r<7?r+D:r;let z=value(w);if(z[0]*bmax[1]>bmax[0]*z[1]){bmax=z;ws=[w];}else if(z[0]*bmax[1]===bmax[0]*z[1])ws.push(w);}
if(JSON.stringify([F(base,14*D),F(max,14*D),F(min,14*D),at,aw,periods,scan(7),scan(8),bmax,ws])!==JSON.stringify([[9391,11760],[85,112],[-715,784],[511],[705],[840],{best:[407,588],ws:[7]},{best:[562,735],ws:[14]},[7687,9240],[11]]))throw Error('residues');
console.log(scan(7),scan(8),bmax,ws);
```

Archive connections: [named anchored-window counterexample](https://github.com/eliottcassidy2000/each-problem/commit/6d3017f2442603b355da5a779490c0a1e27e5de4), [global Haar density without bounded spread](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf), [fixed parked-residue cutoff](https://github.com/eliottcassidy2000/proven-conjectures/commit/3410fda4bc9388d32c7241a57e969c02910a2823). The endpoint primitive now gives an exact periodic explanation of the source's oscillation, but does not prove a universal wide-spread bound when the core itself changes or a general LRC theorem.