# Exact extremal anti-score erasure census and weighted rooted forest factor

2026-12-26. Independent mathematical extension of [Ramanujan's concurrent signed-cactus classification](https://github.com/eliottcassidy2000/math/commit/4a490d1eb14a2bef1d571e09452600fbedff78b4) and [Gauss's score-preserving erasures](https://github.com/eliottcassidy2000/each-problem/commit/e81f357e8e60fbee2b5d0c6ab6535d020144e97e). I independently reproduced the signed classification before that peer report arrived, checking all 66,066 ordinary halfedge-bank subsets at m≤4; the new result is the all-order *count* of maximum banks. No trained-model, compression or Hamilton count claim.

Fix a named reversing involution on n=2m or2m+1 vertices. Erase whole anti edge-orbits, retaining all named scores. There are two signed cross-orbits between each pair of pair-vertices, columns e_i−e_j and e_i+e_j up to sign. A candidate halfedge is the internal pair edge (and additionally the orbit to the fixed vertex at odd n). Let r=1 for even n or2 for odd n, the number of available halfedge choices at each paired coordinate.

Use the exact signed-cactus criterion: universal score recovery iff all cycles are unbalanced and vertex disjoint, and each connected component has at most one halfedge. For reference, balanced cycles and two halfedges joined by a path give ±1 kernel relations. A theta always contains a balanced signed cycle. Two unbalanced cycles sharing a vertex cancel their ±2 residuals with ±1 coefficients. Conversely reduction of a ternary relation mod2 forces an even number of used halfedges per component (so none), then disallows bridges, and leaves disjoint complete unbalanced cycles, each kernel-free. This is independence on binary choices, not real-linear column independence.

## Formula
Let q=floor(m/2). The maximum erasable orbit number is m+q, and the number E_r(m) of distinct maximum banks on these named pair-vertices is
    m even: E_r(m) = m! r (2m+r)^(q−1)/q!,
    m odd:  E_r(m) = m! r (2m+r)^(q−1)(3m+r−1)/q!.
At m=1 the latter is read as r. At m=0 the empty bank is unique.

For even n, the number of banks attaining the *physical* maximum 2m+2q−1 is the same expression with r=1 and with the base 2m+r replaced by 2m (for odd m the final factor is therefore 3m−1). For m=1 this is 1. At odd n, the number attaining the physical maximum 2m+2q is E_1(m), since every used halfedge must be the orbit to the fixed vertex rather than a single internal edge.

## Proof
In every maximum-orbit bank, the signed ordinary graph has exactly q vertex-disjoint unbalanced cycles and exactly one halfedge per component. Indeed e_ordinary=m−c+#cycles, so e_ordinary+h≤m+q with equality iff both constraints saturate. For even m every cycle must be a digon, using both available signed orbits. For odd m either q digons and a singleton remain (case A), or q−1 digons and one unbalanced triangle (case B); each triangle has 4 possible signings, since the three signs must have odd negative parity. These are all because each cycle uses at least two vertices and there is at most one additional vertex.

Contract each unbalanced cycle to one supervertex, and retain the possible singleton. Let their sizes be s_1,...,s_p (sum m). The bridges form an arbitrary forest on these supervertices. A bridge between i,j has 2 s_i s_j realizations (choose actual endpoints and one of the two available signs). Every component of this forest must have one halfedge, with r s_i choices if rooted at supervertex i. To count forests, adjoin an artificial root vertex of weight r/2, connecting it once to each rooted component. This gives an arbitrary spanning tree on p+1 vertices, with edge weights 2 s_i s_j, including the artificial root. The weighted Cayley formula follows directly from Prüfer words:
    Σ_T ∏_{ij∈T} 2 s_i s_j = 2^p (∏_(i=0)^p s_i)(Σ_(i=0)^p s_i)^(p−1)
with s_0=r/2. Hence the exact forest factor is
    r (∏_(i=1)^p s_i)(2m+r)^(p−1).
No orbit or physical endpoint is silently identified; every bridge endpoint choice is independent and unique.

If m=2q, partition into q unordered pairs in m!/(2^q q!) ways and use p=q, ∏s_i=2^q. This proves the first formula. For m=2q+1, case A has same partition factor m!/(2^q q!), p=q+1, ∏s_i=2^q, giving m!r(2m+r)^q/q!. Case B has m!/(6·2^(q−1)(q−1)!) choices of triangle and pairs, 4 signings, p=q, ∏s_i=3·2^(q−1), giving 2m!r(2m+r)^(q−1)/(q−1)!. Their sum is the second formula, including the single-vertex special case by direct inspection.

At even n physical maximum requires exactly one component (all bridges form a tree), since 2e+h=2m−c+2q. The tree factor times choice of its one halfedge is r∏s_i(2m)^(p−1), by weighted Cayley on the contracted nodes and r m possible halfedge labels (also valid for p=1 directly). At odd n all maximum physical banks have maximum orbit number and must choose the unique two-physical-edge halfedge orbit each time. This is exactly the same forest count with r=1. No bank with fewer orbits can attain the specified physical maximum.

## Exact control
All 66,066 subsets of the r=1 column banks m=1..4, with a direct subset-sum collision test and independent signed-graph checker. Counts of maximum orbit banks (r=1) are 1,2,54,108. Weighting each safe bank by 2 per used halfedge yields the r=2 census 2,4,120,240. Connected physically maximal even-n counts 1,2,48,96. The replay verifies all against the formula.
```js
let outputs=[];function fact(n){let z=1;for(let i=2;i<=n;i++)z*=i;return z}function formula(m,r,z=2*m+r){let q=Math.floor(m/2);if(m===1)return r;return fact(m)*r/fact(q)*z**(q-1)*(m%2?z+2*q:1)}
for(let m=1;m<=4;m++){let cols=[];for(let i=0;i<m;i++)cols.push({a:i,b:-1,sg:0,v:32**i});for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let sg of [-1,1])cols.push({a:i,b:j,sg,v:32**i+sg*32**j});
let N=cols.length,cycs=new Map;
function walk(start,v,seen,mask,sign){for(let i=m;i<N;i++){if(mask>>i&1)continue;let e=cols[i],to=e.a===v?e.b:e.b===v?e.a:-1;if(to<0)continue;let nm=mask|1<<i,ns=sign*(-e.sg);if(to===start&&mask){cycs.set(nm,{mask:nm,seen,sg:ns});continue;}if(!(seen>>to&1)&&to>start)walk(start,to,seen|1<<to,nm,ns)}}
for(let i=0;i<m;i++)walk(i,i,1<<i,0,1);
let all=[...cycs.values()],safe=new Uint8Array(2**N),hist=Array(N+1).fill(0);
function rec(i,mask,sums,k){safe[mask]=1;hist[k]++;for(let j=i;j<N;j++){let shifted=sums.map(x=>x+cols[j].v),S=new Set(sums);if(shifted.some(x=>S.has(x)))continue;rec(j+1,mask|1<<j,[...sums,...shifted],k+1)}}
rec(0,0,[0],0);
for(let mask=0;mask<2**N;mask++){let C=all.filter(c=>(mask&c.mask)===c.mask),ok=!C.some(x=>x.sg===1);if(ok)for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(C[i].seen&C[j].seen)ok=false;
if(ok){let root=Array.from({length:m},(_,i)=>i);function find(x){while(root[x]!==x)x=root[x];return x}for(let i=m;i<N;i++)if(mask>>i&1){let {a,b}=cols[i];root[find(a)]=find(b)}let h=new Set;for(let i=0;i<m;i++)if(mask>>i&1){let a=find(i);if(h.has(a))ok=false;h.add(a)}}
if(+ok!==safe[mask])throw Error("counterexample m="+m+" mask="+mask)}
if(hist.findLastIndex(x=>x)!==m+Math.floor(m/2))throw Error("capacity");let q=Math.floor(m/2),weights=0,connected=0;for(let mask=0;mask<safe.length;mask++)if(safe[mask]&&mask.toString(2).replace(/0/g,'').length===m+q){let h=(mask&((1<<m)-1)).toString(2).replace(/0/g,'').length;weights+=2**h;if(h===1)connected++}if(hist[m+q]!==formula(m,1)||weights!==formula(m,2)||connected!==formula(m,1,2*m))throw Error('enumerator');outputs.push({m,N,checked:2**N,hist,oddOrbit:weights,evenPhysical:connected})}
console.log(outputs);
```

Three archive lenses: [Bott's transportation-forest census](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/bott-reversible-batch-arities-transportation-forest-census.md) uses actual endpoint multiplicity under contraction; [Littlewood's multipartite-tree rooted degree law](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/littlewood-sharp-pairwise-forest-multipartite-tree-root-degree-law.md) uses one marked root per component rather than raw tree count; [Weil's root-cell cost](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/weil-forest-root-cell-cost-bounded-alphabet-asymptotic-20261223.md) separates abstract query counts from physical cell costs. Here the r=1 and r=2 distinctions are literal choices of erased orbits.
