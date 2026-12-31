# S227 transfer: sharp large-order crossing asymptotics at every fixed Hamilton threshold

Historical source: [opus S227](https://github.com/eliottcassidy2000/math/commit/d9d164bccfa8f1c10935c1d1fe9b99d0c4f57f0b), actual source code and output read. That finite census counted simple merged edges (isomorphism and converse identify tournaments), blue when both endpoints have the same self-converse status and black when different. It reports 7,21,47,86 edges crossing H=7 at n=5,6,7,8. It does NOT establish an all-order gap theorem by that census. In particular the output prints H=7 “achievable” at n=3,4 merely because 7 is above the maximum and absent from the restricted gap list. The closing “three pairwise vertex-sharing odd cycles cannot have alpha2=0” phrasing is not an argument: pairwise conflicting cycles by definition are pairwise incompatible, and three pairwise intersections need not have a common vertex. For example one can prescribe directed triples on {0,1,2},{0,3,4},{1,3,5}, with shared vertices but no shared edges, and orient remaining arcs arbitrarily. This transfer does not need any unproved conflict-graph classification or global forbidden-value theorem.

## Fixed-height cut theorem

Let h>3 be a fixed integer, let E_h(n) count simple merged one-arc edges between H<h and H>h, and B_h(n),K_h(n) the blue and black counts. Set r=max{j:3^j<h}>=1. Let a_r be the number of ORDERED sequences of r ordinary isomorphism types of nontrivial strongly connected tournaments C_i satisfying prod H(C_i)<h. Then

B_h(n) = E_h(n) + O_h(n^(r+1)) = (a_r/(4 r!)) n^(r+2) + O_h(n^(r+1)),
K_h(n)=O_h(n^(r+1)).

It applies whether h is attained or forbidden.

### 1. Finite cores and count of low sources

SCCs of a tournament are a totally ordered sequence with all cross-arcs forward, hence H is the product of SCC Hamilton-path counts by concatenation. A nontrivial strong tournament of size s has a Hamilton cycle and therefore at least s Hamilton paths by rotations. For completeness: take a longest directed cycle; any outside vertex with both directions to the cycle can be inserted into a consecutive gap. Thus outside vertices either dominate the cycle or are dominated by it. If nonempty, strong connectivity forces both groups and an arc from the dominated group to the dominating group, whose two ends can be inserted into any cycle gap. Contradiction. Nontrivial SCC size is >=3. Thus every low source has at most r nontrivial SCCs, each size <h; finitely many possible core sequences, and the bound r is attained by r directed triangles.

For a fixed ordered sequence of j core types of total size m, there are exactly binom(n-m+j,j) ordinary source classes: weak compositions of the singleton count into j+1 gaps, with SCC order canonical. Ordinary low class count is a_r n^r/r!+O_h(n^(r-1)). Self-converse requires the sequence to be converse-palindromic and singleton gaps to be palindromic; there are O_h(n^floor(r/2)) such sources by counting paired slots with one size equation. Thus the number of non-self-converse merged low classes is a_r n^r/(2r!)+O_h(n^(r-1)).

### 2. A clean, uniquely invertible high edge

Call a forward arc x->y clean if both endpoints are singleton SCCs, the immediately following singleton after x and immediately preceding singleton before y exist (in the component order, adjacent to x,y), and the interval from x to y inclusive contains more than max(h,4) vertices. Reversing this arc merges precisely that entire SCC interval into one strong component: all components already reach each other forward, and y->x completes a return. Nothing outside can join. Every other component is of size <h, so this new large SCC is intrinsically unique. Its Hamilton count exceeds h by the strong size bound.

If its size is s, internally the two largest outdegrees s-2 occur exactly at x and the next singleton; the two smallest, 1, at y and the preceding singleton. Before the flip the first two dominated all remaining vertices and the last two were dominated by all earlier vertices. In the new component all other scores are between 2 and s-3. Exactly one arc points from the bottom-score pair to the top-score pair: y->x. Reverse it to recover the original source. This unique inverse is intrinsic under isomorphism and equivariant under global converse.

There are only O_h(n) nonclean physical arcs per low source: the number of core vertices and singleton sites adjacent to a core is bounded; intervals with at most h vertices have O_h(n) ordered endpoints. Hence every low source has binom(n,2)-O_h(n) clean arcs. Distinct clean arcs at a fixed source yield distinct target ordinary classes because inverse recovery maps their singleton endpoints, and automorphisms fix all named singleton SCCs. If the source is not self-converse, clean targets cannot be self-converse (otherwise inverse recovery gives a reversing map of the source), and no two clean targets are converse to each other. Consequently for every such merged source there are binom(n,2)-O_h(n) distinct blue edges crossing the cut. Total possible crossing edges per source is <=binom(n,2). Summing across non-SC sources gives the main term; black edges either originate from SC low sources, at most O_h(n^(floor(r/2)+2)), or are nonclean flips from NS low sources, at most O_h(n^(r+1)). Since r>=1, floor(r/2)+2<=r+1.

## Two thresholds, and sharp black growth for H=7

H<7 allows one nontrivial core only: C3 with H=3 or the unique strong four-board with H=5. Every strong core has size <=5 at H<=5. Exact labeled enumeration at sizes 3,4,5 gives respectively strong H histograms {3:2}, {5:24}, {9:240,11:120,13:120,15:64}; canonical low types count one at 3 and 4 and zero at 5. Both low cores are self-converse. Thus a_1=2, so B_7~n^3/2. For H<21, r=2, ordered two-core profiles are exactly (C3,C3),(C3,C4),(C4,C3), since a core with H>=7 would give product >=21 and 5*5>21. Hence B_21~3n^4/8.

In fact K_7=n^2/2+O(n). For all sufficiently large n, exactly two low SC classes exist: the transitive and the unique core of the same parity as n with equal flanks. Each of them has binom(n,2)-O(n) clean flips. Converse pairs the resulting ordinary targets unless the flipped arc is fixed by a reversing map of the source (uniquely determined on its singleton positions, namely reverse SCC order, so only O(n) such arcs). Therefore they each give n^2/4+O(n) black merged edges. To control remaining NS->SC edges, note that inside-core flips can never exceed the threshold. If a flipped interval misses the core and target is SC, its new strong component must be converse to the original core and in symmetric position in the component list: this identifies the interval up to O(1) choices per source. If the interval includes the core, equality of outer singleton flanks is necessary for self-converseness. With singleton endpoints it forces the two endpoints to be mirror positions in the n-vertex order. A clean flip from NS cannot give SC; hence a nonclean such flip either has bounded interval length (with the core included, bounded endpoint sites) or is adjacent to a core, leaving only O(1) choices on the mirror constraint. If an endpoint is in the bounded core, equality of flanks again fixes its opposite external singleton position, so O(1). Total NS->SC edges O(n). Thus the archive finite observation has the asymptotic cut-color law K_7/E_7~1/n.

## Exact replay

H=7 cut counts (simple merged edges), including both colors, from the independent low-source enumeration:
```json
[{"n":5,"blue":2,"black":5,"low":4,"total":7},{"n":6,"blue":14,"black":7,"low":5,"total":21},{"n":7,"blue":36,"black":11,"low":6,"total":47},{"n":8,"blue":69,"black":17,"low":7,"total":86},{"n":9,"blue":122,"black":21,"low":8,"total":143},{"n":10,"blue":188,"black":31,"low":9,"total":219},{"n":11,"blue":284,"black":35,"low":10,"total":319},{"n":12,"blue":395,"black":49,"low":11,"total":444},{"n":13,"blue":546,"black":53,"low":12,"total":599},{"n":14,"blue":714,"black":71,"low":13,"total":785},{"n":15,"blue":932,"black":75,"low":14,"total":1007},{"n":16,"blue":1169,"black":97,"low":15,"total":1266},{"n":17,"blue":1466,"black":101,"low":16,"total":1567}]
```
The count at n=5,6,7,8 agrees with S227. Unlike whole-universe enumeration, only low core sources need to be considered. Exact JavaScript, no external library:
```js
function canonCode(n,b){
 const a=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){a[i][j]=(b>>k++)&1;a[j][i]=1-a[i][j]}
 const s=a.map(r=>r.reduce((a,b)=>a+b,0));let order=Array.from({length:n},(_,i)=>i),best=Infinity;
 function rec(pref,avail){if(!avail.length){let c=0,q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)c+=a[pref[i]][pref[j]]*(1<<q++);best=Math.min(best,c);return}let m=Math.min(...avail.map(i=>s[i]));for(let x of avail)if(s[x]===m)rec([...pref,x],avail.filter(y=>y!==x))}
 rec([],order);return best
}
function graph(n,b){let a=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){a[i][j]=(b>>k++)&1;a[j][i]=1-a[i][j]}return a}
function H(a){let n=a.length,D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let S=1;S<1<<n;S++)for(let v=0;v<n;v++)if(D[S][v])for(let w=0;w<n;w++)if(!(S>>w&1)&&a[v][w])D[S|1<<w][w]+=D[S][v];return D.at(-1).reduce((x,y)=>x+y,0)}
function strong(a){let n=a.length;for(let i=0;i<n;i++){let s=new Set([i]);for(let v of s)for(let w=0;w<n;w++)if(a[v][w])s.add(w);if(s.size!==n)return false}return true}
function census(n){let m=n*(n-1)/2,counts={},low=new Set;for(let b=0;b<1<<m;b++){let a=graph(n,b);if(!strong(a))continue;let h=H(a);counts[h]=(counts[h]||0)+1;if(h<7)low.add(canonCode(n,b))}
return {n,counts,low:[...low]}}

function joined(n,core,a){let T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i<j)));for(let i=0;i<core.length;i++)for(let j=0;j<core.length;j++)T[a+i][a+j]=core[i][j];return T}
function conv(a){return a.map((r,i)=>r.map((z,j)=> i===j?0:1-z))}
function canon(a){
 let n=a.length,s=a.map(r=>r.reduce((u,v)=>u+v,0)),groups=new Map(),best="~";for(let i=0;i<n;i++){let g=groups.get(s[i])||[];g.push(i);groups.set(s[i],g)}
 let gs=[...groups].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);function perm(g,pr,f){if(!g.length){f(pr);return}for(let i=0;i<g.length;i++)perm(g.filter((_,j)=>i!==j),[...pr,g[i]],f)}
 function rec(i,p){if(i===gs.length){let b="";for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)b+=a[p[j]][p[k]];if(b<best)best=b;return}perm(gs[i],[],q=>rec(i+1,p.concat(q)))}
 rec(0,[]);return best
}
function cappedH(a,h){
 let n=a.length,reach=a.map((r,i)=>r.map((z,j)=>z||i===j));for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i][k])for(let j=0;j<n;j++)if(reach[k][j])reach[i][j]=true;
 let seen=new Set,z=1;for(let i=0;i<n;i++)if(!seen.has(i)){let c=[];for(let j=0;j<n;j++)if(reach[i][j]&&reach[j][i]){c.push(j);seen.add(j)}if(c.length>h)return h+1;z*=H(c.map(i=>c.map(j=>a[i][j])));if(z>h)return h+1}
 return z
}
function bridge7(n){let A=[joined(n,[],0)],counts={blue:0,black:0,low:0};for(let [r,b] of [[3,2],[4,4]])if(n>=r)for(let a=0;a<=Math.floor((n-r)/2);a++)A.push(joined(n,graph(r,b),a));for(const a of A){let sc=canon(a)===canon(conv(a)),d=new Map;counts.low++;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 a[i][j]=1-a[i][j];a[j][i]=1-a[j][i];
 if(cappedH(a,7)>7){let x=canon(a),y=canon(conv(a));d.set(x<y?x:y, x===y)}
 a[i][j]=1-a[i][j];a[j][i]=1-a[j][i];
 }for(let t of d.values())counts[t===sc?"blue":"black"]++}
 return {n,...counts,total:counts.blue+counts.black}}

console.log([3,4,5].map(census));console.log(Array.from({length:13},(_,i)=>bridge7(i+5)));
```

This is a cut geometry theorem, not a classification of all attainable H, or a proof that the two conjectural global holes are the only holes. [Prior all-order uniqueness of clean large transitive-axis defects](https://github.com/eliottcassidy2000/each-problem/commit/ad219a012656840e03d724d431dc87cef6c70e88) is the single-transitive special case; this proof keeps the finite core sequence and recovers the literal reversed bridge.
