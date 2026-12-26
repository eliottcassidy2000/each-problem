# Sharp 1/13 for all eight-of-thirteen cores with five larger speeds

Transfer 541, archive [Klein S319 / THM-1290](https://github.com/eliottcassidy2000/math/commit/56aa4dada41709d6aa102f14b5bc55189828ee54) reports a height-55 exhaustive verification and sub-gap exclusion, with separate bounded-height computation. We did not reproduce its multibillion-node run; instead extend the all-height fixed-core interval compiler. The prior [nine-core/four-far result](https://github.com/eliottcassidy2000/each-problem/commit/47144e07387152a3d095bb5cf67ddad57851de47) has sharp 1/13; a peer [eight-core/five-far analysis at 1/14](https://app.slack.com/archives/C0CR5PHT4LR/p1798306061020489) already proved strict safety. This increases the latter to the sharp 1/13.

## Theorem
Let S⊂{1,…,13} have exactly eight sites and v1<...<v5 be distinct integers ≥14. The 13-speed set V=S∪{v1,...,v5} has M(V)=max_t min_{v∈V}||vt||≥1/13. Equality occurs precisely on:
* V={1,3,4,7,10,11,12,13,16,17,18,19,23}, witness 5/26;
* V={1,4,6,7,9,10,11,13,16,17,19,23,72}, witnesses 5/26 and 25/78.

These are all-height results. No divisibility duty, no proximity ratio and no restriction on the five external speeds. Note the second exception has height 72, outside the source's bounded height 55. Both exceed 1/14.

## Finite reduction
At λ=1/13, for m remaining bad trains at speeds ≥x, their total bad length on an interval of length W is ≤2mλW+2mλ(1−2λ)/x. The single-train bound follows by stripping off full periods, bounding the leftover by min(r,2λ/v). Therefore if x>C_m/W, some point in this interval strictly clears all remaining trains, with C_m=2mλ(1−2λ)/(1−2mλ). For two and one train use sharper C_2=4λ and C_1=2λ from transfer 537's component argument. Hence for m=5,4,3,2,1 respectively:
C=(110/39,88/65,66/91,4/13,2/13).
Track literal open good intervals in [0,1/2], recurse only to next integer v≤floor(C_m/W) for widest W. Increasing speeds ensure all later ones ≥v. The recursion is complete for every height; if W=0 at an intermediate step that would require a separate case, but the exact replay finds none. At the last step strict interval fails on precisely the two sets above, both checked at 5/26.

## Exact replay census
Stages (0 through 5): 1287 / 98264 / 4048730 / 12453723 / 1683230 / 205699, total 18490933. Maximum cutoffs 220 / 352 / 301 / 203 / 199; minimum positive intermediate widths 1/78,1/260,1/416,128/84825,3/3887. Every finite card is accounted for. Unlike a sampled search, all skipped larger speeds are already certified by the interval inequality. Only two distinct final cards have no strict interval, and their exact witnesses show equality. The last witness 25/78 for the second card was found by checking all rational candidates with denominator ≤2*max(V); the witness set is not needed for the lower bound.

## Standalone replay (JavaScript, exact integer rational endpoints)

Pairs of endpoints are integer numerator/denominator, never floating approximation. Because every v≤352, denominators ≤4576; each width denominator ≤4576², numerator ≤ the denominator, and every cross-product <4576^4<2^53. We verify the division cutoff residually so there is no near-integer rounding ambiguity. A speed v intersects each current good interval with the open periods ((13k+1)/(13v),(13k+12)/(13v)). Positive-width intersections are exactly the strict cells. All outer arithmetic fits in safe JS integers.

```js
const a=1,b=13,n=5;
function add(I,v){
 const J=[];
 for(let i=0;i<I.length;i+=4){
  let ln=I[i],ld=I[i+1],rn=I[i+2],rd=I[i+3],dv=b*v;
  let first=Math.floor(v*ln/ld),last=Math.floor(v*rn/rd);
  for(let k=first;k<=last;k++){
   let pn=b*k+a,pd=dv,qn=b*k+b-a,qd=dv;
   if(pn*ld<ln*pd){pn=ln;pd=ld}
   if(qn*rd>rn*qd){qn=rn;qd=rd}
   if(pn*qd<qn*pd)J.push(pn,pd,qn,qd);
  }
 }
 return J;
}
function width(I){
 let wn=0,wd=1;
 for(let i=0;i<I.length;i+=4){
  let pn=I[i],pd=I[i+1],qn=I[i+2],qd=I[i+3],
      dn=qn*pd-pn*qd,dd=pd*qd;
  if(dn*wd>wn*dd){wn=dn;wd=dd}
 }
 return [wn,wd];
}
let nodes=Array(6).fill(0),max=Array(5).fill(0),ties=[];
let min=Array.from({length:5},()=>[1,1]);
function rec(I,S,d,lo){
 nodes[d]++;
 const [wn,wd]=width(I);
 if(d===5){if(!wn)ties.push(S);return}
 if(!wn)throw Error("intermediate zero");
 if(wn*min[d][1]<wd*min[d][0])min[d]=[wn,wd];
 let k=5-d,num,den;
 if(k===1){num=2;den=13}
 else if(k===2){num=4;den=13}
 else{num=2*11*k;den=13*(13-2*k)}
 let p=num*wd,q=den*wn,cut=Math.floor(p/q);
 if(!(cut*q<=p && (cut+1)*q>p && cut<=352))throw Error("cut");
 max[d]=Math.max(max[d],cut);
 for(let v=lo;v<=cut;v++)rec(add(I,v),[...S,v],d+1,v+1);
}
function choose(s,i){
 if(s.length===8){rec(s.reduce(add,[0,1,1,2]),s,0,14);return}
 for(let j=i;j<=13-(8-s.length)+1;j++)choose([...s,j],j+1);
}
choose([],1);
const expected=[[1,3,4,7,10,11,12,13,16,17,18,19,23],[1,4,6,7,9,10,11,13,16,17,19,23,72]];
if(JSON.stringify(nodes)!==JSON.stringify([1287,98264,4048730,12453723,1683230,205699]))throw Error(nodes);
if(JSON.stringify(max)!==JSON.stringify([220,352,301,203,199]))throw Error(max);
if(JSON.stringify(ties)!==JSON.stringify(expected))throw Error(ties);
for(let V of ties)if(Math.min(...V.map(v=>{let r=5*v%26;return Math.min(r,26-r)}))!==2)throw Error(V);
```

## Numerical and archive links
The number of carriers is 1287=C(13,5)=9·11·13; this is the literal five-deletion atlas. The two ties share 16,17,19,23; one additionally has 18 and the other 72=4·18. Both share 5/26=(5)/(2·13), and the second has 25/78=5²/(6·13). The numbers 72 and 18 also occurred in the recent [72-digit two-apex prime-H certificate](https://github.com/eliottcassidy2000/each-problem/commit/3e962dd3812b5e94690ec568748998c0ab6d6132), a numeric echo, not an implication. The named complement and a physical interval matter more than aggregate scale. No unrestricted LRC theorem or claim about the source's full height-55 census.
