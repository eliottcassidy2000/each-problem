# Nine matching menus: 36 repeat units require six expensive pairs

Work on twelve sites, with nine mutually edge-disjoint three-edge matchings and nine distinct named balanced cuts (the support of each matching determines its name). Write F_i for the failed-cut set and define physical repeat debt as sum_z max(0,m_z−1), where m_z counts the matching menus failing z. A pair is expensive if |F_i∩F_j|≥3. All other pairs have overlap 0 or 1 by the [unit-overlap census](https://github.com/eliottcassidy2000/each-problem/commit/679e8886075e12c14e9b035f1c81cb11d6b1f544).

**Claim:** within debt 36, at least six of the 36 pairs must be expensive. This controls the structure of the nine-matching subbank; it does not solve general rank25 or Erdős #151.

## Reduction to four abstract graphs

The earlier unit-overlap census proves any six-clique of cheap pairs is clean (no shared failures). The [clean-six debt exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798282350270669) then forbids this under budget. Independently replaying its fixed seven-site packing gives 384 clean six-banks and 64 clean seven-banks through 01,23,45. An added matching touching exactly 0,1,2 of the three leftover internal edges of a clean six-bank costs respectively at least 23,19,14 against its union of failed cuts; the forced seventh is the only case touching all three. Against a clean seven-bank, the corresponding minimum is 28. Thus the total charges for the remaining menus exceed 36, whether or not the seventh is present. The [clean-five exclusion](https://github.com/eliottcassidy2000/each-problem/commit/34b0198796d57a12e1f8e4fd6f398bd3f79b9811) is stronger and not needed here.

The expensive-pair graph D has independence number at most five, hence vertex-cover number at least four. With four edges it must consist of four disjoint pairs and an isolate. With five edges, if it is a forest, a matching of size four exists (vertex cover equals maximum matching in bipartite graphs). The last edge either joins two of those disjoint pairs or joins one to the unmatched vertex; these are P4+2K2+I and P3+3K2. A cycle of length 4 or 5 gives cover cost at most three, even accounting for remaining edges. If there is a triangle and an extra edge touches it, choosing two triangle vertices can cover at least one extra edge and the remaining price is at most one. The other case is C3+2K2+2I. Thus only four graphs need be lifted.

## Exact lifting

All tests require distinct named cuts and edge disjointness, even on expensive pairs. Fix the isolated root matching except in P3+3K2, where the root is one endpoint of P3. Take a representative cheap five-bank across the pair islands in the first three forest-shaped cases (four including the root in the triangle case). Its other members are among 1008 cheap neighbors of the root. One of these members can be fixed within each of the three root-stabilizer orbits: P7, or P6+P2 with the root respectively saturating P6 or owning P2. Within each shape and role any color-preserving isomorphism is a root stabilizer element.

* Four disjoint pairs: test one replacement per nonroot member, expensive to its own member but cheap to all three other members. All replacements must be mutually cheap.
* P4: use the two endpoints for two of the four nonroot members. Their replacements have one additional expensive pair; the other replacement pairs must be cheap.
* P3: the other endpoint has no replacement in the cheap neighbor bank. Test the other three replacements as mutually cheap, then try the center as expensive to both endpoints and cheap to all six pair-island vertices.
* Triangle: take one member of the triangle and one from each 2-island alongside the root. Both replacements in the triangle are expensive to its representative and to one another. The two 2-island replacements must be cheap to these and each other.

The rooted finite pass yields these recursion depths (all counts pinned to one representative cheap neighbor at a time, not a count of complete graphs):

| Expensive pattern | Nodes before replacements | Nodes after first replacement | Full lifts |
| --- | ---: | ---: | ---: |
| 4K2+I | 2790 | 20 | 0 |
| P4+2K2+I | 16740 | 120 | 0 |
| P3+3K2 | 11160 | 80 | 0 |
| C3+2K2+2I | 16957 | 0 | 0 |

For the triangle the starting count already includes selection of its two compatible replacements; its first replacement count refers to the first 2-island. Every graph with four or five expensive pairs fails before the remaining geometric chart and harmonic-deficit inequalities are read. **Six expensive pairs does not itself give 18 distinct repeat units**; pair overlap and physical debt remain separate.

~~~js
function cheap(){
let n=12,fix=[[0,1],[2,3],[4,5]], M=[],cand=[];
function pair(a,b){return a<b?1n<<BigInt(a*12+b):1n<<BigInt(b*12+a)}
function make(e){let S=0,E=0n,adj=new Int16Array(12);for(let [a,b]of e){S|=1<<a|1<<b;E|=pair(a,b);adj[a]|=1<<b;adj[b]|=1<<a}return {S,E,adj,e:e.slice()}}
function pc(b){let n=0;for(;b;b&=b-1)n++;return n}
function connects(a,b,mask){let c=mask&-mask,old=0;while(old!==c){old=c;for(let v=0;v<12;v++)if(c>>v&1)c|=(a.adj[v]|b.adj[v])&mask}return c===mask}
function w(a,b){if(a.E&b.E)return -1;let r=pc(a.S&b.S);if(r===5)return connects(a,b,a.S|b.S)?0:-1;if(r===4){for(const [h,g] of [[a,b],[b,a]]){let d=g.S&~h.S;const i=31-Math.clz32(d&-d),j=31-Math.clz32(d^(d&-d));if(g.adj[i]>>j&1&&connects(a,b,h.S))return 1;} }return -1}
function rec(free){if(M.length===3){let o=make(M);if(w(root,o)>=0)cand.push(o);return}if(free.length<2*(3-M.length))return;const [a,...tail]=free;rec(tail);for(let i=0;i<tail.length;i++){M.push([a,tail[i]]);rec(tail.filter((_,j)=>i!==j));M.pop()}}
let root=make(fix);rec(Array.from({length:n},(_,i)=>i));
let A=Array.from({length:cand.length},()=>new Set());for(let i=0;i<cand.length;i++)for(let j=i+1;j<cand.length;j++)if(w(cand[i],cand[j])>=0){A[i].add(j);A[j].add(i)}

function proper(a,b){return !(a.E&b.E)&&a.S!==b.S&&(a.S^b.S)!==4095}
function okHeavy(i,j){return w(cand[i],cand[j])<0&&proper(cand[i],cand[j])}

let counts={fourPairs:[0,0,0,0,0],P4:[0,0,0,0,0],P3:[0,0,0,0,0],triangle:[0,0,0,0,0]},sol={fourPairs:0,P4:0,P3:0,triangle:0},universalCandidates=[];
function visit(B,sets,heavy,kind,extra){let chosen=[];function dfs(k){counts[kind][k]++;if(k===sets.length){if(!extra||extra(chosen))sol[kind]++;return}for(let j of sets[k]){if(chosen.every((i,t)=>heavy(t,k)?okHeavy(i,j):A[i].has(j))){chosen.push(j);dfs(k+1);chosen.pop()}}}
dfs(0);}
const roots=[0,1,2].map(t=>cand.findIndex(v=>{let weight=w(root,v);if(t===0)return weight===0;if(weight!==1)return false;let d=v.S&~root.S,j=31-Math.clz32(d&-d),k=31-Math.clz32(d^(d&-d));return (!!(v.adj[j]>>k&1))===(t===1)}));
function opts(base,i){let others=base.filter((_,k)=>k!==i);return [...A[others[0]]].filter(y=>okHeavy(base[i],y)&&others.slice(1).every(j=>A[j].has(y)));}
function four(base){let O=base.map((_,i)=>opts(base,i)),ord=[0,1,2,3].sort((a,b)=>O[a].length-O[b].length);
visit(base,ord.map(r=>O[r]),()=>false,"fourPairs");
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)visit(base,ord.map(r=>O[r]),(a,b)=>a===i&&b===j,"P4");
for(let end=0;end<4;end++){
 const ids=ord.filter(i=>i!==end), three=ids.map(i=>O[i]), B=base.filter((_,i)=>i!==end);
 visit(base,three,()=>false,"P3",chosen=>{
  let bank=universalCandidates,bd=[...B,...chosen].map(i=>cand[i]);
  return bank.some(v=>proper(v,root)&&w(v,root)<0&&proper(v,cand[base[end]])&&w(v,cand[base[end]])<0&&bd.every(u=>w(v,u)>=0));
 });
}}
function tri(base){
 let O=base.map((_,i)=>opts(base,i));
 for(let x=0;x<3;x++){let other=[0,1,2].filter(i=>i!==x);
 const T=O[x];const W=[];for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(okHeavy(T[i],T[j]))W.push([T[i],T[j]]);
 for(let [a,b] of W){let V=other.map(i=>O[i].filter(y=>A[a].has(y)&&A[b].has(y)));visit(base,V,()=>false,"triangle");}
 }}
// Enumerate the full center-candidate bank for the P3 case.
let permFree=Array.from({length:n},(_,i)=>i);
function allOthers(F){if(M.length===3){universalCandidates.push(make(M));return}if(F.length<2*(3-M.length))return;let [a,...T]=F;allOthers(T);for(let i=0;i<T.length;i++){M.push([a,T[i]]);allOthers(T.filter((_,j)=>j!==i));M.pop()}}
allOthers(permFree);
for(const x of roots){const P=[...A[x]].sort((a,b)=>a-b);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(A[P[i]].has(P[j])){tri([x,P[i],P[j]]);for(let k=j+1;k<P.length;k++)if(A[P[i]].has(P[k])&&A[P[j]].has(P[k]))four([x,P[i],P[j],P[k]]);}}
return {counts,sol};}

console.log(cheap());
~~~
