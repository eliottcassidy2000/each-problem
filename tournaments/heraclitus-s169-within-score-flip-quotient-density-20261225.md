# S169 score-preserving flip edges: exact weighted law and asymptotic quotient density

25 Dec 2026. Chronological source [S169, 33658de](https://github.com/eliottcassidy2000/math/commit/33658dea508c2ab7a20c3866adc949089b7f05ce): actual Gn_new_sequences_s169.py and census output read. The 30-sequence extraction gives within-score simple class-graph edge counts 0,0,3 for n=3,4,5 and weighted F-matrix entries. The promotional footer is internally inconsistent with the actual table: at n=5 the table has 21 triangles, clique number 4, independence 5, H-weighted degree 442, and one H-level edge (not 48,7,3,486,3). The executable census, not the footer, is the appropriate reference. Some n=1,2 arrays are zero-padded rather than actual invariants. No OEIS-newness claim is needed.

## 1. Exact physical score-preserving criterion
For an oriented edge u→v, reversal changes just scores d_u,d_v to d_u−1,d_v+1. The sorted multiset is preserved iff d_u=d_v+1 (the two values exchange), by cancellation of the unchanged multiset. Conditional on u→v in a uniform labeled tournament, d_u−1 and d_v are independent Bin(n−2,1/2), since they concern disjoint named arcs. Thus, with m=binom(n,2),
    p_n=Pr(a fixed physical flip preserves sorted scores)
       = 4^(−(n−2)) binom(2n−4,n−2).
This is exact by Vandermonde. The number of directed (T, physical arc) incidences preserving sorted scores (including structural neutral loops) is exactly m 2^m p_n. The number of undirected labeled hypercube edges is half that. It measures actual score-preserving transitions, not the unweighted isomorphism-quotient edge count.

Let G_n be the simple unlabeled flip graph of the archive, omitting loops, and W_n its number of edges within one sorted-score class. Then
    W_n / |E(G_n)| = p_n+O(n^6 2^(−n/2)),
and in particular W_n ∼ (m 2^m/(2 n!)) / sqrt(π(n−2)). This provides an all-order asymptotic for the archive's within-score edge sequence and shows that the proportion of edges invisible to a score multiset decreases only on the inverse-square-root scale, far slower than the exponential physical isomorphism-neutral rate from S167.

## 2. Proof that quotient collisions are exponentially negligible
Call a labeled tournament bad if some nonidentity permutation σ moves its orientation vector by Hamming distance at most two. For σ moving t vertices, let o be the number of induced orbits on the m unordered pairs. There are at most binom(n−t,2)+t/2 fixed pairs (pairs of pointwise fixed vertices or transposition pairs). Every other orbit has length ≥2, so
    m−o ≥ t(2n−t−2)/4 ≥ t(n−2)/4.
The induced action on each bit orbit can have signs. For each fixed proposed difference vector of weight at most two, its signed equations around the pair orbits allow at most 2^o orientation vectors (one choice of a starting bit per orbit, consistency possibly fails). Thus a fixed σ has probability at most (1+m+binom(m,2))·2^(o−m). Summing over t≥2 and at most n^t permutations of support t, the bad probability is O(n^6 2^(−n/2)); the geometric sum is dominated by t=2. The same union estimate without the polynomial difference-pattern factor bounds the sum of fixed-point counts over all σ≠id.

Every good tournament is rigid and its m single physical flips go to distinct nonself isomorphism classes: if σ sends one flipped board to another, then σT differs from T at most at the two flipped positions, so σ=id (and the positions coincide). Thus good class degrees equal physical counts, including their score-preserving counts. Bad *class* count is also O((2^m/n!)n^6 2^(−n/2)): apply orbit counting to the invariant bad set, with identity term its labeled size and the other terms bounded by the just-proved sum of fixed-point counts. This avoids assuming that a tiny labeled bad fraction alone implies a tiny class fraction. Compare half the physical incidence count divided by n! with the simple graph degree sum; both differ only by O(m(2^m/n!) n^6 2^(−n/2)) from the same good-class sum. Apply the same argument to all physical flips. Taking the ratio proves the claimed result. Exact neutrality is a subset of score-preserving moves by definition.

## 3. Exact finite extension of the archive
An independent adjacent-transposition orbit traversal gives:
| n | classes | simple edges | within-score simple edges | physical score-preserving incidences | neutral incidences |
|---:|---:|---:|---:|---:|---:|
|3|2|1|0|12|12|
|4|4|5|0|144|144|
|5|12|30|3|3200|1760|
|6|56|290|52|134400|37920|
|7|456|4086|834|10838016|1503936|
The weighted count agrees with the exact central binomial formula. The calculations count each unordered simple class edge once and each physical oriented move from a labeled board once, never mixing those conventions.

```js
let exp=[[2,1,0,12,12],[4,5,0,144,144],[12,30,3,3200,1760],[56,290,52,134400,37920],[456,4086,834,10838016,1503936]];
for(let n=3;n<=7;n++){
 let E=[],idx=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}let m=E.length,N=1<<m,cls=new Int32Array(N).fill(-1),reps=[],Q=new Int32Array(N),sw=[];
 for(let a=0;a<n-1;a++){let pairs=[],x0=0;for(let e=0;e<m;e++){let [i,j]=E[e];let ii=i===a?a+1:i===a+1?a:i,jj=j===a?a+1:j===a+1?a:j;if(ii>jj)x0|=1<<idx[ii][jj];let s=idx[ii][jj];if(s!==e)pairs.push([e,s])}let mask=0;for(let [e,s] of pairs)mask|=1<<e;sw.push({pairs,mask,x0})}
 for(let b=0;b<N;b++)if(cls[b]<0){let id=reps.length;reps.push(b);cls[b]=id;let head=0,end=1;Q[0]=b;while(head<end){let x=Q[head++];for(let {pairs,mask,x0} of sw){let y=x&~mask;for(let [e,s] of pairs)y|=((x>>e)&1)<<s;y^=x0;if(cls[y]<0){cls[y]=id;Q[end++]=y}}}}
 let sizes=new Int32Array(reps.length);for(let b=0;b<N;b++)sizes[cls[b]]++;
 let neutral=0,scoreWeighted=0,scoreEdges=new Set(),allEdges=new Set();
 for(let i=0;i<reps.length;i++){let b=reps[i],sc=Array(n).fill(0);for(let e=0;e<m;e++){let [x,y]=E[e];sc[(b>>e&1)?y:x]++}
 for(let e=0;e<m;e++){let j=cls[b^(1<<e)],key=Math.min(i,j)*reps.length+Math.max(i,j);if(i===j)neutral+=sizes[i];else allEdges.add(key);let [x,y]=E[e],d=(b>>e&1)?sc[y]-sc[x]:sc[x]-sc[y];if(d===1){scoreWeighted+=sizes[i];if(i!==j)scoreEdges.add(key)}}}
 if([reps.length,allEdges.size,scoreEdges.size,scoreWeighted,neutral].join()!==exp[n-3].join())throw Error("census");
}
```

A separate exact correction: the total H*class-size sequence is simply n!2^(m−n+1) by choosing a named Hamilton ordering (n! choices) and fixing its n−1 consecutive arcs, freely orienting the rest. The archived values at n3–5 follow the formula, not an independent unexplained sequence. This is the literal Hamilton adjacency condition, not the Kemeny count of all-edge-consistent rankings.

Archive roots: [the score-order plateau](https://github.com/eliottcassidy2000/math/commit/cf5025f4cafbd7fac0a5ca6255f994eca2508bac), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), and [component versus physical marker](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The [previous S167 neutral-arc second exponential scale](https://github.com/eliottcassidy2000/each-problem/commit/3bac9840c09b03175d3c147f8a09a896affa1d9c) is the contrasting much smaller observer. Nothing here proves a global Hamilton/Chan–Pak conjecture.
