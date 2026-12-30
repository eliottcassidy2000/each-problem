# S286 transfer: actual unit homometric switches on cyclic order 15

2026-12-30. Frozen source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/wildcard/PROOF.md . Chronological index 5343, S286, transfer 696/5415.

The archive's common-toggle law asks for two homometric cuts and a subset of common sites releasing an actual gap 2. Its order-13 best displayed gap is 44. **Two actual cyclic 15-vertex cores now give unit full-central switches**, after adding the root (16 sites), with no formal signed-subtraction fiction. Furthermore no unit switch exists on *any* fixed-cardinality layer of any cyclic order-13 core, and at order 15 exactly two multiplier-orbits of orientations admit a unit switch. These finite classifications do not cover general noncyclic vertex-transitive cores or other orders.

## Exact witnesses

Use integers mod15 for the core and a new labelled root whose outneighbors are its cut. All sets below are literal. In each initial pair B is a translate of A, so homometry is automatic. The common toggle set changes actual root arcs in both replicas. Inherited W is reconstructed by literal directed Hamilton path subset DP.

**I.** Increments {1,2,3,5,6,8,11}. A={0,1,2,4}, B={2,3,4,6}; R={5,7,8,10,12}. A,B initially both have H=1,216,842,887. The common-toggle local gap contributions are

 76,898 - 208,492 + 3,110,752 - 3,407,296 + 428,136 = -2.

Final cuts masks 5559,5628 (bit i indicates membership). Literal DP gives H=1,447,557,187 and 1,447,557,189. Common full central non-H packet (h,Q,U,V,d,e)=(196922055,5260804140,3235251306,2222474889,78768822,118153233).

**II.** Increments {1,2,3,4,5,8,9}. A={0,2,6}, B={4,6,10}; R={5,6,13}. Both initially H=1,032,655,175. Contributions

 1,864,414 - 868,266 - 996,150 = -2.

Final cuts masks 8229,9264. Literal DP gives H=1,218,208,757 and 1,218,208,759. Common packet (197094945,5262953280,1547990501,3912057724,144536293,52558652).

The deletion counts share gcd 15, as expected because a vertex-transitive order-15 core has 15 dividing its Hamilton count (equal start count at every vertex). The first has factorization 3*5*11^2*108497. These are literal unit switches but not the pairwise coprime complete digit supply required by the archive's additive theorem. They do not by themselves span a gapless interval or renew indefinitely.

## Finite classification, stronger than a homometry-only search

In a cyclic core, every two size-k cuts have the same non-H packet; their H difference is the negative difference of induced pair sums of W. For each cyclic orientation up to multiplying its increment set by a unit of Z/n, reconstruct W, enumerate ALL labelled cuts (not merely homometric ones), and sort distinct energy values separately for each k. Adjacent distinct energy differences suffice for the minimum and all unit gaps. At n13 the 64 skew increment choices have six multiplier orbits. In lexicographic bit-mask representative order used below, minima are 96,36262,294,12,132,154. Thus **no unit gaps anywhere in the order13 cyclic class**. For the homometric construction the 7264 simultaneous-translation representatives of distinct unordered homometric pairs supply 1,976,384 common-toggle choices per orientation; the minima agree with these unrestricted layer minima. For n15, the 128 skew choices have sixteen multiplier orbits. Their exact results:

|increment set|least positive layer gap|number of distinct adjacent unit energy pairs over all k|
|---|---:|---:|
|1,2,3,4,5,6,7|268|0|
|1,13,3,4,5,6,7|884|0|
|1,2,3,11,5,6,7|110|0|
|1,2,12,11,5,6,7|221292|0|
|1,2,3,4,10,6,7|2290|0|
|1,13,3,4,10,6,7|459450|0|
|1,2,3,4,5,9,7|238|0|
|1,2,12,4,5,9,7|344|0|
|1,2,3,11,5,9,7|878|0|
|1,2,12,11,5,9,7|572|0|
|1,2,3,4,10,9,7|58|0|
|1,2,12,4,10,9,7|382|0|
|1,2,3,4,5,6,8|32|0|
|1,2,3,11,5,6,8|2|6|
|1,2,3,11,10,6,8|62|0|
|1,2,3,4,5,9,8|2|6|

The two unit rows have six adjacent unit pairs each, counting distinct energy pairs in separate cardinalities (includes complement cards). To recover homometric seeds at n15, group cuts by cardinality and all seven cyclic autocorrelations, reduce unordered pairs by simultaneous translation (34548 representatives), and expand the archive common-toggle additive polynomial. The displayed first and second witnesses are enough for the positive statement; the all-layer test establishes the complete orientation classification without expanding all n15 toggle lists.

## Reproducible exact integer checks

