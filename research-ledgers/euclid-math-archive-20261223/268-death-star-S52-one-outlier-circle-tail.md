# Pass 268 — Exact deep-circle tail after adjoining one completely unrestricted speed

Source [Death-star S52 / THM-979 Part I](https://github.com/eliottcassidy2000/math/commit/66886988f17d8968664eb91d559cd742cc21bbd5). The two-circle certificate is the canonical depth-six case of the general [three-center theorem](https://github.com/eliottcassidy2000/each-problem/commit/e97347e299768d9d5fd6c5332b08c5015d39fff6). This transfer resolves the high-depth census after one arbitrary extra speed v>=h, not only the first extra normalized rung.

Let base speeds 1,...,h-1, threshold strict 1/h. Define E_k to be the phase set with base depth >=k. For k>=3 it is a disjoint union of open arcs of radius 1/(hkd) about u/d (reduced, d<=floor((h-1)/k)). Write Q_k=measure E_k and I_k(v)=measure(E_k intersect {||v x||<1/h}). Upon adding one speed v, for every k>=4 the new tail is exactly
`Q'_k=Q_k+I_{k-1}(v)-I_k(v).`
The same identity holds for grid cardinalities. The origin is removed in the ordinary p=1,...,q-1 census. The shell E_{k-1}\\E_k is the only region where one new mark can change the kth tail; there is no assumption on the orientation or the magnitude of v. In particular the depth-six two-circle debt after one outlier uses just the old depth-five and depth-six arcs (both have denominators at most two for h=14). At depth>=7, base arcs have only the integer center, except the k=7 correction from k=6's half-center.

## Exact arithmetic without scanning the outlier's periods
On a q-grid let r=floor((q-1)/h). For any integer p, the bad-speed indicator is exactly
`floor((v p+r)/q)-floor((v p-r-1)/q)`.
The first floor jump tests residue >=q-r; the second tests residue <=r. These sets are disjoint. Each old arc is an integer interval from strict floor/ceil endpoints (split the integer-centered arc at zero). Therefore I_k is a sum of differences of two ordinary floor sums on intervals, and can be computed by Euclidean floor-sum reciprocity in O(log q) division steps per interval, after reducing v modulo q. At most O((h/k)^2) old arcs are needed; no enumeration of v or q phase points. This exact count works at every denominator, including grid nonunits.

## Exact continuous integration and sharp elementary error bound
Let f(s)=1[||s||<1/h], with mean p0=2/h. A periodic primitive J of f-p0 exists and has oscillation p0(1-p0): across the contiguous bad interval of length p0 it increases by p0(1-p0) and across the complement it decreases by the same number. Thus for any unwrapped interval (L,R),
`∫_L^R f(vx)dx = p0(R-L)+(J(vR)-J(vL))/v`.
This is exact, with J piecewise linear, and the error has absolute value <=p0(1-p0)/v. It applies to each circle arc or annular interval, irrespective of v. For v large the new kth depth tail satisfies
`Q'_k=(1-p0)Q_k+p0 Q_{k-1}+O(p0(1-p0) A_k/v)`,
where A_k is the number of connected interval pieces of the shell E_{k-1}\\E_k on the circle. This is equidistribution only for the single appended speed relative to the *fixed* old family and its actual named shell; not independence of all runners. For h=14 and k=6, the shell consists of two pieces about zero and two about 1/2, giving absolute error <=4*(1/7)*(6/7)/v=24/(49v). Any finite grid version should use the exact floor formula, not this continuous asymptotic.

To aggregate without listing every numerator u, note that for fixed d, v*u mod d as u ranges among units folds to units of d/gcd(v,d), with each repeated phi(d)/phi(d/gcd(v,d)) times. The radius stays the old physical radius; only the phase offsets are reduced.

## Replay
40,495 exact high-depth comparisons: h=4..16, q=2..90, v chosen from {h,h+1,2h+1,17h+3,1003h+7}, all k=4..h. Direct grid tail agrees with the circle floor formula.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function intervals(h,k,q){let I=[];for(let d=1;d<=Math.floor((h-1)/k);d++)for(let u=0;u<=d;u++)if(gcd(u,d)===1){
 let lo=Math.max(1,Math.floor((h*k*u-1)*q/(h*k*d))+1),hi=Math.min(q-1,Math.ceil((h*k*u+1)*q/(h*k*d))-1);
 if(lo<=hi)I.push([lo,hi])}return I}
for(let h=4;h<=16;h++)for(let q=2;q<=90;q++)for(let v of [h,h+1,2*h+1,17*h+3,1003*h+7]){
 let T=Array(h+1).fill(0);for(let p=1;p<q;p++){let b=0;for(let a=1;a<h;a++)b+=h*Math.min(a*p%q,q-a*p%q)<q;
  b+=h*Math.min(v*p%q,q-v*p%q)<q;for(let k=4;k<=b;k++)T[k]++}
 let r=Math.floor((q-1)/h);
 let t=k=>intervals(h,k,q).reduce((s,[lo,hi])=>s+hi-lo+1,0);
 let f=k=>intervals(h,k,q).reduce((s,[lo,hi])=>{for(let p=lo;p<=hi;p++)s+=Math.floor((v*p+r)/q)-Math.floor((v*p-r-1)/q);return s},0)
 for(let k=4;k<=h;k++)if(t(k)+f(k-1)-f(k)!==T[k])throw Error([h,q,v,k])
}
```
No unrestricted LRC result: the old normalized base has a highly special exact higher-intersection law.
