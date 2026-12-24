# S6018 — Optimal noisy prime-probe budget for the nine Ogg signatures, and all fifteen Mazur labels

Source: [Mazur partition triangulation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mazur_partition_triangulation_20261209/README.md). Section 3 gives nine divisibility-probe classes, with one extra even-cyclic bit separating all paired labels. We solve the exact physical prime-read optimization, including arbitrary adversarial errors/erasures and a sharp adaptive decision tree. This is the stated local existence/divisibility model, not a Frobenius return classification for one fixed elliptic curve.

## 1. The complete prime-probe alphabet

Use the nine effective moduli, in this order,
    (2,4,6,8,10,12,14,16,18).
A probe at an odd prime p outputs 1 iff its particular modulus divides p+1. Only gcd(p+1,5040) matters, since 5040=lcm of the nine moduli. The possible gcd types have v2=1,...,4, v3=0,1,2 and independent 5/7 bits, giving exactly 48 different response masks. All are realized at arbitrarily large primes: prescribe p+1 at every prime-power factor by CRT, with positive 2-valuation, and at each odd factor where divisibility is to be absent choose a residue not 0 or1 for p+1. This makes p a unit residue modulo5040 and Dirichlet's theorem yields arbitrarily many such primes. All 48 masks were independently found by a finite scan through 200000. Thus repeated logical questions can use DISTINCT physical primes, not a reread of the same site.

The labels in the nine buckets are:
2:(1,C2); 4:(C4,D2); 6:(C3,C6); 8:(C8,D4); 10:(C5,C10);
12:(C12,D6); 14:C7; 16:D8; 18:C9.
The separate even-cyclic bit E=1 precisely for C2,C4,C6,C8,C10,C12.

## 2. Exact fixed-bank distance for every error budget

For a fixed prime bank let d be its required minimum Hamming distance, so d=2e+f+1 corrects e adversarial wrong answers and f erasures. The exact minimum bank size on the nine buckets is
    N(1)=4; N(d)=3d for every integer d>=2.
Lower bound: the length-four divisibility chain 2|4|8|16 has three consecutive pairs, each distinguished by exactly one of three disjoint v2(p+1) categories, respectively 1,2,3. Each must receive at least d queries, hence N>=3d. For d=1 the information bound 2^N>=9 gives N>=4.

Explicit noiseless bank: p=(89,107,23,31).
Distance-two bank (all physical primes distinct): p=(881,89,419,11,103,151).
Distance-three bank: p=(881,1637,89,419,11,131,1399,103,151).
The corresponding response mask sequences (bit i for the i-th listed modulus) are
    (277,295,47,139),
    (325,277,119,39,11,11),
    (325,325,277,119,39,39,91,11,11).
Direct pairwise XOR counting of nine columns verifies minima 1,2,3 respectively. For every d>=2 express d=2a+3b (nonnegative a,b), concatenate a distance-two banks and b distance-three banks, selecting new primes in identical CRT classes for every repeated mask. Distances add; size=6a+9b=3d, attaining the universal lower bound. Thus one erasure needs 6 physical prime sites, one wrong answer needs 9, two wrong answers need 15, with no dependence on numerical magnitude of the prime chosen.

On all fifteen labels, a fixed bank using only primes and copies of the specified E bit must in addition include d E-read channels: within every one of the six paired buckets primes never distinguish its two members. Conversely d reliable-or-adversarial copies of E and the optimal prime bank give distance d across all fifteen. Thus total exact fixed budget is N(d)+d (5 noiseless, 8 one erasure, 12 one lie), if physically independent copies of E are allowed. If this sidecar may be read just once, even one arbitrary erasure of that bit makes paired labels genuinely indistinguishable regardless of how many primes are supplied. This states the allowed read model explicitly, rather than pretending the prime bank can recreate it.

## 3. Optimal adaptive recovery in only four total reads

Despite fixed noiseless cost five for all fifteen, allowing a different next query after each result achieves INFORMATION-THEORETIC minimum four total worst-case reads. Here is a literal tree. Each triple [query,yes-subtree,no-subtree] is a decision node; E denotes the extra named even-cyclic bit:
    [199,
      [43,
        [37,[E,C2,1],[E,C4,D2]],
        [103,[E,C8,D4],[E,C10,C5]]],
      [11,
        [101,[E,C6,C3],[E,C12,D6]],
        [13,C7,[31,D8,C9]]]]
All prime queries are distinct on each path and at least11, except none below this bound (all are 13 or larger except 11 itself). The tree follows actual divisibility; no arbitrary binary split is assumed. It has one leaf depth3 and fourteen depth4, hence exact optimal expected 59/15 for uniformly sampled labels: the unconstrained binary prefix-code bound is already attained. Deleting each E node recovers an optimal nine-bucket tree with seven leaves depth3 and two depth4 (expected 29/9). The adaptive advantage on all fifteen is from spending the sidecar ONLY inside actual ambiguous buckets.

## 4. Structural meaning and finite test

The disjoint chain threshold lower bound is a physical divisor staircase, analogous to S6016 shared-width Smith rather than scalar group order. S6015 distinguishes six-label actions from faithful lifted coordinates; here the paired fibers need a genuine sidecar unavailable from the entire prime alphabet. S6014 orientation is similarly supplied by a retained good axis. Noether S296 noisy deletion cards and Erdős S242 sixth-power owner antichain are complementary: the chain gives a lower bound under actual allowed tests, not arbitrary Hamming codes.

Exact finite sanity code for the base constructions:
```js
let v=[2,4,6,8,10,12,14,16,18];
let banks=[[89,107,23,31],[881,89,419,11,103,151],
 [881,1637,89,419,11,131,1399,103,151]];
for(let ps of banks){
 let rows=v.map(d=>ps.map(p=>+( (p+1)%d===0 )));
 let dist=Infinity;
 for(let i=0;i<9;i++)for(let j=0;j<i;j++)
  dist=Math.min(dist,rows[i].reduce((s,x,k)=>s+(x!==rows[j][k]),0));
 console.log(ps.length,dist);
}
```

Mazur's theorem itself is input to the finite label bank. The result is a sharp observation budget for its Ogg-model readout, not a proof about new rational torsion or about individual elliptic curves at arbitrary primes.
