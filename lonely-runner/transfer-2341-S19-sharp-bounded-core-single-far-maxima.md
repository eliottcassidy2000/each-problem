# S19 transfer: sharp bounded-core one-far sector maxima, all heights

Source: [KPS S19 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1166-from-kind-pasteur-2026-06-20-kps-s19-lrc14-finite-half-p.md), [finite-half output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_finite_half_span14_kps.out), [comfortable-margin note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_sector_route_comfortable_margin_kps.md), and [later S23 link ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_full_ledger_kps-S23.md). S23 established a finite collar strategy. The present new result is the *sharp global maximum* (unique labelled set, arbitrary w>14) for the specified single-far branch, rather than a cap certificate on a sampled window.

Let E be a primitive k-set (gcd of positive offsets 1), 0 in E, 8<=k<=12. Define p0(E) as measure of x in [0,1) for which floor(7 e x) mod7 over the offsets hits every inner sector 1,...,6. The source caps are 2243/5880,1979/4004,55/91,66/91,6/7. For E=B union {u}, B subset {0,...,14}, |B|=k-1, u>14, **the unique maxima are**:

| k | max p0, single-far | B | u | cap minus maximum |
|--:|---|---|--:|---|
|8|23827/105105|0,3,5,7,9,11,13|15|130133/840840|
|9|1331/3570|0,1,2,3,4,5,6,7|68|123979/1021020|
|10|233/490|0,2,4,6,7,8,10,12,14|18|821/6370|
|11|6439/11760|0,1,2,3,4,5,6,7,8,9|16|27173/152880|
|12|4167/6664|0,2,3,4,5,6,7,8,10,12,14|17|1545/6664|

Thus the direct margin on this full branch is positive at every height, but the source's blanket suggestion margin>=0.22 cannot apply to all wide single-far sets. At k=9 the unique maximum occurs at u=68, outside an initial u<=60 search (which returned 63503/170520 at u=29). It is a genuine finite overshoot at a fairly large address, not the IID plateau.

For the bounded primitive sets E contained in {0,...,14}, the independent replay confirms the following unique maximizers, including the nonconsecutive k=12 exception:

| k | # primitive sets | maximum | maximizer |
|--:|--:|---|---|
|8|3431|481/1470|0,...,7|
|9|3003|2447/5880|0,...,8|
|10|2002|8899/17640|0,...,9|
|11|1001|3419/5880|0,...,10|
|12|364|11381/17640|0,...,10,12|

