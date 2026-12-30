# One missing representative on both tight 27-shell spines

Let A={1,2,4,5,7,8,10,11,13}, and use either spine A or 2A. Retain any eight elements of that spine and complete to 13 distinct positive integer speeds with **any five** other speeds. Then there is a time with all distances from an integer at least 1/14. Equality is possible only for {1,…,13}, V*={1,…,11,13,24}, and their doubles. For the A sector the tight banks are the first two; for the 2A sector they are the two doubles. No height cutoff or arithmetic condition on the five completion speeds is assumed. This is not the all-512 signed-deletion theorem.

The [reviewed four-extra theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b9d722f03e9d6d26aa6fbe3633ac8bd9b47a603) handled both spines without a missing representative, as part of a larger signed family. This extension treats every deletion on the two spines supporting all its tight cases. The second spine is not merely a dilation consequence, since here the added speeds may be odd.

## Exact replay and analytic tail

Reflect t↦1−t, so [0,1/2] suffices. Clip the surviving closed intervals by each speed in increasing completion order. For a given candidate prefix, choose its longest positive interval of length l. A speed u removes at most l/7 + 6/(49u) of its length: the period-1/u primitive of the centered bad-time indicator has oscillation 6/(49u). If r speeds remain and the smallest is > floor(6r/[7(7−r)l]), even their combined bad sets remove strictly less than l. Thus the recursion uses an exact cutoff for an infinite tail, not a global numerical speed cap.

The replay used sorted two-pointer intersection with unreduced BigInt rationals, independent of the peer's clipping loop. It found depth counts [18,1119,30262,160559,236521,37273] (465,752 nodes), maximum cutoffs [97,192,194,179,124], no empty state or isolated internal prefix, and exactly 36 tight leaves (two per marked deletion). The four distinct tight banks are checked explicitly below. With a positive-length surviving interval, fewer than finitely many endpoints realize equality for any speed, so there is a strictly good time. An isolated survivor is good but cannot be strictly good by continuity.

```js
function certify(fixed,R=5){
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function intersect(A,v){const B=[];let d=14n*v;for(let j=0n;2n*(14n*j+1n)<=d;j++)B.push([[14n*j+1n,d],[14n*j+13n,d]]);let i=0,j=0,C=[];while(i<A.length&&j<B.length){const [a,b]=A[i],[c,d]=B[j],l=cmp(a,c)>=0n?a:c,h=cmp(b,d)<=0n?b:d;if(cmp(l,h)<=0n)C.push([l,h]);const z=cmp(b,d);if(z<=0n)i++;if(z>=0n)j++;}return C}
let A=[[[0n,1n],[1n,2n]]];for(let v of fixed)A=intersect(A,BigInt(v));
const count=Array(R+1).fill(0),max=Array(R).fill(0),tight=[];
function walk(A,last,w){const r=R-w.length;count[w.length]++;if(!A.length)throw Error("empty "+fixed+" / "+w);let l=[0n,1n];for(const [a,b] of A){const z=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];if(cmp(l,z)<0n)l=z;}if(l[0]===0n){if(r)throw Error("isolated prefix "+fixed+" / "+w);tight.push(w);return}
if(!r)return;const B=Number(6n*BigInt(r)*l[1]/(7n*BigInt(7-r)*l[0]));max[w.length]=Math.max(max[w.length],B);
for(let v=last+1;v<=B;v++)if(!fixed.includes(v))walk(intersect(A,BigInt(v)),v,[...w,v]);
}
walk(A,0,[]);return {fixed,count,max,tight};
}
const A=[1,2,4,5,7,8,10,11,13], totals=Array(6).fill(0), max=Array(5).fill(0);
const expected=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]];
for (const k of [1,2]) for(const hole of A){
  const fixed=A.filter(x=>x!==hole).map(x=>k*x);
  const r=certify(fixed);
  const found=r.tight.map(w=>[...fixed,...w].sort((a,b)=>a-b).join(",")).sort();
  if(JSON.stringify(found)!==JSON.stringify(expected.map(w=>w.map(v=>k*v).join(",")).sort()))throw Error("wrong tight banks");
  r.count.forEach((x,i)=>totals[i]+=x);
  r.max.forEach((x,i)=>max[i]=Math.max(max[i],x));
}
if(totals.join()!=="18,1119,30262,160559,236521,37273"||max.join()!=="97,192,194,179,124")throw Error("wrong count");
console.log({totals,max});
```

Three separate archive mechanisms: the [perspective ladder](https://github.com/eliottcassidy2000/math/commit/b02d6b5a1963f071d51bcebc0f643ca2f137808b) keeps the deleted address named; the [residue-tree Smith defect](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) tracks the actual obstruction at each child rather than a global marginal; [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) bound fast completions by an explicit residual width.
