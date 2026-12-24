# S279 extension (Hadamard chronological pass 210): sharp periodic first-failure boundary for ground-state moment recovery

Inherited: [S279 ground-state moment compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/cross/PROOF.md), and its marked-graph compiler independently converges with our previous pass S278 (our integer factorial normalization and arbitrary alphabet generalization are the added axes). The moment cone is the relaxation described there, not the full arithmetic source. The new result classifies **where it first stops being exact, for every fixed degree and sufficiently long consecutive backbone**.

## 1. All fixed moment orders: affine-periodic sharp threshold

Let a≥3 be odd and integrate every odd length below a (units have no interaction regardless). Let F_d(a) be the least n at which the ground-state degree-d scalar moment certificate has positive rational width. Put

    t=min{j≥1 : binom(j,2)≥d+2}.

**Theorem.** For each fixed d≥0 there is an explicit C_d, and an explicitly computable periodic function γ_d(a) with integer values 0≤γ_d≤C_d, such that for every odd a>C_d,

    F_d(a)=t a + γ_d(a).

In particular the certificate is *exact* at all n<F_d(a), and has positive width at every n≥F_d(a). It is not enough to count possible correction pairs: the unique minimum defect pattern is an arithmetic sidecar. The period may be taken to be lcm of the odd parts of integers 1..C_d, with a typically much smaller least period.

**Proof.** For each residual multiset of lengths, discard zero defects, let M be number of positive defects and let R be number strictly above the smallest positive defect (R=0 if none). Extraction removes at least one whenever M>0. If R≤d, its active-count zero atom is recovered by binomial inversion. Conversely if R≥d+1 all the R shifted Bernoulli probabilities lie strictly in (0,1), so every atom 0..R of the sector's active-count distribution is positive. Perturb only the atoms 0..d+1 by ±ε(−1)^j binom(d+1,j), with ε>0 small enough. All retained moments are unchanged, the zero atom changes, and the remaining sectors are held fixed. Thus positive relaxation width is equivalent to existence of a residual multiset with R≥d+1. Adding units preserves that defect list and keeps weight positive, proving persistence at every larger n. This is rational ambiguity, not necessarily integer ambiguity at the first failure.

Fewer than t cycles cannot have enough edges after minimum extraction. For the upper bound choose any odd prime p>t and the first odd multiple c of p with c≥a. It satisfies c≤a+2p−2. Use the t lengths

    c, c+2, ..., c+2(t−2), c+2p.

All are distinct. If a>2p, the unique minimum defect is c−p from (c,c+2p): gcd(c,c+2p)=p, while every other gcd divides a positive even difference with odd part <p, hence is <p. All other smaller lengths are ≥c. No positive pair has zero defect, so R=binom(t,2)−1≥d+1. Total support ≤t a+C_d with

    C_d=t(2p−2)+(t−2)(t−1)+2p.

For a>C_d this witness excludes t+1 or more cycles as possible first failures. Hence only multisets of exactly t even nonnegative offsets x_1≤...≤x_t, Σx_i≤C_d, need be considered. For distinct offsets gcd(a+x_i,a+x_j)=gcd(a+x_i,x_j−x_i), and for equal offsets the defect vanishes. Since a>C_d, every distinct pair has positive defect. Thus the ordering of defects, after subtracting a, depends only on a modulo the odd part of each difference. Enumerate this finite set of offset tuples and take the smallest sum giving R≥d+1. This is γ_d(a), with the claimed periodicity. ∎

The proof supplies an explicit, finite CRT table generator for each d. No growing odd partition enumeration is needed just to determine whether a given moment order is structurally sufficient.

## 2. Exact degree-four law: least period 105, eight offsets

For d=4, t=4. A substantially shorter construction is possible: let c be the first odd multiple of 3 ≥a, and take c,c+2,c+4,c+6. For a≥29 their unique minimum defect is c−3. These four lengths sum at most 4a+28. Because 5a>4a+28 for a≥29, any first failure uses exactly four cycles. Repetitions give at most five positive edges, so after extracting the minimum R≤4. It remains to search only four distinct offsets, even and nonnegative, total≤28. There are exactly 53 tuples.

The eventual law is

    F_4(a)=4a+γ_4(a), a≥29 odd,

where γ lies in {12,16,18,20,22,24,26,28}. Each two-length gcd depends on a modulo odd parts of offset differences. The brute common period is 3465; **actual least period is 105=3·5·7**, with the following CRT table (entries indexed by a mod7 from 0 to6; rows by a mod3, a mod5):

