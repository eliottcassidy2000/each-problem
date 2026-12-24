# Exact greedy-window slack fibers, all alphabet sizes and spacings
2026-12-24; Shannon chronological lap 166, Opus 2026-11-09 S87.

## Source and scope
[S87](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676), [THM-4951](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4951-packing-number-lines-tight-boundary-staircases.md) identifies the binary d=3 tight-word condition for tiling-line packings. The archival follow-up [THM-5021](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5021-tight-colourings-as-a-markov-chain.md) already proves the three unmarked counts, and THM-5020 proves all tight words physically realizable in the tournament frame. New here is an explicit inverse coding of the greedy *named color sequence*, any spacing d and alphabet r, and its exact switch distribution. For r>2 or d≠3 this is a window-packing theorem, not a claim about tournament realization.

## The theorem
Let w be a word of length L=dk-s, 0<=s<d, d>=2, over r>=2 colors. For each color let P be the maximum number of its positions mutually separated by at least d. Say tight when sum P=k (always a lower bound, by choosing every dth position). Greedily read each color from left to right, taking its earliest available position at distance >=d from its previous choice. This achieves P, by the usual earliest-choice exchange. Merge the greedy choices in chronological order; write their color sequence b_1,...,b_k. Put c=# of adjacent changes in b. Then the exact number of tight words with that fixed greedy color sequence is
```
F_s(c) = [z^s] (1-z)^(-1) ((1-z)/(1-2z))^c.
```
Consequently the total number of tight words is
```
W(r,d,k,s) = r [z^s] (1-z)^(-1)
                     (r+(r-1)z/(1-2z))^(k-1).
```
The alphabet order and spacing d disappear from the fiber except for the legal slack range 0<=s<d. For s=0,1,2 the fiber weights are respectively 1, 1+c, 1+3c+binom(c,2). At r=2,d=3 these reproduce 2^k, (k+1)2^(k-1), (k²+9k-2)2^(k-3), giving a direct bijective proof of the established THM-5021 formula. Each color's P is precisely its multiplicity in b, so the same formula gives the joint packing-number and switching law, not merely the total.

## Proof by interval receipts
Index positions 0,...,L-1. Each selected site u_i starts an interval [u_i,u_i+d-1] carrying color b_i. Every position is either selected or covered by an earlier selected interval of its own color (otherwise greedy would select it). Thus u_1=0; consecutive starts differ by at most d; and the last interval covers L-1. Put a_i=d-(u_{i+1}-u_i)>=0 and t=u_k+d-L>=0. Exactly sum_i a_i+t=s. Since s<d, nonconsecutive intervals never overlap: their start distance >=2d-s>d. The last interval's overlap with its predecessor lies wholly inside the word, because the next start is inside the word and the preceding endpoint is <L when t+a_{k-1}<d. No same-color overlap is allowed. For adjacent intervals with different colors and overlap a_i>0, their first common site u_{i+1} must be its newly selected color; the other a_i-1 sites each have either color. All positions outside overlaps are forced by the unique interval that covers them. Conversely any such choices produce exactly the specified greedy starts: at a nonstart its chosen color has an unexpired selected interval, and at a start no preceding same-color interval is active. Hence the gap 0 contributes 1; a positive deficit a contributes 2^(a-1) only at a change of color. The final truncation t is a free nonnegative integer with one choice per length. Taking the coefficient gives F_s(c). Summing over next colors gives W: r initial choices, r choices at a zero overlap and r-1 at every positive one.

This is also an exact coding at arbitrary slack L=dk-s>0 (not necessarily tight): retain all k starting sites, with gaps <=d, final interval covering L, and repeated same-color starts at distance >=d. At any nonstart choose among currently active colors. The number of words for this complete start-color receipt is the product of the active-color counts over nonstarts. Starts are forced. Greedy inversion still works. The simple single-switch product above is specific to the no-triple-overlap range s<d; beyond it the active-color register is needed.

