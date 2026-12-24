# Erdős #151: simultaneous peeling of two eight-site four-page endpoints (K4-free)

Dec 24 2026. Extend the [single-spoke 5–7 site theorem and pair tariff](https://github.com/eliottcassidy2000/each-problem/commit/08c946c4b62a453da185a92c75d9d438ff44811e), distinct from [joint K5 crown peeling](https://github.com/eliottcassidy2000/each-problem/commit/af6e0613f60eb65d3e797facbb13430de449f284). We obtain a literal two-apex extension for triangle-free links with exactly three private sites per shore, even if neither individually universally extends. No unrestricted #151 proof.

## Exact interface

Let G be K4-free, uv an edge with precisely four common neighbors W. W is independent. Assume each of the nonisolated link graphs L_u,L_v has maximum degree ≤4, independence number ≤4, and precisely eight vertices (the other endpoint, four W sites, three private triangle-support sites P_u/P_v). In each shore the central opposite endpoint is adjacent to every W and no P. The private induced graph P is triangle-free; alpha(P)≤2 is assumed (in the minCE regime follows from the pair tariff as below). Thus for p=3 it is one edge or a path on three sites. For each W vertex there are at most three P neighbors and these form an independent set in P (no link triangles). No private vertex has degree >4 or zero in the link. For any independent S⊂P the union of its W neighbors must have size ≥|S|, else S plus the uncontacted W sites makes a 5-element independent set in L. These are sufficient local bank constraints; extra edges between the two private shores are irrelevant to old triangles through u/v.

Delete u,v; take any literal red selector of the remainder. In each shore consider every pattern of red old edges among W∪P (triangle-free link means every pattern allowed). For a candidate red spoke mask S⊆W∪P, an old red edge cannot have both endpoints in S, and an old blue edge must have one endpoint in S (all such link edges are maximal; reinsertion creates a maximal triangle). Project valid S to its mask of W. Denote the set of feasible four-bit masks F_u,F_v; each is a 16-bit bitset, retaining names.

Choose a∈F_u,b∈F_v. We can choose uv red precisely when a∩b=∅, and uv blue precisely when a∪b=W. Either condition hits every triangle containing uv without creating red triangles. Choose the corresponding private spokes, and red on bare neighbors; no triangle across the two private shores can involve a new vertex. All old maximal cliques still maximal in G are hit. This is the exact joint interface, not independent reinsertion of u and v.

## Complete bank and replay

Generate three-private graphs up to permutation of P, sort W neighbor masks (the W names are restored by all 24 permutations before comparing banks), impose above constraints. There are 65 graphs, 9,008 old edge patterns, every feasible menu nonempty, 969 menus in normalized W order, 1,893 after all named W permutations. Every ordered pair of these 1,893 menus is compatible by the disjoint-or-cover test (3,583,449 comparisons, no failures). Thus **any** outside selector extends through the two eight-site endpoints.

For comparison the exact analogous private p4 and p5 bank has 149 and30 normalized graphs, 93,120 and153,600 red patterns, 34 and630 empty menus, and 3,071 and2,670 named menus respectively (including empty). Among pairs of nonempty menus 3+4 already has 12 incompatible ordered pairs, 3+5 has96. So the general next private-size case cannot be assumed universal, even if both unilateral menus exist. These are abstract locally allowed banks, not minimum-counterexample witnesses.

Replay (all Boolean; red old edge bit=1, red new spoke bit=1):
```js
function enumerate(p){let pe=[];for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)pe.push([i,j]);let types=new Set(),graphs=0,patterns=0,bad=0;
 let pc=x=>{let s=0;while(x){s++;x&=x-1}return s};
 for(let pm=0;pm<1<<pe.length;pm++){let pa=Array(p).fill(0),PE=pe.filter((_,k)=>pm>>k&1);
 for(let [i,j]of PE){pa[i]|=1<<j;pa[j]|=1<<i}if(PE.some(([i,j])=>pa[i]&pa[j]))continue;
 let indep=[];for(let s=1;s<1<<p;s++)if(pa.every((a,i)=>!(s>>i&1)||!(a&s)))indep.push(s);
 if(indep.some(s=>pc(s)>2))continue;
 let ord=Array.from({length:p},(_,i)=>i),min=pm;
 function perm(k){if(k===p){let m=0;pe.forEach(([i,j],idx)=>{if(pa[ord[i]]>>ord[j]&1)m|=1<<idx});min=Math.min(min,m);return}for(let i=k;i<p;i++){[ord[i],ord[k]]=[ord[k],ord[i]];perm(k+1);[ord[i],ord[k]]=[ord[k],ord[i]]}}
 perm(0);if(pm!==min)continue;
 function go(cols,last){if(cols.length<4){for(let m=last;m<1<<p;m++)if(pc(m)<=3&&!PE.some(([i,j])=>(m>>i&1)&&(m>>j&1)))go([...cols,m],m);return}
 let e=PE.map(([i,j])=>[4+i,4+j]),degrees=pa.map(pc);
 for(let w=0;w<4;w++)for(let i=0;i<p;i++)if(cols[w]>>i&1){e.push([w,4+i]);degrees[i]++}
 if(degrees.some(d=>d>4||!d)||indep.some(s=>cols.filter(c=>c&s).length<pc(s)))return;graphs++;
 let all=(1<<e.length)-1,bank=new Uint16Array(1<<e.length);
 for(let s=0;s<1<<(4+p);s++){let z=0,o=0;for(let k=0;k<e.length;k++){let [i,j]=e[k],a=s>>i&1,b=s>>j&1;if(a===b){if(a)o|=1<<k;else z|=1<<k}}
 let free=all^(z|o),B=1<<(s&15);for(let x=free;;x=(x-1)&free){bank[x|z]|=B;if(!x)break}}
 for(let f of bank){patterns++;types.add(f);if(!f)bad++}
 }go([],0)}
 let perms=[];function pp(a,b){if(!b.length){perms.push(a);return}for(let i=0;i<b.length;i++)pp([...a,b[i]],b.filter((_,j)=>i!==j))}pp([],[0,1,2,3]);
 let named=new Set();for(let f of types)for(let pi of perms){let g=0;for(let m=0;m<16;m++)if(f>>m&1){let t=0;for(let i=0;i<4;i++)if(m>>i&1)t|=1<<pi[i];g|=1<<t}named.add(g)}
 return {graphs,patterns,bad,types:types.size,named};}
let A=enumerate(3),B=enumerate(4),C=enumerate(5);
if(A.graphs!==65||A.patterns!==9008||A.bad!==0||A.types!==969||A.named.size!==1893)throw Error("A");
if(B.graphs!==149||B.patterns!==93120||B.bad!==34||B.named.size!==3071)throw Error("B");
if(C.graphs!==30||C.patterns!==153600||C.bad!==630||C.named.size!==2670)throw Error("C");
let cmp=Array.from({length:16},(_,a)=>{let z=0;for(let b=0;b<16;b++)if(!(a&b)||(a|b)===15)z|=1<<b;return z});
function bad(X,Y){let n=0;for(let f of X){if(!f)continue;let c=0;for(let a=0;a<16;a++)if(f>>a&1)c|=cmp[a];for(let g of Y)if(g&&!(c&g))n++}return n}
if(bad(A.named,A.named)!==0||bad(A.named,B.named)!==12||bad(A.named,C.named)!==96)throw Error("pair");
```

## Conditional global consequence

In a K4-free minimum counterexample with every surplus s_v≤4 and Ramsey gap increment δ≤1, four-page uv has both surpluses4 and private safe-set budget ≤4. If both current links have size≥8, each has ≥3 private vertices and triangle-free P has alpha≥2, by R(3,2)=3 (or simply no literal triangle). Hence alpha(P_u)=alpha(P_v)=2; in particular |P|≤5 by R(3,3)=6. For exactly eight at both endpoints, the two-apex theorem applies. If one endpoint has size≤7, the old single-peel lemma applies. On induced descendants the original bounds on degree, independence and common W are inherited; if q remains4 its four common neighbors have not been removed, and if either link shrinks below8 the single-peel applies. Repeatedly apply these peels. A remainder with no four-page edge admits the prior all-three-page selector, contradiction. Thus a surviving K4-free four-page core must contain an edge with at least one endpoint nonisolated link size≥9; in fact after maximal peeling EVERY remaining four-page edge has such an endpoint, and both supports are≥8. This is a genuine new conditional reduction at δ≤1, not the K5-free general link case (which may contain triangles), nor the original open conjecture.

Archive: [frozen-cactus links](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/erdos151-frozen-apex-cactus-links.md) and [Nemenyi bipartite corridors/θ links](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/05-knowledge/results/nemenyi_erdos151_frozen_apex_bipartite_corridors_and_theta_20261212.md) distinguish individual frozen failure from joint interaction. [S20az posterior Pareto](https://github.com/eliottcassidy2000/each-problem/commit/4be0a12e098ffff84555991e72cfa1f23a0baeea) retains whole feasible menus rather than independently optimizing scalar losses. Here the two endpoint menus meet a named interface via disjoint-or-cover, not the mere cardinality of each. No complete proof of #151.