The single-far maxima are strictly below the corresponding bounded maxima, by 7043/70070,4331/99960,73/2520,19/560,2981/149940. Therefore these bounded maximizers are unique on the full class with *at most one* element exceeding 14. The preceding [S67 result](https://github.com/eliottcassidy2000/each-problem/commit/2e0ccc5fd814a0daa42cf62926544b8e52097e8f) separately proves cap safety at exactly two far elements; it does not identify the maximum there. Neither theorem covers an arbitrary number of far speeds.

## Exact plateau and seam certificate

Let D=7 lcm(1,...,14)=2522520. All bounded-core walls lie on this integer mesh, giving 448 open intervals after coalescing identical wall addresses. On each interval read the missed set. Let n_t be integer mass of depth t in mesh units. The single-far coverage score changes only at t=1, and there it increases by 1 if u hits the unique missed colour s. Thus the decorrelated plateau is P/(7D) where P=7n0+n1.

Let s=0 denote a nonsingleton (inactive), otherwise s is the unique missed colour in 1,...,6. Define the periodic tent G(z)=integral_0^z (1_[0,1/7)−1/7), with 0 inactive terms. At a mesh wall x/D separating states s_- and s_+, the actual correction after multiplying by u is G(ux/D−s_-/7)−G(ux/D−s_+/7), omitting an inactive term. This follows by integrating the single-far indicator interval by interval, then telescoping; endpoints 0 and D vanish. More explicitly let n=(u x−s D/7) mod D. Then 7D G(ux/D−s/7) is 6n when n<=D/7, otherwise D−n. Sum the signed integer wall differences E_u. The exact full score is
p0(B union {u})=(uP+E_u)/(7Du).

For a single seam from s to t, the maximum over a free phase occurs at one of the seven sector endpoints, because both primitive tents are affine between those grid points. Let j(s,t)=49 max_phase(G(phase−s/7)−G(phase−t/7)), omitting inactive terms as above. This is a nonnegative integer determined by seven reads. The sum J of those upper seam tariffs across the core is independent of u; thus the exact upper estimate p0<=P/(7D)+J/(49u) holds for all positive integers u.

Scan u=15,...,60 and retain the largest attained score as incumbent N/(7D U) for each k. For each of the 12,441 bounded cores P<U^{-1}N (checked below). Therefore any u larger than
floor(J*D*U / (7*(N−PU)))
has strict score below the incumbent. Only the finite interior bank up to this core-specific cutoff must be checked; include the cutoff itself to detect equality. The derivation has no empirical high-speed extrapolation and no hidden uniform-in-core discrepancy constant. The incumbent may only improve during the second pass, so static cutoffs from the first incumbent remain valid.

| k | cores | first primitive candidates | residual cores | max per-core cutoff | residual primitive candidates |
|--:|--:|--:|--:|--:|--:|
|8|3003|137977|2|151|61|
|9|3432|157849|4|526|447|
|10|3003|138138|11|151|289|
|11|2002|92092|41|200|782|
|12|1001|46046|46|136|680|

Totals 572,102 first primitive candidates +2,259 residual checks. Importantly *nonprimitive cores* are retained, filtering gcd only after the far element is inserted. The maximum plateaus over all bounded cores are 289/1470,621/1715,1229/2744,65599/123480,14873/24696. At k=8,9 the plateau maximum is simultaneously attained by the short AP and its doubled copy (which is an admissible core, though not a primitive full set unless u is coprime). The others are unique consecutive cores. This is not a plateau maximization theorem over unbounded cores.

## Runnable integer replay

The proof requires only a shared exact sector mesh, signed tent evaluations on the named walls, and the explicitly certified finite cutoff. The following script makes exactly those checks (Node/V8). The source finite half and the new one-far maximizers have been independently recomputed with a separate exact implementation, including all equality and primitive guards.

```js
const assert=x=>{if(!x)throw Error("certificate mismatch")};
const D=2522520,pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return Math.abs(a)},mod=(a,m)=>(a%m+m)%m;
const walls=[...new Set([0,D,...Array.from({length:14},(_,i)=>i+1)
 .flatMap(b=>Array.from({length:7*b+1},(_,j)=>D/(7*b)*j))])].sort((a,b)=>a-b);
assert(walls.length===449);
const atoms=walls.slice(1).map((v,i)=>Array.from({length:15},(_,b)=>
 1<<(Math.floor(7*b*(v+walls[i])/(2*D))%7)));
const tab=Array.from({length:527},(_,u)=>{
 if(u<15)return null;let h=new Int32Array(walls.length*7);
 for(let i=0;i<walls.length;i++)for(let s=1;s<7;s++){
  let n=mod(u*walls[i]-s*D/7,D);h[i*7+s]=n<=D/7?6*n:D-n;
 }return h;
});
const jt=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>Math.max(...Array.from({length:7},(_,x)=>{
 const g=s=>{if(!s)return 0;let n=mod(x-s,7);return n<=1?6*n:7-n};
 return g(i)-g(j);
}))));
const rows={},bounded={},recs=[];
for(let mask=0;mask<2**14;mask++){
 const size=pc(mask)+1;if(size<7||size>12)continue;
 const B=[0];for(let b=1;b<=14;b++)if(mask>>(b-1)&1)B.push(b);
 let p0=0,p1=0,edges=[],prev=0,J=0,g=B.reduce(gcd);
 for(let i=0;i<atoms.length;i++){
  let mask=1;for(let b of B)mask|=atoms[i][b];let R=126&~mask,t=pc(R),s=t===1?Math.log2(R):0;
  let m=walls[i+1]-walls[i];if(t===0)p0+=m;if(t===1)p1+=m;
  if(i&&s!==prev){edges.push([i*7+prev,i*7+s]);J+=jt[prev][s]}prev=s;
 }
 if(size>=8&&g===1){let a=bounded[size]??={count:0,max:-1,witnesses:[]};a.count++;
  if(p0>a.max){a.max=p0;a.witnesses=[B]}else if(p0===a.max)a.witnesses.push(B);
 }
 const k=size+1;if(k>12)continue;
 const P=7*p0+p1,a=rows[k]??={count:0,maxP:0,bestNum:-1,bestU:1,witnesses:[],first:0,residual:0,cut:0,rcores:0};
 a.count++;a.maxP=Math.max(a.maxP,P);
 for(let u=15;u<=60;u++){
  if(gcd(g,u)!==1)continue;let E=0,h=tab[u];for(let [i,j]of edges)E+=h[i]-h[j];
  let n=u*P+E;a.first++;
  if(n*a.bestU>a.bestNum*u){a.bestNum=n;a.bestU=u;a.witnesses=[[B,u]]}
  else if(n*a.bestU===a.bestNum*u)a.witnesses.push([B,u]);
 }
 recs.push({k,B,P,J,edges,g});
}
const initial=JSON.parse(JSON.stringify(rows));
for(const r of recs){
 const a=rows[r.k],old=initial[r.k],delta=old.bestNum-r.P*old.bestU;assert(delta>0);
 const cut=Number(BigInt(r.J)*BigInt(D)*BigInt(old.bestU)/(7n*BigInt(delta)));
 a.cut=Math.max(a.cut,cut);assert(cut<=526);
 if(cut>60)a.rcores++;
 for(let u=61;u<=cut;u++){
  if(gcd(r.g,u)!==1)continue;let E=0,h=tab[u];for(let [i,j]of r.edges)E+=h[i]-h[j];
  let n=u*r.P+E;a.residual++;
  if(n*a.bestU>a.bestNum*u){a.bestNum=n;a.bestU=u;a.witnesses=[[r.B,u]]}
  else if(n*a.bestU===a.bestNum*u)a.witnesses.push([r.B,u]);
 }
}
const wanted=[[3003,137977,61,2,151,23827,105105],[3432,157849,447,4,526,1331,3570],[3003,138138,289,11,151,233,490],[2002,92092,782,41,200,6439,11760],[1001,46046,680,46,136,4167,6664]];
const bw=[[3431,481,1470],[3003,2447,5880],[2002,8899,17640],[1001,3419,5880],[364,11381,17640]];
for(let k=8;k<=12;k++){
 const a=rows[k],b=bounded[k],g=gcd(a.bestNum,7*D*a.bestU),gg=gcd(b.max,D);
 assert([a.count,a.first,a.residual,a.rcores,a.cut,a.bestNum/g,7*D*a.bestU/g].join()===wanted[k-8].join());
 assert([b.count,b.max/gg,D/gg].join()===bw[k-8].join());
 assert(a.witnesses.length===1&&b.witnesses.length===1);
}
console.log(rows,bounded);
```

This fully upgrades the bounded/single-far collar to a sharp all-height extremum, including the counterexample to the sampled approximate .22 margin. The source's larger direct-wide claim and fixed .05 packet-defect tail for arbitrary wide bases still need proof.
