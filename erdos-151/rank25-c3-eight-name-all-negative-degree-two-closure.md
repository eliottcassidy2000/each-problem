# Rank25 C=3: all eight-name all-negative folded-degree-two charts excluded

Follow-up to [seven-name closure](https://github.com/eliottcassidy2000/each-problem/commit/7d1690966fcaed655421496b63ea2228161b20ed), [Parmenides's eight/nine-name overprice witnesses](https://github.com/eliottcassidy2000/each-problem/commit/985e7d922b792b47d4ead60222c81d599c018fc5), and [Ramanujan's four-near-pair equality corner](https://github.com/eliottcassidy2000/math/commit/131493808a06b22dea34c9de1df84bd68aad82cc). Restricted rank25 carrier on twelve sites, C=3, exactly eight distinct unordered six-cut matching names, A=8 or9; every off-diagonal named K60 entry is negative (-10 near or -3 far), and maximum near degree<=2. This closes the entire stated all-negative branch, including the 2K3+K2 overprice. The nine-name witness is separately excluded below. No unrestricted #151 claim.

## Scalar price classifies precisely when an outside mark is needed

If two distinct near swaps at a name have disjoint endpoints their cuts meet in four sites, hence kernel +4, impossible here. If they share exactly one endpoint they are near to each other. Thus every connected near component is a clique of size <=3. Let clique sizes k partition 8. By within-clique symmetry, ordinary harmonic weights solve
  (70-7k) x_k - 3W = 60, W=sum k x_k.
Set Z=sum k/(70-7k). Then W=60Z/(1-3Z), x_k=(60+3W)/(70-7k)>0. The maximal possible off-name price is W/15=4Z/(1-3Z). There are only ten clique partitions with parts 1,2,3; checking exact fractions (denominator 3528 for Z) shows that this is <1 except partitions
  2222, 32111, 3221, 3311, 332.
For ALL ten partitions, W/15-(7/60) min x_k <1 (largest such bound 0.96602 for 332). Therefore any ordinary price at least1 must lie at an outside cut Y with K60(Y,name)=+4 for every name. No other off-name cut can be price-one or overprice.

When no such Y exists, ordinary localization is strict. Pick two names from separate cliques; their literal selected matching supports intersect in exactly 3 no matter which representative complement was used. Their disjoint-edge union is three alternating paths on 9 sites, with component sizes (5,2,2),(4,3,2), or (3,3,3), and three unused sites. Every case gives at least three balanced cut failures of both: 5+one unused, 4+two unused, or two 3-components. None of these can be a named cut: all pairs of distinct names intersect in an odd number, whereas failure of a matching requires even intersection with its support. Thus any such physical bank repeats an ordinary cut, forbidden by strict localization. (The harmonic surplus identity from the preceding rank25 proofs is K60 e=4 sum_matching K60(.,S_i), sum e=4A; a feasible price P=1 on all names, P<=1 everywhere requires every positive surplus cut in its equality face.)

## Complete anchored physical census where price may not be strict

With Y present relabel it 63 and orient all eight names to intersect Y in 4 sites (kernel +4). There are exactly 225 candidates: choose four inside and two outside. Fix first as 207 by independent permutations inside/outside Y. Any near pair in these orientations has intersection5, not1 (intersection inside Y alone >=2); far intersection3. For each of the five possible partitions above, grow the names in clique order, enforcing every pair intersection. At each extension quotient by the sorted twelve literal per-site incidence masks INCLUDING the anchor Y and all preceding ordered names. Equality of these keys means an actual site permutation, so no extension is lost. No final role permutation is assumed.

Counts after each growing name:
- 2222: 1,2,6,12,40,42,60,12.
- 32111: 1,2,4,6,14,12,0,0.
- 3221: 1,2,4,6,14,12,18,0.
- 3311: 1,2,4,6,14,10,4,0.
- 332: 1,2,4,6,14,10,4,4.

Exactly 16 oriented physical incidence charts remain (12 for four near pairs and 4 for two triples plus edge), possibly redundantly equivalent. For each use the preceding greedily proposed weak equality support, then **exact BigInt determinant validation of all 462 prices**. The 12 charts have equality faces of size10, the 4 have faces of size16. All eight named cuts included, all off-face prices<1. For the four 332 charts an explicit certificate is weights (80,80,80,80,80,80,70,70,-10,-10)/33 on the eight listed names, anchor 63, and respectively 2079,3969,2079,3969 for the four representatives in order (see replay). Negative weights on aux cuts are allowed; only P<=1 is required.

For each face pick both literal orientations and 15 matchings each, enforcing physical edge disjointness and NO repeated failure off the equality face. Aggregate recursion by depth:
- 2222: 12,360,2880,0,0,0,0,0,0;
- 332: 4,120,960,3840,0,0,0,0,0.
Every bank dies before choosing even four/five distinct names. Any full carrier, even A=9 with one repeated name, must contain a matching on each of its eight names and respect the very same harmonic face. Hence all charts in the stated all-negative eight-name branch excluded. This independently includes the equality corner closed by Ramanujan, and strictly extends to overprice 332.

## Independent nine-name witness and bare surplus budget

Parmenides's nine named masks [1111,1117,1141,1937,2501,2757,2885,3473,3729] have a thirteen-cut equality face. Exact numerator weights on those names then [63,123,1071,1131] are [790,790,790,770,700,700,770,700,700,-295,-295,-295,-295]/231. All 462 inequalities pass. Its physical matching recursion is 1,30,240,960,0,0,0,0,0,0. This excludes every physical bank on that exact named chart, not merely the peer's one sample. The peer's eight-name sample chart also has face16 and same zero boundary.

Independent count-only check of each of those two prescribed charts: each matching fails 46 cuts, double42, tree28. With A=8 or9, B=9-A,C=3, the total surplus budget is 32 or36. At a prefix of any one-per-name matching bank, record used edges, union of failed cuts and surplus (46*depth minus union size). For each remaining name find least overlap of any physically unused menu with this union; sum these minima (monotone lower bound on additional repeats). If current surplus plus sum exceeds the full budget, prune. Exact nodes A8 = 1,30,720,13982,0,..., A9 = 1,30,722,13232,0,... . Both stop before the fourth name even without harmonic constraints. This is an independent certificate available from the same literal bank. Other eight/nine-name charts with +4 named entries remain.

## Standalone exact chart and weak-price replay

```js
const build=(groups)=>{function inner(groups){const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};let Y=63,far=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6&&pc(x&Y)===4),rep=[[Y,207]],hist=[1];for(let i=1;i<groups.length;i++){let map=new Map;for(let s of rep){let cells=Array.from({length:12},(_,v)=>s.reduce((z,x,j)=>z|((x>>v&1)<<j),0));for(let x of far){if(s.includes(x))continue;if(!groups.slice(0,i).every((g,j)=>pc(s[j+1]&x)===(g===groups[i]?5:3)))continue;let vals=cells.map((v,j)=>v|((x>>j&1)<<(i+1))).sort((a,b)=>a-b),key=String.fromCharCode(...vals);if(!map.has(key))map.set(key,[...s,x])}}rep=[...map.values()];hist.push(rep.length);}return {rep:rep.map(s=>s.slice(1)),hist}};return inner(groups)}
const weak=(reps)=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));function solve(I){let n=I.length,A=I.map(i=>[...I.map(j=>KM[i][j]),60]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;if(Math.abs(A[p][k])<1e-8)return null;[A[p],A[k]]=[A[k],A[p]];let v=A[k][k];for(let j=k;j<=n;j++)A[k][j]/=v;for(let i=0;i<n;i++)if(i!==k){let v=A[i][k];for(let j=k;j<=n;j++)A[i][j]-=v*A[k][j]}}return A.map(r=>r[n])}
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}
let menus=new Map;for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s;if(pc(s)!==6)continue;if(!menus.has(s))menus.set(s,[]);menus.get(s).push({m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z})}
let counts=Array(reps[0].length+1).fill(0),sizes={},bad=[],survivors=[],ok=0;
for(let s of reps){
 let I=s.map(x=>CI.get(cut(x))),guess=false;for(let loop=0;loop<130;loop++){
  let w=solve(I);if(!w)break;let P=cuts.map((x,j)=>I.reduce((q,k,l)=>q+w[l]*KM[k][j],0));let mx=Math.max(...P),j=P.indexOf(mx);
  if(mx<60+1e-7){guess=true;break;}if(I.includes(j))break;I.push(j)
 }
 if(!guess){bad.push(s);continue;}
 // Every claimed face is verified exactly; floating search cannot certify it.
 let M=I.map(a=>I.map(b=>BigInt(KM[a][b]))),d=det(M),w=I.map((_,i)=>det(M.map(r=>r.map((x,j)=>j===i?60n:x))));
 if(d<=0n)throw Error("rank");
 let F=[];for(let k=0;k<462;k++){let p=I.reduce((q,j,i)=>q+w[i]*BigInt(KM[j][k]),0n);if(p>60n*d)throw Error("weak price");if(p===60n*d)F.push(k);}
 if(!s.every(x=>F.includes(CI.get(cut(x)))))throw Error("support");
 sizes[F.length]=(sizes[F.length]||0)+1;
 let mask=F.reduce((z,j)=>z|(1n<<BigInt(j)),0n),opts=s.map(x=>[...menus.get(x),...menus.get(4095^x)]),count=Array(s.length+1).fill(0);
 function rec(k,used,cv){count[k]++;if(k===s.length)return;for(let x of opts[k])if(!(used&x.m)&&!(x.z&cv&~mask))rec(k+1,used|x.m,cv|x.z)}
 rec(0,0n,0n);if(count[s.length])survivors.push({s,count});counts=counts.map((v,k)=>v+count[k]);ok++;
}
return {counts,sizes,bad,survivors,ok};}
for(let ks of [[2,2,2,2],[3,2,1,1,1],[3,2,2,1],[3,3,1,1],[3,3,2]]){
 let r=build(ks.flatMap((k,i)=>Array(k).fill(i)));
 console.log(ks,r.hist,r.rep);if(r.rep.length)console.log(weak(r.rep))
}
let n9=[1111,1117,1141,1937,2501,2757,2885,3473,3729];console.log(weak([n9]));
```

Archive lenses: [shadow or loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md). The physical anchor and the forbidden shared failures, rather than the scalar price alone, close the exact branch.

Exact scalar replay table: columns partition, z=3528 Z, numerator and denominator of W/15, numerator and denominator after one non-+4 entry (all latter numerators strictly smaller than denominators):

```
11111111,448,1792,2184,88200,137592
2111111,462,1848,2142,91728,134946
221111,476,1904,2100,95256,132300
22211,490,1960,2058,98784,129654
311111,496,1984,2040,100296,128520
2222,504,2016,2016,88200,112896
32111,510,2040,1998,103824,125874
3221,524,2096,1956,107352,123228
3311,544,2176,1896,112392,119448
332,558,2232,1854,100296,103824
```
Count-only complement-budget standalone replay:
```js
function solve(names,A){const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};let cuts=Array.from({length:2048},(_,i)=>2*i+1).filter(x=>pc(x)===6),E=[],pairs=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<462;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({i,j,s:1<<i|1<<j,z,m:1n<<BigInt(E.length)})}
let bank=new Map;for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let a=E[i],b=E[j],c=E[k],s=a.s|b.s|c.s;if(pc(s)!==6)continue;if(!bank.has(s))bank.set(s,[]);bank.get(s).push({z:a.z&b.z&c.z,m:a.m|b.m|c.m,edges:[[a.i,a.j],[b.i,b.j],[c.i,c.j]]})}
let opts=names.map(s=>[...bank.get(s),...bank.get(4095^s)]),budget=46*A+42*(9-A)+84-462,nodes=Array(A+1).fill(0),prune=Array(A+1).fill(0),minLoss=Infinity,witness=null;
function rec(remaining,used,covered,loss,depth,chain){nodes[depth]++;if(!remaining.length){if(loss<minLoss){minLoss=loss;witness=chain}return}let lower=loss,best=null;for(let i of remaining){let live=[],min=Infinity;for(let x of opts[i])if(!(x.m&used)){let d=pop(x.z&covered);if(loss+d<=budget){live.push([x,d]);min=Math.min(min,d)}}if(!live.length){prune[depth]++;return}lower+=min;if(!best||live.length<best.live.length)best={i,live}}if(lower>budget){prune[depth]++;return}let todo=remaining.filter(i=>i!==best.i);for(let [x,d]of best.live){rec(todo,used|x.m,covered|x.z,loss+d,depth+1,[...chain,{name:names[best.i],edges:x.edges}])}}
rec(names.map((_,i)=>i),0n,0n,0,0,[]);return {A,budget,nodes,prune,minLoss,witness}}
console.log(solve([373,629,821,1191,1203,2205,2889,3101],8));
console.log(solve([1111,1117,1141,1937,2501,2757,2885,3473,3729],9));
```
