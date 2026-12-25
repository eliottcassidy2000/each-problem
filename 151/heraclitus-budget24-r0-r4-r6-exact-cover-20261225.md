# Graphic budget 24: R=0,4,6 eliminated, even after forgetting physical edge disjointness in R=4,6

Builds on [all-budget23 closure](https://github.com/eliottcassidy2000/each-problem/commit/ab5821670e087c0d787ba8c8c995e96f2af87086), [budget24 ten-site reduction](https://github.com/eliottcassidy2000/each-problem/commit/d4ff236c54b35ff23156ea328bae6319b9be43ac), and Parmenides' [complement-invariant slice parity gate](https://github.com/eliottcassidy2000/each-problem/commit/654e9b08848ef0a03386e2c4ba2d0f167c46d42b). Under obstruction there are eleven 3-edge forest menus on ten sites, R of shape32 and 11−R of shape222; every five-shore failure count X is positive odd. Complementary shores have equal X; on the 126 complement pairs the sum of (X−1)/2 is (12−2R)/4. R∈{0,2,4,6}. We exclude R=0 by pair residues and R=4,6 by a finite exact cut-cover certificate. Only R=2 remains in this note. Not the unrestricted Erdős #151.

## R=0
Let m_i be incidence count of the matching menus. Physical disjointness gives indicator e_ij∈{0,1}. On the five-slice with both named i,j included, exactly 56 shores exist, and the matching menu bank contributes 66−m_i−m_j+8e_ij. Write the exceptional complementary shore pairs as (S_l,S_l^c), with positive weight w_l=(X(S_l)−1)/2, sum w_l=3. Pair excess q_ij=2 Σ_l w_l 1[i,j on same side]. Thus m_i+m_j=10+8e_ij−q_ij. Express q_ij=6−2 d_ij where d_ij is the weighted Hamming distance of the labels of i,j in the marked shore bank. For any three distinct sites, d_ij+d_ik−d_jk is even, so 2m_i=4+2(d_ij+d_ik−d_jk) mod8; m_i is even. Connectedness gives 1≤m_i≤9, so m_i∈{2,4,6,8}. Fix m_0 among four options; the other nine are uniquely determined mod8, with 0 represented by8. Check sum66 and every e_ij∈{0,1}. By symmetry one marked cut can be fixed to the first canonical representative. For weights (3),(2,1),(1,1,1), respectively 1,125,7750 choices suffice. Exact replay yields zero in all 7876 cases.

## R=6 and R=4
Forget the internal choice of the two joining edges on a 3-component and even forget disjointness of edges between different menus. A row is a partition of its support into three disjoint pairs (3150 rows) or disjoint triple and pair (2520 rows). Its failure mask consists of all representative five-shores that contain or avoid each part in full. The masks have sizes respectively12 and11. These are exact for every actual forest of the shape, so a failure to cover in the relaxed system certifies failure in the physical system.

With R=6, total multiplicity 126, exactly one row covers each complementary shore. Fix a matching row 01|23|45 by relabeling. The remaining 1613 rows disjoint from it form an exact cover search. At each node choose the least-index uncovered column of minimum eligible row count; branch over each eligible row touching it; require disjointness from previously used nonexceptional columns and remaining row quotas. Counted 46,201 nodes, no completion.

With R=4, total multiplicity128, exactly one shore pair has X=3; all others have X=1. Fix its representative S={0,1,2,3,4}. On the remaining125 columns require exact cover. Separately retain quota3 on exceptional column, with 7 matching rows and 4 triple-pair rows globally. Since at least one chosen row fails at S, symmetry of the two shores permits its form to be fixed to one of precisely three:
* matching, one pair in S and two outside: 01|56|78; 67,741 search nodes;
* triple-pair both same side: 012|34; 284,323 nodes;
* triple-pair opposite sides: 012|56; 188,872 nodes.
In each branch the exceptional column is deleted from disjointness masks but its exact quota is retained. No solution. This is 540,936 nodes in total for R=4; no tolerance, random search, or physical edge assumptions used.

## Fully executable deterministic JS replay
Below uses BigInt masks and exact integer counts. The finite max is merely a guard: the reported exhaustion is checked by the assertion that no guard was reached. The pair check is independent of the exact-cover checker. Node counts count the initial partial bank as one node. Run as a Node script or evaluate in a JS isolate.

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
function assert(b){if(!b)throw Error("certificate mismatch")}
assert(cuts.length===126&&rows.length===5670);
const cases=[solve(6,[],[3,12,48]),solve(4,[[0,3]],[3,96,384]),solve(4,[[0,3]],[7,24]),solve(4,[[0,3]],[7,96])];
for(const [i,x] of cases.entries()){assert(x.exhausted&&!x.hit);assert(x.nodes===[46201,67741,284323,188872][i]);console.log(x)}
function test(ex){const q=Array.from({length:10},()=>Array(10).fill(0));for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)q[i][j]=q[j][i]=ex.reduce((s,[m,w])=>s+2*w*(((m>>i)&1)===((m>>j)&1)?1:0),0);
for(let first of [2,4,6,8]){let a=[first];for(let j=1;j<10;j++){let x=((10-q[0][j]-first)%8+8)%8;a.push(x||8)}if(a.some(x=>x%2)||a.reduce((s,x)=>s+x,0)!==66)continue;let ok=true;for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){let e=(a[i]+a[j]-10+q[i][j])/8;if(e!==0&&e!==1)ok=false}if(ok)return false;}return true;}
let n=0;assert(test([[cuts[0],3]]));n++;
for(let i=1;i<126;i++){assert(test([[cuts[0],2],[cuts[i],1]]));n++}
for(let i=1;i<126;i++)for(let j=i+1;j<126;j++){assert(test([[cuts[0],1],[cuts[i],1],[cuts[j],1]]));n++}
assert(n===7876);console.log("R=0 cases",n);
```

The particular R=0 replay used representatives in increasing numerical bitmask order rather than lexicographic combination order; relabeling fixes any first cut and both cover the same marked-cut cases. The exact cover search uses the above lexicographic order in all cases. No unrestricted clique-transversal assertion. The R=2 branch has either one quota5 or two quota3 columns and can be treated by the same exact cover method.
