# S160: exact finite-horizon observational complexity of the 13-rule FRACTRAN tournament clock

Status: exact counting theorem for a specific terminating FRACTRAN family and its S160 marked tournament observer. No universal-machine or undecidability claim. Sources [S160 priority scanner](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/priority_tilings/NOTE.md), [S159 actual 13-fraction compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/transfer_knots/NOTE.md). The 13-fraction machine and its register transfer are inherited; the precise time telescope and bounded-horizon trace count below are the extension.

## Definitions

Use the ordered fractions, unchanged:

 17/143,133/85,17/19,23/17,1015/69,23/29,31/23,38073/62,31/37,41/31,86/287,41/43,13/41.

Allow arbitrary nonnegative initial registers A,B,C,m:
 N=13·2^A·3^B·5^C·11^m.
The clock m is consumed once at the beginning of each full pass. One control prime is present throughout. The first-applicable fractions make four guarded loops: consume C, consume B, consume A, consume accumulated scratch 3A+B+C. Each transfer consumes one register unit in two rule applications. The five single applications per pass are the initial clock decrement and four fallbacks. The resulting entry-state recurrence is

 (A′,B′,C′)=(3A+B+C,A,B).

Write L=[[3,1,1],[1,0,0],[0,1,0]], row (a_j,b_j,c_j)=e₁ᵀL^j, and A_j=a_j A+b_j B+c_j C.

## 1. Exact clock law

One full pass costs 8A+4B+4C+5=4(A′−A)+5 rule applications. Telescoping yields the exact halt time

 T_m(A,B,C)=4(A_m−A)+5m
           =4[(a_m−1)A+b_m B+c_m C]+5m.

In particular the canonical archived input A=17,B=5,C=1 has T_m=4(H_(m+2)−17)+5m, where H is S159's sequence 1,5,17,57,193,... . This recovers 0,165,714,2559,8788; it prices actual individual fractions, not macro steps.

For any two clock values m<m′ with fixed registers, their first differing observable is exactly at time T_m: the first computation is halted, the other selects rule 1. Before that point they have identical selected-rule traces and all 13 guard bits. Indeed only denominator 143=11·13 tests the clock and this guard is visited only at entry; the internal control states never inspect the remaining clock. Consequently no finite quotient preserving all future guard observations on this unbounded canonical family is possible. For a fixed horizon T, its exact trace count is one plus the number of m with T_m≤T (the other clocks remain indistinguishable). With λ the positive root of x³−3x²−x−1, this is log_λ T+O(1) for the fixed canonical registers. Thus time expansion makes the hidden unary clock hard to observe, even though selecting the current rule is a simple two-state tiling.

## 2. Exact full horizon count

A horizon-T trace records the selected rule at times 0,...,T, with the halt symbol repeated once the machine halts. Equivalently it records the full 13-bit guard vector. To see equivalence on this input family, the unique active control prime fixes the phase; at transfer states the primary fraction is enabled exactly when its register is positive, and only the primary and its fallback can both be enabled. At secondary states only the restoration rule is enabled; at entry only rule 1 is tested. Thus the selected symbol determines the entire guard pattern; the converse is first-applicable priority. Therefore these are also exactly the numbers of possible S160 marked-path tournament-observation sequences, with a literal halt encoding.

For integer T≥0 put

 K(T)=Σ_(m=1)^floor(T/5) #{(A,B,C)∈N₀³:
   4[(a_m−1)A+b_mB+c_mC]≤T−5m}.

Using binom(n,k)=0 when n<k, the number R(T) of different horizon-T observations over **all** nonnegative registers and clock is exactly

 R(T)=2
      + binom(floor((T−1)/2)+1,1)
      + binom(floor((T−2)/2)+2,2)
      + binom(floor((T−3)/2)+3,3)
      + K(T).

Proof: one trace is halted already (m=0). The nonhalting-through-T traces are those of the hypothetical clock which is always positive; such prefixes agree with actual sufficiently large m. There is one unfinished-C prefix (choose C sufficiently large). The fallback from the C loop occurs at observation index 1+2C. If it has occurred but the B fallback (2+2(C+B)) has not, the prefix identifies exactly the exhausted C, with one possible remaining prefix per C. This gives the first binomial. If B has finished but A has not (fallback 3+2(C+B+A)), the prefix identifies exactly C,B; the second binomial counts pairs C+B≤floor((T−2)/2). Once A fallback is observed the entire initial register triple is known; the third binomial counts A+B+C≤floor((T−3)/2). No later nonhalting prefix for the same registers can depend on m. Every one of these cases is distinct because the changing phase symbols and the number of repetitions preceding them are observed; all can be realized by sufficiently large clocks. Finally every m≥1 halted by T has completed at least one pass and identifies the three register loop lengths, as well as m by its entry-symbol count. Exactly K(T) such halted prefixes, all different from the unresolved ones and each other. This proves the exact formula including zero registers.

## 3. Cubic information budget, not a fourth independent real scale

Let λ be as above. The row coefficients a_m,b_m,c_m are positive for m≥1 and comparable to λ^m, by the positive primitive matrix L (or its elementary characteristic recurrence). Put

 C_* = (1/384) Σ_(m≥1) 1/[(a_m−1)b_m c_m]
     = 0.0013268186913436... .

Then
 K(T)=C_* T³+O(T²),
 R(T)=(1/48+C_*)T³+O(T²)
     =0.0221601520246769... T³+O(T²).

