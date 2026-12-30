# Independent S608 finite-box least-positive certificate and full opening strips

This independently verifies the root's S608 finite-box claim for thirteen speeds in [1,26]. The result is a finite exact theorem, not an unbounded fourteen-runner claim.

**Theorem.** Of the 10,400,600 unordered thirteen-element subsets V⊆{1,...,26}, exactly 10,400,594 have M(V)>2/27. The six exceptions are three with M=1/14 (AP, its double, and the known V*) and precisely three with M=2/27:

    A={1,2,...,12,26},
    B={1,2,3,4,5,6,7,8,9,11,12,13,20},
    C={1,2,3,4,5,6,7,8,9,11,13,20,24}.

Thus the least strictly above-floor value in the entire [1,26] box is2/27, and its positive gap over1/14 is1/378.

## 1. Exhaustive candidate justification

The finite clearance function f(t)=min_v ||vt|| is piecewise linear with nonzero slopes ±v. Every cusp is at k/(2v); intersections between distinct active supporting lines have denominator |±v±w|≤52 after reducing (their intercepts are integers). Every maximum is at such a vertex, so it is attained at a rational t=p/q of reduced denominator q≤52. By reflection t→1−t it suffices to inspect 0≤t≤1/2. This yields exactly416 candidate fractions, including0 and1/2. The argument is the same finite breakpoint principle used in [S603](https://github.com/eliottcassidy2000/each-problem/commit/51c16806970098f32204f8360ab60b8abf0e39c1), and includes all possible maxima, not only selected pair pinches.

For each candidate construct its bad speed mask

    D(p,q)={v≤26: 27 min(vp mod q, q−(vp mod q))≤2q}.

A thirteen-element set has M>2/27 iff it avoids at least one such mask. Masks with cardinality>13 cannot be avoided; a mask containing a smaller mask can be discarded without changing the avoidance predicate. Of the remaining distinct masks there are exactly91 inclusion-minimal ones (4 of size4, 77 of size3, 10 of size2). This reduction is purely finite set inclusion, not a heuristic witness prioritization.

The following independent replay iterates all thirteen-bit masks in increasing numeric order using the next-fixed-popcount identity, with explicit integer floor, and checks every mask size. It computes the exact maxima for the residual bank from all416 rational candidates:

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
const MAX=2**26-1,bad=new Set(),T=[];
for(let q=1;q<=52;q++)for(let p=0;2*p<=q;p++)if(gcd(p,q)===1){
 let s=0;
 for(let v=1;v<=26;v++){
  let r=(v*p)%q;if(27*Math.min(r,q-r)<=2*q)s|=1<<(v-1);
 }
 if(pop(s)<=13)bad.add(s);
 T.push([p,q]);
}
let all=[...bad],minimal=all.filter(s=>!all.some(t=>s!==t&&(s&t)===t))
 .sort((a,b)=>pop(a)-pop(b));
let residual=[],count=0,strict=0;
for(let s=(1<<13)-1;s<=MAX;){
 count++;if(pop(s)!==13)throw Error("size");
 let ok=false;for(let b of minimal)if((s&b)===0){ok=true;break}
 if(ok)strict++;else residual.push(s);
 let low=s&-s,next=s+low;
 s=next+Math.floor(((s^next)>>>2)/low);
}
if(count!==10400600||strict!==10400594||residual.length!==6||T.length!==416||minimal.length!==91)
 throw Error("census");
let out=residual.map(s=>{
 let V=Array.from({length:26},(_,i)=>i+1).filter(v=>s>>(v-1)&1),
     best=[0,1],times=[];
 for(let [p,q] of T){
  let z=q;
  for(let v of V){let r=(p*v)%q;z=Math.min(z,r,q-r)}
  let comp=z*best[1]-q*best[0];
  if(comp>0){best=[z,q];times=[[p,q]]}
  else if(comp===0)times.push([p,q]);
 }
 let g=gcd(...best);
 return {V,max:[best[0]/g,best[1]/g],times};
});
console.log(out);
```

All comparisons pass. The exact half-circle maxima are:

| residual | M | maximizing half-circle times |
|---|---|---|
| AP |1/14|1/14,3/14,5/14|
| V* = 1,...,11,13,24 |1/14|1/14,3/14,5/14|
| 2AP |1/14|1/28,3/28,5/28,9/28,11/28,13/28|
| A |2/27|2/27|
| B |2/27|8/27|
| C |2/27|8/27|

The remaining maxima are their reflections. There are no other residual sets.

## 2. Full exact opening strips for the three least-positive boards

The [universal finite peak-opening theorem](https://github.com/eliottcassidy2000/each-problem/commit/51c16806970098f32204f8360ab60b8abf0e39c1) supplies a small exact linear neighborhood of each peak. For the three positive residuals it extends over the ENTIRE gap to the floor.

At A's peak2/27 the active slopes come from the two runners1 and26, so left/right magnitudes are1,26. At B,C peak8/27 the active runners are7 and20, and the slopes are7,20. Their reflected peaks exchange the signs.

Exact rational interval intersection of the closed safe bands at height1/14 gives the positive-length intervals:

| bank | positive floor component in [0,1/2] | total open floor mass |
|---|---|---|
| A | [1/14,27/364] |1/182|
| B | [29/98,83/280] |1/980|
| C | [29/98,83/280] |1/980|

Each bank also has the reflected positive component and six isolated floor points (8 closed components total). In each positive component, the endpoints agree exactly with the floor intersections of the left and right peak supporting lines.

To see that no interior switch changes the opening slope, every individual distance function has no zero anywhere on one positive floor component, since every runner's distance there is≥1/14. Hence the individual distance function is concave on that component (it is a single tent between successive zeros). On either half of the component, interpolate its inequalities at the peak and at the corresponding floor endpoint. This bounds it below by the straight peak-to-endpoint chord. The active supporting runner attains that chord exactly, proving the minimum is the same two-sided tent throughout the component. No other component gives positive measure for thresholds≥1/14.

Thus for the full closed interval 1/14≤θ≤2/27,

    P_A(θ) = (27/13)(2/27−θ),
    P_B(θ) = P_C(θ) = (27/70)(2/27−θ),

where P is strictly safe measure; the isolated floor points are null. The floor masses in the table equal their respective tariffs times1/378 exactly. These are genuine whole-strip linear openings, in addition to the finite-box least-positive result.

Independent BigInt interval replay at the floor:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
 sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),max=(a,b)=>cmp(a,b)>0n?a:b,
 min=(a,b)=>cmp(a,b)<0n?a:b,str=a=>a.join('/');
function safe(V,th){
 let A=[[R(0),R(1)]];
 for(let v of V){
  let B=[];
  for(let j=0;j<v;j++){
   let l=R(BigInt(j)*th[1]+th[0],BigInt(v)*th[1]),
       r=R(BigInt(j+1)*th[1]-th[0],BigInt(v)*th[1]);
   for(let [a,b] of A){let x=max(a,l),y=min(b,r);if(cmp(x,y)<=0n)B.push([x,y]);}
  }
  A=B;
 }
 return A;
}
let banks=[[...Array.from({length:12},(_,i)=>i+1),26],
 [1,2,3,4,5,6,7,8,9,11,12,13,20],[1,2,3,4,5,6,7,8,9,11,13,20,24]];
for(let i=0;i<banks.length;i++){
 let B=safe(banks[i],R(1,14)),mass=B.reduce((s,[a,b])=>add(s,sub(b,a)),R(0)),
     pos=B.filter(([a,b])=>cmp(a,b)!==0n).map(x=>x.map(str));
 let want=i?[["29/98","83/280"],["197/280","69/98"]]:
            [["1/14","27/364"],["337/364","13/14"]];
 if(str(mass)!==(i?"1/980":"1/182")||JSON.stringify(pos)!==JSON.stringify(want)||B.length!==8)
  throw Error("floor components");
}
```

All checks pass. This evidence covers the exact finite [1,26] box and the stated strips, with no inference that2/27 is the next value at arbitrary heights.
