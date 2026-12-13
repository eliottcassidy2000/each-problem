# A normal, recurrent restricted decimal tail with no fine decade edges

This is a control for the [π digit question and near-unit geometry](two-digit-cantor-sharp-near-unit-gap.md), not a claim about π. After any prescribed finite prefix, append independent fair decimal blocks 6677 and 7766. Almost surely the resulting number is normal in every integer base multiplicatively independent of ten and has irrationality exponent two. Its decimal tail closure contains every allowed block word in every phase. Nevertheless its planar square has no pair at distance 10^(−k), for any k≥2.

## Exact geometry (no rescaling of the 6/7 coordinates)

Translate by −2/3 so that the blocks become 0011 and 1100. The one-dimensional orbit closure is exactly the union of the four shifts of the full block space: repeated independent trials give recurrence of every finite block word. The planar space is the Cartesian square of that closure.

For two one-dimensional tails first disagreeing at digit j, let a_j and b_j be the minimum and maximum possible magnitude after multiplication by 10^j. Then

| j | a_j | b_j |
| --- | --- | --- |
| 1 | 4489/5050 | 561/505 |
| 2 | 99879/101000 | 1121/1010 |
| 3 | 99879/101000 | 11/10 |
| 4 | 9989/10100 | 11/10 |
| ≥5 | 54989/50500 | 11/10 |

If j<k in either coordinate then the planar distance exceeds 10^(−k). For j=k≥5 in either coordinate it is at least (54989/50500)·10^(−k). If both coordinates first differ later, the distance is at most (11√2/100)·10^(−k). Both endpoints are attainable (one differing coordinate at k, or two maximal differences at k+1), so this is the **exact maximal open gap containing 10^(−k)** for k≥5, not merely an exclusion estimate.

For k=2,3,4 no exact decade distance is possible by the single-digit criterion in the [decimal distance graph](https://github.com/eliottcassidy2000/math/blob/bba0b7681abae90b132b64327b71e012df8f1fcf/research/pi_67_cantor_exact_planar_distances_and_measurable_coloring_20261212.md). A single flip at k≥2 cannot occur for the same pair alignment because both digits of the pair flip. Opposite pair alignments cannot share an infinite suffix: agreement on five positions would force five identical digits, but the maximum run is four. Coloring the square by the parity of its two first digits therefore suffices to separate all exact decade edges, including any coarse ones.

### Replay of the rational extrema

Track the unconsumed suffix of each of the two current blocks. Initially all ordered pairs of suffixes are permitted. For each shared digit, advance both by deleting it and branching to either block at a block boundary. At the first disagreement take the signed orientation '1 in the first tail, 0 in the second'. From each such state the extremal continuations repeat the least or greatest block independently in each coordinate. In the replay all endpoints are integers divided by 99990000. The reachable pair set after four common digits is a fixed point, so the last row holds for every later digit.

```js
const B=['0011','1100'];
const starts=[...new Set(B.flatMap(s=>[0,1,2,3].map(i=>s.slice(i))))];
let A=starts.flatMap(a=>starts.map(b=>[a,b]));
const step=s=>s.length===1?B:[s.slice(1)];
const v=(s,b)=>(Number(s)*9999+Number(b))*10**(4-s.length);
const key=A=>A.map(x=>x.join(',')).sort().join(';');
for(let j=1;j<=5;j++){
 let lo=Infinity,hi=-Infinity;
 for(const [a,b] of A) if(a[0]==='1'&&b[0]==='0'){
  lo=Math.min(lo,10*(v(a,B[0])-v(b,B[1])));
  hi=Math.max(hi,10*(v(a,B[1])-v(b,B[0])));
 }
 let next=[...new Map(A.filter(([a,b])=>a[0]===b[0])
    .flatMap(([a,b])=>step(a).flatMap(u=>step(b).map(w=>[u+','+w,[u,w]])))).values()];
 console.log(j,lo,hi,99990000);
 if(j===5&&key(A)!==key(next))throw Error('not stable');
 A=next;
}
```

## Arithmetic properties on the same full-measure set

The Bernoulli block measure is ergodic for multiplication by 10000 mod 1 and has entropy log 2. Normality in any multiplicatively independent integer base, also after the affine prefix map, follows from [Hochman–Shmerkin, Theorem 1.10](https://arxiv.org/pdf/1302.5792#page=8). Intersect the full-measure sets of the countably many eligible bases.

For the irrationality exponent, reduced rational centers with denominators in [Q,2Q] are separated by at least 1/(4Q²). Choose a block cylinder scale comparable to Q^(−2); each cylinder meets only O(1) approximation neighborhoods of eligible centers. Each neighborhood of radius Q^(−2−ε) in turn intersects O(1) cylinders at that finer scale, by strong separation. There are O(Q^(2δ)) occupied coarse cylinders, and each fine cylinder has mass O(Q^(−(2+ε)δ)) for δ=log(2)/log(10000). The bad probabilities are O(Q^(−εδ)) and sum over dyadic Q. Borel–Cantelli, a countable intersection over positive ε, and the Dirichlet lower bound give exponent two. A rational affine prefix map preserves the exponent.

The takeaway is specific: other-base normality, exponent two, and recurrence throughout a block language can hold simultaneously with a uniform open gap around every sufficiently fine decade distance. Any exclusion argument for π needs an extra observable that sees its late decimal tails.
