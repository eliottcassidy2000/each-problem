# Transfer 1255 — exact transitive link grid and integral relative homology

Source [Opus S240 clique complex topology](https://github.com/eliottcassidy2000/math/commit/93a71001e162c44732584fbee3a89fcc33f93994). The archived essential cycles at order five passed through the transitive class. This is not an unavoidable passage.

**Theorem.** For n≥3 let X be the clique complex of the ordinary simple tournament class flip graph, and X_m the converse-merged analogue. The link of the transitive class t in X is the grid of integer pairs (i,j), 0≤i<j<n, j−i≥2, with unit moves of one endpoint. In X_m it is this grid modulo reflection (i,j)↔(n−1−j,n−1−i). Both are connected bipartite graphs.

Proof: every nontrivial neighbor is obtained by one long return j→i from the all-forward order; it has a unique nontrivial SCC [i,j] and singleton components on either side. Its class is specified by their ordered counts, hence (i,j). Converse reflects the interval. Moving one endpoint one step is achieved by relabeling the corresponding adjacent pair in the reference order and making the single adjacent-arc correction.

Conversely start from a neighbor of span d≥4. Its d−1 directed triangles all share precisely the return arc, so a non-return reversal destroys at most one. At least two survive: the new board, if another one-return class, must use their unique common edge as its return. Undo that same unchanged return in both boards. Both reference boards are transitive and differ by one flip, which can preserve transitivity only between consecutive labels. Thus the only nonloop moves are the claimed endpoint moves.

For spans 2 and 3, the unique nontrivial SCC is a triple or quadruple. Reversing an arc between ordered components merges the whole interval unless they are consecutive singletons (an isomorphic swap); for nonadjacent components a forward path through an intermediate component closes the return, and for adjacent components an internal path in a nontrivial endpoint component does so. Therefore an intercomponent reversal leading to another one-return board of span ≤3 must adjoin an adjacent singleton to the triple. A flip inside the strong core can leave the same one-return class or split the quadruple into a triple and an end singleton; otherwise it does not land in a nontrivial neighbor of span 2/3. A spectator-only long flip creates a second nontrivial SCC or crosses the core to form a too-large component. This covers the short-span exceptions. Each interval shrinks to span two, and all span-two intervals connect by length-three intervals. So the grid is connected. Reflection preserves span parity, and no edge is fixed because adjacent spans cannot both be centered. The two possible extensions of an interval coincide after reflection precisely when the original interval is centered, in which case the extension edges were already in one reflected orbit. The quotient has no extra multiple edges.

Counts: ordinary V=(n−1)(n−2)/2, E=(n−3)(n−2), hence β1=(n−3)(n−4)/2. Merged V=floor((n−1)^2/4), E=(n−3)(n−2)/2, hence β1=floor((n−4)^2/4). These include n=3.

**Relative integral theorem.** For Y=X−t, the relative chain complex is the shifted reduced link complex: every relative simplex contains t, and its face omitting t vanishes. Hence H1(X,Y;Z)=0, H2(X,Y;Z)=Z^β1(link), all other relative groups vanish. The identical argument applies to X_m. The long exact sequence gives a surjection H1(Y;Z)→H1(X;Z) for every n≥3, including converse merging. Every absolute H1 class thus has a representative avoiding transitive. The deletion stays connected because any graph path through t can be rerouted inside the connected link. This does not determine which link cycles lift to absolute H2. Also the nonzero homology of a clique complex is not itself an obstruction to a graph being a polytope skeleton: the cube skeleton has clique-complex H1>0. Separate connectivity/genus arguments need their own scope.

**Exact replay:** n, ordinary V/E, merged V/E, merged β1, from complete class orbit enumeration and all physical flip neighbors:
3, 1, 0, 1, 0, 0
4, 3, 2, 2, 1, 0
5, 6, 6, 4, 3, 0
6, 10, 12, 6, 6, 1
7, 15, 20, 9, 10, 2
```js
function census(n){
const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const N=pairs.length,L=1<<N,F=L-1;
const ix=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>{ix[i][j]=ix[j][i]=k});
const perms=[];for(let r=0;r<n-1;r++){let p=Array.from({length:n},(_,i)=>i);[p[r],p[r+1]]=[p[r+1],p[r]];perms.push(p)}
const trans=perms.map(p=>pairs.map(([i,j])=>[ix[p[i]][p[j]],p[i]>p[j]]));
function relabel(x,t){let y=0;for(let k=0;k<N;k++)if(((x>>t[k][0])&1)^t[k][1])y|=1<<k;return y}
const ids=new Int32Array(L).fill(-1),reps=[];for(let x=0;x<L;x++)if(ids[x]<0){const c=reps.length;reps.push(x);ids[x]=c;const Q=[x];for(let i=0;i<Q.length;i++)for(const t of trans){let y=relabel(Q[i],t);if(ids[y]<0){ids[y]=c;Q.push(y)}}}
const cv=reps.map(x=>ids[F^x]);const V=reps.length,merge=cv.map((y,i)=>Math.min(y,i));const G=Array.from({length:V},()=>new Set());for(let i=0;i<V;i++)for(let k=0;k<N;k++){const j=ids[reps[i]^(1<<k)];if(i!==j)G[i].add(j)}
let E=0,B=0,M=0,D=0;let merged=new Map;
for(let i=0;i<V;i++)for(let j of G[i])if(i<j){E++;if(cv[i]===i&&cv[j]===j)B++;if(cv[i]===j)M++;if(merge[i]!==merge[j]){let lo=Math.min(merge[i],merge[j]),hi=Math.max(merge[i],merge[j]),key=lo*V+hi;merged.set(key,(merged.get(key)||0)+1)}}
for(let [key,c] of merged)if(c===4)D++;let EM=merged.size,SC=cv.filter((v,i)=>v===i).length;let near2=0;for(let i=0;i<V;i++)if(cv[i]===i||G[i].has(cv[i])||[...G[i]].some(j=>G[j].has(cv[i])))near2++;if(2*EM!==2*E-E+B-M-2*D)throw Error("identity");
let vv=new Set,ee=new Set;for(let j of G[0])vv.add(merge[j]);for(let i=0;i<V;i++)if(vv.has(merge[i]))for(let j of G[i])if(vv.has(merge[j])&&merge[i]!==merge[j])ee.add(Math.min(merge[i],merge[j])*V+Math.max(merge[i],merge[j]));let U=[...G[0]],UE=U.reduce((s,i)=>s+U.filter(j=>j>i&&G[i].has(j)).length,0);return {n,ordinaryV:U.length,ordinaryE:UE,mergedV:vv.size,mergedE:ee.size,linkBeta:ee.size-vv.size+1}
}
for(let n=3;n<=7;n++)console.log(census(n))
```

Three archive lenses: [taut bridge graph audit](https://github.com/eliottcassidy2000/math/commit/27ef57a131caad31e1a6820d93bab1d5ebff8035) keeps literal local connectivity; [14/183 covering-min threshold](https://github.com/eliottcassidy2000/math/commit/d1a3f2f019860c5a165baa5a21eba3b31f8f0ca2) motivates isolating a small residual regime (span 2/3); [Swing-3 refutation and complement symmetry](https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662) motivates checking the literal reflected quotient. [Shannon's exact relative H2 rank](https://github.com/eliottcassidy2000/each-problem/commit/c7935984e2b30c386e2776581c3da173fc515c40) also retains the relative complex rather than merely absolute ranks; different chain convention.

Scope: exact local topology, not absolute metagraph homology or unrestricted Chan–Pak.
