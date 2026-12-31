# S335 — exact Hilbert direction balance and sharp minimax limitation

[Actual S335 full source and recorded output](https://github.com/eliottcassidy2000/math/commit/8ac9544910d514197ab2e9536d0ad568f2d6287f): image_hypotheses_s335.py and its archived run, both read to end. The source's headline/printed scorecard and actual numeric transcript disagree. Correct recorded Hilbert-v-raster delta wins are 3/7: gradient 168→150, edges 226→118, photo_sim 3134→3046; circle 755→2139 is worse, not a win. Gray-XOR loses all seven (each bit is stored as a byte), median beats mean 3/5, row sort 1/7, zigzag4/7. Of ten headline hypotheses only five actually have tests. The combined selector omits median and row-sort, although median on the recorded gradient and edges has payload48 and61, better than the advertised combined150 and118. These are payload comparisons, not complete codec lengths. The source's blocks generation also shows uint8 overflow deprecation on recorded run, and "Hilbert n must be a power of two" is an actual requirement. No benchmark executable was run.

## Exact Hilbert direction law, all dyadic squares

For N=2^h>=2 use the exact d2xy recursion in the archive. With x column and y row, its Hamilton scan begins at (0,0), ends at (N-1,0), and each step has Manhattan length one. Its positive/negative coordinate step counts are
x+: N²/4+N/2-1
x-: N²/4-N/2
y+: N²/4
y-: N²/4.

Proof: the four quadrants consist of two swapped-axis and two unchanged-axis copies of the order N/2 path, possibly reflected, joined by one horizontal and two vertical arcs. The endpoints and adjacency follow directly from the four displayed affine maps of the iterative source algorithm. Thus unsigned horizontal count is 2((N/2)²-1)+1=N²/2-1 and vertical count is 2((N/2)²-1)+2=N²/2; signed totals are N-1 and 0, which gives the formulas. The N=2 base is up,right,down. This exact frame matters for anisotropic images.

## A sharp scan theorem, not universal Hilbert superiority

On the affine real image f(x,y)=a x+b y, excluding the first anchored sample, total absolute successive delta (variation) on the Hilbert path is
(N²/2-1)|a|+(N²/2)|b|.
For any scan visiting all N² sites exactly once (even allowing jumps), its corresponding variation on the x and y unit ramps is respectively the sum of absolute x- and y-step lengths. Their sum is at least N²-1. The worst variation on |a|+|b|<=1 is at least the larger of those integers, hence >=N²/2. Hilbert ATTAINS this minimax bound exactly. It is a sharp balanced two-axis guarantee, not a pointwise guarantee.

In a byte image f(x,y)=a x+b y modulo M, the signed four-way delta histogram follows by assigning the counts above to +a,-a,+b,-b mod M (merge coincident residues). On the two pure unit ramps the nonzero delta counts are exactly N²/2-1 and N²/2 respectively, for every M>=2. Any scan again has sum of the two nonzero counts at least N²-1 PROVIDED coordinates are read without wrap aliases (for arbitrary jumps use M>=N; alternatively restrict to nearest-neighbor walks). Zigzag has exactly N(N-1) horizontal and N-1 vertical steps. Vertical ramp therefore has only N-1 nonzero deltas under zigzag versus N²/2 under Hilbert, while horizontal ramp is better balanced by Hilbert; neither universally dominates. Actual raster on the vertical ramp likewise has N-1 nonzero deltas. Uniform independent slopes mod M give expected nonzero count (1-1/M)(N²-1) for EVERY nearest-neighbor scan; every edge reads one slope or its negative. Expected sparsity on that ensemble cannot select a scan.

This separates minimax axis variation, expected sparsity and actual backend compression. In particular the exact Hilbert balance is not a universal assertion about zlib or edge images. It provides a new finite two-axis theorem applicable to the archived hypotheses.

Independent literal d2xy replay checked all 349,515 steps across N=2,4,...,512, including adjacency and the signed counts.

```js
function xy(n,d){let x=0,y=0;for(let s=1;s<n;s*=2){let rx=(d&2)?1:0,ry=(d&1)^rx;if(!ry){if(rx){x=s-1-x;y=s-1-y}[x,y]=[y,x]}x+=s*rx;y+=s*ry;d>>=2}return[x,y]}
for(let n=2;n<=512;n*=2){let z=[0,0,0,0],prev=xy(n,0);
 for(let d=1;d<n*n;d++){
 let v=xy(n,d),a=v[0]-prev[0],b=v[1]-prev[1];if(Math.abs(a)+Math.abs(b)!==1)throw Error("step");
 z[a===1?0:a===-1?1:b===1?2:3]++;prev=v;
 }
 let expected=[n*n/4+n/2-1,n*n/4-n/2,n*n/4,n*n/4];if(z.some((v,i)=>v!==expected[i]))throw Error("count");
}
```

## Connections
[Scan direction compression](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/05-knowledge/results/tic4.out), [diagonal tile classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [two-axis gap walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) retain directional marks. [The earlier circular difference tariff](https://github.com/eliottcassidy2000/each-problem/commit/62085ad4b5d6fd5b44cbc383cccbec11707ba856) explains why two-direction charts and boundary anchors must not be dropped. The two-coordinate minimax is an exact projection theorem like the score-cut cost, not a unique or contractive projection of arbitrary image data.
