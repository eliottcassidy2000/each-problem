# Transfer 1966: uniform strict margin for up to five arbitrary-height carries in both n14 floor shadows

Source [monad-compute S3](https://github.com/eliottcassidy2000/math/commit/2eb6c723984f663a0f6d377eebc7aa98b0552b10) and [bounded carry search](https://github.com/eliottcassidy2000/math/blob/2eb6c723984f663a0f6d377eebc7aa98b0552b10/04-computation/lrc_n14_carry_fiber_search_s612.py). The archived computation tests sum(carries)≤6 and the Boolean lattice of one carry per coordinate, using a floating screen and selective exact replay. Here the number of changed coordinates is bounded, but their positive carry magnitudes are **unbounded**, with a uniform gap rather than merely exclusion of the floor.

## Theorem

Let S be AP=(1,…,13) or V*=(1,…,11,13,24). Change any h distinct coordinates, 1≤h≤5, from u to u+27 k_u for any integer k_u≥1. Then the loneliness radius for the resulting thirteen speeds is strictly greater than
θ=27/364 = (1/14+1/13)/2.
In particular all such carried configurations exceed 1/14 by at least 1/364, independent of the carry heights. This excludes every new exact floor representative with up to five changed coordinates, even with infinite available carry magnitude. It complements rather than replaces the archived Boolean search at h≥6. No statement for arbitrary thirteen-speed sets or every carry is implied.

## Finite-to-infinite recurrence

Fix which named coordinates are changed. All untouched speeds define an intersection I of open intervals on [0,1/2] with ||ut||>θ. For a remaining tail of speed v, on any interval of length ℓ the unsafe set has measure at most 2θℓ+2θ/v. Partition the image interval into full periods and one residual interval of length below a period; the latter contributes at most the entire unsafe arc length 2θ. With r tails still missing and a positive-length component ℓ of I, all configurations in which every remaining v≥B are automatically strict-safe, for
B=floor(2θr/[(1−2θr)ℓ])+1.
Indeed 2θr<1 for r≤5 and the union of unsafe times has measure strictly below ℓ. No independence or equidistribution of different speeds is used.

Otherwise the smallest remaining tail is v<B, belonging to some still unused coordinate u and having v=u+27k, k≥1. Enumerate only these finitely many named possibilities, intersect I with the exact open safe intervals for v, and recurse with the other tails strictly larger than v. The classes modulo27 are distinct in both shadows, hence no tie in tail speed is possible. This covers each possible sorted tail bank, terminating when all tails are assigned, the width bound fires, or the strict intersection is empty. A failure from an empty intermediate intersection is logged rather than ignored. Every completed leaf in the tested range retains a positive-length component. Since each step deletes a tail label, recursion depth≤h and finite branching proves the unbounded conclusion. The same argument works for other rational θ with 2θh<1.

## Exact finite bank for θ=27/364

|shadow|changed seats|cores|recursive nodes by depth|max cutoffs by depth|
|--|--:|--:|--|--|
|AP|1|13|13,4|79|
|AP|2|78|78,70,1|75,72|
|AP|3|286|286,612,212,1|120,112,53|
|AP|4|715|715,3839,4075,554,0|143,161,131,45|
|AP|5|1287|1287,16007,112958,52645,1832,0|212,347,318,199,120|
|Vstar|1|13|13,2|56|
|Vstar|2|78|78,76,0|80,42|
|Vstar|3|286|286,753,244,0|142,98,45|
|Vstar|4|715|715,4379,5198,693,0|143,161,109,59|
|Vstar|5|1287|1287,18536,144839,72490,2730,0|212,347,315,209,102|

All 10 banks pass, with no empty strict intersection and no numerical tolerance. Floor and ceiling in the code below can be evaluated with integers: endpoint numerators/denominators below 364·347, products below 2^53 in intersection tests. For maximum interval selection the cross-products can exceed that bound, so use BigInt to compare and compute the cutoffs. The original direct replay chose the maximum with ordinary number comparisons (choosing any positive interval is sound); the supplied arithmetic avoids even potential comparison rounding. Nothing depends on using a provably longest interval.

## Standalone replay

```js
const A=27,N=364;
function maxlen(I){
 let best=null;
 for(let [a,d,c,e] of I){
   let num=BigInt(c)*BigInt(d)-BigInt(a)*BigInt(e),den=BigInt(d)*BigInt(e);
   if(num>0n&&(!best||num*best[1]>best[0]*den))best=[num,den]
 }
 return best
}
function fl(a,b){let q=a/b,r=a%b;return r<0n?q-1n:q}
function ceil(a,b){return -fl(-a,b)}
function inter(I,v){
 let out=[];
 for(let [a,b,c,d] of I){
   let jlo=Number(fl(BigInt(N*v*a-(N-A)*b),BigInt(N*b))+1n),
       jhi=Number(ceil(BigInt(N*v*c-A*d),BigInt(N*d))-1n);
   for(let j=jlo;j<=jhi;j++){
     let l=N*j+A,r=N*j+N-A,q=N*v;
     let L=l*b>a*q?[l,q]:[a,b],R=r*d<c*q?[r,q]:[c,d];
     if(L[0]*R[1]<R[0]*L[1])out.push([...L,...R])
   }
 }
 return out
}
const comb=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>comb(a.slice(i+1),k-1).map(z=>[x,...z]));
for(const [tag,S] of [["AP",Array.from({length:13},(_,i)=>i+1)],["Vstar",[1,2,3,4,5,6,7,8,9,10,11,13,24]]]){
 for(let h=1;h<=5;h++){
  let nodes=Array(h+1).fill(0),maxB=Array(h).fill(0),cores=0;
  function rec(I,R,lo,depth){
   nodes[depth]++;let len=maxlen(I);if(!len)return false;
   let r=R.length;if(!r)return true;
   let B=Number(BigInt(2*A*r)*len[1]/(BigInt(N-2*A*r)*len[0])+1n);maxB[depth]=Math.max(maxB[depth],B);
   for(let i=0;i<R.length;i++){
    let u=R[i],a=Math.max(1,Math.ceil((lo-u)/27));
    for(let v=u+27*a;v<B;v+=27)
      if(!rec(inter(I,v),R.filter((_,j)=>i!==j),v+1,depth+1))return false
   }
   return true
  }
  for(const R of comb(S,h)){
   cores++;let I=[[0,1,1,2]];
   for(let u of S)if(!R.includes(u))I=inter(I,u);
   if(!rec(I,R,1,0))throw Error("empty strict intersection "+tag+" "+h)
  }
  console.log({tag,h,cores,nodes,maxB});
 }
}
```

Three archive lenses: [exact carry shadows](https://github.com/eliottcassidy2000/math/commit/2eb6c723984f663a0f6d377eebc7aa98b0552b10), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), and [killer offset](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d). Compare [the prior all-core arbitrary multiple-tail compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/f24ec0296ac3b97e56ed22c19a3efc4d276610e6) and [the two-hole all-height peer proof](https://github.com/eliottcassidy2000/each-problem/commit/8d9c2370639349cd8cf373db88236792e2955a54). The named modulo27 tails reduce the finite search but do not supply independent phases. All statements are for specified shadows.

Independent audit completed: a separate exact half-circle implementation reproduces every h=1,…,5 depth count at θ=27/364 for both shadows. Largest inclusive cutoff 346 (first paid speed347). The provided BigInt comparison and quotient replay also reproduced all counts. h6 not claimed in this version.
