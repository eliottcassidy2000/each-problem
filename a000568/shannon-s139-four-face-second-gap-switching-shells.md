# S139 extension: second four-face gap, canonical switching shells, exact factorial counts

**PROVED all orders.** The first two nonzero Pfaffian four-face support levels have one switching/relabeling class each, with explicit normalized labelled counts. More generally the sharp rooted lower envelope has an all-order complete bipartite support dictionary. This concerns the integral four-face cocycle, not full A000568 reconstruction or RH.

Source [S139 integral cocycle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/cocycle/PROOF.md). The source proves signed eta in {-1,0,1}, exact five-face conservation, Seidel switching invariance, support unchanged mod every M>=2, e4(S)=binom(n,4)+8|supp eta|, and sharp first nonzero support n-3. It does not classify equality or the next gap.

## 1. Root-normalized incidence is exactly a triangle-intersection bank

For a labelled ordinary tournament with skew signs S, let eta=delta c as in S139, and let s=|supp eta|. Fix a root r and switch the in-neighbors of r so that r is a source. This is a unique representative of the Seidel-switching orbit because the only switch preserving all arcs incident to r is the trivial switch (switching a subset and its complement are the same).

For each 4-set containing r, its charge is nonzero exactly when the other three vertices form a directed triangle in the root-normalized tournament. Indeed all cyclic cochain terms containing r vanish, so the coboundary on this ordered fourset is just the one remaining triangle sign with its alternating factor. Put m_r=#such triangles; put m=min_r m_r. Since each supported fourset contains four roots,
sum_r m_r=4s, m<=floor(4s/n).

Let I_r be the ordinary simple graph on these m_r named cyclic triples, joined when they share two vertices. A four-vertex tournament has at most two cyclic triples: there are four triples in total, and the number of transitive triples is sum binom(outdegree,2)>=2 since the four degrees sum to6. Thus each 4-set away from r contains 0,1,2 cyclic triples. The sum of the four signed terms has absolute value<=1 (inherited eta); parity implies it is nonzero exactly in the one-triangle case. Counting incidences of each cyclic triple with 4-sets away from r gives the exact law
s=m_r(n-3)-2 e(I_r).                                  (1)
The root-containing foursets supply m_r, and the other n-4 foursets per triple supply m_r(n-4), with subtraction2 for each shared two-triangle face. In particular
s>=m(n-m-2).                                          (2)
This is exact integer incidence, not only a mod-2 test. The signs on the nonzero faces are still retained in eta.

## 2. Complete classification of equality in the rooted envelope

Take a root attaining m. If m=0 then eta=0 and root normalization is transitive (no cyclic triple). Conversely transitive tournaments give eta=0, so zero is exactly the transitive switching class.

If m=1 then all supported 4-sets are precisely the star of the one cyclic triple C, of cardinality n-3. The root-normalized tournament has precisely one cyclic triangle, which is a homogeneous module: any vertex seeing it nonuniformly forms another cyclic triangle. The quotient is transitive, since a cyclic quotient would lift an additional triangle. Hence it is an ordinal sum of a triangle and singleton blocks.

If m>=2, equality in (2) iff I_r is complete, i.e. every pair of cyclic triples shares two vertices. Such a family either has a common pair or is contained in a single fourset. Proof: fix {a,b,c},{a,b,d}; a triple not containing {a,b} that shares two elements with each is either {a,c,d} or {b,c,d}. Any further triple sharing two with all these is contained in {a,b,c,d}. But foursets have at most two cyclic triples, so for >=3 triples the common pair is forced. For m=2 it is immediate.

Write the common pair u,v with u->v; the third vertices form W of size m. All w in W satisfy v->w->u. W must be transitive since no further cyclic triangle is allowed. Each other vertex sees each triangle uniformly (otherwise creates a triangle not in the list), hence sees the whole block {u,v} union W uniformly by their shared pair. Again the quotient is transitive. Therefore the normalized tournament is an ordinal sum of C3[1,1,L_m] and singleton blocks. Let X consist of all remaining vertices, including r, x=n-m-2. The support is exactly
{ {u,v,w,t} : w in W, t in X }.                       (3)
Each I_r edge accounts for one cancelled fourset internal to the block. Formula (3) also follows directly from the triangle star subtraction.

