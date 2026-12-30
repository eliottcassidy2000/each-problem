# Transfer 469 — Klein S84: high-symmetry order-nine census and marked reversal fibers

Source: [Klein 2026-07-01 S84, HYP-3819](https://github.com/eliottcassidy2000/math/commit/70ae217f68d46cd5c7c2ff2fd474952ca17432f4). The preceding transfer 468 disproves the proposed all-order lower bound on excess using n=23. Here compute the requested order-nine statistic, and distinguish the converse-fixed locus from the whole fiber.

## Exact census

At order nine the distinct tournament classes with automorphism group order >9 have the following distribution (SC means self-converse, not strongly connected):

| Aut order | all | SC |
|---:|---:|---:|
|15|8|0|
|21|4|2|
|27|1|1|
|81|1|1|
|total|14|4|

Completeness: every tournament automorphism group has odd order, since an involution would exchange two vertices and reverse their required arc. Its order divides 9!. If 5 or 7 divides it, Cauchy's theorem supplies a permutation of that cycle type (respectively one 5-cycle or one 7-cycle). Otherwise the order is a power of 3, and >9 means at least 27. Choose a central element of order 3 in this 3-group. If its support is 6 or 9, it already has one of the first two enumerated types. If its support is 3, the group preserves that triple and its six-point complement. The complement action has order at least 9, since the kernel acts on three sites and has size at most 3. Every element of the group now has order at most 3 (an order-nine permutation would be a 9-cycle). Choose one nonidentity element on the complement and, if its restriction to the triple is identity, multiply by the central 3-cycle. This produces an order-three element supported on at least six vertices. These are exactly the four types in the replay.

Orbit counts, high-automorphism labelled boards within each fixed bank, new classes after deduplication:

- `120453678`: 14 bits, 352 high, 6 new classes.
- `120453786`: 12 bits, 100 high, 0 new classes.
- `123405678`: 12 bits, 256 high, 8 new classes.
- `123456078`: 6 bits, 16 high, 0 new classes.

## The fixed locus does not trap a self-converse class

A Hamilton path relabels the board to path positions. Aut acts freely on the paths; the resulting tiling fiber has H/Aut points. A path gives a blue point precisely when reversing its position labels is an anti-automorphism. This condition is invariant under Aut. Consequently the number of blue tilings is the count of such paths divided by Aut, not H/Aut.

| Aut | H | blue paths | total tilings | blue tilings | sorted scores |
|---:|---:|---:|---:|---:|---|
|21|189|63|9|3|0,4,4,4,4,4,4,4,8|
|27|27|27|1|1|1,1,1,4,4,4,7,7,7|
|81|3159|891|39|11|4,4,4,4,4,4,4,4,4|
|21|2205|63|105|3|1,4,4,4,4,4,4,4,7|

The regular lexicographic product C3[C3] (three directed triangles in a directed triangle of modules) has Aut 81, but 28 out of its 39 tilings lie **outside** W. The strongly connected nine-site Paley extension in the last row has 102 of its 105 tilings outside W. The ordinal sum of three directed triangles is self-converse and all its tilings are blue. Thus self-converse means meeting W, not containment. High Aut by itself does not price the size of the fiber relative to other classes: the non-SC census has fibers of size 3, while one high-Aut SC class has 105. The archived rarity argument therefore does not establish an independent dimension penalty even before the order-23 obstruction.

The arithmetic echo is exact but separate: quadratic Gauss sum g(3)g(7)=-sqrt(21), while g(21)=+sqrt(21) for the CRT product character. Quadratic reciprocity supplies the opposite CRT sign because both primes are 3 mod 4. The *signed* field norm of sqrt(21) in Q(sqrt(21)) is -21, absolute norm 21. |Aut(Paley7)|=21 agrees with the absolute norm, not a proved covering-min certificate.

## Replay

This standalone JavaScript (Node or another modern JS engine) uses no external packages. Color refinement is used only to restrict isomorphism search; the subsequent exact adjacency check covers every color-preserving permutation. Canonical representatives are stored by exact isomorphism, not by hash equality. Orbit bit order is lexicographic unordered-pair order, with orientation fixed along the orbit.

```js
const n=9;
function profile(A){
 let c=A.map(r=>r.reduce((a,b)=>a+b,0));
 for(let k=0;k<n;k++){
  let keys=A.map((r,i)=>[c[i],...Array.from(new Set(c)).sort((a,b)=>a-b).map(j=>r.reduce((s,x,v)=>s+x*(c[v]===j),0))].join(","));
  let ks=[...new Set(keys)].sort(), d=keys.map(k=>ks.indexOf(k));
  if(new Set(d).size===new Set(c).size)return {c:d,key:ks.join("|")+":"+d.slice().sort().join(",")};c=d;
 }throw Error("refinement");
}
function iso(A,B,pa,pb,cap=Infinity){
 if(pa.key!==pb.key)return 0;
 let p=Array(n).fill(-1),used=Array(n).fill(false),cnt=0;
 let ord=[...Array(n).keys()].sort((i,j)=>pa.c.filter(x=>x===pa.c[i]).length-pa.c.filter(x=>x===pa.c[j]).length);
 let cand=ord.map(i=>[...Array(n).keys()].filter(v=>pb.c[v]===pa.c[i]));
 function rec(k){
  if(k===n){cnt++;return;}let i=ord[k];
  for(let v of cand[k]){
   if(used[v])continue;let ok=true;
   for(let l=0;l<k;l++)if(A[i][ord[l]]!==B[v][p[ord[l]]]){ok=false;break;}
   if(!ok)continue;p[i]=v;used[v]=true;rec(k+1);used[v]=false;if(cnt>=cap)return;
  }
 }rec(0);return cnt;
}
let reps=[],stats=[];
for(let sigma of [[1,2,0,4,5,3,6,7,8],[1,2,0,4,5,3,7,8,6],[1,2,3,4,0,5,6,7,8],[1,2,3,4,5,6,0,7,8]]){
 let seen=new Set(),orbs=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(seen.has(i*n+j))continue;let orb=[],a=i,b=j;
  do{orb.push([a,b]);seen.add(Math.min(a,b)*n+Math.max(a,b));a=sigma[a];b=sigma[b];}while(a!==i||b!==j);orbs.push(orb);
 }
 let high=0,before=reps.length;
 for(let mask=0;mask<(1<<orbs.length);mask++){
  let A=Array.from({length:n},()=>Array(n).fill(0));
  orbs.forEach((orb,k)=>{for(let [a,b] of orb){A[a][b]=(mask>>k)&1;A[b][a]=1-A[a][b];}});
  let pa=profile(A),aut=iso(A,A,pa,pa);if(aut<=9)continue;high++;
  if(reps.some(r=>r.aut===aut&&iso(A,r.A,pa,r.pa,1)))continue;
  let B=A.map((r,i)=>r.map((_,j)=>A[j][i])), pb=profile(B),sc=!!iso(A,B,pa,pb,1);
  reps.push({A,pa,aut,sc,mask,sigma});
 }
 stats.push({sigma,orbits:orbs.length,high,newClasses:reps.length-before});
}
let hist={};for(let r of reps){hist[r.aut]??=[0,0];hist[r.aut][0]++;hist[r.aut][1]+=r.sc?1:0;}
console.log(stats,hist);
for(let r of reps){
 let A=r.A,p=[],H=0,blue=0;
 function dfs(mask){
  if(p.length===n){H++;let ok=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[p[i]][p[j]]!==A[p[n-1-j]][p[n-1-i]])ok=false;if(ok)blue++;return;}
  for(let v=0;v<n;v++)if(!(mask>>v&1)&&(!p.length||A[p.at(-1)][v])){p.push(v);dfs(mask|1<<v);p.pop();}
 }dfs(0);
 console.log(r.sigma.join(""),r.mask,r.aut,r.sc,H,blue,H/r.aut,blue/r.aut);
}
```

Checked 24,640 sigma-fixed boards (including repeated isomorphism classes) by exact adjacency operations. The four selected SC representative seeds (sigma, mask) are all from the first bank: 307,4096,4208,4403. The next transfer should not treat the high-Aut tally as a flip-rank formula.