## Exact biased-switch sampling and fixed-slack limit
Let p=(r-1)/r, N=k-1. For uniformly random b the change indicators are iid Bernoulli(p): given each previous color there is one same choice and r-1 different choices. Expand
```
F_s(c)=sum_{j=0}^s binom(c,j) w_{s,j},
w_{s,0}=1,
w_{s,j}=sum_{A=j}^s binom(A-1,j-1) 2^(A-j) for j>=1.
```
This counts j distinctly marked overlaps, their positive deficits summing to A, and the remaining tail. In a uniformly random tight word the law of the number J of marked overlaps is
```
Pr(J=j) ∝ binom(N,j) p^j w_{s,j}.
C | J=j  = j + Bin(N-j,p) in law.
```
To see this, choose j transition positions, force change at each, and allow free choices at all others, then choose physical overlap deficits and bits. For fixed s and k→∞, J=s with probability 1-O_s,r(1/k), because w_{s,s}=1 and lower powers of N are negligible. Thus E C=Np+s(1-p)+O_s,r(1/k), and after centering by Np and scaling by sqrt(Np(1-p)) the switch count is asymptotically normal (binomial CLT and bounded extra shifts). The tight word count is r^k p^s k^s/s! (1+O_s,r(1/k)) for fixed s, including s=0. This gives a named defect interpretation of the old Jordan pole: independent color choices plus at most s insertion marks, not a new independent exponential factor. Also for arbitrary multivariate mark x_b tracking each chosen color, the exact generating polynomial is the sum over b of F_s(c(b)) ∏_i x_{b_i}; equivalently x-weighted r-state transfer with diagonal x_b and off-diagonal x_b(1-z)/(1-2z), times initial vector (x_b) and tail 1/(1-z).

## Replay (JavaScript)
The following direct enumeration compares greedy sequence fibers, not merely total counts, for r=2..4,d=2..6 with r^L<=150000 and L<=12. 920710 words, 2692 fiber comparisons.
```js
let tests=0,words=0;
for(let r=2;r<=4;r++)for(let d=2;d<=6;d++)
for(let L=1;L<=Math.min(12,Math.floor(Math.log(150000)/Math.log(r)));L++){
 let k=Math.ceil(L/d),s=k*d-L,hist=new Map();
 for(let z=0;z<r**L;z++){
  let t=z,last=Array(r).fill(-d),seq=[];
  for(let i=0;i<L;i++){let a=t%r;t=Math.floor(t/r);
   if(i-last[a]>=d){last[a]=i;seq.push(a)}}
  words++;if(seq.length===k){let key=seq.join("");hist.set(key,(hist.get(key)||0)+1)}
 }
 for(let z=0;z<r**k;z++){
  let t=z,seq=[];for(let j=0;j<k;j++){seq.push(t%r);t=Math.floor(t/r)}
  let c=seq.slice(1).filter((x,j)=>x!==seq[j]).length,poly=Array(s+1).fill(1);
  for(let h=0;h<c;h++){let p=poly.slice();for(let i=1;i<=s;i++)
   for(let a=1;a<=i;a++)p[i]+=poly[i-a]*2**(a-1);poly=p}
  if((hist.get(seq.join(""))||0)!==poly[s])throw Error("fiber");tests++;
 }
}
console.log({tests,words});
```

## Three archive lenses and peer bridge
- [KPS S20q](https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b): strip transfer seeks a small boundary state for full H, while the actual greedy intervals supply an exact sufficiency theorem for the smaller packing register. Do not transfer sufficiency to H.
- [Klein S165](https://github.com/eliottcassidy2000/math/commit/f09a8e09a758791628699499feb4c24f54fba83f): the periodic comb discrepancy is charged per connected component, not per raw point; here overlap slack is charged per named adjacent change, not per whole color run. This explains why c, not color mass, is the appropriate statistic.
- [Death-star S59r](https://github.com/eliottcassidy2000/math/commit/02ac867f6a319dae0d08b78d6b11842d614a9daf): the cyclic-three/weight filtration proposal for DC1 keeps a conserved marked unit; here sum of the overlap deficits plus the tail is a literal conserved slack, providing a proved combinatorial analogue only.
- Peer's [exact trace complexity of inverse Frobenius cosets](https://github.com/eliottcassidy2000/each-problem/commit/283d8a2a0bb8726a8582bb1c5b9ed2a5d09dac94) likewise distinguishes the named inverse-orbit marks from raw coefficient counts. Here the named greedy color sequence is the correct bit register. Next: marked palindromic lift counts or the first non-tight triple-overlap budget.
