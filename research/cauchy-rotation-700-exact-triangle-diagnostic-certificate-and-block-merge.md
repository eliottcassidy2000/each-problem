# Transfer 700 — exact query certificates for global named cycle diagnostics

Historical [S116n](https://github.com/eliottcassidy2000/math/commit/f99d5f5664340b530edb0773a982e350c64d9f1b) proposes complete seven-item comparisons and merge-sort between groups, claiming lossless global diagnostics with O(n log n) queries. The within-group computation is exact; the global information is not. A Hamilton path is not a total order satisfying every arc, and a rescaled Hamilton count is not a calibrated confidence probability. Here is the exact missing comparison budget for the named directed-triangle output (even if each cycle is recorded only as a triple of vertex labels).

## Every diagnostic-preserving subcube has a matching of free twin arcs
Call vertices u,v external twins in a tournament T if for every w outside the pair, u→w iff v→w. The twin graph has one undirected edge for each such pair. Let E be the queried arcs and U their complement. Fix answers from T. All completions of the transcript have identical sets of labeled cyclic triangles iff U is a matching in the twin graph.

Consequently the *instancewise minimum certificate size* for the global triangle diagnostic is
```
C(T) = binom(n,2)−ν(twin graph of T).
```
If some answers are already given, replace the edge count by the number of still-unknown arcs and take the matching number only on the still-unknown twin edges. This is a certificate at a known T, not an adaptive algorithm that finds the optimal certificate without first discovering its structure.

Proof. Reversing one arc u,v changes the cyclicity of at least one labeled triangle iff some w has opposite relations to its endpoints: a path u→w→v or v→w→u. When such w exists, precisely one of the two u,v orientations closes the directed cycle. Thus a free arc must join external twins. Conversely flipping a twin arc changes no cyclic triple, in either cyclic orientation or unordered support.

If two free twin arcs share a vertex, their three vertices form a transitive chain x→y→z with twin arcs xy,yz. Indeed the twins condition forces xz to have the same direction as both, and two twin neighbors cannot both beat or both lose to their common vertex. Reversing both xy,yz creates z→y→x→z, a triangle not present before. Hence the free arcs must be disjoint. Conversely disjoint twin flips do not affect each other's external relations and change no triangle individually, so every subcube completion preserves the diagnostic. This proves the characterization.

The twin graph itself is a disjoint union of paths. Each node has at most one twin predecessor and one twin successor by the preceding argument. An undirected cycle would therefore be a directed cycle on twin arcs; each twin equality propagates the comparison with any earlier vertex along the remaining arc chain, forcing its first vertex to beat every later vertex, contradicting the final return. Thus the matching number is read from component sizes h as Σ floor(h/2). At a transitive tournament this recovers the consecutive-edge matching certificate, extending [Hadamard's transitivity subcube theorem](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/hadamard-transitive-tournament-exact-dnf-cnf-sensitivity.md) to the full diagnostic on arbitrary boards.

## Exact worst case for grouped comparisons

Let the vertex partition consist of arbitrary known transitive blocks of sizes b_i≥2, with at most one singleton. There is a completion where every cross-block arc belongs to a directed triangle, irrespective of block sizes. For each unordered pair of blocks pick a block A of size at least two, and split its known order into two nonempty contiguous pieces A_early and A_late. Make all vertices of the other block B beat A_early and lose to A_late. Every cross arc then belongs to a triangle b→a_early→a_late→b. These assignments for separate pairs of blocks are independent, and preserve all known internal comparisons.

In this completion each cross arc is non-twin, so *all* Σ_(i<j)b_i b_j inter-block comparisons are necessary even given the exact transitive orders within groups. This is a tight worst-case lower bound for cross-block diagnostic queries (read every cross edge for the upper bound). In particular blocks of seven with a possible smaller final block require (n²−Σ b_i²)/2=Θ(n²) cross queries. The theorem concerns exact global named cycle diagnostics, not merely finding one Hamilton path or detecting one contradiction. A merge algorithm can output a ranking while leaving many diagnostics undecidable.

## Average and bounded-error burden

For a uniform random labeled tournament n≥3, the event that an individual pair is externally twin has probability 2^(−(n−2)), since its comparisons with each third vertex must agree independently. With probability at least 1−binom(n,2)2^(−(n−2)) no pair is twin. Thus any deterministic or zero-error randomized algorithm on this input law must query every arc with that probability, and the expectation is at least binom(n,2)−binom(n,2)2^(−(n−2)) by the matching certificate and expected number of twins.

Even with error probability ε under the uniform input distribution, write P_full for the chance of full read and p_bad for the chance a twin exists. Fix the algorithm's random seed and pair the full orientations at each incomplete leaf by toggling the lexicographically first unqueried arc. The pairs have equal probability and at most one output is right unless this arc is twin, an event independent of the toggled bit. Thus success≤(1+P_full+p_bad)/2, also after averaging seeds. Hence expected query cost is at least binom(n,2) max(0,1−2ε−p_bad). No inference about statistical ranking from a small sample is precluded; exact labeled contradictions are a much stronger target.

## Exact census
Replay verifies every individual twin condition and every subset of twin edges for all 33,864 labeled tournaments of n=3,...,6; 602,922 checks. Directed-triangle support is enough for the lower bound, and the sufficiency preserves orientation too.
```js
let checks=0,boards=0;
for(let n=3;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let idx=Array.from({length:n},()=>Array(n));E.forEach(([i,j],k)=>idx[i][j]=idx[j][i]=k);
 let arc=(m,i,j)=>i<j?!!(m>>idx[i][j]&1):!(m>>idx[i][j]&1);
 let tri=m=>{let mask=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
 for(let l=j+1;l<n;l++,k++)if(arc(m,i,j)===arc(m,j,l)&&arc(m,j,l)===arc(m,l,i))mask|=1<<k;return mask};
 for(let m=0;m<(1<<E.length);m++){
  boards++;let T=[];
  for(let k=0;k<E.length;k++){
   let [i,j]=E[k],t=true;for(let h=0;h<n;h++)if(h!==i&&h!==j&&arc(m,i,h)!==arc(m,j,h))t=false;
   if(t)T.push(k);if((tri(m)===tri(m^(1<<k)))!==t)throw Error("single");checks++;
  }
  for(let S=0;S<(1<<T.length);S++){
   let es=T.filter((_,k)=>S>>k&1),vs=new Set(es.flatMap(k=>E[k])),matching=vs.size===2*es.length,ok=true;
   for(let F=0;F<(1<<es.length);F++){
    let x=m;es.forEach((k,i)=>{if(F>>i&1)x^=1<<k});if(tri(x)!==tri(m)){ok=false;break}
   }
   if(ok!==matching)throw Error([n,m,S]);checks++;
  }
 }
}
console.log({boards,checks}); // 33864,602922
```

## Cross-topic lenses
- [Hadamard's transitive implicant normal form](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/hadamard-transitive-tournament-exact-dnf-cnf-sensitivity.md) identifies the positive cubes in a single transitive fiber; the new twin-matching condition is exact on every fiber of the named triangle map.
- [S324 ranking engine experiments](https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310) distinguish approximate score reads from exact deletion-contraction; the latter does not make unqueried comparisons known.
- [Riemann's portable motif twins](https://github.com/eliottcassidy2000/math/commit/b50b9bb8852c896b2115984908537c76151575e4) show that even extensive scalar subset reads do not replace all named motifs. The present result instead charges exact access to each underlying comparison.
- [Littlewood's adaptive Hamilton posterior](https://github.com/eliottcassidy2000/each-problem/commit/ade832e73ddd486c09407e85d79e4b4105beb293) shows small adaptive banks can extract exact increments in expected variance. This does not conflict with the sharp quadratic cost of a completely different, exact labeled diagnostic. No decision-theory application or unrestricted Hamilton-count conjecture follows.