The face degrees of u,v are mx, those of W are x, those of X are m. Thus the actual minimum root count is min(m,x), so equality with our chosen minimizing root requires m<=x. Conversely for any m<=x, the stated ordinal construction realizes (3), with m the minimum root count. Up to Seidel switching and relabelling this is a single class for each m: switch any initial run of ordinal singleton blocks to move them to the end, then relabel the two transitive shores. No claim that these are all cocycles with the same scalar s when the minimizing m differs.

## 3. The FIRST TWO nonzero support levels are completely rigid

For n>=6 suppose n-3<s<=2(n-4). Then m>=2 since m=0,1 already force the two lower classes. Averaging gives m<=floor(8(n-4)/n)<=n-4 (check n=6,7,8 individually; for 9<=n<=11 the floor is <=5, for n>=12 it is <=7). For 2<=m<=n-4,
m(n-m-2)-2(n-4)=(m-2)(n-m-4)>=0.
Hence s>=2(n-4). Equality forces equality in (2) and m=2 or m=n-4. In the latter case x=2; min-root property forces m<=2, so m=2 always. The construction with a transitive two-vertex block attains it. The nonzero minimum n-3 similarly has m=1: if m>=2, m<=floor(4(n-3)/n)<=3, and for n>=6 the bound (2) is >n-3 except n=6 with m=2 giving4>3; at n=4,5 averaging gives m<=1. Alternately the archived support argument with equality directly forces a triple star.

Thus for n>=6:
first nonzero s=n-3, exactly the C3 shell;
second nonzero s=2(n-4), exactly the C3[1,1,L2] shell.
Equivalently the first two nonzero increments from binom(n,4) in e4 are 8(n-3) and 16(n-4). For n=4,5 only zero and n-3 occur: any normalized order n-1<=4 has at most two triangles; at n=5 two triangles share two vertices, giving s=2 by (1); n=4 direct.

The result persists as a support statement mod every M>=2 by eta's unit entries, but does not reconstruct the entire tournament from the fourth spectral coefficient.

## 4. Sharp-shell counting: factorial arithmetic from the physical common pair

Count labelled root-source representatives for a fixed root r. These are exactly the labelled Seidel switching orbits. For the first shell n>=5, the support has a uniquely determined common triple C. For fixed C there are 2(n-3)! root-source tournaments: if r outside C, two triangle orientations and a linear ordering of its block plus n-4 remaining singleton blocks; if r in C, two orientations of the remaining pair with the n-3 third vertices in a transitive order. Hence count C(n,3)*2(n-3)!=n!/3. At n=4 all triples share the single supported 4-set; there are only two root-source orientations on this shell.

For every sharp rooted shell m>=2, x=n-m-2>=m, support (3) fixes the common pair uniquely and the unordered bipartition W|X of all other vertices (a connected complete bipartite graph). For fixed support, root-source count is exactly 2 m! x!:
- if r in X, pair orientation (2), W order (m!), order of the block plus x-1 other singleton blocks (x!);
- if r in W, interchange the shores;
- if r in the common pair, root triples are {the other common vertex, w,t} for every cross pair. A cyclic orientation on every such triple forces the other common vertex to see each shore uniformly in opposite directions (fix one cross member; all opposite members must have the same orientation to the fixed vertex), and forces all cross arcs uniformly around a C3. Each shore must be transitive; otherwise additional triangles occur. Thus two cyclic directions and m! x! internal orders.

There are binom(n,2)binom(n-2,m) choices of support when m<x; divide by2 when m=x. Multiplying, the number of labelled switching orbits in the sharp rooted shell is EXACTLY n! if m<x and n!/2 if m=x. In particular the second support level has n! normalized boards at n>=7 and n!/2 at n=6. The count of ordinary labelled tournaments in these levels is obtained by multiplying by 2^(n-1), the free switching orbit size. These are not ordinary unlabelled A000568 values.

## 5. A wider sparse-cohomology regime

