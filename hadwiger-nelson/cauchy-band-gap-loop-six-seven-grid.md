# Abstract Band gap-loop closure and sharp phase-grid resolution

Personally read the complete pinned [Sheets](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sheets.tex), [Band](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/band.tex), [Chordal](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/chordal.tex), [Sweep](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sweep.tex), and [Shapes](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/shapes.tex). This note extends the sumset of Lemma band-press. It concerns the abstract circle of angles, not whether associated pipes and Voices can physically occur. No SAT or full checker replay.

Angles measured in units of 60 degrees, doubled code 2k means exact angle k; code 2k+1 means open interval (k,k+1), for k=0,...,5. Fix r cyclic successive gap codes, S their sum in integers using representatives 0..11, and m their number of odd entries. Lift each gap to its indicated nonnegative angle in [0,6). In doubled units the Minkowski sum of these intervals is {S} if m=0 and (S−m,S+m) otherwise, because open intervals sum to an open interval with the sums of the endpoints. Consequently prescribed winding w is possible iff S=12w for m=0, or |12w−S|<m otherwise. This is both necessary and sufficient for cyclic closure of abstract angles: choose the individual gaps in their intervals to sum to 6w and successively add them modulo 6. Distinctness of nonadjacent angles and nonlocal comparisons, if required, are extra constraints not encoded here.

This also proves the iteration of the source's pairwise sumset is exact for successive gaps with no further requirements: the possible resultant codes of a nondegenerate sum are S−m+1,...,S+m−1 modulo12; for m=0 its single code is S mod12. Cases m≥7 cover all 12 codes. Exact angle closure is possible for a fixed parity pattern precisely when the sum of the integer parts modulo 6 is one of min(6,m−1) residues if m>0; for m=0 there is exactly one residue. This gives a literal six-to-seven threshold: m=6 still misses one possible residue for closure, whereas m=7 admits all. If a prescribed winding is required, the displayed real interval condition must still be tested.

## Exact count
For r≥1 and m fixed, the total words closing at some winding is binom(r,m)6^(r−1) times 1 for m=0, or min(6,m−1) for m≥1. There are binom(r,m) parity patterns, and uniform independent integer parts modulo6 give exactly 6^(r−1) words per sum residue. Sum over m. Total r3..8: 216, 3888, 64800, 1010880, 15023232, 215270784. Independently recursively expanded the source sumset through all words of length≤5; count by each m agrees, not just totals.

## Sharp finite-grid realization
For m>0, write J=(12w−S+m)/2. It is an integer since S and m have the same parity and closure requires 1≤J≤m−1. Suppose all nonzero fractional parts must lie on grid 1/Q. Their numerators are integers from 1 through Q−1 and must sum to JQ. Every integer between m and m(Q−1) occurs as such a sum (start with all ones and allocate increments up to Q−2 per slot). Hence the sharp denominator is max(ceil(m/J),ceil(m/(m−J))). In particular m odd gaps all on an arbitrary feasible winding can be realized on a grid of denominator at most m, and every possible sum of six/five slot comparisons still has to obey the physical common-coordinate marks.

## Named anchor bank
For the cycle overlap question in [Shannon's anchor result](https://github.com/eliottcassidy2000/each-problem/commit/916071257e09e52a3cf3b7af9ed035525ac20e4b), suppose already-fixed anchor edges have consecutive cyclic edge-index separations d_i. An anchor reveals 2r+2 consecutive vertices at radius r (truncate if cycle smaller). Uncovered runs between fixed anchors have lengths max(0,d_i−2r−2). A new interval of length 2r+2 cannot cross a full covered anchor interval to serve two separated uncovered runs, and each run can be covered greedily by full intervals ending at its successive remaining endpoints. Hence the sharp extra number is Σ ceil(max(0,d_i−2r−2)/(2r+2)). For edge-read coverage rather than vertex coverage, each anchor covers 2r+1 edges and the same formula uses 2r+1 in both places. This ensures neighboring observation intervals share an endpoint whenever they meet across a boundary, but does not guarantee that their shared pipe is realized at the same phase: that is the additional common-coordinate condition in Shapes.

## Replay
```js
for(let r=1;r<=5;r++){
 let hist=Array(r+1).fill(0);
 const rec=(n,m,S)=>{
  if(n===r){if(S&1)hist[m]++;return}
  for(let d=0;d<12;d++){
   let U=0;
   for(let c=0;c<12;c++)if(S>>c&1){
    let a=(c+d)%12; U|=1<<a;
    if((c&d&1)===1)U|=1<<((a+11)%12)|1<<((a+1)%12);
   }
   rec(n+1,m+(d&1),U);
  }
 };
 rec(0,0,1); console.log(r,hist);
}
```

The [curvature-and-duality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) separates degree, girth, and curvature. This is another precise 6→7 angular closure threshold, not an assertion that a heptagonal cover must be realizable or that a Platonic duality proves LRC/Collatz. The source's Shapes path/cycle assignment must preserve the actual frame and Chord posting even when angular closure holds.
