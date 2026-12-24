# Rotation 278 — S18h: exact regular-tournament five-cycle / disjoint-triangle cancellation

Pinned [S18h](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d), THM-028, studies the tradeoff between BIBD triple incidence and directed odd cycles. Its finite n=7 numbers are compatible with a much stronger exact identity: the entire five-cycle gain cancels the disjoint-triangle loss at OCF weight 2. The claim that every five-vertex Paley7 restriction is regular is false.

## Exact identity for every regular tournament of odd order n

Let m=(n−1)/2, A its adjacency, S=A−Aᵀ, b=n(n²−1)/24 the triangle count, r=(n²−1)/8 the number of triangles through a vertex, and λ_e the number through the unordered pair e. Write λ0=(n+1)/4, V=Σ_e(λ_e−λ0)², C5 the literal directed five-cycle count, D the number of unordered disjoint triangle pairs. Define formal uniform reference quantities

  C5⁰ = [m⁵ + (n−1)(−1+10n−5n²)/32]/5,
  D⁰ = binom(b,2)−n binom(r,2)+binom(n,2)binom(λ0,2).

The reference quantities need not be integers when no DRT exists (binomial interpreted as x(x−1)/2). Then exactly

  C5=C5⁰−V,
  D=D⁰+V/2,
  2C5+4D=2C5⁰+4D⁰.

Proof: regularity gives S1=0, and on the perpendicular subspace A=(S−I)/2. Every directed closed walk of length five is simple (a split at a repetition would require two closed walks of length at least three), therefore tr A⁵=5 C5. Odd skew traces vanish and tr S²=−n(n−1), giving C5=[m⁵+(−(n−1)−10 tr S²−5 tr S⁴)/32]/5.

For u→v, common out-neighbors and common in-neighbors both number m−λ_uv by equal degrees. The (u,v) entry of SSᵀ is therefore 4(m−λ_uv)−(n−2)=n−4λ_uv=−1−4(λ_uv−λ0). Diagonal entries are n−1. The deviations sum to zero because 3b=binom(n,2)λ0. Squaring and summing all entries gives tr S⁴=n²(n−1)+32V (also follows from the Frobenius norm). Substitution gives C5 exactly. By inclusion-exclusion among pairs of distinct triangles, D=binom(b,2)−Σ_v binom(r,2)+Σ_e binom(λ_e,2); inserting the deviations gives D⁰+V/2. Constant r follows by counting edges from a vertex's out-neighborhood to its in-neighborhood (regularity). This establishes a literal design-to-spectral dictionary, not an analogy by equal numerals.

## Consequences

* C5 is maximized and D minimized exactly by doubly regular tournaments when one exists, with identical quadratic defect. For n≡1 mod4, V≥binom(n,2)/4 because λ_e integral. Equality requires all pair values to be the two consecutive integers around λ0 (a necessary condition, not claim of realization at every such n).
* At n=7, C5⁰=42,D⁰=7, and OCF gives **H=141+2C7** for every regular tournament. Thus 5-cycle gain is exactly paid by loss of disjoint triples. The entire difference between H=189,171,175 is the seven-cycle count 24,15,17, respectively. This corrects the archive's causal interpretation of alpha1 dominance: the 5-cycle portion of alpha1 does not produce any net H gain.
* For DRT of order n, deleting any two vertices gives (m−2)^((n−3)/4), (m−1)^m, m^((n−3)/4). This follows because the common in/out pairs above number (n−3)/4; mixed vertices lose exactly one win. In Paley7 every five-subset thus has scores (1,2,2,2,3), NOT (2,2,2,2,2). The two-cycle count on every 5-subset follows instead from arc transitivity (pair transitivity on unordered pairs) and C5=42 over 21 subsets. Numerical result retained; mechanism corrected.
* At n=11, uniform reference C5⁰=594,D⁰=495; all regular eleven-vertex tournaments have the combined contribution 3168 regardless of incidence defects. Any further H stratification must come from other packing terms, e.g. seven/nine/eleven cycles and mixed-size disjoint packings. No conclusion about maximization of H for n≥9.

Exact replay of all 1,022 circulant tournaments on odd orders 3..19, each regular, verifies both reference offsets and combined cancellation independently by matrix fifth power and literal triangle incidences. At n19 alone C5,D pairs occupy 14 distinct levels; all give 116736. Circulant sample is a check, not the source of proof.

Archive roots: T102 Fano pair count, T120 BIBD cycle gain, T105 common-successor spectrum. Peer bridge: the actual column ledger and incidence tariff insist on retaining the centered pair defect; here only its squared norm remains after exact weighted cancellation. This is an example of an invariant read without calculating individual cycles, aligned with the metagraph program.

## Replay
```js
function census(n){let m=(n-1)/2,base=(m**5+((n-1)*(-1+10*n-5*n*n))/32)/5,lambda0=(n+1)/4,b=n*(n-1)*(n+1)/24,r=(n*n-1)/8,choose2=x=>x*(x-1)/2,D0=choose2(b)-n*choose2(r)+choose2(n)*choose2(lambda0),h0=2*base+4*D0;let vals={},fail=0;for(let mask=0;mask<2**m;mask++){let Q=new Set;for(let a=1;a<=m;a++)Q.add(mask>>(a-1)&1?a:n-a);let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+Q.has((j-i+n)%n)));let P=A;for(let k=2;k<=5;k++)P=P.map(row=>A[0].map((_,j)=>row.reduce((z,a,i)=>z+a*A[i][j],0)));let c5=P.reduce((z,row,i)=>z+row[i],0)/5,sq=0,D=choose2(b)-n*choose2(r);for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let a=A[u][v]?u:v,b=A[u][v]?v:u,l=0;for(let w=0;w<n;w++)l+=A[b][w]*A[w][a];sq+=(l-lambda0)**2;D+=choose2(l)}if(c5!==base-sq||D!==D0+sq/2||2*c5+4*D!==h0)fail++;let key=c5+","+D;vals[key]=(vals[key]??0)+1}return {n,base,D0,h0,count:2**m,fail,types:Object.keys(vals).length,example:Object.entries(vals).slice(0,6)}}
for(let n=3;n<=19;n+=2)console.log(census(n));
```
