# Transfer 500 — the penultimate forbidden matrix is a bipartite graph, and Paley19 top dimension exactly

Source [KPS S54 sparse Paley19 middle-degree bottleneck](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66598-L66629). Instead of extending dense Gaussian elimination, exploit the other end of the distinct-path complex.

## 1. All penultimate forbidden matrices have only unit Smith factors

For any oriented graph on n vertices, consider allowed (n−2)-paths (n−1 distinct vertices). A forbidden deletion face has n−2 vertices and a unique bad adjacency. A parent column is obtained by inserting one of the two missing vertices in exactly that gap; hence each nonzero forbidden row has either one or two entries. If two, the deletion positions coincide, so their signs agree.

Construct a graph G whose vertices are allowed (n−2)-paths. Link two columns if they occur in the same two-entry forbidden row, and mark a vertex grounded if it occurs in a one-entry row. The equations are x_i+x_j=0 on edges and x_i=0 at a ground. Importantly G is **always bipartite**: append the omitted vertex to each near-Hamilton word, producing a full permutation. Columns joined by a two-entry row differ by transposing the omitted label with the label in the forced gap, so their permutation parities differ. Multiply each column by its permutation sign to obtain ordinary signed incidence row equations. Grounded components force zero; every ungrounded component has exactly one integral generator with coefficients ±1 according to permutation parity. This holds over every field, including characteristic 2 (the two signs then coincide).

If N is the number of allowed penultimate paths and k the number of ungrounded connected components, the exact formula is
```
dim Ω_(n−2)=k,    rank F_(n−2)=N−k,
```
all nonzero Smith factors of F_(n−2) being 1. Choose a spanning tree in every component and its marked ground row if any; their signed unit minors prove saturation. This eliminates Gaussian elimination for the penultimate invariant-chain constraint. It does **not** alone determine ∂_(n−2)'s rank or H_(n−2); the [previous top-boundary split injection](https://github.com/eliottcassidy2000/each-problem/commit/cac7db8645c8adb50b1febf42d274c69c4b3f8ac) handles the other boundary.

### Replay and finite structure

For every allowed word, test each interior shortcut. If bad, replacing its middle vertex by the omitted label produces either another allowed word (union the two) or no allowed word (ground it). This tests every forbidden row without storing a matrix. Union-find tracks the grounding flags. The following code agreed with raw binary Gaussian elimination for all 524 isomorphism classes at n=5,6,7. Nontrivial ungrounded component sizes include 2,3,4,5; thus counting only the 2-monotone near-Hamilton paths would also be wrong.

Paley7: 315 allowed near-top paths, 42 ungrounded components (21 singleton and21 size5), 189 columns grounded. Paley11: 173,195 paths, 1,980 ungrounded components (990 singleton,330 size2,550 size3,110 size4), 169,455 grounded. The normalized root block rank is 180, confirming the archived Ω9 dimension by a different exact method.

```js
function penGraph(A){let n=A.length,P=[],M=new Map;function gen(a,mask){if(a.length===n-1){let o=0;while(mask>>o&1)o++;let k=a.join(",");M.set(k,P.length);P.push({a,o});return}for(let i=0;i<n;i++)if(!(mask>>i&1)&&(!a.length||A[a.at(-1)][i]))gen([...a,i],mask|1<<i)}gen([],0);let par=P.map((_,i)=>i),bad=new Uint8Array(P.length),sz=P.map(()=>1),f=i=>par[i]===i?i:par[i]=f(par[i]);function uni(i,j){i=f(i);j=f(j);if(i===j)return;if(sz[i]<sz[j]){let z=i;i=j;j=z}par[j]=i;sz[i]+=sz[j];bad[i]|=bad[j]}for(let i=0;i<P.length;i++){let {a,o}=P[i];for(let j=1;j+1<a.length;j++)if(!A[a[j-1]][a[j+1]]){if(A[a[j-1]][o]&&A[o][a[j+1]]){let b=[...a];b[j]=o;uni(i,M.get(b.join(",")))}else bad[f(i)]=1}}let hist={},kill=0,live=0;for(let i=0;i<P.length;i++)if(f(i)===i){if(bad[i])kill+=sz[i];else{hist[sz[i]]=(hist[sz[i]]||0)+1;live++}}return {allowed:P.length,live,kill,hist}}
```

## 2. Paley19 top chain dimension: 12,613,986, exact

The top allowed invariant paths are exactly the [2-monotone Hamilton words](https://github.com/eliottcassidy2000/each-problem/commit/482f5192591689244207bab8b83da0dbadefafec). The affine quadratic-residue group is transitive on directed arcs, so fix starting arc (0,1). At each step append an unused common outneighbor of the last two labels. This is a direct integer bit-mask enumeration, with no elimination, and at p=19 visits only 2,874,617 prefix nodes. The exact top completion count per fixed initial arc is 73,766. Multiplying by 19·9=171 arcs yields Ω18=12,613,986. This both resolves the old palindrome question decisively (Ω1=171) and gives the full integral top-boundary rank by transfer495. Paley7 and11 controls give 1 and6 completions per initial arc, respectively. The calculation fits in a few megabytes of working memory because it recurses depth-first.

```js
function topCounts(n,S){let con=new Uint32Array(n),full=(1<<n)-1;for(let i=0;i<n;i++)for(let d of S)con[i]|=1<<((i+d)%n);let counts=Array(n+1).fill(0),calls=0;function go(mask,a,b,len){calls++;counts[len]++;let x=con[a]&con[b]&~mask;while(x){let t=x&-x;x^=t;let c=31-Math.clz32(t);go(mask|t,b,c,len+1)}}go(3,0,1,2);return {n,counts,calls,full:counts[n]}}
const p=19,S=[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))];
const r=topCounts(p,S);console.log(r.full, r.full*p*(p-1)/2);
```

Partial prefix counts for p19, lengths2 through19, are
```
1,4,16,64,238,840,2778,8370,23097,57692,127064,244714,404476,553870,606660,498674,272293,73766
```
The last entry is a count of *full* words, not the preceding length18 count.

## Archive and peer lenses

- [Sheaf signed reversal doubling](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89): permutation parity here is the exact local sign gauge, not an averaged count.
- [Edge count via automorphism orbit](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0): the 171 factor comes from an actual transitive arc action.
- [Topology agent output](https://github.com/eliottcassidy2000/math/commit/0d2bc645def66bead933e1adf1d67ad4305cf953): keep the omitted vertex as a marked carrier; the constraint graph is an exact basis rather than a scalar count.
- [Hardy's Paley19 degree-seven/eight exact unit pivots](https://github.com/eliottcassidy2000/each-problem/commit/c7430a66066c3908c90e2768be1cdcea62a85b20) and our degree2/3 incidence results work from the low end; the penultimate and top constraints now have complementary high-end combinatorial algorithms.

This does not compute the full Paley19 Betti groups. Explicitly, direct enumeration of penultimate allowed paths at order19 remains a separate size problem, despite the exact component algorithm eliminating matrix rank.