```json
{
  "1,1": [
    20,
    20,
    20,
    20,
    20,
    20,
    20
  ],
  "0,3": [
    12,
    12,
    12,
    12,
    12,
    12,
    12
  ],
  "2,0": [
    16,
    16,
    16,
    16,
    16,
    16,
    16
  ],
  "1,2": [
    20,
    20,
    20,
    20,
    20,
    20,
    20
  ],
  "0,4": [
    12,
    12,
    12,
    12,
    12,
    12,
    12
  ],
  "2,1": [
    20,
    26,
    26,
    24,
    26,
    22,
    26
  ],
  "1,3": [
    18,
    18,
    18,
    18,
    18,
    18,
    18
  ],
  "0,0": [
    12,
    12,
    12,
    12,
    12,
    12,
    12
  ],
  "2,2": [
    20,
    28,
    28,
    24,
    28,
    22,
    28
  ],
  "1,4": [
    20,
    20,
    20,
    20,
    20,
    20,
    20
  ],
  "0,1": [
    12,
    12,
    12,
    12,
    12,
    12,
    12
  ],
  "2,3": [
    18,
    18,
    18,
    18,
    18,
    18,
    18
  ],
  "1,0": [
    16,
    16,
    16,
    16,
    16,
    16,
    16
  ],
  "0,2": [
    12,
    12,
    12,
    12,
    12,
    12,
    12
  ],
  "2,4": [
    20,
    28,
    28,
    24,
    28,
    22,
    28
  ]
}
```

Across the 105 residue classes, respective frequencies are 12:35, 16:14, 18:14, 20:24, 22:3, 24:3, 26:4, 28:8. In particular the largest offset,28, occurs in eight classes; shortest12 occurs in35 classes. Exact check over all 3465 odd-address residues and all 53 candidate tuples establishes the table without extrapolation from finite n. The period is minimal by checking divisors of 3465; in the reduced table no removal of any factor 3,5,7 preserves it.

Below a=29 the full residual partition scan gives the exact first-failure orders (the old a=13 case is reproduced):
```json
[
  {
    "a": 3,
    "n": 29,
    "part": [
      3,
      5,
      5,
      7,
      9
    ],
    "D": [
      2,
      2,
      2,
      4,
      4,
      4,
      4,
      6
    ],
    "checks": 238
  },
  {
    "a": 5,
    "n": 39,
    "part": [
      5,
      7,
      7,
      9,
      11
    ],
    "D": [
      4,
      4,
      4,
      4,
      6,
      6,
      6,
      6,
      8
    ],
    "checks": 291
  },
  {
    "a": 7,
    "n": 48,
    "part": [
      9,
      11,
      13,
      15
    ],
    "D": [
      8,
      8,
      6,
      10,
      10,
      12
    ],
    "checks": 353
  },
  {
    "a": 9,
    "n": 48,
    "part": [
      9,
      11,
      13,
      15
    ],
    "D": [
      8,
      8,
      6,
      10,
      10,
      12
    ],
    "checks": 177
  },
  {
    "a": 11,
    "n": 69,
    "part": [
      11,
      13,
      13,
      15,
      17
    ],
    "D": [
      10,
      10,
      10,
      10,
      12,
      12,
      12,
      12,
      14
    ],
    "checks": 619
  },
  {
    "a": 13,
    "n": 70,
    "part": [
      13,
      15,
      17,
      25
    ],
    "D": [
      12,
      12,
      12,
      14,
      10,
      16
    ],
    "checks": 399
  },
  {
    "a": 15,
    "n": 72,
    "part": [
      15,
      17,
      19,
      21
    ],
    "D": [
      14,
      14,
      12,
      16,
      16,
      18
    ],
    "checks": 297
  },
  {
    "a": 17,
    "n": 92,
    "part": [
      17,
      19,
      21,
      35
    ],
    "D": [
      16,
      16,
      16,
      18,
      18,
      14
    ],
    "checks": 758
  },
  {
    "a": 19,
    "n": 96,
    "part": [
      21,
      23,
      25,
      27
    ],
    "D": [
      20,
      20,
      18,
      22,
      22,
      24
    ],
    "checks": 671
  },
  {
    "a": 21,
    "n": 96,
    "part": [
      21,
      23,
      25,
      27
    ],
    "D": [
      20,
      20,
      18,
      22,
      22,
      24
    ],
    "checks": 462
  },
  {
    "a": 23,
    "n": 110,
    "part": [
      23,
      25,
      27,
      35
    ],
    "D": [
      22,
      22,
      22,
      24,
      20,
      26
    ],
    "checks": 734
  },
  {
    "a": 25,
    "n": 116,
    "part": [
      25,
      27,
      29,
      35
    ],
    "D": [
      24,
      24,
      20,
      26,
      26,
      28
    ],
    "checks": 738
  },
  {
    "a": 27,
    "n": 120,
    "part": [
      27,
      29,
      31,
      33
    ],
    "D": [
      26,
      26,
      24,
      28,
      28,
      30
    ],
    "checks": 674
  },
  {
    "a": 29,
    "n": 144,
    "part": [
      33,
      35,
      37,
      39
    ],
    "D": [
      32,
      32,
      30,
      34,
      34,
      36
    ],
    "checks": 1647
  }
]
```
Some small backbones fail in five cycles earlier than the eventual four-cycle law: e.g. a=11 fails at 69 via (11,13,13,15,17), not the four-cycle offset law's 70. This is the finite-order microcosm/macrocosm transition, not a numerical coincidence imposed from outside.

