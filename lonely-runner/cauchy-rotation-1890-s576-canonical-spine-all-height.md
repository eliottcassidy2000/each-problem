# Transfer 1890 — S576 canonical nine-unit spine: complete all-height four-slack classification

Actual source [S576 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57337-L57345) scans canonical n=14 unit spine (1,2,4,5,7,8,10,11,13) with multiples of three through 42. Here the arbitrary-height problem with THAT spine is completely solved, even allowing repeated slack speeds or speeds not divisible by three.

**Theorem.** With fixed spine and any four additional positive integer speeds (sorted, repetition allowed), M≥1/14. Equality occurs only for slack multisets (3,6,9,12) and (3,6,9,24). More strongly the only rows with M≤2/27 are these two plus (3,6,9,36), whose exact M is 3/41. Every other row has M>2/27. No arbitrary representative of the nine unit shells is normalized by this theorem.

**Finite all-height proof.** Fix h=H/D as either 1/14 or 2/27, p=2h. Work on [0,1/2] by reflection. Keep the open intervals where all assigned speeds satisfy strict clearance >h. For a pending speed v, its danger intervals have length p/v in each period 1/v. On ANY interval I of length L, their total mass is at most pL+p(1−p)/v: integrate the periodic function 1_danger−p; its primitive increases by p(1−p)/v on the danger interval and decreases by exactly that amount on the rest of a period. Thus its global oscillation is p(1−p)/v. If r pending sorted speeds all≥v_min cover the entire longest surviving open interval of width L, then

L ≤ rpL + rp(1−p)/v_min, hence v_min ≤ rp(1−p)/[(1−rp)L].

Here rp<1 at both thresholds for all r≤4. At r=1 the stronger exact bound v≤p/L holds because a connected open interval covered by one periodic danger set must fit in one closed danger tooth. Consequently every possible failure of strict h is captured by a recursively bounded ascending speed search. Clip after each assignment; if no surviving interval remains early, arbitrary completions would be bad, and must be recorded, but no such early branch occurs in this proof. The initial open core and every clip are exact intersections with ((k+h)/v,(k+1−h)/v). The r=0 empty interval lists are exactly the rows with M≤h. Thus the finite search has no assumption about final speed height.

**Results, all positive speeds including repeated spine or slack:** at h=1/14, tests per depth (26,276,1132,911), max caps (26,54,73,52), only the two known floor rows. At h=2/27 tests (28,322,1464,1318), max caps (28,60,83,66), exactly the three listed rows. All pair-sum clocks independently confirm M=1/14 at t=1/14 for the first two and M=3/41 at t=17/41 for the third. Pair-clock completeness follows from opposite affine active slopes at any positive maximum below 1/2, as proved in [S570 transfer](https://github.com/eliottcassidy2000/each-problem/commit/f8f669c415107fd945847fcbff5d0dba8cb8100d).

Exact integer replay (all intermediate cross products far below the JS exact integer limit; guards included):
```js
function mul(a,b){let z=a*b;if(!Number.isSafeInteger(z))throw Error("overflow");return z}
const less=(a,b)=>mul(a[0],b[1])<mul(b[0],a[1]),mn=(a,b)=>less(a,b)?a:b,mx=(a,b)=>less(a,b)?b:a;
function clip(c,v,H,D){
 let out=[];for(let [l,r] of c){
  let i=Math.floor(mul(l[0],v)/l[1]),j=Math.floor(mul(r[0],v)/r[1]);
  for(let k=i;k<=j;k++){
   let L=mx(l,[D*k+H,D*v]),R=mn(r,[D*(k+1)-H,D*v]);
   if(less(L,R))out.push([L,R])
  }
 }return out
}
function width(c){let w=[0,1];for(let [l,r]of c)w=mx(w,[mul(r[0],l[1])-mul(l[0],r[1]),mul(r[1],l[1])]);return w}
for(let [H,D] of [[1,14],[2,27]]){
 let spine=[1,2,4,5,7,8,10,11,13],c=[[[0,1],[1,2]]];for(let v of spine)c=clip(c,v,H,D);
 let counts=[0,0,0,0],caps=[0,0,0,0],hits=[],early=0;
 function go(a,c){
  let r=4-a.length;if(!c.length){if(r)early++;else hits.push(a);return}if(!r)return;
  let w=width(c),bound=r===1?Math.floor(mul(2*H,w[1])/mul(D,w[0])):Math.floor(mul(r*2*H*(D-2*H),w[1])/mul(D*(D-2*r*H),w[0]));
  caps[a.length]=Math.max(caps[a.length],bound);
  for(let v=(a.at(-1)||1);v<=bound;v++){counts[a.length]++;go([...a,v],clip(c,v,H,D))}
 }
 go([],c);console.log({H,D,counts,caps,hits,early});
 for(let a of hits){
  let v=[...spine,...a],best=[0,1],t=[0,1];
  for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){let d=v[i]+v[j];for(let k=1;k<=d/2;k++){
   let p=Math.min(...v.map(w=>Math.min(w*k%d,d-w*k%d)));if(p*best[1]>best[0]*d){best=[p,d];t=[k,d]}
  }}console.log({a,best,t})
 }
}
```

Archive lenses: [physical Farey cells](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) preserve rational endpoints; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) isolate where an interval fails to survive; [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) motivate conditional next-height caps. Ramanujan and Littlewood's [all-height replacement closure](https://github.com/eliottcassidy2000/proven-conjectures/commit/aa933952b9a0d0ce968ceda5201f3d9971ae2c62) provides the related clipping method; this proof goes beyond the source 42-height scan and separately classifies the second-edge gap. It does not prove general LRC14.
