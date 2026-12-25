# Graphic cycle rank at most 24: complete selector theorem (Erdős 151 restricted carrier)

**Theorem.** Every finite simple graph with graphic cycle rank at most 24 and disjoint menus of at least three edges, each containing a three-edge forest, has a cut meeting every menu. This is a sufficient restricted graphic selector result for Erdős #151, not an unrestricted solution.

This follows from the prior [rank ≤23 closure](https://github.com/eliottcassidy2000/each-problem/commit/ab5821670e087c0d787ba8c8c995e96f2af87086), [maximum-deficiency carrier reduction and tree exclusion](https://github.com/eliottcassidy2000/each-problem/commit/d4ff236c54b35ff23156ea328bae6319b9be43ac), Parmenides' [slice parity proof](https://github.com/eliottcassidy2000/each-problem/commit/654e9b08848ef0a03386e2c4ba2d0f167c46d42b) **with its corrected twelve-support classification** [here](https://github.com/eliottcassidy2000/each-problem/commit/7d0c369bfb66f8b238b33db553875014fdb76771), and our [R=0,4,6 exclusions](https://github.com/eliottcassidy2000/each-problem/commit/8b284caf57bf6259bd2854d7227f769408d36fa7). The only remaining case was R=2 among a connected ten-site graph with eleven three-edge forest menus. The exact certificate below eliminates it even in the relaxation that forgets physical edge disjointness.

## R=2
There are nine matching menus and two triple-pair menus. Complementary five-shores give 126 columns; total pair multiplicity is 9·12+2·11=130, and positive odd multiplicities force four surplus units. Either one named column has quota5 and all others1, or two named columns have quota3 and all others1.

One quota5: fix the marked shore {0,1,2,3,4}. At least one of its five failing menus must be a matching (only two triple-pair menus globally). Relabel within or exchange the shores so that this matching is 01|56|78. This is the unique marked-matching orbit. Exact cover on the remaining125 columns, retaining quota5 on the deleted exceptional column, exhausts 32,557 nodes and finds no completion.

Two quota3 columns: fix the first representative S={0,1,2,3,4}. Up to complementation of the other representative and permutations of the ten vertices preserving S or exchanging its shores, the intersection size is 1 or 2. A matching failing at S again exists. Require it as first row. For each of the two intersections, let C_{00},C_{01},C_{10},C_{11} be the four literal intersection cells of the two shores. The multiset of vectors (|pair∩C_ab|) over the three component pairs is a complete orbit invariant under permutations inside the four cells: a size-preserving match between the pairs permits independent bijections of their disjoint fragments cell by cell, extended arbitrarily on unused sites. Enumerate the 3150 matching rows failing at S, taking the first row per invariant. There are 8 and 18 such orbit representatives respectively. On the remaining124 columns require exact cover, retaining quota3 on each of the two exceptional columns. The searches all exhaust. Table columns: exceptional indices (0-based in lexicographic representative bank), first matching component masks, node count.

```
0:5   3,96,384   32557
0:3,121:3   3,12,96   33748
0:3,121:3   3,12,544   34032
0:3,121:3   3,96,384   33738
0:3,121:3   3,96,640   34230
0:3,121:3   6,24,96   54231
0:3,121:3   6,24,544   33714
0:3,121:3   6,96,384   54277
0:3,121:3   6,96,640   33858
0:3,46:3   3,12,96   49555
0:3,46:3   5,10,96   33726
0:3,46:3   3,12,288   35205
0:3,46:3   5,10,288   35316
0:3,46:3   3,12,768   49711
0:3,46:3   5,10,768   34399
0:3,46:3   3,96,384   34329
0:3,46:3   3,96,768   49804
0:3,46:3   3,288,576   34426
0:3,46:3   5,24,96   34461
0:3,46:3   5,24,288   35172
0:3,46:3   5,24,768   34373
0:3,46:3   5,96,384   35233
0:3,46:3   5,96,768   35356
0:3,46:3   5,288,576   35342
0:3,46:3   12,96,384   34497
0:3,46:3   12,96,768   49598
0:3,46:3   12,288,576   33906
```
Total 1,028,794 nodes, 27 branches, no completion, every guard unreached. All calculations are exact integer BigInt masks; no floating-point or stochastic decision.

For completeness, each search builds every 222 and 32 failure row by disjoint part containment. A node chooses an uncovered ordinary column of minimum number of eligible rows. Any completion must use one such row; filter all rows intersecting its ordinary mask and decrement row-type and exceptional quotas. A partial row is eligible only if each exceptional quota remains feasible between zero and the remaining number of rows, an obviously necessary condition. Empty column with positive requirement fails. At depth11 demand exact ordinary coverage and zero exceptional quotas. A repeated row would overlap at least nine ordinary columns, hence cannot occur. The relaxation permits every actual forest bank, so exclusion proves the theorem.

## Exact standalone JS replay
```js
const notify=()=>{};
const {solve,cuts,rows}=(()=>{
function* comb(a,k,st=0,p=[]){if(!k){yield p;return;}for(let i=st;i<=a.length-k;i++)yield*comb(a,k-1,i+1,[...p,a[i]])}
const V=Array.from({length:10},(_,i)=>i),cuts=[...comb(V.slice(1),4)].map(a=>a.reduce((m,i)=>m|1<<i,1)),rows=[];
function add(g,t){let m=0n,idx=[];for(let j=0;j<126;j++)if(g.every(x=>(x&cuts[j])===0||(x&cuts[j])===x)){m|=1n<<BigInt(j);idx.push(j);}rows.push({m,t,g,idx});}
function* pairs(a){if(!a.length){yield [];return;}for(let i=1;i<a.length;i++)for(let p of pairs(a.filter((_,j)=>j!==0&&j!==i)))yield [(1<<a[0])|(1<<a[i]),...p]}
for(let a of comb(V,6))for(let p of pairs(a))add(p,0);
for(let a of comb(V,3))for(let b of comb(V.filter(i=>!a.includes(i)),2))add([a.reduce((m,i)=>m|1<<i,0),b.reduce((m,i)=>m|1<<i,0)],1);
function solve(R,exc,firstGroups,max=10000000){let exmask=exc.reduce((m,[i])=>m|1n<<BigInt(i),0n),full=((1n<<126n)-1n)^exmask;let bank=rows.map(r=>({...r,m:r.m&full,idx:r.idx.filter(j=>!(exmask&(1n<<BigInt(j)))),h:exc.map(([i])=>Number((r.m>>BigInt(i))&1n))}));let nodes=0,hit=null,first=bank.find(x=>x.g.join(",")===firstGroups.join(","));if(!first)throw Error("bad first "+firstGroups);let begin=Date.now();function dfs(mask,bank,a,b,quota,chain){nodes++;if(nodes%100000===0)notify({R,exc,nodes,depth:chain.length,elapsed:Date.now()-begin});if(nodes>max)return false;if(a+b===0){if(mask!==full||quota.some(q=>q!==0))return false;hit=chain;return true;}const valid=bank.filter(x=>(x.t?b:a)&&x.h.every((z,j)=>z<=quota[j]&&quota[j]-z<=a+b-1));if(valid.length<a+b)return false;let cnt=new Uint16Array(126);for(let x of valid)for(let j of x.idx)cnt[j]++;let best=-1,val=1e9;for(let j=0;j<126;j++)if(!((exmask>>BigInt(j))&1n)&&!((mask>>BigInt(j))&1n)&&cnt[j]<val){best=j;val=cnt[j];if(!val)return false;}if(best<0)return false;for(let x of valid){if(!x.idx.includes(best))continue;if(dfs(mask|x.m,valid.filter(y=>!(y.m&x.m)),a-(1-x.t),b-x.t,quota.map((q,j)=>q-x.h[j]),[...chain,x]))return true;if(nodes>max)break;}return false;}
let quota=exc.map(([,q],j)=>q-first.h[j]);dfs(first.m,bank.filter(x=>!(x.m&first.m)),11-R-(1-first.t),R-first.t,quota,[first]);return {R,exc,firstGroups,nodes,exhausted:nodes<=max,hit:hit?.map(x=>({g:x.g,t:x.t}))};}
return {solve,cuts,rows};
})();
function pop(m){let c=0;while(m){m&=m-1;c++}return c}
let out=[solve(2,[[0,5]],[3,96,384])];
for(let a of [1,2]){let j=cuts.findIndex((m,j)=>j>0&&pop(m&cuts[0])===a),c=cuts[j],cells=[cuts[0]&c,cuts[0]&(~c&1023),(~cuts[0]&1023)&c,1023&~(cuts[0]|c)],reps=new Map();
for(let r of rows){if(r.t!==0||!(r.m&1n))continue;let key=r.g.map(g=>cells.map(z=>pop(g&z)).join("")).sort().join(":");if(!reps.has(key))reps.set(key,r.g)}
if(reps.size!==(a===1?8:18))throw Error("orbit count");
for(let f of reps.values())out.push(solve(2,[[0,3],[j,3]],f,5000000))}
const target=[32557,33748,34032,33738,34230,54231,33714,54277,33858,49555,33726,35205,35316,49711,34399,34329,49804,34426,34461,35172,34373,35233,35356,35342,34497,49598,33906];
if(out.length!==27||out.some((x,i)=>!x.exhausted||x.hit||x.nodes!==target[i]))throw Error("certificate mismatch");
console.log(out);
```

## Scope
The new graphic cycle-rank ceiling is 24. For any menu bank, retain three forest edges per menu (subgraph cycle rank cannot rise). The maximum-deficiency reduction and earlier rank23 theorem force a new minimal obstruction at rank9 on ten sites and eleven menus; disconnected cases and tree shapes have already been excluded. Parity plus the two independent exact-cover certificates and pair residues exclude every remaining shape mixture. The exact formula is for cut serving of literal menus, and does not presume the existence of such a graphic reduction for arbitrary instances of Erdős #151. The next rank budget can enlarge or change the carrier.

Archive bridges: [F=U+S incidence support](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) retains named boundary spaces; [physical incidence versus lossless shadow](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) motivates dropping constraints only in an exclusion direction; [complement support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) explains retaining the named exceptional columns, rather than the total score alone.
