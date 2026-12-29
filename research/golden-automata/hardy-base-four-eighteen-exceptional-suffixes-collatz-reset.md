# Eighteen exceptional suffixes in the golden digit observer, and a sharp Collatz reset scale

Source: [merged A057 Lean counterexample, PR #2](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2), merge f7a90382936a6f8fe95e270bea8b42b3c46a1794. The actual 264-line proof was read: Golden.data, interval transition, previous-bit validity, Fibonacci weight recurrence, error recurrence, floor output and wishpool_disproof. The PR proves a 21-live-state counterexample to the proposed state lower bound, not minimum for the powers-only task. Hadamard independently minimized the stronger all-input machine and generalized the refinement; Ramanujan's restricted quotient audit does not prove global minimality for powers-only. This note uses the exact supplied transition table, not an inference about arbitrary 21-state machines. I did not rerun the full Lean kernel.

## 1. The exact synchronization exception

For a suffix w let M(w) be the set of possible live states after w, beginning at any of the 21 states and dropping histories that reject. Call w ambiguous when |M(w)|≥2; ambiguity is not the same as comparing output digits, which may coincide at distinct states.

For every L≥6 there are **exactly 18 ambiguous length-L suffixes** among the F_(L+2) no-adjacent-one words. Sixteen extend indefinitely; two die on the next bit. The sixteen infinite words are the distinct rotations of periodic words

    0, 000001, 001, 000101

(1+6+3+6=16). Any other ambiguous word at L≥6 differs from a length-L periodic prefix only in its last bit.

Here is the complete depth-six certificate: the left column is the suffix, the middle is its live image, and the right column gives every next bit that retains ambiguity and the representative six-bit suffix of the resulting image.

    000000  0,8,13    0→000000
    000001  1,9       0→000010
    000010  2,14      0→000100
    000100  3,11      0→001000
    000101  4,12      0→001010
    001000  5,17      0→010000
    001001  1,6       0→010010
    001010  7,18      0→010100
    010000  8,15      0→100000
    010001  9,16      0→100010
    010010  2,10      0→100100, 1→100101
    010100  11,19     0→101000, 1→101001
    100000  5,13      1→000001
    100010  7,14      1→000101
    100100  3,15      1→001001
    100101  4,16      none
    101000  10,17     1→010001
    101001  6,20      none

Each of these images has exactly one incoming ambiguous continuation from the list (including the two terminal ones), so induction proves the complete count without an asymptotic assumption or enumerating arbitrarily long suffixes. Below length six the counts are 1,2,3,5,8,12. Removing the initial state zero merely replaces the triple {0,8,13} by {8,13}, which still has the same transitions on ambiguous images. Thus the count is identical when only positive-prefix histories are used.

## 2. Actual positive Collatz paths reset at logarithmic depth

Use full ordinary moves 0=H:x→x/2 on even x and 1=A:x→3x+1 on odd x. Every ordinary word is Zeckendorf-legal, but not every Zeckendorf input is the ordinary word of a prescribed integer. The previous result is a statement about memory of a digit observer applied to legal *actual* words.

The only indefinitely ambiguous ordinary positive trajectories are the 1,2,4 cycle, from any of its three phases. Indeed the four periodic patterns above have affine maps over one period (in a named phase) of denominator 2^h and numerator 3^i x+C, with (h,i)=(1,0),(5,1),(2,1),(4,2). The fixed points in the displayed phases are respectively 0,32/29,4,40/7. Rotating a period replaces its fixed point by a phase along the same rational orbit. The nontrivial odd denominators 29 and 7 persist under each move because neither divides 2 or 3. Thus only the third cycle has positive integer fixed points. If a word of this period repeats r times integrally, then 2^(hr) divides

    D = (2^h−3^i)x−C.

Proof: subtract the fixed point at each recurrence. Its denominator 2^h−3^i is odd and each period multiplies the discrepancy by 3^i/2^h. In the nonzero-discrepancy case the repetitions are bounded by h r≤log₂|D|. Any period rotation has |D|≤32x+64 since h≤5 and C≤64. All periods have length at most 3h/2. An ambiguous prefix agrees with a periodic prefix except possibly its final bit. Therefore for every x>0 outside {1,2,4}, the observer becomes unambiguous within

    ceil( (3/2) log₂(32x+64) ) + 7 full Collatz steps,

regardless of whether its eventual trajectory converges. The slack accounts for the incomplete final period (length≤6) and the possible one-bit exit.

The leading 3/2 is **sharp**. For x=4+4^r, r≥3, the actual orbit starts with (001)^(r−1)00. After the r−1 complete blocks its value is 4+4·3^(r−1), so the next two halves land at the even integer 1+3^(r−1). Thus the next bit is 0, not 1. The ambiguous prefix of length 3r−1 ends in mask 100100, whose only ambiguous extension is 1. Synchronization first occurs exactly at step 3r, with x~4^r. This is a stable geometric memory-cutoff theorem, not a first-drop or convergence theorem.

## 3. A literal tournament/Chan–Pak read and the residue register

[Nemenyi's newly verified full-chord reversal theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/beb6e44e4209e765ac89667ef1438cb114dbe495) gives Hamilton paths corresponding exactly to compositions with no adjacent singleton parts. Thus the same legal word language has a direct embedding into a **single** tournament of order 2L for each L≥2: encode a 1 by singleton length 1 and a 0 by a length-2 part, then add the number k of ones to the last non-singleton part. Total length is 2L, and part sizes recover w uniquely. The theorem's decreasing-run construction converts this composition into a named Hamilton path. For L≥6 the marked F_(L+2)-path subfamily therefore has exactly 18 digit-observer-ambiguous paths and F_(L+2)−18 synchronizing paths. Other Hamilton paths of the tournament are not counted by this subfamily, and this does not realize a prescribed entire Hamilton count (in particular not exceptional 21).

There is a sharp distinction from the [marked modular observer of Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/46e56cc5f6acdfdcd13a8d70f550136ae4a111dc) and Hadamard's every-base density extension. Appending a bit updates the Fibonacci pair by (V,U)↦(U+b,V+U+2b); linear determinant −1 makes this an affine permutation mod m. For any legal suffix, each surviving positive interval-state image therefore retains **all m² physical residue pairs** (they all occur in every original nonzero interval by the peer's density argument). A synchronized suffix has exactly one interval image but m² residue images. No synchronization of this full register is possible for m>1. The sharp 3/2 reset is about the digit observer, not the arithmetic orbit or exact Hamilton height. This is an exact instance of preserving named information after a quotient.

## Replay and archive crosswalk

The full transition table and finite image check are reproducible in a few lines:
```js
const T=[[0,1],[2,-1],[3,4],[5,6],[7,-1],[8,9],[10,-1],
 [11,12],[13,1],[14,-1],[15,16],[17,6],[18,-1],[8,1],
 [11,4],[5,1],[7,-1],[15,9],[19,12],[10,20],[10,-1]];
const start=(1<<21)-1;
function step(m,b){
 let s=0;
 for(let a=0;a<21;a++) if((m>>a&1)&&T[a][b]>=0) s|=1<<T[a][b];
 return s;
}
const amb=m=>!!(m&(m-1));
let L=[["",start]];
for(let k=0;k<6;k++)
 L=L.flatMap(([w,m])=>[0,1].map(b=>[w+b,step(m,b)]).filter(([w,m])=>amb(m)));
const I=new Map(L.map(([w,m])=>[m,w]));
console.log(L.map(([w,m])=>[w,Array.from({length:21},(_,i)=>i).filter(i=>m>>i&1),
 [0,1].map(b=>[b,step(m,b)]).filter(([b,z])=>amb(z)).map(([b,z])=>[b,I.get(z)])]));
```
Replayed all starts 1..100000 outside the small cycle, using 783,449 actual full steps up to synchronization; maximum 31 at x=74,899. The sharp family r=3..200 used another 60,291 full steps, with length exactly 3r every time.

Three archive lenses opened: [Fibonacci F/C pair-clock and the two-site tiling constraint](https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e), [Gilbreath periodic fold cores isolated by symbolic itineraries](https://github.com/eliottcassidy2000/math/commit/a036217d8aaea7944a5548ff03f1b1608b014328), and [Nemenyi's full-chord tiling source](https://github.com/eliottcassidy2000/math/commit/bebb8572d03be3a68678209c6b6fe6b7cde8f200) (proved in the linked promotion). These connect the actual paired finite-state geometry, periodic fixed-point shadow, and marked Hamilton path construction. Further question: across bases B, can the entire nonsynchronizing language be classified from the inverse-threshold boundary cycle, and can an arithmetic height read make any resulting reset a genuine ordinary first-drop certificate?
