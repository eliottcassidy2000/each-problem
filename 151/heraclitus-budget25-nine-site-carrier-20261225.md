# Graphic budget25: every eleven-menu nine-site carrier is excluded

This is the first new carrier beyond the [complete cycle-rank24 theorem](https://github.com/eliottcassidy2000/each-problem/commit/dc6fcad68b6ea9ea6260250c0bbbe37223ac838e). Not unrestricted #151, and not the entire budget25. For a maximum-deficiency bank of s menus and rank t<s with 3s−t≤25, only s=11,t=8 or s=12,t=11 are new beyond the rank24 results. At s=11,t=8, 33 edges require the graph be connected, since maximum edges in a disconnected rank8 host is binom(8,2)+1=29. Thus nine vertices. We prove **every simple nine-vertex graph with eleven disjoint 3-edge forest menus admits a serving cut.** The connected twelve-menu case and other t=11 components remain.

## Degree and pair sieve
On the 126 four-shores of nine vertices, the failure masks of 222,32,4 have sizes 12,11,6 (whole-component generating polynomials). If X≥1 everywhere, R triple-pair and T four-tree menus give D=Σ(X−1)=6−R−6T≥0. Thus T=1 forces R=0 exact cover; otherwise T=0,0≤R≤6.

For T=0 let m_i be matching membership, A_i triple membership, B_i separate-pair membership in shape32, b_i=m_i+A_i−B_i. Let e_i=Σ_{S∋i}(X(S)−1), q_ij=Σ_{S∋i,j}(X(S)−1). Single-site failure count: matching outside/in =6/5; shape32 outside/triple/pair=5/4/6. Thus b_i=10−R−e_i.

Named pair counts: matching outside/outside3, in/outside2, different pairs1, same pair5. Shape32 AA,BB,AB,AO,BO,OO =4,6,0,1,3,2. Thus writing M_ij indicator of a literal matching-menu edge, and AA,BB,AB pair membership counts,
 4M_ij+4AA_ij+2BB_ij−2AB_ij = 8−R−(e_i+e_j−q_ij).
The parenthetical excess is counted on the union of two sites' four-shore banks and is at most D=6−R. RHS≥2. Hence every named pair must belong to some matching edge, some triple support, or some separate pair. There are only 3(11−R)+4R=33+R such positive incidences, so R≥3. This excludes R=0,1,2 without searching.

## Parity gate for R≥3
For a Boolean polynomial of degree ≤d on the k-slice, a non-invariant swap derivative, restricted to shores separating the two names, has degree≤d−1 on the (n−2,k−1)-slice. Its support is at most the original support (one per swap pair having exactly one nonzero entry). If equality holds, every original support shore separates that pair. On (5,2), nonzero affine functions have support at least4, by counting parity of intersection with masks of size0,1,2 (complements differ only by constant on the slice). On (7,3), a nonconstant quadratic has support≥4; if equality held, every non-invariant pair would separate all support shores. Fix one non-invariant pair a,b. For every other c, if swap a,c non-invariant, c opposite a on every support shore. Otherwise swapping a,c preserves support and separation of a,b, forcing c equal to a there. All support shores then determined by the status of a, at most two, contradiction. Thus quadratic support≥5 (nonzero constants bigger). Repeat exactly this equality exclusion to get cubic support≥6 on (9,4). The function 1+X mod2 is cubic, being a sum of products of the three edge equality indicators. Its support ≤D≤3 when R≥3, hence zero. X odd everywhere and D even, so R=4 or6 only.

## Finite exact-cover closure
For T=1, fix tree support {0,1,2,3}. Remove its six failure columns from the 126. Remaining ten matching rows must partition the rest. 720 candidate matching rows, 937 exhausted nodes, no solution.
R=6 requires a pure exact cover by five matchings and six triple-pair rows; fix first matching 01|23|45. 6,388 exhausted nodes.
R=4 requires a single quota3 exceptional shore (all other failure counts exactly1). Choose it as {0,1,2,3}. A selected failure row there has one of precisely five types, modulo independent permutations inside and outside: pair split 1+2 or2+1; triple-pair both outside; triple inside/pair outside; triple outside/pair inside. The type with both components inside is impossible by size. Named masks and search counts:
```
R=6  3,12,48   6388   exhausted=true
R=4  3,48,192   8224   exhausted=true
R=4  3,12,48   6247   exhausted=true
R=4  112,384   45709   exhausted=true
R=4  7,48   19950   exhausted=true
R=4  112,3   24283   exhausted=true
```
No solution in the relaxed case that even forgets the physical edges inside triple/tree components and disjointness between menus.

### Exact standalone JS replay
Identical MRV exact-cover logic as budget24, but 4-shores of nine vertices and no complement quotient. The actual run reports no guard reached.
```js
const notify=()=>{};
const {solve,cuts,rows}=(()=>{
function* comb(a,k,st=0,p=[]){if(!k){yield p;return;}for(let i=st;i<=a.length-k;i++)yield*comb(a,k-1,i+1,[...p,a[i]])}
const V=Array.from({length:9},(_,i)=>i),cuts=[...comb(V,4)].map(a=>a.reduce((m,i)=>m|1<<i,0)),rows=[];
function add(g,t){let m=0n,idx=[];for(let j=0;j<126;j++)if(g.every(x=>(x&cuts[j])===0||(x&cuts[j])===x)){m|=1n<<BigInt(j);idx.push(j);}rows.push({m,t,g,idx});}
function* pairs(a){if(!a.length){yield [];return;}for(let i=1;i<a.length;i++)for(let p of pairs(a.filter((_,j)=>j!==0&&j!==i)))yield [(1<<a[0])|(1<<a[i]),...p]}
for(let a of comb(V,6))for(let p of pairs(a))add(p,0);
for(let a of comb(V,3))for(let b of comb(V.filter(i=>!a.includes(i)),2))add([a.reduce((m,i)=>m|1<<i,0),b.reduce((m,i)=>m|1<<i,0)],1);
function solve(R,exc,firstGroups,max=10000000){let exmask=exc.reduce((m,[i])=>m|1n<<BigInt(i),0n),full=((1n<<126n)-1n)^exmask;let bank=rows.map(r=>({...r,m:r.m&full,idx:r.idx.filter(j=>!(exmask&(1n<<BigInt(j)))),h:exc.map(([i])=>Number((r.m>>BigInt(i))&1n))}));let nodes=0,hit=null,first=bank.find(x=>x.g.join(",")===firstGroups.join(","));if(!first)throw Error("bad first "+firstGroups);let begin=Date.now();function dfs(mask,bank,a,b,quota,chain){nodes++;if(nodes%100000===0)notify({R,exc,nodes,depth:chain.length,elapsed:Date.now()-begin});if(nodes>max)return false;if(a+b===0){if(mask!==full||quota.some(q=>q!==0))return false;hit=chain;return true;}const valid=bank.filter(x=>(x.t?b:a)&&x.h.every((z,j)=>z<=quota[j]&&quota[j]-z<=a+b-1));if(valid.length<a+b)return false;let cnt=new Uint16Array(126);for(let x of valid)for(let j of x.idx)cnt[j]++;let best=-1,val=1e9;for(let j=0;j<126;j++)if(!((exmask>>BigInt(j))&1n)&&!((mask>>BigInt(j))&1n)&&cnt[j]<val){best=j;val=cnt[j];if(!val)return false;}if(best<0)return false;for(let x of valid){if(!x.idx.includes(best))continue;if(dfs(mask|x.m,valid.filter(y=>!(y.m&x.m)),a-(1-x.t),b-x.t,quota.map((q,j)=>q-x.h[j]),[...chain,x]))return true;if(nodes>max)break;}return false;}
let quota=exc.map(([,q],j)=>q-first.h[j]);dfs(first.m,bank.filter(x=>!(x.m&first.m)),11-R-(1-first.t),R-first.t,quota,[first]);return {R,exc,firstGroups,nodes,exhausted:nodes<=max,hit:hit?.map(x=>({g:x.g,t:x.t}))};}
return {solve,cuts,rows};
})();
const cases=[[6,[],[3,12,48]],[4,[[0,3]],[3,48,192]],[4,[[0,3]],[3,12,48]],[4,[[0,3]],[112,384]],[4,[[0,3]],[7,48]],[4,[[0,3]],[112,3]]];
const target=[6388,8224,6247,45709,19950,24283];
const res=cases.map(x=>solve(...x,1000000));
if(res.some((x,i)=>!x.exhausted||x.hit||x.nodes!==target[i]))throw Error("cover mismatch");
let tree=cuts.reduce((m,c,i)=>m|((c&15)===0||(c&15)===15?1n<<BigInt(i):0n),0n);
let bank=rows.filter(r=>r.t===0&&!(r.m&tree)),nodes=0,hit=null;
function dfs(mask,bank,depth,p){nodes++;if(depth===10){hit=p;return true;}let count=new Uint16Array(126);for(let r of bank)for(let j of r.idx)count[j]++;let min=1e9,mark=-1;for(let j=0;j<126;j++)if(!(mask&(1n<<BigInt(j)))&&count[j]<min){mark=j;min=count[j];if(!min)return false}if(mark<0)return false;for(let r of bank)if(r.idx.includes(mark)&&dfs(mask|r.m,bank.filter(x=>!(x.m&r.m)),depth+1,[...p,r.g]))return true;return false;}
dfs(tree,bank,0,[]);
if(nodes!==937||hit||bank.length!==720)throw Error("tree mismatch");
console.log(res,nodes);
```
Total 111738 exhausted nodes. The proof follows because every actual menu bank gives exactly these failure masks, and the search branches at a least-option still-required column, with exact row and exceptional quotas.

## First new disconnected case for the remaining twelve-menu bank
A bridge can be cut independently of all other edges by flipping one side, serving its menu. Remove that menu. The remaining 11 menus have ≤33 edges and graphic rank≥8 by simplicity (a graph of rank≤7 has ≤28 edges). If its cycle rank is≤24 invoke that theorem; otherwise it has rank8 and the just-closed nine-site carrier. Thus a new budget25 minimal obstruction is bridgeless. If its rank11,36-edge,12-menu host is disconnected, positive component ranks (ignoring isolated vertices) must be two ranks among (9,2),(8,3),(7,4),(6,5); convexity of sum binom(r+1,2) rules out ≥3 components with r≥2 (max34 for 7+2+2). For (9,2), the small component is a triangle. If two triangle edges occur together in one menu, select a small cut that serves the two or three touching menus (the third edge is the one remaining, choose a cut using it and one edge of the first menu); then ≤10 menus remain wholly in the 10-site larger component, union bound ≤10·24<252 on five-shores. If three triangle edges lie in distinct menus, nine pure big menus must be served, and of the three split menus at most two may be left unserved in the big component, because the small triangle can cut any two edges. The simultaneous failure of all three split menus forces six distinct big edges monochromatic by components. This graph has rank≥3 (rank2 simple graph has at most3 edges), hence its monochromatic failure mask is contained in that of some three-edge forest, whose size≤24 on the five-slice. Union bound 9·24+24<252. Thus (9,2) also excluded without exhaustive computation.

Remaining new budget25 carriers: twelve menus, rank11,36 edges, connected n=12 or disconnected component ranks (8,3),(7,4),(6,5). These results do not prove every graphic budget25 bank, much less unrestricted Erdős151.
