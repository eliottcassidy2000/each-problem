# S92: false even after subcluster correction; exact bridge and q=13 boundary law

Transfer 3403, actual [opus:2026-07-05:S92 / MISTAKE-111 and HYP-4206](https://github.com/eliottcassidy2000/math/commit/65d92d2fa3f4a05dffbf668a1a53417d4ab095b6). The archive correctly retracts the full-span conjecture (cf. our [S88 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/ee1d87faed732c85b799d9491e4162b9fce20944)), but the proposed replacement max_C' (2|C'|-13)/(13 span(C')) is ALSO false. The fixed-order telescope lemma is valid under its signed-gap hypotheses; its geometric instantiation must account for changing support.

## Exact bridge counterexample

Let A_k={0,1,2,3,4,5,6,7k}, with 2<=k<=11. Let b=2/13, L=1/7-b/(7k), t0=11/78, U=2/13. The first seven offsets form a frozen b-net throughout [t0,U], as in the S87 proof. For t in [L,t0], the eighth offset has phase 7kt-(k-1). The ordered phases are

    0,t,2t,3t,4t,5t,6t,7kt-(k-1).

Indeed 7kt-(k-1)-6t=(7k-6)t-(k-1) is nonnegative at L because its value there is (12/k-1)/91, and it is increasing. At t0 its value is (12-k)/78 <=2/13. All six initial gaps equal t<=2/13; the eighth-to-zero wrap is k-7kt<=2/13 by the definition of L. Therefore the eighth offset patches the single opening gap of the first seven on [L,t0]. The entire [L,U] is a frozen net. This is exactly the connected component: immediately left of L that wrap exceeds b (order persists), and immediately right of U the six core gaps all exceed b, at most one of which the eighth point can split.

It follows that for any positive W the physical danger combs of speeds W+A_k cover [L,U], because every common phase is covered by a frozen b-net. Its length is

    U-L = 1/91+2/(91k) = (k+2)/(91k).

The proposed maximum over subclusters of positive slack is max(1/78,3/(91k)): subsets of size seven have minimum span 6; the full eight-set has span 7k. At k=2 the proposed bound is 3/182, actual 2/91 (ratio 4/3). At k=3, the proposed bound is 1/78, actual 5/273 (ratio 10/7). For every k=3,...,11 the strict gap persists, and W may tend to infinity, so no universal C/W can repair it. In particular D=21 gives explicit [37/273,2/13], not an asymptotic numerical artifact.

The escaped interval is NOT simply a longer desert of a smaller support. Its supporting subset changes: the first seven fail on the left part, yet their extra spectator on the right is initially necessary. Repeated ordinary maxima over subsets do not price such a bridge. Any proof of a corrected bound must retain the intervals and the transitions between their supporting subsets.

## Seven distinct labels at denominator 13: exact one-sided law

Source S92 again calls q=13 slack-dead for c=7. In fact it has a sharp boundary classification. Let c=7 and t0=p/13 reduced. If the frozen gap maximum is at most 2/13, all residues must be distinct (six points cannot cover), and the circular gap histogram in grid ticks is exactly six 2's and one 1, since their sum is 13. The six long gaps are binding at t0. Their integer signed drift slopes are never zero, because successive labels differ.

A positive-width component containing t0 exists on the left iff all six long-gap slopes are positive, and on the right iff all are negative. If both signs occur, t0 is an isolated point of this frozen net. Circular order cannot collide anywhere in the component by the 7-point argument. When all six slopes have the same sign their total magnitude P equals the opposite short-gap slope magnitude. The long gaps shrink and the short gap expands from 1/13 to 2/13; the length is exactly 1/(13P). The other long gaps cannot become nonpositive while all gaps are <=2/13, since their sum is one. Thus the formula accounts for the entire component.

Write u in {1,...,12} for 2*p^{-1} mod13. Every long-gap slope is congruent to u mod13; on the left P>=6u; on the right P>=6(13-u). Therefore the longest possible component through p/13 is

    1/[78 min(u,13-u)].

Equality is attained by the consecutive seven-term stride min(u,13-u) pattern, and that pattern is unique up to translating labels (the six long-gap slopes must all equal the minimal signed value); the direction is determined by the smaller magnitude. Examples at p=1 ->1/156 and p=2 ->1/78. No assumption of slack interior at the resonance is necessary.

Even primitive differences support such a one-sided net at p=1. Take A={0,2,4,6,8,10,25}; the six long-gap slopes are 2,2,2,2,2,15, sum 25. The residue phases at 1/13 are 0,2,...,12 over 13, but the offset gcd is 1. Exact component [24/325,1/13] has length 1/325.

## Exact replay of the literal intervals

These rational endpoint identities suffice for all intermediate t by the affine gap proof. The following independently checks every grid cell over the proved intervals (integer grid contains the endpoints).

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function gridNet(A,i,Q){
 let p=A.map(x=>x*i%Q).sort((x,y)=>x-y),G=Q-p.at(-1)+p[0];
 for(let j=1;j<p.length;j++)G=Math.max(G,p[j]-p[j-1]);
 return 13*G<=2*Q;
}
let checks=0;
for(let k=2;k<=11;k++){
 let D=7*k,Q=13*D*10,A=[0,1,2,3,4,5,6,D];
 let l=Q/7-2*Q/(13*D),r=2*Q/13;
 for(let i=l;i<=r;i++){if(!gridNet(A,i,Q))throw Error(k);checks++}
 if(gridNet(A,l-1,Q)||gridNet(A,r+1,Q))throw Error('endpoint');
}
for(let i=240;i<=250;i++){if(!gridNet([0,2,4,6,8,10,25],i,3250))throw Error('primitive');checks++}
console.log(checks); // 871
```

The practical implication is that the [S91 rational-aperture compiler](https://github.com/eliottcassidy2000/each-problem/commit/271a382d10587f220c198a6d160997bcb7c3d649) is more robust than a speculative all-resonance desert catalogue. It bypasses precisely this changing-support difficulty by producing a literal frozen gap. The archive's abstract Lean telescope was read as given, not rebuilt in Lean.

Three lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [off-grid boundary aliasing](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d), [marked modular occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e). Compare [Nemenyi's SCC seam endpoint tariff](https://github.com/eliottcassidy2000/each-problem/commit/b9c28159f37ec6b6a60a40cf12a70b78aa01c8df): the seam itself is an actual mark, not a sum of independent maxima. No global LRC or new catalog upper bound is claimed.
