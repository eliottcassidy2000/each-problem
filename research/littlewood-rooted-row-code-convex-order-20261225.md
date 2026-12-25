# Littlewood transfer 469 — the literal adjacency row code has a sharp convex-order law

Source: [Opus March 12 S62d](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51), especially HYP-505–510 and the Fourier-uncertainty/coding comparison. The exact orders 19 and 23 comparisons are retained. Its entropy-to-H argument is not a theorem (orders 7 and 11 already contradict the alleged monotone direction), and ordinary quadratic residues at primes 1 mod 4 are not tournament connection sets. The claimed numerical asymptotic 1.061 is a finite fit, not a proof. The later [Divoux–Wang deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) gives the asymptotic ratio cosh(1)/(e cos(1)) along the Paley family, under the preprint's hypotheses. This transfer replaces the code analogy by a finite, all-order theorem; it does not identify the Hamilton maximizer.

## The complete rooted row-distance majorization

Let T be any regular tournament of order n=2m+1. Its adjacency rows r_v are m-subsets of the named n coordinates. They are a constant-weight binary code of n words, *not necessarily a linear code*. For a fixed vertex v define d(v,w)=|r_v triangle r_w|/2, an integer in [1,m] for w!=v. Let O,I be its out/in shores and t(w) the internal outdegree in the appropriate shore. Exactly
```
d(v,w)=m-t(w) for w in O,
d(v,w)=1+t(w) for w in I.
```
The first follows because the common out-neighbors are exactly the wins of w in O. In I, w beats v, and its m wins comprise v, t(w) wins in I and its common out-neighbors with v.

Every m-tournament's score vector is majorized by (0,1,...,m-1): the largest k scores sum to at most k(m-k)+binom(k,2). This persists after reflection and addition of a constant. Hence both half-distance lists are majorized by (1,...,m), and concatenating preserves majorization (equivalently, sum any convex function on each list). For **every** real convex f on [1,m],
```
sum_{w!=v} f(d(v,w)) <= 2 sum_{j=1}^m f(j).
```
The carousel attains this simultaneously at every root. For strictly convex f, equality even at one root forces both shores to have transitive score sequence. Since their cross matrix has Ferrers row and column margins by regularity, it is unique: after sorting both by descending internal score, X_ij=1 iff j<=i. One may prove uniqueness by stripping its forced last row and first column. Thus equality characterizes the carousel (including the trivial small orders). The lower convex-order bound is the balanced integer list: if m odd all distances at (m+1)/2; if m even, m copies each of m/2 and m/2+1. This follows by moving an entry of a pair differing by >=2 one unit toward the other. It is attained at all roots by a doubly regular tournament when m is odd and such a tournament exists; conversely equality everywhere for strictly convex f gives doubly regularity when m is odd. For even m the bound is conditional on a tournament realizing the two distance levels everywhere; no existence assertion.

## Positive polynomial certificate and exact defect

Let h_v(k) count the w at half-distance k and C_v count cyclic triples in the two shores. For 1<=a<m set
```
D_v(a)=(m-a)(m-a+1)-sum_{k>a}(k-a)h_v(k).
```
These are all nonnegative by the preceding convex order. The whole histogram difference has the positive quotient
```
2 sum_{k=1}^m z^k - sum_{k=1}^m h_v(k)z^k
   = (1-z)^2 sum_{a=1}^{m-1} D_v(a) z^(a-1),
sum_a D_v(a) = C_v.
```
To see the coefficient identity, use equal cardinalities and first moments to replace the upper hinge by its lower hinge at the same a. The coefficient sequence of division by (1-z)^2 is that lower hinge. For the total, sum the upper hinges over a: each k contributes binom(k,2). In a shore with scores t, binom(m,3)-sum binom(t,2) counts the cyclic triples (each transitive triple has a unique source). Reflection t -> m-1-t changes neither the first moment nor the quadratic deficit. This proves the displayed mass law, and yields, for any discrete convex f,
```
2 sum_j f(j)-sum_w f(d(v,w))
 = sum_a D_v(a) [f(a+1)-2f(a)+f(a-1)]
```
with f(0) arbitrary since D_v(1)=0. In particular the squared *actual* Hamming-distance deficit is 8 C_v, and the difference of the exponential distance enumerators is nonnegative for every real z>0. In terms of the [rooted staircase repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), the total quotient mass is a directly readable edit certificate, bounding distance to the carousel by min(6 C_v,4 sqrt(2m C_v)). Summing over roots gives the diamond count, since an induced diamond has a unique vertex whose shore contains the cyclic triple. This convex-order theorem uses row distances, not eigenvalue entropy.

