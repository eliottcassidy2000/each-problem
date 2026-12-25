# S171 source-sink recursion: actual isometric padding, exact extreme wiring counts and projection cost

25 Dec 2026. Chronology receipt 100: reconciled index901 raw902, [opus:2026-03-22:S171](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322ece2d67cbc71). Read the source computation 612 lines and output 315 lines. It computes an overlapping relation by deleting any maximum-score and minimum-score vertex. Its actual fiber sizes are 9,8 (n5 over n3) and 21,14,41,14 (n6 over n4); the hardcoded synthesis incorrectly says the transitive inner has all 12 parents at n5 and that no naive embedding exists. We distinguish marked extreme ports, isomorphism classes after forgetting ports, and literal universal source/sink. No Chan–Pak conclusion.

## 1. Actual isometric subgraph

Define G_n's metric as shortest path length using one-arc flips on ordinary isomorphism classes. It equals the minimum orientation Hamming distance over bijections of labels, by lifting any quotient walk (and projecting any labelled flip sequence). Let pad(T) add an actual universal source and sink, with the source beating the sink. Padding is an injective class map (both added vertices uniquely identifiable by degree) preserving the number of Hamilton paths.

It is also isometric. Start with an optimal bijection between pad(T),pad(U). If the source s on the first side is not sent to source s' on the second, let w be sent to s'. Swap the images of s and w. Each other vertex x contributes two comparisons: on the first board s beats x, on the second s' beats image(x). If w beats x on the first, the two mismatch counts before and after are equal; if w loses to x, the swap weakly reduces the count. The mutual arc s,w improves from mismatch to match. Hence there is an optimal bijection aligning both sources. Repeat the same argument dually for sinks without moving the already aligned sources. All remaining mismatches are exactly between the original m=n−2 vertices. Thus pad is isometric; in particular its image is an induced copy of G_(n−2), not just a graph homomorphism. Iteration gives literal odd and even nested metric charts by universal padding.

## 2. The source's extreme deletion is a nearest-padding relation, not a bundle

For any T of order n, write d(v) for score, Δ=max d−min d, and let η=1 if some bottom-score vertex beats some distinct top-score vertex, 0 otherwise. Then its exact distance to the padded subgraph is
    n−1−Δ−η.
Indeed if s,t are the vertices mapped to the universal source and sink, every arc incident with them must be made correct. The number of required flips is
    indeg(s)+outdeg(t)−1[t beats s]
    =n−1−(d(s)−d(t))−1[t beats s].
The subtraction removes the shared arc when it is erroneous, counted twice. The remaining inner orientations can be kept unchanged, yielding an actual padded class at that cost. A non-extreme ordered pair has score gap ≤Δ−1, so it cannot improve on the best extreme pair. Therefore at least one extreme deletion produces a nearest padded class; not every marked extreme pair is nearest when reversed and forward extremes coexist. All nearest projected inner classes are given by minimizing the displayed cost and deleting that named pair. If η=1, only reversed extreme pairs minimize; if η=0, any extreme pair or reversed pair whose gap is Δ−1 minimizes. This is a precise geometric interpretation of the source's overlapping fibers; it does not turn them into a single-valued projection or a graph bundle.

## 3. Exact marked extreme wiring formula

For a fixed named inner tournament I of order m with degrees d_i, let a_i=1 when the new marked port s beats i; b_i=1 when i beats marked port t; c=1 when s beats t. Their scores are
    S=Σa_i+c, T=m−Σb_i+1−c, inner d'_i=d_i+1−a_i+b_i.
A wiring is eligible exactly if T≤d'_i≤S for all i. Thus for fixed S,T,c, the exact number of eligible labelled port wirings is the coefficient [X^(S−c)Y^(m+1−c−T)] in
    Π_i Σ_(a,b∈{0,1}, T≤d_i+1−a+b≤S) X^a Y^b.
Sum over c=0,1 and 0≤T≤S≤m+1. This replaces the archive's unfiltered 2^(2n−3) by a literal polynomial chart: not all possible wirings have the newly added vertices at score extremes.

