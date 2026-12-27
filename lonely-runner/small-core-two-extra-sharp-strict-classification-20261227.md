# Sharp all-height small-core two-extra-speed stratum

Strengthens the [small-core shallow modulus and two-bad-arc tail](https://github.com/eliottcassidy2000/each-problem/commit/23dc279c55407fc2324f1e7c4c2bee6a66b22312). Let A={1,...,12}\{j} for any omitted j. Add two distinct extras 13<=v<w (so thirteen positive speeds plus anchored 0). Then the maximum clearance is STRICTLY greater than 1/14, except exactly
A={1,...,11}, v=13,w=24.
For this exception the maximum is exactly 1/14: t=1/14 meets it, and the strict safe set is empty by the exact interval certificate below. Thus universal strict safety already holds when v>=14; no near-equality or carrier congruence assumption.

## Infinite tail and finite certificate

All small speeds are strictly safe on the common open interval (1/14,13/168), length L=1/168. For a speed w, its bad arc at threshold 1/14 has duty 1/7. On ANY interval length L, its bad measure is at most L/7+6/(49w): subtract the mean from the periodic indicator and integrate; the primitive oscillation is (1/7)(6/7)/w, independent of phase. Hence for v,w>=58 the sum of their bad measures is <=2L/7+12/(49*58)<L, giving strict safety.

For each of twelve omitted speeds and every v=13..57, compute the strict safe intervals of A+v within (0,1/2) (reflection covers the rest). A speed w has exact safe intervals ((14k+1)/(14w),(14k+13)/(14w)), truncated to that half. All intersections are rational. Every one of the 540 A+v banks has at least one nonempty strict interval. Let L_max be its largest interval length. A speed w>1/(7 L_max) cannot kill that interval, because its longest closed bad arc has length 1/(7w). For the remaining w=v+1..floor(1/(7 L_max)), check whether any strict interval overlaps one of w's strict safe arcs. This finite algorithm covers every height; no heuristic cutoff or numerical grid is involved.
Across the 12 banks, the largest bound on w is only 52 and there are exactly 150 explicit pair tests. Only (omitted 12,13,24) fails. Its t=1/14 proves equality rather than below-threshold.

Exact replay (all cross multiplications small exact integers):
```js
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
 max=(a,b)=>cmp(a,b)>0?a:b,min=(a,b)=>cmp(a,b)<0?a:b;
function good(v){
 let arr=[];
 for(let k=0;k<=Math.floor(v/2);k++){
  let lo=[14*k+1,14*v],hi=min([14*k+13,14*v],[1,2]);
  if(cmp(lo,hi)<0)arr.push([lo,hi]);
 }
 return arr;
}
function intersect(S,T){
 let A=[],i=0,j=0;
 while(i<S.length&&j<T.length){
  let lo=max(S[i][0],T[j][0]),hi=min(S[i][1],T[j][1]);
  if(cmp(lo,hi)<0)A.push([lo,hi]);
  if(cmp(S[i][1],T[j][1])<0)i++;else j++;
 }
 return A;
}
function safe(S,w){
 for(let [a,b] of S){
  let k=Math.floor((14*w*a[0]-13*a[1])/(14*a[1]))+1;
  let x=[14*k+1,14*w],y=[14*k+13,14*w];
  if(cmp(max(a,x),min(b,y))<0)return true;
 }
 return false;
}
let bad=[],cases=0,maxw=0;
for(let omit=1;omit<=12;omit++){
 let A=[[[0,1],[1,2]]];for(let p=1;p<=12;p++)if(p!==omit)A=intersect(A,good(p));
 for(let v=13;v<=57;v++){
  let S=intersect(A,good(v));if(!S.length)throw Error("empty base");
  let L=[0,1];for(let [a,b] of S){let z=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];if(cmp(z,L)>0)L=z;}
  let W=Math.floor(L[1]/(7*L[0]));maxw=Math.max(maxw,W);
  for(let w=v+1;w<=W;w++){cases++;if(!safe(S,w))bad.push([omit,v,w]);}
 }
}
if(JSON.stringify(bad)!=="[[12,13,24]]"||cases!==150||maxw!==52)throw Error("certificate");
```

This improves 58 to 14 as a universal strict threshold and classifies the only exception even at 13. The speed labels and distinctness are indispensable. It does not imply unrestricted 14-runner LRC or classify other small-core shapes.

Archive links: [grid-invisible pinches](https://github.com/eliottcassidy2000/math/commit/378bd215ac9c9efc743656367a4cfecd5521962d) distinguishes strict safety from equality; [exact peak law](https://github.com/eliottcassidy2000/each-problem/commit/f533b7b7259eb1d5ced0cec1bb7df2fc28c553ea) retains named slope intervals; [single-cell Farey moments](https://github.com/eliottcassidy2000/math/commit/9b794d7af0597c3cd6c6b1ab112c620f7f21b6db) motivates exact intervals before summing. The key infinite-tail improvement is to compute one additional speed's surviving interval first, then use its longest contiguous interval against the last speed.