## The first two moments are spectral, the whole code is not

For the skew sign matrix S=2A-J+I, regularity gives S1=0. Off diagonal, (S^2)_vw=4d(v,w)-n. Thus tr S^4 sees the squared pair-distance sum, but no general trace identity recovers all powers entrywise. The [nine-site cospectral flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), row masks
`(156,105,58,480,202,337,389,294,23)` and `(154,108,57,480,202,337,389,294,23)`, gives unordered histograms indexed by k=1..4:
```
(0,20,14,2), (1,17,17,1).
```
The second polynomial minus the first is exactly z(1-z)^3. All first two moments (and spectrum) agree but the third moment changes by -6; the entrywise cubic term in the Walsh correction detects it. H changes from 3281 to 3275, so more short row distances in the second tournament do not magically imply more Hamilton paths. More generally any two cospectral regular tournaments have their unordered row-code enumerator difference divisible by z(1-z)^3. This follows from cardinality, first moment, and tr S^4; the example proves the power three is sharp. This bridge is compatible with the peer's named root deficit and the [degree-six theta correction](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58).

## Exact replay

All 18,606 labeled regular root instances through order seven pass nonnegative hinge quotients, their exact triangle masses and the zero law; 5,166 roots have zero mass. The independent cospectral masks show the cubic difference exactly.
```js
function run(n){
 const m=(n-1)/2,E=[]; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let boards=0,roots=0,zero=0,unique=new Set,distBank=new Map;
 const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
 function analyse(R){boards++;const H=Array(m+1).fill(0);for(let v=0;v<n;v++){const O=[],I=[],h=Array(m+1).fill(0);for(let w=0;w<n;w++)if(w!==v){((R[v]>>w)&1?O:I).push(w);h[pc(R[v]^R[w])/2]++}let C=0;for(const L of [O,I])for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++){let [a,b,c]=[L[i],L[j],L[k]];if(((R[a]>>b)&1)===((R[b]>>c)&1)&&((R[b]>>c)&1)===((R[c]>>a)&1))C++}
 const delta=[];for(let a=1;a<m;a++){let z=(m-a)*(m-a+1);for(let k=a+1;k<=m;k++)z-=(k-a)*h[k];if(z<0)throw Error("negative");delta.push(z)}
 if(delta.reduce((a,b)=>a+b,0)!==C)throw Error("deficit");
 if(C===0){zero++;if(h.slice(1).some(x=>x!==2))throw Error("zero")}
 for(let k=1;k<=m;k++)H[k]+=h[k];
 roots++;unique.add(delta.join(","));
 }
 return H;}
 for(let mask=0;mask<2**E.length;mask++){const R=new Uint16Array(n),d=new Uint8Array(n);for(let k=0;k<E.length;k++){let [i,j]=E[k];if(!((mask>>>k)&1))[i,j]=[j,i];R[i]|=1<<j;d[i]++}if(d.some(x=>x!==m))continue;analyse(R)}
 return [n,boards,roots,zero,unique.size];}
 function histogram(R){const h=Array((R.length+1)/2).fill(0);for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let z=R[i]^R[j],q=0;for(;z;z&=z-1)q++;h[q/2]++;}return h.slice(1);}
 console.log([run(3),run(5),run(7)]);
 console.log(histogram([156,105,58,480,202,337,389,294,23]),histogram([154,108,57,480,202,337,389,294,23]));
```

## Cross-index

- [Tournaments as codes](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/07-reflections/tournaments-as-codes.md): distinguish arc-string score classes from the n-word constant-weight row code; the historical warning against universal claims matters here.
- [Tournament metric lifts](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/04-computation/tournament_analysis_metric_lifts_s480.py): retain directed labels before passing to a distance observer; the named root is essential.
- [Seidel/Schur matrix atlas](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/07-reflections/tournament-matrix-classic-results-atlas-codex-s210.md): separate a scalar spectrum from a particular entrywise convex functional. The hinge proof uses shore score majorization, not Loewner order.
- Searched each-problem, math, abstract-structures, numerology, translations for row distance/convex majorization. The direct archive matches are the three above and the established rooted repair. No independent claim is made from empty search returns.

Next: determine when two equal full row-distance histograms still split degree-six or higher Hamilton observables; the two theta terms have different endpoint data.
