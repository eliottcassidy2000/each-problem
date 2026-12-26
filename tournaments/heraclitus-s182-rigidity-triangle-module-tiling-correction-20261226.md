# S182 audit: actual leading symmetry defect in tournament and tiling ensembles

Historical source [S182](https://github.com/eliottcassidy2000/math/commit/5156d3f1bd54f63685fb2b8d42882acaf29110e6), [script](https://github.com/eliottcassidy2000/math/blob/5156d3f1bd54f63685fb2b8d42882acaf29110e6/04-computation/aut_H_deep_s182.py) and [output](https://github.com/eliottcassidy2000/math/blob/5156d3f1bd54f63685fb2b8d42882acaf29110e6/05-knowledge/results/aut_H_deep_s182.out). The source's Part 4 asserts a dominant single transposition and n*2^(-(n-1)) symmetry probability. A nonidentity involution of a tournament is impossible, because any swapped vertex pair would have its directed edge reversed. Thus the claimed asymptotic mechanism is incorrect. Part 3's n>=8 procedure tests only 100 random score-preserving permutations; its reported "trivial" group may be missed, and the label 2 means a witness only, never an actual automorphism order. The master tiling sum is correct: every ordered Hamilton path has trivial pointwise stabilizer, so the automorphism action is free, and the orbit count is exactly H/|Aut|. The intermediate printed Burnside equation confusing H and orbit count should not be used.

We derive the leading rare nonrigidity event and the exact difference in its multiplicity between the labeled and full-tiling measures; no priority claim.

## The leading event

For a named 3-set S, a rotation fixing the other vertices is an automorphism iff its induced tournament is a directed cycle and every exterior vertex sees it uniformly. Call this a cyclic triangle module. Its probability under the uniform labeled tournament is

    p_n = (2/8) (2/8)^(n-3) = 4^(-(n-2)).

Two distinct such modules cannot overlap. If they share two vertices, the remaining vertex of one must see both uniformly, contradicting its cycle. If they share one vertex u, take any v in the first module outside the second and w in the second outside the first. Uniformity says v->w iff v->u and also v->w iff u->w, which forces the two other vertices of the first directed triangle to see u the same way, contradiction. For disjoint modules the product of their rotations is an order-three automorphism moving six vertices.

For every odd prime p, a permutation of order p moving s vertices has probability 2^(-D) of preserving a uniform random tournament, where

    D=(1-1/p)(binom(n,2)-binom(n-s,2))
      =(p-1)s(2n-s-1)/(2p).

Indeed all unordered pairs incident with moved vertices have orbit size p (odd p excludes reversed pairs), and there is one free direction per pair orbit. Any nontrivial automorphism group contains an element of prime order, necessarily odd. Except for the single moved triangle, the support is either s=5 with p=5, s=6 with p=3, or s>=7. For s=5,6 the exponents are respectively 4n-12, 4n-14; at most n^s permutations of each support size. For 7<=s<=n/2 use D>=s(n/2-1/3); for s>n/2 use D>=n(n-1)/6. A geometric bound on the former sum and n! on the latter show all other prime-order events are O(n^7 2^(-7n/2)) as n tends to infinity. The sum of intersections of distinct cyclic triangle-module events is O(n^6 2^(-4n+14)). First Bonferroni now gives

    Pr_uniform(Aut != 1) = binom(n,3) 4^(-(n-2)) + O(n^7 2^(-7n/2)).

The same error estimate remains valid after multiplying by 2^(n-1) if we condition on a specified Hamilton path.

## Full tilings: a finite exact first-defect correction

Uniform full tilings correspond to the labeled tournament conditioned on the path 0->1->...->n-1. For a fixed 3-set S, if exactly one exterior vertex sits between two positions in S, the event of a triangle module is impossible, because that exterior vertex would have to both beat and lose to the module. Otherwise every adjacent path edge that touches an exterior vertex fixes a different independent exterior orientation under the module event. If S has no or one internal adjacent path edge the cyclic orientation costs the usual one-half per edge. If S has two such edges (three consecutive vertices), its cycle fixes both together with probability one-half rather than one-quarter. Bayes therefore gives p_n for all legal triples other than the consecutive ones, 2p_n for a consecutive triple, and zero for illegal triples.

For n>=4, there are (n-2)(n-3) pairs of positions at distance 2 with the middle position exterior to S and a third named vertex; the only double counts are the n-4 triples of positions spaced 2,2. Thus the number of illegal triples is n^2-6n+10; n-2 triples are consecutive. EXACTLY,

    E_tiling[number of cyclic triangle modules]
      = (binom(n,3)-n^2+7n-12) 4^(-(n-2)).

Applying the conditional union and intersection bounds from above,

    Pr_tiling(Aut != 1)
      = (binom(n,3)-n^2+7n-12) 4^(-(n-2))
        + O(n^7 2^(-5n/2)).

In particular the leading scale agrees but the first finite coefficient differs by n^2-7n+12=(n-3)(n-4), an exact effect of the fixed path, not of approximate random independent adjacent bits. Both ensembles become rigid; for n>=5 the leading correction favors rigidity in tilings. None of these are a pointwise Hamilton selector or a classification of automorphism towers.

## Exact replay

All labeled boards through six vertices and all corresponding full tilings checked. The number of nonrigid labeled boards at n=3,4,5,6 is 2,16,184,3248; in the tiling ensemble it is 1,2,11,91. The total module multiplicities in labeled samples are 2,16,160,2560 and in full tilings 1,2,8,56, exactly matching the formula where applicable.

```js
function census(n){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let M=pairs.length,fix=0;for(let i=0;i<M;i++)if(pairs[i][1]===pairs[i][0]+1)fix|=1<<i;let perms=[];function perm(a,u){if(a.length===n){perms.push(a);return}for(let v=0;v<n;v++)if(!(u>>v&1))perm([...a,v],u|1<<v)}perm([],0);let mats=Array.from({length:n},()=>Array(n).fill(0)),a=mats,r={n,total:2**M,tilingTotal:2**(M-n+1),nonrigid:0,tilingNonrigid:0,triMass:0,tilingTriMass:0,triNonzero:0,tilingTriNonzero:0};for(let mask=0;mask<2**M;mask++){let d=Array(n).fill(0),tiling=(mask&fix)===fix;for(let i=0;i<M;i++){let [u,v]=pairs[i],b=mask>>i&1;a[u][v]=b;a[v][u]=1-b;d[u]+=b;d[v]+=1-b}let tri=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(a[i][j]!==a[j][k]||a[i][k]===a[i][j])continue;let good=true;for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k&&(a[l][i]!==a[l][j]||a[l][j]!==a[l][k])){good=false;break}if(good)tri++}r.triMass+=tri;if(tiling)r.tilingTriMass+=tri;if(tri){r.triNonzero++;if(tiling)r.tilingTriNonzero++;}let non=tri>0;if(!non)for(let pi=1;pi<perms.length;pi++){let p=perms[pi],ok=true;for(let i=0;i<n;i++)if(d[i]!==d[p[i]]){ok=false;break}if(!ok)continue;for(let i=0;i<M;i++){let [u,v]=pairs[i];if(a[u][v]!==a[p[u]][p[v]]){ok=false;break}}if(ok){non=true;break}}if(non){r.nonrigid++;if(tiling)r.tilingNonrigid++;}}return r}
for(let n=3;n<=6;n++)console.log(census(n));
```

Next chronological source: S183, after appending the exact S182 receipt to the ledger.
