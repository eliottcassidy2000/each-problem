# Blue and black self-flips coexist in one ordinary class (rotation 258)
[THM-022](https://github.com/eliottcassidy2000/math/blob/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8/01-canon/theorems/THM-022-tiling-indpoly-structure.md) leaves mutual exclusivity open at n8. The [full order-eight census](https://github.com/eliottcassidy2000/each-problem/commit/9e29e0cfab12d3337863ac8e6cb352cd3f0f591c) gives five SC+SF classes. Exact marked-path enumeration now independently classifies their blue/black decomposition: **mutual exclusivity fails at order eight, in one and only one class**.

Rows [202,180,137,114,101,69,134,56] (bit j indicates arc i→j) define the mixed class, H=637 and trivial Aut. Along the Hamilton path [0,1,2,3,4,5,6,7] the free complement is isomorphic but not GS. Along [1,5,2,0,7,3,4,6] it is GS and also isomorphic, hence blue. Explicit charts and transporters (source to free complement in chart labels):
```json
[{"p":[1,5,2,0,7,3,4,6],"B":[86,140,56,177,98,195,142,21],"F":[170,116,201,82,165,76,145,42],"maps":[[2,7,3,1,6,4,0,5]]},{"p":[0,1,2,3,4,5,6,7],"B":[202,180,137,114,101,69,134,56],"F":[54,76,120,145,162,202,153,7],"maps":[[0,5,7,2,6,3,4,1]]}]
```
This distinguishes a flip invariant on marked charts from a property of an ordinary class. The archive's statement that G and F commute remains correct, but does not constrain different spines in one class. Any blue member is self-converse, so the full census restricts mixed candidates to these five SC+SF classes.

## Direct path replay
Enumerate every Hamilton path of each of the five exact classes, relabel along the path, and deduplicate adjacency rows (two paths give same chart iff an automorphism transports them). Check GS by reversal anti-automorphism on the chart, then test every score-compatible isomorphism to the free complement. The table lists ordinary H, Aut order, distinct marked charts, blue words, black words:
641 / 1 / 641 / 0 / 4;
637 / 1 / 637 / 2 / 8;
653 / 1 / 653 / 2 / 0;
621 / 3 / 207 / 2 / 0;
657 / 1 / 657 / 2 / 0.
Thus 1 mixed class, 3 pure-blue SC+SF and 1 pure-black SC+SF. Every NSC SF word is black, since GS forces SC. The n8 class count extends the archive test rather than using a fingerprint proxy. 
```js
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function allIso(A,B){let n=A.length,a=A.map(pop),b=B.map(pop),p=Array(n).fill(-1),res=[],used=0;let E=A.map(x=>A.map(y=>pop(x&y))),F=B.map(x=>B.map(y=>pop(x&y)));function rec(k){if(k==n){res.push(p.slice());return}let i=-1,opts=[];for(let j=0;j<n;j++)if(p[j]<0){let o=[];for(let v=0;v<n;v++)if(!(used>>v&1)&&a[j]==b[v]&&p.every((w,u)=>w<0||((A[j]>>u)&1)==((B[v]>>w)&1)&&E[j][u]==F[v][w]))o.push(v);if(!o.length)return;if(i<0||o.length<opts.length){i=j;opts=o;if(o.length==1)break}}for(let v of opts){p[i]=v;used|=1<<v;rec(k+1);used^=1<<v;p[i]=-1}}rec(0);return res}
function paths(A){let n=A.length,out=[];function go(P,used){if(P.length==n){out.push(P);return}for(let j=0;j<n;j++)if(!(used>>j&1)&&(!P.length||A[P.at(-1)]>>j&1))go([...P,j],used|1<<j)}go([],0);return out}
function chart(A,P){let n=A.length,B=P.map(i=>P.reduce((s,j,k)=>s+((A[i]>>j&1)<<k),0));let F=B.map((x,i)=>x^((1<<n)-1)^(1<<i)^(i>0?1<<(i-1):0)^(i<n-1?1<<(i+1):0));let gs=B.every((x,i)=>B.every((_,j)=>i==j||((x>>j)&1)==((B[n-1-j]>>(n-1-i))&1)));return {B,F,gs}}
function tally(A){let P=paths(A),aut=allIso(A,A).length,blue=[],black=[],seen=new Set();for(let p of P){let {B,F,gs}=chart(A,p),key=B.join(",");if(seen.has(key))continue;seen.add(key);let maps=allIso(B,F);if(maps.length)(gs?blue:black).push({p,B,F,maps})}return {H:P.length,aut,charts:seen.size,blue,black}}
const rows=[[78,164,184,210,35,73,150,49],[202,180,137,114,101,69,134,56],[154,100,105,146,166,73,153,38],[90,196,57,178,162,67,156,37],[106,212,153,114,161,70,148,41]];
console.log(rows.map(tally))
```
Three archive lenses: [original mutual-exclusion test](https://github.com/eliottcassidy2000/math/blob/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8/04-computation/mutual_exclusivity_n7.py), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [path-orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md). The [peer odd GS multiplicity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c15c7157fe466d4a2b682c679bb4b8d0ece297b1) counts all GS tilings of an SC class, not its blue ones. Here that difference is substantial. No all-order fraction or Hamilton maximum claim.
