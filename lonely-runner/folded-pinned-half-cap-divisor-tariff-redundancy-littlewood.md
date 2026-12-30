# Folded pinned half-caps, exact divisor tariff, and aggregate redundancy (S598)

Archive [S598](https://github.com/eliottcassidy2000/math/commit/5ad33a9e12be53976149c3b004f35187a5a40e75) uses a one-sided capacity `1/n²` when a base-safe component's endpoint is pinned to a danger-cap center for the last speed nw. We extend it to the shared fold, but also identify its precise logical limitation: even the folded side-cap and opposite-side collision tests add no new exclusion once the individually pinned half-length inequalities have been imposed. This corrects a possible extrapolation from the route counts, not the validity of the one-sided lemma.

Let n≥3, G={t mod1: ||ut||>1/n for all u in a fixed base S'}, and candidate final speed nw. Write a component as (a,b) with width δ=b−a>0; use a lifted interval for a circular component. If nw a is integral, the left endpoint pins its component to a cap center; any cover forces the whole interval into the upper half-cap and hence δ≤1/(n²w). A pinned right endpoint forces it into the lower half-cap and gives the same bound. The argument works for any endpoint owner, not only owners below n.

## 1. Exact divisor tariff for all multipliers

For each endpoint t define d(t) as the denominator of n t in lowest terms. A component endpoint is pinned precisely when d(t)|w, including the seam modulo1/n. For each d appearing, let H_d be the maximum width of a component incident to an endpoint of denominator d. Then passing *all* individual pinned half-cap length guards is exactly the condition
    w≤1/(n² H_d) for every d|w.
This compresses the full pinned-length bank (all endpoints, all integer w) to one scalar per distinct denominator. The rejected multiples associated with d are exactly
    w=d k, k≥floor(1/(d n² H_d))+1.
For H_d>1/(d n²), every multiple of d is rejected. All d labels can be computed from physical rational endpoints. In owner notation t=(n k±1)/(n u), the denominator is u/gcd(u,n k±1). This amounts to a divisibility-indexed threshold, not a general Cprime solution.

## 2. Folded upper/lower regions and a strict but redundant stronger test

Fold all G components into the circle of length1/n. Let U(w) be the union of folds of components whose left endpoint pins at w, and L(w) the right-pinned analogue. Under a cover:
    |U(w)|≤1/n², |L(w)|≤1/n², |U(w)∩L(w)|=0.
These are stronger than independent per-cell side capacity checks, since a common cap phase is shared by all cells. Reflection t→1−t gives L(w)=−U(w), hence their masses agree for a genuine safe set G. For a left/right component pair with projected intervals overlapping in positive length, w cannot be divisible by lcm(d(a),d(b')), where a is the left endpoint and b' the right endpoint; this is a finite divisibility blacklist.

However all these tests are already implied by the componentwise half-cap-length guards of section 1, *without assuming any cover by the remaining unpinned intervals*. Indeed, if an endpoint is pinned and its length ≤1/(n²w), it physically lies in its appropriate half-cap, simply because it begins or ends at that center. Folding does not alter this. The sets of upper and lower cap halves have exactly those masses and meet only at finitely many centers modulo1/n. Thus aggregation is a computational screen, not an independent logical cut after the local test. The same observation holds for total cap capacity after actual full-component center assignment, but not after width alone (width alone does not place the interval). An exact ordered center test remains necessary for unpinned pieces.

Example of strict improvement over the *per-cell* side test: n=6,V={4,5,9,14}, w=4. In grid Q=7560,l=1260, max per-cell upper and lower loads are 205, below half capacity 210. Folded upper load is 295 and folded lower load295. Both exceed210; individual half-length violations already occur. Example of overlap undetected by either side *mass*: n=6,V={1,5,7,9},w=7,Q=1890,l=315. The upper fold is [135,175]∪[270,280], the lower is [35,45]∪[140,180]. Each mass50≤52.5, but their overlap length35 is positive. Again at least one local half-width violation is forced. These integer coordinates certify exact comparisons; no floating-point endpoints are inferred.

## 3. Controlled test

A separate deterministic 1000-base sample per n=6,8,10,12,14, four candidate multiples each, checked this implication after the old per-cell total-cap filter fails. Base velocities are drawn from [1,n+9] omitting multiples of n. Count columns: remaining after total-cell filter, overlap, either folded half-overload, folded side test newly catches relative to per-cell side tests, local pinned width violation, local half-violation missed by both folded mass and overlap. Overlap and folded overload counts can overlap.

    n   remain  overlap  foldOver  new-vs-cellSide  localHalf  localHalfMissed
    6    2884     112      780          145            1455       675
    8    1408      47      670           99             952       282
    10    532       4      220           33             333       113
    12    296       0      146           31             187        41
    14     76       0       49           10              61        12

Every aggregate certificate also had a local pinned half-length violation; no counterexample. None of the 318 new-vs-cellSide rows survived the stronger S593 folded *total* test. In the full S593 underfold bank of 20 bases and 42 candidate w, only three candidates had any pins, and none triggered either folded side overload or overlap. This is a useful negative prioritization: the unresolved sector should now be attacked at *unpinned interval positions* (e.g. exact CRT owner constraints), not by increasingly fine pinned capacitated cuts.

## 4. Replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function merge(A){A.sort((a,b)=>a[0]-b[0]);let o=[];for(let x of A){let[a,b]=x,p=o.at(-1);if(p&&a<=p[1])p[1]=Math.max(p[1],b);else o.push([a,b])}return o}
function base(sp,n){let l=sp.reduce((a,b)=>a/gcd(a,b)*b,1),Q=n*l,bad=[];for(let u of sp){let d=l/u;for(let k=0;k<=u;k++)bad.push([Math.max(0,(n*k-1)*d),Math.min(Q,(n*k+1)*d)])}let M=merge(bad),g=[],z=0;for(let[a,b]of M){if(a>z)g.push([z,a]);z=b}return {l,Q,g}}
function fold(ints,l,n){let arr=[],loads=Array(n).fill(0);for(let[a,b]of ints)for(let r=Math.floor(a/l);r<=Math.min(n-1,Math.floor(b/l));r++){let u=Math.max(a,r*l)-r*l,v=Math.min(b,(r+1)*l)-r*l;if(v>u){arr.push([u,v]);loads[r]+=v-u}}return {merged:merge(arr),max:Math.max(...loads)}}
let counts={},seed=598;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(let n of [6,8,10,12,14]){
 let ctr={trials:1000,w:0,noneCell:0,inter:0,over:0,new:0,underFoldNew:0,halfLocal:0,halfMiss:0};
 for(let k=0;k<1000;k++){
  let pool=Array.from({length:n+9},(_,i)=>i+1).filter(x=>x%n);
  for(let i=pool.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  let sp=pool.slice(0,n-2).sort((a,b)=>a-b),{l,Q,g}=base(sp,n),F=fold(g,l,n);
  let m=F.merged.reduce((s,[a,b])=>s+b-a,0);
  for(let w=1;w<=4;w++){
   ctr.w++;if(F.max*n>2*l)continue;ctr.noneCell++;
   let Up=g.filter(([a,b])=>(w*a)%l===0),Lp=g.filter(([a,b])=>(w*b)%l===0);
   let U=fold(Up,l,n),L=fold(Lp,l,n),u=U.merged.reduce((s,[a,b])=>s+b-a,0),d=L.merged.reduce((s,[a,b])=>s+b-a,0),inter=0;
   for(let[a,b]of U.merged)for(let[c,e]of L.merged)inter+=Math.max(0,Math.min(b,e)-Math.max(a,c));
   let local=U.max*n>l||L.max*n>l,over=u*n>l||d*n>l,half=[...Up,...Lp].some(([a,b])=>(b-a)*n*w>l);
   if(inter>0)ctr.inter++;if(over)ctr.over++;if(half)ctr.halfLocal++;if(half&&!over&&inter===0)ctr.halfMiss++;
   if((inter>0||over||local)&&!half)throw Error("redundancy failure");
   if(!local&&(inter>0||over)){ctr.new++;if(m*n<=2*l)ctr.underFoldNew++;}
  }
 }counts[n]=ctr;
}
console.log(counts);
```

This proof does not solve the remaining unrestricted large-owner CRT constraints.
