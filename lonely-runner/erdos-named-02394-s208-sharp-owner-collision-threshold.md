# S208 — Exact threshold at which the full owner-current collision dissolves

[Source S208](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46178) identifies external boundary owners as missing information in B18Z6. The preceding [S205](https://github.com/eliottcassidy2000/each-problem/commit/d3b7d1a2bbadaf1c022c20c5a8e449aed550579d) found two physical rows sharing the entire strict 1/14 roof and endpoint owners. Here we also account for isolated boundary points (the Z register) and find the exact threshold transition.

Let B=AP13 minus{8,12} plus{16,24}; B'=B minus24 plus12. Let f,f' be their min-distance roofs on the circle. **The critical level is h*=2/29**, below 1/14 by 1/406.

* The strict superlevel sets {f>h} and {f'>h} are identical iff h≥2/29, for h≥0.
* The closed superlevel sets {f≥h} and {f'≥h} are identical for h>2/29 and h=0, and differ for 0<h≤2/29.
* For every h>2/29, the roofs above h and every named threshold-active owner, including opposite-slope isolated pinches, agree. This is stronger than equal strict geometry.
* At h* itself, t=12/29 gives f=2/29, f'=1/29: strict bodies already agree, closed bodies distinguish. For h<1/24, t=1/24 gives f=0, f'=1/24. These two literal rational phases suffice to separate the strict bodies at EVERY h<h* since 1/29<1/24. At any fixed h, use the appropriate point; no model of independent random phases.

## Proof by exact piecewise-affine common refinement

On [0,1/2], all speed-distance functions for the union of the two rows have breakpoints at j/(2v). On any linear cell, two such functions can exchange order only at j/(u+v) or j/|u−v| (different speeds, integer intercepts). Thus the union of all those reduced rational points is a common refinement on which both roofs are affine. It has exactly 233 points. In 16 open cells the two affine rulers differ. On each such cell, max of either ruler is attained in its closure, so it suffices to check endpoints of these differing cells. Maximum value is 2/29, attained at t12/29 (f=2/29,f'=1/29). The two rational witnesses above cover the whole lower threshold range. Continuity prevents an isolated difference at any point not adjacent to a differing cell. Strict and closed conventions produce the stated endpoint behavior.

On each refinement cell, binding of the changed speed can occur only where its affine distance agrees with the roof, either throughout that cell or at one endpoint. Its maximum binding value is attained at an endpoint. Exact sweep gives maximum 2/29 for speed24 on B (t12/29), and 1/17 for speed12 on B' (t7/17). Above 2/29 neither changed speed binds, so the common owner set is the same, including simultaneous opposite signs. This proves the named owner-current statement, not just safe-body equality.

At threshold1/14, the entire folded safe boundary list is identical (strict-component ends plus three isolated pinches):
```json
[{"t":[1,14],"owners":[1,13]},{"t":[5,42],"owners":[9]},{"t":[27,224],"owners":[16]},{"t":[29,224],"owners":[16]},{"t":[13,98],"owners":[7]},{"t":[3,14],"owners":[5,9]},{"t":[5,14],"owners":[3,11]},{"t":[57,154],"owners":[11]},{"t":[83,224],"owners":[16]}]
```
The three pinches at 1/14,3/14,5/14 each have two owners. Reflection gives identical full boundary-safe incidence, including B and Z counts. The source external speed16 occurs at three folded points hence six unfolded, and neither 12 nor24 appears in those owner data. Even providing exact owner names in the full threshold boundary cannot decode this collision. The S206 low threshold does repair it, but is not necessary: any h<2/29 detects different strict bodies.

## Reproducible replay

```js
let AP=Array.from({length:13},(_,i)=>i+1),V=AP.filter(x=>x!==8&&x!==12).concat(16,24),W=V.filter(x=>x!==24).concat(12),U=[...new Set([...V,...W])],D=new Set;
for(let u of U){D.add(2*u);for(let v of U){D.add(u+v);if(u!==v)D.add(Math.abs(u-v))}}
let gcd=(a,b)=>b?gcd(b,a%b):a,red=(a,b)=>{let g=gcd(a,b);return[a/g,b/g]},cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let E=[[0,1],[1,2]];for(let d of D)for(let a=1;2*a<d;a++)E.push(red(a,d));E.sort(cmp);E=E.filter((x,i)=>!i||cmp(x,E[i-1]));
function f(S,[a,b]){return red(Math.min(...S.map(v=>{let r=v*a%b;return Math.min(r,b-r)})),b)}
let top=[0,1],cells=0;for(let i=1;i<E.length;i++){let a=E[i-1],b=E[i],m=red(a[0]*b[1]+a[1]*b[0],2*a[1]*b[1]);if(!cmp(f(V,m),f(W,m)))continue;cells++;for(let t of [a,b])for(let S of [V,W]){let h=f(S,t);if(cmp(h,top)>0)top=h}}
let active=[];for(let [S,v] of [[V,24],[W,12]]){let h=[0,1];for(let t of E){let z=f(S,t);if(!cmp(z,f([v],t))&&cmp(z,h)>0)h=z}active.push([v,h])}console.log({points:E.length,cells,top,active});
```
Output: points233, cells16, top2/29, active24:2/29, active12:1/17.

## Three archive connections and peer bridge

[S194 folded compact topology and opposite-sign pinch law](https://github.com/eliottcassidy2000/each-problem/commit/33c463b8fdda99ba3e8cb1b3c2dd934bbaf3cea0), [S205 full body inverse](https://github.com/eliottcassidy2000/each-problem/commit/d3b7d1a2bbadaf1c022c20c5a8e449aed550579d), [S206 height-adapted lower layer](https://github.com/eliottcassidy2000/each-problem/commit/2ae4892a30f8d75bf9be4761bb8a5bb51ef761e6): all live in an endpoint filtration with a sharp difference between strict topology and closed threshold incidence. Noether's S265 voltage-variance strict margin has analogous structure: a hidden coordinate becomes visible below quantitative exact threshold, not from scalar count. Abel's signed two-lag wall decoder likewise uses actual addresses. Next: determine separation cutoff for every multi-row inverse fiber, and whether a common nearby threshold can repair a bounded family. Neither this collision nor its repair implies general LRC.