To count isomorphism classes **with the ordered ports marked**, average this polynomial over Aut(I): for each automorphism replace the factor per vertex by a factor per permutation cycle, keeping the common degree d on that cycle and using exponents X^(ℓa) Y^(ℓb) where ℓ is its length. The two boundary bits are constant around each cycle iff the wiring is fixed. Burnside proves the formula. Finally the source's unmarked fiber size is obtained by forgetting the port marks, so it can be strictly smaller and overlap other fibers. One cannot divide by n(n−1) automatically, because the number of marked eligible pairs is variable.

## Independent exact replay of source orders 5 and 6

| inner score | eligible named wirings | ordered marked parent classes | unmarked fiber |
|---|---:|---:|---:|
|0,1,2|14|14|9|
|1,1,1|23|9|8|
|0,1,2,3|25|25|21|
|1,1,1,3|38|16|14|
|1,1,2,2|71|71|41|
|0,2,2,2|38|16|14|

All unmarked fibers agree with the source's actual computation rather than its footer. The marked column is recovered by stabilizer counting. In particular regular inner wirings suffer a nontrivial automorphism quotient, and the two genuine extremes are distinct ports even if scores tie. The odd/even nested charts are structural but don't imply a closed Hamilton count formula for arbitrary ports.

```js
function perms(n){let out=[];function f(a){if(a.length===n){out.push(a);return}for(let x=0;x<n;x++)if(!a.includes(x))f([...a,x])}f([]);return out}
function board(m,mask){let A=Array.from({length:m},()=>Array(m).fill(0)),k=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){A[i][j]=mask>>k++&1;A[j][i]=1-A[i][j]}return A}
function enc(A,p){let s=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)s|=A[p[i]][p[j]]<<k++;return s}
function cat(m){let P=perms(m),reps=new Map();for(let x=0;x<1<<((m*(m-1))/2);x++){let A=board(m,x),q=Math.min(...P.map(p=>enc(A,p)));if(!reps.has(q))reps.set(q,A)}return [...reps.values()]}
let stats=[];
for(let m of [3,4])for(let A of cat(m)){let P=perms(m),aut=P.filter(p=>A.every((r,i)=>r.every((v,j)=>v===A[p[i]][p[j]]))),d=A.map(r=>r.reduce((a,b)=>a+b,0)),N=m+2,P2=perms(N),valid=0,F=new Set(),weighted=0;
for(let t=0;t<1<<(2*m+1);t++){let a=Array.from({length:m},(_,i)=>t>>i&1),b=Array.from({length:m},(_,i)=>t>>(m+i)&1),c=t>>(2*m)&1,s=a.reduce((x,y)=>x+y,c),u=m-b.reduce((x,y)=>x+y,0)+1-c;
if(!d.every((w,i)=>u<=w+1-a[i]+b[i]&&w+1-a[i]+b[i]<=s))continue;
valid++; weighted+=aut.filter(p=>p.every((j,i)=>a[i]===a[j]&&b[i]===b[j])).length;
let B=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i<m&&j<m?A[i][j]:0));
for(let i=0;i<m;i++){B[m][i]=a[i];B[i][m]=1-a[i];B[i][m+1]=b[i];B[m+1][i]=1-b[i]}B[m][m+1]=c;B[m+1][m]=1-c;
F.add(Math.min(...P2.map(p=>enc(B,p))));
}
stats.push([m,d.slice().sort((a,b)=>a-b).join(),valid,weighted/aut.length,F.size]);
}
if(JSON.stringify(stats)!=='[[3,"0,1,2",14,14,9],[3,"1,1,1",23,9,8],[4,"0,1,2,3",25,25,21],[4,"1,1,1,3",38,16,14],[4,"1,1,2,2",71,71,41],[4,"0,2,2,2",38,16,14]]')throw Error("audit");
```

Three archive lenses: [score-axis observer](https://github.com/eliottcassidy2000/math/commit/a327eb6b724090f90e295115435dd65a128776f8), [within-score flips](https://github.com/eliottcassidy2000/math/commit/33658dea508c2ab7a20c3866adc949089b7f05ce), and the source's [L-border recursion](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322ece2d67cbc71). Complements Cauchy's current rooted-role distinction: ordered extreme ports are not arbitrary marked vertices, and the exact projection cost preserves the shared boundary arc.