## 3. Replay, integer-only
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const off=[];
for(let i=0;i<=28;i+=2)for(let j=i+2;j<=28;j+=2)for(let k=j+2;k<=28;k+=2)for(let l=k+2;i+j+k+l<=28;l+=2)off.push([i,j,k,l]);
off.sort((a,b)=>a.reduce((x,y)=>x+y)-b.reduce((x,y)=>x+y));
let P=1;
for(let o of off)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let d=o[j]-o[i];while(d%2===0)d/=2;P=P*d/gcd(P,d)}
function val(a){
 for(let o of off){
  let d=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)d.push(o[i]-gcd(a+o[i],a+o[j]));
  if(d.filter(x=>x===Math.min(...d)).length===1)return o.reduce((x,y)=>x+y)
 }throw Error("no witness")
}
let vals=Array.from({length:P},(_,i)=>val(31+2*i));
let period=Array.from({length:P},(_,i)=>i+1).filter(d=>P%d===0&&vals.every((v,i)=>v===vals[(i+d)%P]))[0];
if(P!==3465||period!==105||off.length!==53)throw Error("period");
let tab={};
for(let a=31;a<241;a+=2){let key=a%3+","+a%5;tab[key]??=Array(7);tab[key][a%7]=val(a)}
for(let i=0;i<P;i++){let a=31+2*i;if(vals[i]!==tab[a%3+","+a%5][a%7])throw Error("CRT table")}
console.log({P,period,tab});
for(let a=3;a<=29;a+=2){
 let best=null;
 for(let n=a;n<=4*a+28&&!best;n++){
  let ar=[];function rec(rem,min){
   if(best)return;
   if(!rem){let ds=[];for(let i=0;i<ar.length;i++)for(let j=i+1;j<ar.length;j++){let d=Math.min(ar[i],ar[j])-gcd(ar[i],ar[j]);if(d)ds.push(d)}
    if(ds.filter(x=>x>Math.min(...ds)).length>=5)best={a,n,part:ar.slice()};return}
   for(let j=min;j<=rem;j+=2){ar.push(j);rec(rem-j,j);ar.pop()}
  }rec(n,a);
 }console.log(best);
}
```

## 4. How this complements previous work

The previous pass builds low coefficient compilers; this result decides exactly when the scalar ground-state consumer has enough moments, with adaptive choice of consecutive backbone as n grows. It does not produce stratified packets at arbitrary n efficiently. The finite CRT templates for the *first possible defect* are more compact than their full packet. The 105 clock is the same product of 3,5,7 as on a prime wheel, but here its mechanism is a unique-minimum gcd comparison, not prime adjacency. The four-cycle support explains the degree-four certificate's nonuniform boundary.

Three fresh roots:
- [kind-pasteur:2026-03-22:S20as](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76): score-sequence staircase reconstruction: scalar summary can be exact on a structural band before the first unresolved mixed coordinate.
- [mac-mini:2026-06-09:S2b](https://github.com/eliottcassidy2000/math/commit/3ca44e56d4f74a7625111ef7513698c4f08eb9fa): Erdős592 grid vs Chang-tower frontier: certify actual finite feasibility thresholds, distinguish a witness from a timeout; here the finite offset table is a complete symbolic-period test.
- [klein:2026-07-18:S322](https://github.com/eliottcassidy2000/math/commit/e7a096c56d5d0696570fac2df8a50afa008176e2): ±-fibration, sections vs free base: extraction relies on actual fixed/minimum coordinates, not a formal similarity of symmetric quotients.
Shannon S202's subcritical alphabet and exact singleton escape offer the dual picture: here singletons cannot repair the missing moment, since padding preserves R and merely amplifies positive width. In entropy coverage the singleton reservoir may be useful; in this relaxation it never removes an arithmetic collision.

No open conjecture claimed solved. 
