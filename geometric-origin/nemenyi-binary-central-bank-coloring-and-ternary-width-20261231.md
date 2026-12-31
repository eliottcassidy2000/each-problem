# Binary central-character banks as graph coloring and bounded-width codes

2026-12-31. This is a precise optimization of the marked tensor-incidence recovery theorem [here](https://github.com/eliottcassidy2000/each-problem/commit/d98d766be4610369a7f6acba8c2207ca9a04927d), inspired by the finite central characters in Christopher D. Long's proposed [Geometric Origin of Tensor Factors, Hexagon 2612.12768v1](https://hexagonmath.org/abs/2612.12768v1). It concerns the minimum number of additional *marked geometric tensor words if those words can be supplied*. It does NOT prove their geometric origin, nor the proposed comparison.

## From primewise rank to coloring

Suppose the unresolved scalar register is K=∏_{i=1}^m μ_{g_i}, with g_i>1 and one marked representative per cyclic component. A new binary observation row a∈{0,1}^m reads ∏ ζ_i^{a_i}, i.e. a tensor word using each representative at most once. For a bank of k rows let B be its k×m binary matrix and I_p={i:p|g_i}. The joint kernel of the bank is trivial iff for every prime dividing ∏g_i the restriction of B to columns I_p has full column rank over F_p. Indeed the dual unresolved finite group is Z^m modulo the span of the g_i e_i and the rows of B; any nonzero finite quotient has a nonzero quotient modulo some p. This recovers both torsion and marked incidence, not just rational rank.

Assume now that |I_p|≤2 for every p. Make a graph G on the m components: i,j adjacent if they share a prime divisor. The exact minimum binary bank size is

    k_min = ceil(log_2(chi(G)+1)),

where chi is chromatic number. For m=0 take k_min=0.

Proof: each column must be nonzero (every component has a primary part). Two nonzero binary vectors over F_p are proportional iff they have equal support and are identical; this is true for every p, including 2. Thus the conditions are exactly that adjacent vertices receive distinct nonzero k-bit words: a proper coloring with at most 2^k−1 colors. Conversely take a minimum proper coloring and encode its colors by distinct nonzero words, yielding full rank on every primary support.

Every simple graph occurs: assign a distinct prime p_e to each edge, and let g_i be the product of incident prime labels (give each isolated site a private prime). This construction uses only cyclic scalar factors of the indicated orders, each realizable inside SL(g_i). In contrast, arbitrary integer-valued observation rows need only max_p|I_p| (two if there is an edge): choose independent columns on each prime and use ordinary Chinese remaindering to match the same rows. So a universal binary bank can require arbitrarily more rows than the unrestricted generator count, despite identical maximum rank 2. The complete graph K_m needs ceil(log2(m+1)); K5 needs three instead of two; K3,3 needs two; Petersen also needs two (three colors). This is the literal binary bank translation of the old K5, K3,3 and Petersen comparison, independent of planarity or Moore extremality.

## Exact bounded support for complete graphs

If each binary observation contains at most s components, even the number of rows for G=K_m has a clean exact criterion. Let W(m,k) be the sum of the m smallest Hamming weights of the 2^k−1 nonzero k-bit words. Write m=Σ_{j=1}^{w-1} binom(k,j)+b with 0≤b≤binom(k,w); then
W(m,k)=Σ_{j=1}^{w-1} j binom(k,j)+wb.

A k-row bank exists iff

    m≤2^k−1 and W(m,k)≤ks.

Necessity is immediate: the m distinct nonzero columns have total weight at least W, while the row bounds give at most ks. For sufficiency choose every word of weight <w (these layers are exactly balanced across coordinates) and b words of weight w with coordinate degrees differing by at most one. Such a family exists: among all b distinct w-subsets, minimize the sum of squared degrees. If vertices u,v have degrees differing by ≥2, there is a selected set containing u not v whose swap replacing u by v is absent; otherwise swapping gives an injection from selected u-only sets into selected v-only sets, contradicting the degree difference. This swap decreases the sum of squares. Thus the added layer has maximum degree ceil(wb/k), and the complete column set has maximum row weight ceil(W/k)≤s. No coding-theoretic asymptotics are needed.

In particular, for ternary-at-most observations (s=3), k_min=max(2,ceil(m/2)) for m≥2 except m=4, for which k_min=3. Equivalently for m≥5, two new component marks per row are asymptotically optimal. Necessity uses W≥2m−k and row budget 3k. For k≥3 and m≤2k, use all k singleton words and up to k pair words arranged as edges of a k-cycle (degree ≤2), so each row has at most 3 entries. For m≤k use singleton words. The cases m=1,2,3,4 follow immediately from the total number of nonzero words. This is an exact dramatic distinction between arbitrary-width binary words (logarithmically many rows) and the ternary coding regime (linearly many).

## Checks and extension

Exhaustive finite replay: 1099 simple graphs through order 5, 26625 primewise edge rank checks; 32906 distinct-word banks through 4-bit width and 30 exact minimum row-weight configurations. The following standalone verifier completes the census.
```js
let graphs=0,assignments=0,banks=0,configs=0;
const pop=x=>{let n=0;while(x){n+=x&1;x>>=1}return n};
for(let n=1;n<=5;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let m=0;m<2**E.length;m++){
  let edges=E.filter((_,j)=>m>>j&1),col=[];
  function go(i,k){if(i===n)return true;for(let c=1;c<=k;c++){
   if(edges.some(([u,v])=>v===i&&col[u]===c))continue;
   col[i]=c;if(go(i+1,k))return true
  }return false}
  let chi=1;while(!go(0,chi))chi++;
  const k=Math.ceil(Math.log2(chi+1));
  if(!go(0,2**k-1)||k>0&&go(0,2**(k-1)-1))throw Error("minimum");
  go(0,chi);
  for(const [u,v] of edges)for(const p of [2,3,5,7,11]){
   let ok=false;
   for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)
    if(((col[u]>>a&1)*(col[v]>>b&1)-(col[u]>>b&1)*(col[v]>>a&1))%p!==0)ok=true;
   if(!ok)throw Error("rank");assignments++;
  }graphs++;
 }
}
for(let k=1;k<=4;k++){
 let z=2**k-1,min=Array(z+1).fill(Infinity);
 for(let mask=0;mask<2**z;mask++){
  let deg=Array(k).fill(0),n=0;
  for(let j=1;j<=z;j++)if(mask>>(j-1)&1){n++;for(let i=0;i<k;i++)deg[i]+=j>>i&1}
  min[n]=Math.min(min[n],Math.max(...deg));banks++;
 }
 let weights=Array.from({length:z},(_,j)=>pop(j+1)).sort((a,b)=>a-b),w=0;
 for(let m=0;m<=z;m++){
  if(m)w+=weights[m-1];
  if(min[m]!==Math.ceil(w/k))throw Error("capacity");configs++;
 }
}
console.log({graphs,assignments,banks,configs});
```

The next hypergraph case (primary supports of size 3) requires actual three-column independence, not merely pair coloring; over odd p, three distinct nonzero binary columns are dependent only when one support is the disjoint union of the other two. Indeed a relation with all three coefficients nonzero forbids singleton row patterns; a triple-occupied row forbids every pair row and would make the columns equal. Thus only pair row patterns occur, and dependence of distinct columns requires exactly two different pair patterns (all three give determinant ±2, nonzero in odd characteristic). At p=2, all three pair patterns can be dependent. This makes the 3-primary-support generalization a marked hypergraph code problem rather than a graph coloring problem.

Three historical mechanisms: [Fibonacci boxes and the K4 matchings](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac) show why three nonzero two-bit labels naturally carry three paired marks; [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) warns that a small universal numeric rank need not capture the set of actual named constraints; [star generators versus Hamilton-only quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) distinguishes available probe families from abstract span. All are structural transfers, not a claim of geometric origin from graph coloring alone.
