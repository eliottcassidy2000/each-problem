# All boundary sizes glue for both rank-eleven clique cores: exact dual obstruction bank

The [nine-vertex theorem](https://github.com/eliottcassidy2000/each-problem/commit/7ee4431e9cb563ab3bba74c4aef04b09a8e6bc97) already handles arbitrary overlap sizes ≤9. Here a dualization eliminates enumeration of old masks and proves the remaining overlap sizes 10 and 11 too. For every proper overlap S of either twelve-vertex core, any triangle-free edge set on S extends without changing those marks, hitting every maximal clique of the core not entirely inside S by a NEW edge. Full overlap is vacuous. Hence either core can be attached along an arbitrary induced overlap to any host already admitting a selector, provided there are no edges between the two interiors. Unbounded iteration over these attachments works. This does not resolve general #151 nor the case with edges joining interiors.

## Exact dualization

Write B for the old physical edges on S having at least one common physical neighbor outside S. All other old edges cannot close a new triangle and may be restored later.

Enumerate sets W of physical NEW edges only, triangle-free amongst themselves, that hit all required maximal cliques. For each W record C(W)⊂B consisting of old edges xy whose endpoints have a common marked neighbor in W. This is exactly the bank of old edges incompatible with W. There can be no new triangle with two old edges, because their three vertices are inside S. Thus an old triangle-free mask Q admits an extension iff some C(W) is disjoint from Q.

It suffices to enumerate W by the following recursion: choose any currently unhit requirement and branch on each allowed edge in it, checking triangle-freeness of W. Stop when all requirements hit. Given ANY feasible W*, every node of some path extends to a subset of W* by choosing an edge of W* from that requirement, so its terminal W⊂W* has C(W)⊂C(W*). Retain only inclusion-minimal C(W) (duplicates and supersets are immaterial). If C(W)=∅ the boundary is universally safe. Otherwise an obstruction is precisely a triangle-free Q that hits every mask in the reduced bank. Search dual clauses with the same triangle-free recursion, choosing an unhit mask with fewest allowable edges. Any obstruction contains a path to a terminal Q; conversely a terminal Q really forbids every possible W. A failed complete search proves the extension universally. This is not a heuristic or a check of arbitrary finite mask samples.

## Replay receipts

Two graphs have cross rows A=(11,21,30,38,45,51), B=(11,13,23,46,50,52); both shores K6. Enumerate each named overlap:

| Core,size | Cases | Universal | Dual searches | Max retained mask bank | Total dual calls | Biggest dual search | Counterexamples |
|---|---:|---:|---:|---:|---:|---:|---:|
| A,9 |220|208|12|23|70|8|0|
| B,9 |220|208|12|16|62|8|0|
| A,10|66|51|15|48|78|8|0|
| B,10|66|56|10|50|113|66|0|
| A,11|12|6|6|11|21|4|0|
| B,11|12|8|4|11|18|6|0|

The complete remaining 156 overlaps at size 10–11 have 35 dual cases, 230 total dual calls, and no obstruction. Size nine independently confirms the maximal-mask theorem using only 132 dual calls rather than testing 142,152 projected maximal masks. All bit arithmetic exact: at most 30 new edges for these overlap sizes, while old constraint masks use arbitrary-length BigInt.

```js
function solveAll(R,k){
const n=12,F=4095,pop=m=>m.toString(2).replaceAll("0","").length,adj=Array.from({length:n},(_,i)=>(i<6?63:F^63)^(1<<i));R.forEach((r,i)=>{for(let j=0;j<6;j++)if(r>>j&1)adj[i]|=1<<(6+j),adj[6+j]|=1<<i;});
const CM=[];for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i]}if(ok&&!q)CM.push(m)}
let stats={cases:0,uni:0,dual:0,maxW:0,maxDual:0,sumW:0,sumDual:0,maxStates:0},witness=null;
for(let S=0;S<=F;S++){if(pop(S)!==k)continue;stats.cases++;
let newE=[],oldE=[];for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(adj[x]>>y&1){if((S>>x&1)&&(S>>y&1)){if(adj[x]&adj[y]&(F^S))oldE.push([x,y])}else newE.push([x,y])}
if(newE.length>30)throw Error("new mask too wide");
let req=CM.filter(m=>(m&S)!==m).map(m=>newE.reduce((a,[x,y],i)=>((m>>x&1)&&(m>>y&1))?a|(1<<i):a,0));
let seen=new Set(),bank=[],A=Array(n).fill(0),steps=0,uni=false;
function enumW(W){if(uni||seen.has(W))return;seen.add(W);steps++;
let best=null;for(let m of req){if(m&W)continue;let b=0;for(let i=0;i<newE.length;i++)if(m>>i&1){let [x,y]=newE[i];if(!(A[x]&A[y]))b|=1<<i}
if(!b)return;if(best===null||pop(b)<pop(best))best=b}
if(best===null){let C=0n;for(let i=0;i<oldE.length;i++){let [x,y]=oldE[i];if(A[x]&A[y])C|=1n<<BigInt(i)}if(C===0n){uni=true;return}if(bank.some(b=>(b&C)===b))return;bank=bank.filter(b=>(b&C)!==C);bank.push(C);return}
for(let i=0;i<newE.length;i++)if(best>>i&1){let [x,y]=newE[i];A[x]|=1<<y;A[y]|=1<<x;enumW(W|(1<<i));A[x]^=1<<y;A[y]^=1<<x}}
enumW(0);stats.maxStates=Math.max(stats.maxStates,steps);stats.maxW=Math.max(stats.maxW,bank.length);stats.sumW+=bank.length;if(uni){stats.uni++;continue}stats.dual++;
let Q=Array(n).fill(0),badSeen=new Set(),calls=0;
function counter(M){if(badSeen.has(M))return null;badSeen.add(M);calls++;let best=null;for(let b of bank){if(b&M)continue;let allow=[];for(let i=0;i<oldE.length;i++)if((b>>BigInt(i))&1n){let[x,y]=oldE[i];if(!(Q[x]&Q[y]))allow.push(i)}if(!allow.length)return null;if(best===null||allow.length<best.length)best=allow}if(best===null)return M;
for(let i of best){let [x,y]=oldE[i];Q[x]|=1<<y;Q[y]|=1<<x;let result=counter(M|(1n<<BigInt(i)));Q[x]^=1<<y;Q[y]^=1<<x;if(result!==null)return result}return null}
let fail=counter(0n);stats.maxDual=Math.max(stats.maxDual,calls);stats.sumDual+=calls;if(fail!==null){witness={S,oldMarks:oldE.filter((_,i)=>(fail>>BigInt(i))&1n),bank:bank.map(String),newE,req};return {stats,witness}}
}
return {stats,witness}
}
for(const [R,k,c,u,d,mw,sd,md] of [
[[11,21,30,38,45,51],9,220,208,12,23,70,8],
[[11,13,23,46,50,52],9,220,208,12,16,62,8],
[[11,21,30,38,45,51],10,66,51,15,48,78,8],
[[11,13,23,46,50,52],10,66,56,10,50,113,66],
[[11,21,30,38,45,51],11,12,6,6,11,21,4],
[[11,13,23,46,50,52],11,12,8,4,11,18,6]
]){let z=solveAll(R,k),s=z.stats;if(z.witness||s.cases!==c||s.uni!==u||s.dual!==d||s.maxW!==mw||s.sumDual!==sd||s.maxDual!==md)throw Error("dual replay");console.log(R[1],k,s)}
```

For attachment, any maximal clique of the union lies wholly in one part (no edges between interiors). A union maximal clique contained in the host was already maximal there, so retains a hit. One not contained in the host lies in the core and not in S, and was maximal in the core, so gets its newly marked edge. Every triangle lies in some part and both old and new restrictions are triangle-free. This proof is transitive under a sequence of attachments, no extra cross edges allowed. The theorem suggests a concrete decomposition target for general #151: identify all remaining minimal obstruction cores admitting this universal extension property, or prove that a minimal counterexample cannot contain a separable copy of these cores.
