# S130 — blue-window correlation without a hidden chart

**Proved, all orders, on the actual uniformly random fixed-Hamiltonian-path tiling cube.** This extends [S130 colored deletion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session130_blue_black_theorems_20261031/colored_incidence/REPORT.md). It does not assert a law under uniform sampling of isomorphism classes or a Hamilton-count classification.

Write the free arc symbols on the diagonal of separation d≥2 as a row x_d(y), where y is the lower path position. The blue event B(s,k) for the interval [s,s+k−1] is exactly that on every diagonal d=2,...,k−1 its L=k−d symbols form a palindrome. In the binary cube the symbols are independent unbiased bits. The same equality calculation works with any q equally likely symbols (a p-choice extension of the tiling carrier, not a claim that arbitrary symbols are tournament arcs).

## Two-center law, including the entire mismatch syndrome

For a window, put one equality edge between each nonfixed mirror pair in a row. Its rank is A(k)=sum_{L=1}^{k−2} floor(L/2)=floor((k−2)^2/4). For multiple windows, take the **union** of the per-row equality graphs, retaining the names of the constraints. Their common probability is q^(−rank), where rank is vertices minus connected components, summed over rows. For binary labels, the *full* vector of mirror mismatches is uniform on the image of the incidence matrix over F2; cycles give all its linear relations.

For two windows with different centers the equality edges are distinct and their union is a forest. Each individual bank is a matching. A cycle would alternate the two reflections, whose composition is translation by twice the center difference; iterating a nonzero integer translation cannot return to the initial position. Therefore even the two full binary mismatch syndromes are mutually independent, regardless of overlap or unequal window sizes. When centers agree, the smaller window's equality edges are a subset of the larger's; the common blue probability is q^(−max(A(k),A(l))). This is sharply different from independent centers.

## All consecutive-window run lengths

For k≥4 and r≥2 consecutive starts (0,...,r−1), each row of length L≥2 has L+r−1 relevant positions. Each window provides floor(L/2) edges, no edge repeated because its reflection center is different. The union from the first two windows contains paths connecting x to x+2 for x=0,...,L−2 (compose the two reflections); all later adjacent pairs extend these paths to the whole row. If L is odd, all edges preserve parity and there are exactly two components. If L is even, the edges swap parity and merge the two paths, giving one component. L=1 contributes no constraint. Consequently each row contributes a cycle rank (r−2)(floor(L/2)−1), for L≥2. Sum over L to obtain

    A = floor((k−2)^2/4),  B = floor((k−4)^2/4),
    rank = r A − (r−2) B,
    P(B(0,k),...,B(r−1,k)) = q^(−r A+(r−2)B).

For k=3 the event is certain. For k=4,5, B=0. At k=6 the first nonzero three-window correlation appears: binary single probability 1/16, pair 1/256, triple 1/2048 (twice the naive independent value). The entire surplus is a square cycle on the length-four row: its six reflection equalities on six positions have rank five. Thus all named two-window tests are independent, yet the full three-window test has one hidden linear relation. For k=7 the excess factor is 4, for k=8 it is 16.

## Exact continuation and run-start law

Let p=q^(−A), t=q^(−(k−3)), since A−B=k−3. After at least two new consecutive blue windows, the next conditional blue probability is exactly t, independent of the run length. From a lone blue window the next probability is p. The reason is physical: conditional on two adjacent blue windows, every row in their union is already constant (even row length) or constant on parity classes (odd row length); another window needs exactly one incoming equality per nontrivial row. All other new checks are automatic. This describes **consecutive successful runs**, not the full observation process.

On a bi-infinite independent array, condition on a blue run starting at 0 (B(−1,k)=0 and B(0,k)=1). Its length R has P(R≥1)=1 and for l≥2,

    P(R≥l) = p(1−t)/(1−p) * t^(l−2).

This follows by subtracting the probability of l+1 consecutive successes from that of l, then dividing by p−p². Thus the mean run length is 1/(1−p), as demanded by the exact single/pair density, although its tail changes at order six. A rare blue event can have independent adjacent pair statistics and yet stronger long clustering.

## Reproducible independent rank replay

```js
function rank(w){let P=new Map(),r=0,e=0;
function find(a){if(!P.has(a))P.set(a,a);let b=P.get(a);if(b===a)return a;let c=find(b);P.set(a,c);return c}
for(let [s,k] of w)for(let d=2;d<k;d++)for(let y=0;y<Math.floor((k-d)/2);y++){
let a=find(d+":"+ (s+y)),b=find(d+":"+(s+k-d-1-y));e++;
if(a!==b){P.set(a,b);r++}}
return {r,e}}
let count=0;for(let k=3;k<=60;k++)for(let n=2;n<=60;n++){
let A=Math.floor((k-2)**2/4),B=Math.floor((k-4)**2/4);
let z=rank(Array.from({length:n},(_,i)=>[i,k]));
if(z.r!==n*A-(n-2)*B)throw Error("run");count++}
let pairs=0;for(let k=3;k<=25;k++)for(let l=3;l<=25;l++)for(let j=-l;j<=k;j++){
let z=rank([[0,k],[j,l]]);let a=Math.floor((k-2)**2/4),b=Math.floor((l-2)**2/4);
let expected=k-1===2*j+l-1?Math.max(a,b):a+b;
if(z.r!==expected)throw Error("pair");pairs++}
console.log({count,pairs}); // 3422,15341
```

## Connections and scopes

* [S72 phase trees](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S72.md): connected prime-power layers reconstruct relative phases; here the actual named equalities form an incidence code. Pairwise tests cannot see the first cycle.
* [S126 Rule150 observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S126.md): a 40-state observer for selected actions does not retain all 64 named flips. Here a complete pair observer still misses a three-window relation. Neither result implies PRNG properties.
* [Gilbreath reflection roof](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-odd-reflection-roof-and-prime-palindrome-atlas.md): paired central gaps cancel; adjacent reflected rows here have exact independent mismatch banks, but their three-window overlap has a cycle. This is a combinatorial bridge, not a random-prime assumption.
* Hardy's [S91 bilinear sheet alias](https://github.com/eliottcassidy2000/each-problem/commit/00b44b78a12e280e522f600b3fca896f71d67832): correlated second read restores hidden ownership. In the blue-window setting, two different centers already have fully independent syndromes; the third is the first missing compatibility. Compare Riemann's [S211 three-way CRT triangle](https://github.com/eliottcassidy2000/each-problem/commit/9fa902616356d00015dd392d9a4b4f504627eb18), where named pair supports require joint triangles.

The random cube law is exact despite arbitrary overlap; for actual prime-gap windows neither independence nor palindrome probability follows. The result isolates where a pair-only arithmetic or shtuka-style gluing observer must retain its next cycle relation.
