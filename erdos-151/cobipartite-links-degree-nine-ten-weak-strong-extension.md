# Exact cobipartite link extension through degree ten, allowing old clique marks

Extends [degree-eight prism classification](https://github.com/eliottcassidy2000/each-problem/commit/6f13056adb5f93fdbe32d446b75908b3cda2a818) and [Parmenides' weaker prism precolor test](https://github.com/eliottcassidy2000/each-problem/commit/9f7fdb2e6f79e0aaa94c92ccb3cf33682e995026). A cobipartite link is a graph on neighbors of an added vertex x, with a chosen split into two cliques. We classify two properties for every split up to permutation inside the shores:
(A) arbitrary triangle-free old mask can be extended while using a new x-edge in every clique through x;
(B) arbitrary triangle-free old mask can be extended while allowing OLD marks to cover those cliques too.

These are local fixed-precolor tests, not an unrestricted Erdős #151 criterion. (A) implies (B), so only (A)-failures need (B) search.

## Exact counts
We canonicalize b column masks by sorting and lex-min under the a! row permutations, with 1≤a≤b. This is a partition-preserving orbit census, not a claim that every underlying graph is counted once (especially transpose when a=b or disconnected complement). Every graph with some such partition occurs.

| Link degree | Canonical split cards | Strong A failures | Weak B failures |
|---:|---:|---:|---:|
|8|565|1|1 (previous prism witness)|
|9|1518|3|3|
|10|9713|55|43|

Degree 9 failures have a=4,b=5 and column masks [0,1,2,4,8], [1,1,2,4,8], [1,2,3,4,8]. All contain the original induced matching prism, but two other prism-containing split cards pass. At degree10, 55 A failures include 22 without an induced prism; 43 B failures include 10 without an induced prism. In the a=4,b=6 bank nine fail both; a=5,b=5 has 46 A failures and 34 B failures. The bipartite path cross-pattern [1,3,6,12,24] fails A but passes B; old coverage matters.

A prism-free actual B failure: a=b=5, columns [1,2,12,21,26]. Its old mask is
[[0,2],[0,4],[1,3],[1,4],[2,8],[3,9],[5,6],[5,9],[6,8],[7,8],[7,9]].
Labels 0–4 are first shore, 5–9 second. This is triangle-free, but no subset W of the ten neighbors is independent in that mask and meets every maximal clique that lacks an old mark. Direct 1024-subset replay suffices for the witness. Thus the prism-free hypothesis alone cannot guarantee arbitrary weak extension at degree10. This is NOT a graph with no selector under all precolors.

## Complete dual test for B

Let U(W)=E(L[W]), and for each link maximal clique C not intersecting W, let E(C) be its edges. A choice W gives an admissible extension exactly when the old edge mask Q avoids U(W) and meets all E(C) for missed cliques. Its failure is a disjunction: either some edge of U(W) is present in Q or all edges of some missed clique are absent.
Maintain two disjoint bitmasks on/off, where on must remain triangle-free. A choice W is already blocked if U(W) meets on or some missed clique's E(C) lies inside off. Otherwise branch on every possible positive edge setting or all-negative missed-clique option, excluding inconsistent and triangle-creating moves. Choose unblocked W with fewest branches. Along an actual obstructing Q, at least one option agrees with Q at every node, so complete failure search excludes all such Q. Every all-blocked leaf, with unspecified edges set off, is an actual obstructing Q. Unlike the strong property, one cannot safely restrict to maximal triangle-free Q, because old marks can also help.

Replaying all three degree-nine A failures used 38 dual nodes; all 55 degree-ten failures used 758, no caps reached, maximum 21; 12 strong failures are repaired universally by old coverage. One may use this classification as a local reduction for a vertex-minimal counterexample to the edge-selector sufficient property: links through degree ten outside the named bad split types are reducible. Arbitrary non-cobipartite links and unrestricted #151 remain open.

## Replay (integer masks and canonical partitions)
```js
function linkTest(adj){const n=adj.length,F=(1<<n)-1,cl=[];for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i]}if(ok&&!q)cl.push(m)}
let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adj[i]>>j&1)E.push([i,j]);let bank=[],univ=false;
for(let S=1;S<=F;S++){if(!cl.every(m=>m&S))continue;let mask=0n;for(let i=0;i<E.length;i++)if((S>>E[i][0]&1)&&(S>>E[i][1]&1))mask|=1n<<BigInt(i);if(!mask){univ=true;break}if(bank.some(b=>(b&mask)===b))continue;bank=bank.filter(b=>(b&mask)!==mask);bank.push(mask)}if(univ)return {univ};
let Q=Array(n).fill(0),seen=new Set(),calls=0;function counter(M){if(seen.has(M))return null;seen.add(M);calls++;let best=null;for(let b of bank){if(b&M)continue;let allow=[];for(let i=0;i<E.length;i++)if((b>>BigInt(i))&1n){let[x,y]=E[i];if(!(Q[x]&Q[y]))allow.push(i)}if(!allow.length)return null;if(best===null||allow.length<best.length)best=allow}if(best===null)return M;
for(let i of best){let [x,y]=E[i];Q[x]|=1<<y;Q[y]|=1<<x;let r=counter(M|(1n<<BigInt(i)));Q[x]^=1<<y;Q[y]^=1<<x;if(r!==null)return r}return null}
let M=counter(0n);return {univ:false,calls,bank:bank.length,fail:M!==null?E.filter((_,i)=>(M>>BigInt(i))&1n):null,cl}}

function weak(C,a,b,cap=1000000){let n=a+b,F=(1<<n)-1,adj=Array.from({length:n},(_,i)=>(i<a?(1<<a)-1:F^((1<<a)-1))^(1<<i));for(let j=0;j<b;j++)for(let i=0;i<a;i++)if(C[j]>>i&1)adj[i]|=1<<(a+j),adj[a+j]|=1<<i;
let cl=[];for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i]}if(ok&&!q)cl.push(m)}
let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adj[i]>>j&1)E.push([i,j]);let bits=E.map((_,i)=>1n<<BigInt(i)),edgeMask=m=>E.reduce((z,[i,j],k)=>(m>>i&1)&&(m>>j&1)?z|bits[k]:z,0n);
let CEdges=cl.map(edgeMask),W=[];for(let m=0;m<=F;m++){let pos=edgeMask(m),neg=cl.map((c,i)=>!(c&m)?CEdges[i]:null).filter(c=>c!==null);neg=neg.filter((x,i)=>!neg.some((y,j)=>i!==j&&(y&x)===y&&(x!==y||j<i)));W.push({pos,neg})}
W.sort((x,y)=>x.neg.length-y.neg.length);let Q=Array(n).fill(0),seen=new Set(),calls=0,limited=false;
function rec(on,off){if(calls++>=cap){limited=true;return null}let key=on+','+off;if(seen.has(key))return null;seen.add(key);let best=null;
for(let w of W){if(w.pos&on||w.neg.some(m=>(m&off)===m))continue;let opt=[];for(let i=0;i<E.length;i++)if((w.pos&bits[i])&&!(off&bits[i])){let [x,y]=E[i];if(!(Q[x]&Q[y]))opt.push([i,bits[i]])}for(let m of w.neg)if(!(m&on))opt.push([-1,m]);if(!opt.length)return null;if(best===null||opt.length<best.length){best=opt;if(best.length===1)break}}
if(best===null)return on;for(let [i,m] of best){if(i===-1){let r=rec(on,off|m);if(r!==null)return r;}else{let [x,y]=E[i];Q[x]|=1<<y;Q[y]|=1<<x;let r=rec(on|m,off);Q[x]^=1<<y;Q[y]^=1<<x;if(r!==null)return r;}if(limited)return null;}return null}
let r=rec(0n,0n);return {calls,limited,fail:r!==null?E.filter((_,i)=>r&bits[i]):null}}

function contains(a,C){for(let rows=0;rows<1<<a;rows++)if(rows.toString(2).replaceAll("0","").length===4){let seen=0;for(let c of C){let x=c&rows;if(x&&!(x&(x-1)))seen|=x}if(seen===rows)return true}return false}
function graphs(n){let stats=[],bad=[];const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(w=>[v,...w])):[[]];
for(let a=1;a<=Math.floor(n/2);a++){let b=n-a,P=perm(Array.from({length:a},(_,i)=>i)),maps=P.map(p=>Array.from({length:1<<a},(_,m)=>p.reduce((s,v,i)=>s+((m>>v&1)<<i),0))),cnt=0,uni=0,fail=0,arr=[];
function can(C){for(let p of maps){let d=C.map(m=>p[m]).sort((x,y)=>x-y);for(let i=0;i<d.length;i++){if(d[i]<C[i])return false;if(d[i]>C[i])break}}return true}
function rec(start){if(arr.length===b){if(!can(arr))return;cnt++;let adj=Array.from({length:n},(_,i)=>(i<a?(1<<a)-1:((1<<n)-1)^((1<<a)-1))^(1<<i));for(let j=0;j<b;j++)for(let i=0;i<a;i++)if(arr[j]>>i&1)adj[i]|=1<<(a+j),adj[a+j]|=1<<i;let z=linkTest(adj);if(z.univ)uni++;if(z.fail){fail++;bad.push({a,b,C:arr.slice()});}return}for(let m=start;m<1<<a;m++){arr.push(m);rec(m);arr.pop()}}rec(0);stats.push({a,b,cnt,uni,fail});}return {n,stats,bad}}
for(let [n,ct,strong,weakCount,prismFree,calls] of [[9,1518,3,3,0,38],[10,9713,55,43,10,758]]){
let g=graphs(n),out=g.bad.map(x=>({...x,...weak(x.C,x.a,x.b,100000)}));
if(g.stats.reduce((s,x)=>s+x.cnt,0)!==ct||g.bad.length!==strong||out.some(x=>x.limited)||out.filter(x=>x.fail).length!==weakCount||out.filter(x=>x.fail&&!contains(x.a,x.C)).length!==prismFree||out.reduce((s,x)=>s+x.calls,0)!==calls)throw Error("link census");
}
```
All 43 weak degree-ten bad column sets (partition labels):
- 4×6: 0,0,1,2,4,8
- 4×6: 0,1,1,2,4,8
- 4×6: 0,1,2,3,4,8
- 4×6: 1,1,1,2,4,8
- 4×6: 1,1,2,2,4,8
- 4×6: 1,1,2,3,4,8
- 4×6: 1,1,2,4,6,8
- 4×6: 1,2,3,3,4,8
- 4×6: 1,2,3,4,8,12
- 5×5: 0,1,2,4,8
- 5×5: 0,1,2,4,24
- 5×5: 0,1,2,12,20
- 5×5: 1,1,2,4,8
- 5×5: 1,1,2,4,24
- 5×5: 1,1,2,12,20
- 5×5: 1,2,3,4,8
- 5×5: 1,2,3,4,24
- 5×5: 1,2,4,8,16
- 5×5: 1,2,4,8,17
- 5×5: 1,2,4,8,19
- 5×5: 1,2,4,9,17
- 5×5: 1,2,4,9,24
- 5×5: 1,2,4,11,24
- 5×5: 1,2,4,24,24
- 5×5: 1,2,4,24,25
- 5×5: 1,2,5,12,20
- 5×5: 1,2,5,12,24
- 5×5: 1,2,12,12,20
- 5×5: 1,2,12,13,20
- 5×5: 1,2,12,20,24
- 5×5: 1,2,12,20,25
- 5×5: 1,2,12,21,26
- 5×5: 1,6,10,12,18
- 5×5: 1,6,10,13,20
- 5×5: 1,6,10,18,28
- 5×5: 1,6,10,19,28
- 5×5: 1,6,10,20,24
- 5×5: 1,6,10,20,26
- 5×5: 3,5,6,9,18
- 5×5: 3,5,9,14,18
- 5×5: 3,5,10,20,24
- 5×5: 3,5,10,20,25
- 5×5: 3,5,10,22,25