The code below regenerates all layer minima and counts; it also independently verifies actual Hamilton counts, local gap and full packet for the two witnesses. All sums fit exactly in IEEE integer range: for these sizes naive upper bounds by (n+1)n! are below 2^53. The only reductions use genuine multiplication of cyclic sites and exact fixed-cardinality energies, not unproved statistical assumptions.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const pc=a=>{let c=0;while(a){a&=a-1;c++}return c};
const ori=S=>S.reduce((m,d)=>m|(1<<d),0);
function orientations(p){
 let units=Array.from({length:p-1},(_,i)=>i+1).filter(x=>gcd(x,p)===1),out=[];
 for(let a=0;a<1<<((p-1)/2);a++){
  let S=Array.from({length:(p-1)/2},(_,i)=>a>>i&1?p-i-1:i+1);
  if(ori(S)===Math.min(...units.map(u=>ori(S.map(d=>d*u%p)))))out.push(S);
 }
 return out;
}
function DP(p,S,cut=null){
 let q=p+(cut!==null?1:0),N=1<<q,full=N-1,out=Array(q).fill(0),inn=[];
 for(let i=0;i<p;i++)for(let d of S)out[i]|=1<<((i+d)%p);
 if(cut!==null)for(let i=0;i<p;i++)if(cut>>i&1)out[p]|=1<<i;else out[i]|=1<<p;
 for(let i=0;i<q;i++){let z=0;for(let j=0;j<q;j++)if(out[j]>>i&1)z|=1<<j;inn.push(z)}
 let end=new Float64Array(N*q),start=new Float64Array(N*q);
 for(let i=0;i<q;i++)end[(1<<i)*q+i]=start[(1<<i)*q+i]=1;
 for(let m=1;m<N;m++){if(!(m&(m-1)))continue;
  for(let u=m;u;u&=u-1){let bit=u&-u,i=31-Math.clz32(bit),sub=m^bit,a=0,b=0;
   for(let v=sub&inn[i];v;v&=v-1)a+=end[sub*q+31-Math.clz32(v&-v)];
   for(let v=sub&out[i];v;v&=v-1)b+=start[sub*q+31-Math.clz32(v&-v)];
   end[m*q+i]=a;start[m*q+i]=b;
  }
 }
 let h=0;for(let i=0;i<q;i++)h+=end[full*q+i];
 if(cut!==null)return h;
 let W=[0];for(let d=1;d<p;d++){let w=0;for(let m=0;m<N;m++){
  let n=full^m;w+=end[m*p]*start[n*p+d]+end[m*p+d]*start[n*p]
 }W.push(w)}
 return {h,W};
}
function layers(p,W){
 let N=1<<p,energy=new Float64Array(N),bins=Array.from({length:p+1},()=>new Set());
 bins[0].add(0);
 for(let m=1;m<N;m++){let bit=m&-m,i=31-Math.clz32(bit),sub=m^bit,v=energy[sub];
  for(let u=sub;u;u&=u-1)v+=W[(31-Math.clz32(u&-u)-i+p)%p];
  energy[m]=v;bins[pc(m)].add(v);
 }
 let least=Infinity,units=0;
 for(let bin of bins){let a=[...bin].sort((x,y)=>x-y);for(let i=1;i<a.length;i++){
  let d=a[i]-a[i-1];least=Math.min(least,d);if(d===2)units++;
 }}
 return [least,units];
}
let expected={13:[96,36262,294,12,132,154],15:[268,884,110,221292,2290,459450,238,344,878,572,58,382,32,2,62,2]};
for(let p of [13,15]){
 let rs=orientations(p).map(S=>layers(p,DP(p,S).W));
 if(rs.map(x=>x[0]).join()!=expected[p].join())throw Error("layer minima");
 if(rs.some(([m,u])=>u!==(m===2?6:0)))throw Error("unit count");
 console.log(p,rs);
}
for(let {S,a,b,R,expectedH,expectedPacket} of [
 {S:[1,2,3,5,6,8,11],a:23,b:92,R:5536,expectedH:[1216842887,1216842887,1447557187,1447557189],expectedPacket:[196922055,5260804140,3235251306,2222474889,78768822,118153233]},
 {S:[1,2,3,4,5,8,9],a:69,b:1104,R:8288,expectedH:[1032655175,1032655175,1218208757,1218208759],expectedPacket:[197094945,5262953280,1547990501,3912057724,144536293,52558652]}
]){
 if((a^b)&R)throw Error("not a common toggle");
 let {h,W}=DP(15,S),r=W.reduce((x,y)=>x+y,0)/2,Q=2*h+15*r,k=pc(a^R);
 let hs=[a,b,a^R,b^R].map(m=>DP(15,S,m));
 let packet=[h,Q,h+k*(Q-h)/15,h+(15-k)*(Q-h)/15,h*(15-k)/15,h*k/15];
 let g=0;for(let i=0;i<15;i++)if(R>>i&1)for(let j=0;j<15;j++)g-=(1-2*(a>>i&1))*W[(j-i+15)%15]*((a>>j&1)-(b>>j&1));
 if(hs.join()!=expectedH.join()||packet.join()!=expectedPacket.join()||g!==-2)throw Error("witness");
 console.log(hs,packet,g);
}
```

This is a finite positive extension of the prior homometric phase-breaker bridge, with an exact small-order negative contrast. It does not prove Chan–Pak.