Proof: for fixed m the tetrahedral region in nonnegative A,B,C has volume (T−5m)^3/[384(a_m−1)b_m c_m] if T≥5m. Count lattice points between the region and its enlargement by one unit cube in each coordinate: the upper volume has T−5m enlarged by the sum of the three positive coefficients (each of order λ^m). The error is O((T/λ^m)²+T/λ^m+1). Sum up to m≤O(log T) where the smallest coefficient is at most T. Beyond that cutoff only the zero register triple can qualify; these contribute O(T), and the omitted main-term tail is O(1) by geometric decay. Replacing (T−5m)^3 by T³ costs O(T² Σ m λ^(-3m))=O(T²), extending the convergent sum gives the leading coefficient. The third binomial contributes T³/48+O(T²); the others are lower degree.

Thus any lossless classification of initial inputs by their horizon-T observations needs exactly ceil(log₂ R(T)) binary bits if arbitrary fixed-width labels are permitted (no claim of an efficient decoder). In particular the leading information cost is 3 log₂ T+O(1), not 4 log₂ T. The fourth, clock coordinate does not add a fourth volume dimension: it receives exponentially increasing execution cost as the register radius grows. This is an explicit finite resource bound, not a lower bound for FRACTRAN generally or a halting oracle.

First terms a_m,b_m,c_m: (3,1,1), (10,4,3), (34,13,10), (115,44,34), (389,149,115). The first term of C_* is 1/768, the second 1/41472.

## 4. Exact control

Exhaustively executed the actual positive integer FRACTRAN fractions for 133,403 inputs across horizons 0..24, using counters A,B,C≤floor(T/2)+2, m≤floor(T/5)+1, and compared distinct literal traces against the exact count formula. These cutoffs are exhaustive for *observations*: larger individual register values cannot finish the corresponding loop during T observations and can be replaced by the cap; larger m cannot halt through T since every pass costs at least five. For prefixes with a large register in an unfinished loop the previous phases do not decrease it (C,B,A drained in that order); if all first three loops finish, each initial register is already bounded by T/2. Thus cap reduction preserves all truncated traces. Observed R(0),R(3),R(5),R(10),R(15),R(20),R(24) = 2,6,13,46,131,248,404.

```js
const fs=[[17,143],[133,85],[17,19],[23,17],[1015,69],[23,29],
 [31,23],[38073,62],[31,37],[41,31],[86,287],[41,43],[13,41]]
 .map(x=>x.map(BigInt));
function trace(A,B,C,m,T){
 let N=13n*11n**BigInt(m)*2n**BigInt(A)*3n**BigInt(B)*5n**BigInt(C),s="";
 for(let t=0;t<=T;t++){
  let i=fs.findIndex(([a,b])=>N%b===0n);
  s+=String.fromCharCode(66+i);
  if(i<0){s+="A".repeat(T-t);break}
  let [a,b]=fs[i];N=N/b*a;
 }return s;
}
function choose(n,k){if(n<k)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function ct(T){
 let K=0,a=1,b=0,c=0;
 for(let m=1;m<=Math.floor(T/5);m++){
  [a,b,c]=[3*a+b,a+c,a];let Y=T-5*m;
  for(let A=0;4*(a-1)*A<=Y;A++)
   for(let B=0;4*((a-1)*A+b*B)<=Y;B++)
    K+=1+Math.floor((Y-4*((a-1)*A+b*B))/(4*c));
 }
 return 2+choose(Math.floor((T-1)/2)+1,1)+choose(Math.floor((T-2)/2)+2,2)
          +choose(Math.floor((T-3)/2)+3,3)+K;
}
let checked=0;
for(let T=0;T<=24;T++){
 let out=new Set(),cap=Math.floor(T/2)+2;
 for(let A=0;A<=cap;A++)for(let B=0;B<=cap;B++)for(let C=0;C<=cap;C++)
  for(let m=0;m<=Math.floor(T/5)+1;m++){out.add(trace(A,B,C,m,T));checked++}
 if(out.size!==ct(T))throw Error([T,out.size,ct(T)]);
}
console.log(checked); // 133403
```

## 5. Structural dictionary

* [S159 branch excursion transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/lagrange/NOTE.md): the three-dimensional recurrence clock has exponential real growth; the hidden fourth parameter is a finite iteration clock with an observable height tariff. This is not the same as the triangle substitution recurrence.
* [S150 adaptive root block budget](https://github.com/eliottcassidy2000/each-problem/commit/8f57a704bf3c0663416999aab053c9e35337ac9b): a hidden choice count is not interchangeable with actual history budget; here the exact horizon count is cubic rather than naive four-dimensional.
* [S158 mixed-modulus apex height law](https://github.com/eliottcassidy2000/each-problem/commit/347c809e34feab134384587794ba608c77f03ac1): height selection changes the sampling measure. The reciprocal/volume law here is a convergent tetrahedral simplex sum rather than logarithmic phase splitting.
* [Peer S110 adaptive aliquot ray](https://github.com/eliottcassidy2000/each-problem/commit/981517bdbe6b42bfc479516789e2da0a8f6bfa2f): one high-position read recovers an integer that small read banks forget. Here a sufficiently long trace reads a hidden clock exactly, and the first distinguishing time is proved.

Open direction: derive the equivalent horizon-complexity classification for a clock whose underlying register transfer can have neutral, expanding and shrinking directions. The cubic exponent here depends on strictly growing nonnegative transfer, and cannot be asserted for general FRACTRAN or an automorphism-tower halting reduction.
