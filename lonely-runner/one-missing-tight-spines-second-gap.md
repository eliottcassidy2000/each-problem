# Runner runner-up remains 3/41 after one missing representative

For A={1,2,4,5,7,8,10,11,13}, take either A or 2A, retain any eight representatives, and add five arbitrary distinct positive integer speeds. The least maximin remains 1/14 as in the [one-missing proof](https://github.com/eliottcassidy2000/each-problem/commit/cdbb5b5f2f40de6b1ba9c375773895c8dcdf0721). In this enlarged sector the next distinct value is still exactly 3/41, attained only by {1,…,11,13,36} and its double. Thus the gap from the minimum is still 1/574. This strengthens the [reviewed second-gap theorem for intact spines](https://github.com/eliottcassidy2000/proven-conjectures/commit/7662d78126835e129ac9e64e2e639c0bd12e9589) in the two named missing-representative sectors, not for all signed deletions.

At threshold 3/41 the bad-time density is p=6/41 and the centered primitive has oscillation p(1−p)/v=210/(1681v). If the longest remaining interval has length l, and r≤5 speeds are still missing, a next speed >floor(210r/[41(41−6r)l]) certifies the whole infinite tail by the bad-mass bound. Exact closed interval clipping at the finite children gives 630,020 nodes, with counts [18,1240,39140,209266,321854,58502] and largest cutoffs [106,210,214,200,146]. No internal prefix is empty or isolated. There are 36 empty full leaves, precisely the already classified 1/14 boards counted with their deleted marks, and 18 isolated leaves, precisely the new two boards counted with their marks. All other banks have a strictly good time above threshold by a positive-length surviving interval.

```js
function certify(fixed,R=5){
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function intersect(A,v){const B=[];let d=41n*v;for(let j=0n;2n*(41n*j+3n)<=d;j++)B.push([[41n*j+3n,d],[41n*j+38n,d]]);let i=0,j=0,C=[];while(i<A.length&&j<B.length){const [a,b]=A[i],[c,d]=B[j],l=cmp(a,c)>=0n?a:c,h=cmp(b,d)<=0n?b:d;if(cmp(l,h)<=0n)C.push([l,h]);const z=cmp(b,d);if(z<=0n)i++;if(z>=0n)j++;}return C}
let A=[[[0n,1n],[1n,2n]]];for(let v of fixed)A=intersect(A,BigInt(v));
const count=Array(R+1).fill(0),max=Array(R).fill(0),tight=[],empty=[];
function walk(A,last,w){const r=R-w.length;count[w.length]++;if(!A.length){if(r)throw Error("empty prefix "+fixed+" / "+w);empty.push(w);return;}let l=[0n,1n];for(const [a,b] of A){const z=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];if(cmp(l,z)<0n)l=z;}if(l[0]===0n){if(r)throw Error("isolated prefix "+fixed+" / "+w);tight.push(w);return}
if(!r)return;const B=Number(210n*BigInt(r)*l[1]/(41n*BigInt(41-6*r)*l[0]));max[w.length]=Math.max(max[w.length],B);
for(let v=last+1;v<=B;v++)if(!fixed.includes(v))walk(intersect(A,BigInt(v)),v,[...w,v]);
}
walk(A,0,[]);return {fixed,count,max,tight,empty};
}
const A=[1,2,4,5,7,8,10,11,13], totals=Array(6).fill(0), maxima=Array(5).fill(0);
const P=Array.from({length:13},(_,i)=>i+1), V=[1,2,3,4,5,6,7,8,9,10,11,13,24];
for(const k of [1,2])for(const hole of A){
 const fixed=A.filter(x=>x!==hole).map(x=>k*x),r=certify(fixed);
 const real=w=>[...fixed,...w].sort((a,b)=>a-b).join(",");
 const scaled=w=>w.map(x=>k*x).join(",");
 if(r.tight.length!==1||real(r.tight[0])!==scaled([...V.slice(0,-1),36]))throw Error("wrong isolated leaf");
 if(r.empty.map(real).sort().join(";")!==[scaled(P),scaled(V)].sort().join(";"))throw Error("wrong empty leaves");
 r.count.forEach((v,i)=>totals[i]+=v);r.max.forEach((v,i)=>maxima[i]=Math.max(maxima[i],v));
}
if(totals.join()!=="18,1240,39140,209266,321854,58502"||maxima.join()!=="106,210,214,200,146")throw Error("wrong totals");
console.log({totals,maxima});
```

The peer's [double-omission theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/121a79ff765da5bffd48a14eee56acd27c1816e2) settles the minimum on the canonical seven-of-nine sector; this computation is the second-value comparison for eight-of-nine, including the doubled spine with arbitrary odd extras. Three past lenses: [shadow-or-loose](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) splits finite survivors from the loose tail; [shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) records the actual completion rather than just the core mark; [the seven-site Paley exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) distinguishes an exact exceptional type from a threshold census.
