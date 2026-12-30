# All 36 seven-fixed canonical spines: six arbitrary extra speeds, with no height restriction

This completes every double omission from the canonical nine-site unit spine U={1,2,4,5,7,8,10,11,13}. It extends the [eight-fixed theorem](https://github.com/eliottcassidy2000/each-problem/commit/2cc37cf087189dd3df94c18f99ab9009cb0f6993) and the initial [seven-fixed omit {1,7} calculation](https://github.com/eliottcassidy2000/each-problem/commit/7f66eb893b73e8987357ca584500ce326daf5b51).

**Theorem.** Every thirteen-speed set V of distinct positive integers containing at least seven elements of U satisfies M(V)>=1/14. Equality occurs only for the arithmetic progression {1,...,13} and the already known V*={1,...,11,13,24}. Every other such tuple has positive-length strictly-safe witness mass at 1/14, so its maximum is strictly larger.

For each pair H⊆U with |H|=2, take the fixed spine U\H and allow six distinct arbitrary integer speeds outside it. The same exact interval argument works at r<=6<7; the height is completely unbounded.

## Infinite-tail proof and exact half-circle enumeration

The fixed seven include at least one even speed, so t=1/2 is unsafe; t=0 is unsafe as well. All integer phase distances are invariant under t→1−t, and thus every connected component in the closed half-circle [0,1/2] is mirrored separately. It suffices to enumerate the exact retained closed intervals in this half-circle.

For one speed v the safe set is the union over j of [(14j+1)/(14v),(14j+13)/(14v)]. Its open bad indicator has mean 1/7 and its mean-zero primitive has period1/v and oscillation6/(49v), so its bad measure on a real interval of length l is at most l/7+6/(49v). At a prefix, let l be the longest positive safe interval and r the number of unknown speeds still to be inserted. If the next (smallest remaining) speed exceeds

    B=floor(6r/[7(7−r)l]),

all r bad sets have union measure strictly less than l on that interval. This certifies every such completion simultaneously with a positive-length good set even for arbitrarily large heights. For the remaining finite branch, test each next speed between the previous speed plus one and B, omitting only speeds in the fixed seven. At complete leaves, existence of a positive-length interval implies strict safety after avoiding the finitely many equality events. Isolated-only leaves have exactly the floor maximum by continuity. No positive interval need survive in those final leaves.

For the last speed v the interval test can be made without constructing the last union: on any existing [a,b], write

    L=(14va−13)/14, H=(14vb−1)/14.

A new safe interval intersects it weakly iff ceil(L)<=H; intersection has positive length iff a<b and floor(L)+1<H. Both tests simply ask whether there is an integer j satisfying the endpoint conditions. This retains finite equality witnesses and speeds up the finite branch.

## Complete finite bank

The 36 omission cases give aggregate depth counts

    [36,3627,335393,14786155,4171100,858009,39965]
    total 20,194,285 nodes
    maximum branch cutoffs [117,292,389,314,189,84]
    fast-only internal nodes 19,145,911.

Every internal node has positive-length surviving intervals. Every full leaf is nonempty. For each omission pair h1,h2 there are exactly two isolated-only leaves: the sorted sets {h1,h2,3,6,9,12} and {h1,h2,3,6,9,24}. Adding the fixed seven reconstructs the same two tight speed sets, not 72 different extremizers. Their exact threshold time deck is {1,3,5,9,11,13}/14 by the earlier canonical calculation.

|omitted pair|counts at depths 0..6|max B at depths 0..5|fast-only|
|---|---|---|---:|
|1,2|1,89,7185,279237,62378,6232,649|96,240,320,259,130,52|337071|
|1,4|1,110,10760,504799,152660,26724,1099|117,292,389,313,181,75|661254|
|1,5|1,110,10760,502009,116433,15099,438|117,292,389,313,152,52|615408|
|1,7|1,110,10702,495573,62940,5714,292|117,292,389,313,152,52|553202|
|1,8|1,110,10739,498960,85674,11704,595|117,292,389,313,181,75|581884|
|1,10|1,110,10760,501840,108510,17785,954|117,292,389,313,181,75|610165|
|1,11|1,90,7408,288502,64492,9262,309|97,242,322,259,124,52|351061|
|1,13|1,95,8088,330508,61066,6177,326|102,255,340,275,130,52|387242|
|2,4|1,110,10968,516309,212169,52878,1698|117,292,389,313,152,58|750026|
|2,5|1,110,11126,524630,208882,48227,2031|117,292,389,313,152,58|750541|
|2,7|1,110,10808,503518,101034,16143,968|117,292,389,313,152,58|603652|
|2,8|1,110,10981,513675,166304,32913,1552|117,292,389,313,152,58|687501|
|2,10|1,110,11114,523426,215802,61075,3114|117,292,389,313,152,62|767102|
|2,11|1,90,7517,296841,109411,22258,915|97,242,322,259,124,52|410326|
|2,13|1,95,8425,345724,103328,18576,805|102,255,340,275,130,52|450505|
|4,5|1,110,11126,528313,282827,83007,2754|117,292,389,313,181,82|853383|
|4,7|1,110,10808,504930,122474,26123,1306|117,292,389,313,152,58|633021|
|4,8|1,110,10824,504039,119759,19999,1283|117,292,389,313,189,52|623199|
|4,10|1,110,11114,527272,287341,103311,4169|117,292,389,314,181,84|874655|
|4,11|1,90,7517,296311,111228,22076,1116|97,242,322,259,124,52|411222|
|4,13|1,95,8332,343007,128868,28584,1120|102,255,340,275,150,63|480404|
|5,7|1,110,10704,498547,88697,15671,912|117,292,389,313,152,59|587813|
|5,8|1,110,10981,512620,160292,29516,1362|117,292,389,313,168,73|677995|
|5,10|1,110,10736,498193,73085,14482,1049|117,292,389,313,152,73|573570|
|5,11|1,90,7467,292645,85635,14931,494|97,242,322,259,124,60|378571|
|5,13|1,95,8362,344348,120902,23323,646|102,255,340,275,130,65|469350|
|7,8|1,110,10628,493003,66552,6678,574|117,292,389,313,152,52|554597|
|7,10|1,110,10805,500160,77814,12034,965|117,292,389,313,152,62|576535|
|7,11|1,90,7375,285621,42798,6150,359|97,242,322,259,124,52|326281|
|7,13|1,95,8143,330929,48010,6711,424|102,255,340,275,128,52|376497|
|8,10|1,110,10826,507163,173121,32816,1955|117,292,389,314,181,75|688201|
|8,11|1,71,4835,155115,59974,8042,611|78,195,260,210,124,53|212513|
|8,13|1,95,8369,342090,88312,13441,733|102,255,340,275,140,52|428428|
|10,11|1,90,7447,290052,73909,13637,986|97,242,322,259,125,62|364643|
|10,13|1,77,5639,195359,83758,19073,1023|84,210,280,226,118,62|283688|
|11,13|1,80,6014,210887,44661,7637,379|87,217,289,232,104,52|254405|

Reproducible exact verifier (Node JavaScript; raw integer fractions). Every actual speed that enters a finite branch is ≤389, certified by the guard in the code. Thus endpoint numerators and denominators are at most 14·389=5446 (or 2 for 1/2); cross products comparing interval lengths are at most 5446^4<2^53, and all other arithmetic products are smaller. IEEE integer representations are therefore exact. Division only proposes an integer floor, which is then corrected by integer cross-product comparisons; no floating threshold comparisons are used. The analytic tail already pays every speed greater than the actual B at each node.

```js
function floor(n,d){
 let q=Math.floor(n/d);
 if(q*d>n)q--;else if((q+1)*d<=n)q++;
 return q;
}
function clip(A,v){
 let Z=[],dv=14*v;
 for(let i=0;i<A.length;i+=4){
  let an=A[i],ad=A[i+1],bn=A[i+2],bd=A[i+3],
      lo=Math.max(0,floor(dv*an-13*ad,14*ad)),
      hi=floor(dv*bn-bd,14*bd);
  for(let j=lo;j<=hi;j++){
   let left=dv*an>(14*j+1)*ad,right=dv*bn<(14*j+13)*bd;
   let ln=left?an:14*j+1,ld=left?ad:dv,
       rn=right?bn:14*j+13,rd=right?bd:dv;
   if(ln*rd<=rn*ld)Z.push(ln,ld,rn,rd);
  }
 }
 return Z;
}
function last(A,v){
 let weak=false,dv=14*v;
 for(let i=0;i<A.length;i+=4){
  let an=A[i],ad=A[i+1],bn=A[i+2],bd=A[i+3],
      lo=dv*an-13*ad,ld=14*ad,hi=dv*bn-bd,hd=14*bd;
  let j=floor(lo,ld)+1;
  if(an*bd<bn*ad&&j*hd<hi)return 2;
  j=-floor(-lo,ld);
  if(j*hd<=hi)weak=true;
 }
 return weak?1:0;
}
const U0=[1,2,4,5,7,8,10,11,13];
let total=Array(7).fill(0),globalB=Array(6).fill(0),totalFast=0;
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){
 let omit=[U0[i],U0[j]],U=U0.filter(x=>!omit.includes(x)),X=[0,1,1,2];
 for(let v of U)X=clip(X,v);
 let counts=Array(7).fill(0),maxB=Array(6).fill(0),fast=0,zero=[],path=[];
 function walk(A,d,prev){
  let r=6-d;counts[d]++;
  let ln=0,ld=1;
  for(let i=0;i<A.length;i+=4){
   let z=A[i+2]*A[i+1]-A[i]*A[i+3],w=A[i+1]*A[i+3];
   if(z*ld>ln*w){ln=z;ld=w}
  }
  if(!ln)throw Error("empty/isolated internal "+omit+" "+path);
  let B=floor(6*r*ld,7*(7-r)*ln);
  if(B>389)throw Error("range bank");
  if(B>maxB[d])maxB[d]=B;
  if(B<=prev){fast++;return}
  for(let v=prev+1;v<=B;v++)if(!U.includes(v)){
   path.push(v);
   if(r===1){
    counts[6]++;let s=last(A,v);
    if(!s)throw Error("empty leaf "+omit+" "+path);
    if(s===1)zero.push(path.slice());
   }else walk(clip(A,v),d+1,v);
   path.pop();
  }
 }
 walk(X,0,0);
 let expected=[omit.concat([3,6,9,12]).sort((a,b)=>a-b),
               omit.concat([3,6,9,24]).sort((a,b)=>a-b)];
 if(JSON.stringify(zero)!==JSON.stringify(expected))
  throw Error("unexpected isolated leaves "+omit);
 counts.forEach((x,d)=>total[d]+=x);
 maxB.forEach((x,d)=>globalB[d]=Math.max(globalB[d],x));
 totalFast+=fast;
 console.log({omit,counts,maxB,fast,zero});
}
if(JSON.stringify(total)!==JSON.stringify([36,3627,335393,14786155,4171100,858009,39965])||
 JSON.stringify(globalB)!==JSON.stringify([117,292,389,314,189,84])||
 totalFast!==19145911)throw Error("aggregate");
```

The all-height argument is the periodic mass bound, not the observed maximum cutoff; the latter only bounds the remaining finite prefix bank after every larger branch was already paid. The method requires r<7 for a positive union-bound margin and therefore does not by itself handle six fixed speeds and seven arbitrary extras. This resolves the seven-of-nine canonical-subset sector, not all fourteen-runner configurations or arbitrary unit-shell lifts.