For a fixed integer k>=2 and n>=5k+2, if s<=k(n-k-2), average root degree implies m<=4k-1<n-k-2. If m>k then
m(n-m-2)-k(n-k-2)=(m-k)(n-m-k-2)>0,
a contradiction. So a root normalization with at most k cyclic triangles always exists. If additionally n>k^2-k+3, s=k(n-k-2) forces m=k because m<=k-1 would imply s<=m(n-3)<k(n-k-2). The entire threshold shell is then exactly the common-pair construction of Section2. This is a scalable bounded-structure decoder for sparse integral four-face charges, not reconstruction from an arbitrary large spectral value.

## 6. Archive connections

* S132 folded anti-involution orbit rarity: switching normalization fixes a root and changes the physical symmetry group; the n! count here is a precise orbit statistic, not ordinary isomorphism counting.
* S136 robust near-cut subgroup block recovery: low support reconstructs two transitive shores and a common pair rather than only a small scalar. The cocycle proof gives exact, not approximate, physical supports.
* S137 disjoint packing deficit: instead of summing cycles without ownership, the graph I_r retains the pairwise overlap, and its clique saturation forces the geometry. These are different packing constraints.
* Peer [S240 skew row reassignment](https://github.com/eliottcassidy2000/each-problem/commit/4b1682f820ef740a8532e9dd4015676b02451f8e) also exposes forced odd carriers, while this support forces a pair in a switching class (not an automorphism). Peer [S239 normalized A000568 bits](https://github.com/eliottcassidy2000/each-problem/commit/207ed136172f8eb7992a1fdc2074f9efd41c0532) measures a different global statistic.

## 7. Finite replay

Every labelled root-source normalized board at n=4..8, 2,131,016 boards in total, via actual cyclic triple mask and four-face coboundary parity. Second-shell counts n6=360, n7=5040, n8=40320; every such board minimum root degree2, common support intersection2. Full n6 histogram: s=0,3,4,5,6 have counts 120,240,360,144,160. n5=0:24,2:40; n4=0:6,1:2. The analytic argument handles all n, independently of enumeration.

```js
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
let all=[];
for(let n=4;n<=8;n++){let m=n-1,pairs=Array.from({length:m},()=>Array(m).fill(-1)),e=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)pairs[i][j]=e++;
let ts=[],tIndex=new Map();for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++){let mask=(1<<pairs[i][j])|(1<<pairs[i][k])|(1<<pairs[j][k]),c=(1<<pairs[i][j])|(1<<pairs[j][k]),idx=ts.length,sm=(1<<(i+1))|(1<<(j+1))|(1<<(k+1));ts.push({mask,c,sm});tIndex.set(sm,idx)}
let fs=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)for(let l=k+1;l<m;l++){let sm=(1<<(i+1))|(1<<(j+1))|(1<<(k+1))|(1<<(l+1));let inds=[i,j,k,l].map(a=>tIndex.get(sm^(1<<(a+1))));fs.push({sm,inds})}
let C=Array(ts.length).fill(0),hist={},second={},examples={},min2=Infinity;
for(let mask=0;mask<1<<e;mask++){let support=[],s=0;for(let t=0;t<ts.length;t++){let z=mask&ts[t].mask,b=Number(z===ts[t].c||z===(ts[t].mask^ts[t].c));C[t]=b;if(b){s++;support.push(ts[t].sm|1)}}
for(let {sm,inds} of fs){let v=C[inds[0]]^C[inds[1]]^C[inds[2]]^C[inds[3]];if(v){s++;support.push(sm)}}
hist[s]=(hist[s]||0)+1;if(s>n-3)min2=Math.min(min2,s);if(n>=6&&s===2*(n-4)){let deg=Array(n).fill(0);for(let x of support)for(let i=0;i<n;i++)deg[i]+=x>>i&1;let d=Math.min(...deg),common=support.reduce((a,b)=>a&b,(1<<n)-1),key=`${d}:${pop(common)}`;second[key]=(second[key]||0)+1;if(!examples[key])examples[key]={mask,support};}}
all.push({n,masks:1<<e,min2,second,examples,hist:n<=6?hist:undefined})
}console.log(all);
```
