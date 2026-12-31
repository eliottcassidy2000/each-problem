# Transfer 2057 — strong triangle-excess cut stability and exact score-shape polynomial

Source: [monad-compute S4 closeout](https://github.com/eliottcassidy2000/math/commit/9f76b5db009e3ecea439a7a1a6a3cbe348b6e211), [actual finite-window proof and replay](https://github.com/eliottcassidy2000/math/commit/ec47d9f16d5172fae41392ec6cb9315b66437aed). The archived H=21 impossibility is a completed restricted-height theorem, not a proof of the full Chan–Pak conjecture. Its c3≤10 reduction supplies a new all-order stability question for the near-Moon triangle shell.

## 1. Exact cut toll

Take any strongly connected n-vertex tournament (n≥3), sorted by nondecreasing outdegree d_1,...,d_n. Put a_0=a_n=0 and
  a_i=Σ_{j≤i}d_j−binom(i,2) for 1≤i<n.
A literal count shows that a_i is exactly the number of arcs going from [1,i] to [i+1,n]. Every proper cut of a strong tournament has an arc in both directions, so a_i≥1. Set b_i=a_i−1 for proper cuts, b_0=b_n=0, B=Σ b_i. The cyclic-triangle identity c3=binom(n,3)−Σ binom(d_i,2) and d_i=i−1+a_i−a_(i−1) give
  c3=Σ_(i=1)^(n−1) a_i − 1/2 Σ_(i=1)^n(a_i−a_(i−1))²
    = 1/2 Σ_(i=1)^(n−1) a_i(1+d_(i+1)−d_i).
With Δ=c3−(n−2), the exact excess ledger is
  2Δ=Σ_(i=2)^(n−2)b_i(1+d_(i+1)−d_i)+b_1(d_2−d_1)+b_(n−1)(d_n−d_(n−1)).
Indeed d_n−d_1=n−3−b_1−b_(n−1). All summands are nonnegative. Thus interior mass≤2Δ. Sorted endpoint degrees imply b2≥2b1 and b_(n−2)≥2b_(n−1), and these are distinct interior cuts when n≥5. Therefore **B≤3Δ**. The regular five-vertex tournament attains equality B=6, Δ=2. At n=3,4 every strong score sequence is minimum and the conclusion holds directly.

## 2. Editing the board, not only the score vector

An ascending arc i→j, i<j, is the interval [i,j) of proper cuts it crosses. These intervals cover all n−1 cuts; their total span is n−1+B. Greedy select a covering subbank: among intervals crossing the first uncovered cut, choose one with maximum right endpoint, then continue beyond it. Truncate each selected interval's left endpoint to the previous right endpoint if it overlaps. The resulting intervals form a partition of all cuts, hence an increasing spine 1=i0→i1→...→ik=n. Reverse every discarded original ascending arc; for each nontrivially shortened interval replace its old ascending arc by the new one (at most two flips). All other arcs point downward.

This resulting board is strong: 1 reaches n along the spine; n reaches every nonspine vertex directly, and the spine reaches its own vertices. Every vertex reaches 1 by a downward arc unless it is the successor of 1; that successor reaches the next spine vertex then 1, or if the spine has only the edge 1→n then n→2→1. No condition on the original labels beyond degree sorting is needed. Every cut now has a_i=1, so the exact score identity gives c3=n−2. The net span lost is B. Each discarded interval costs at least one span; each shortened interval loses at least one. Therefore the edit distance is at most 2B≤6Δ. This is a constructive stability theorem, not a claim of globally optimal edits for every Δ.

At Δ=0 the ascending bank itself must partition all cuts. It follows that every tournament with excess at most D can be put (using a sorted order) within 6D flips of one of 2^(n−2) literal minimum charts. Thus its unlabelled class count is at most
  2^(n−2) Σ_(j=0)^(min(6D,binom(n,2))) binom(binom(n,2),j).
For fixed D this is 2^n times a polynomial factor, without enumerating all 2^binom(n,2) orientations.

## 3. Exact fixed-excess score-sequence shape compiler

The b profile determines the sorted score sequence uniquely. The classical [Landau score theorem](https://doi.org/10.1007/BF02476378) realizes precisely nondecreasing integer scores with the prefix inequalities and total binom(n,2); if the proper inequalities are strict, *every* realization is strong (a sink SCC would give a set with equality, contradicting the least-score prefix). Thus it is sufficient to enforce sorted local differences and a_i≥1.

For fixed Δ=D, B≤3D means there are finitely many positive-run shapes. Away from boundaries, the nondecreasing degree condition is
   1+b_(i−1)−2b_i+b_(i+1)≥0.
In particular a positive run cannot be a single isolated site. At the end cuts the condition becomes b2≥2b1 and its reflection. A run touching the left boundary then has b3≥2b2−b1−1≥3b1−1≥2, so contains ≥4 interior mass; the right is reflected. For sufficiently large n (e.g. n>3D+2), boundary runs are disjoint. There are at most D positive runs, and D runs forces all of them to be interior, each precisely (1,1). In the exact cut ledger each such run contributes Δ=1. Its placement among the n−3 interior sites, with ≥1 zero between runs, has count
  binom(n−2−2D,D).
All such profiles are physically realized by the minimum chart with sole ascending arc 1→n and added ascending arcs j→j+2 over each run starting at j. The profile is strict Landau, so the board is strong.

The other shapes have at most D−1 movable interior runs. Local admissibility and the cost D do not depend on zero gaps beyond the distinction zero/positive, since
  Δ=B−b1−b_(n−1)−(1/2)Σ_(i=1)^n(b_i−b_(i−1))².
Each ordered finite list of positive runs therefore has a stars-and-bars polynomial for its admissible placements, with fixed boundary flags and positive separating gaps. For fixed D the number S_D(n) of distinct nondecreasing score sequences of strong tournaments with c3=n−2+D is an eventual polynomial of degree D, leading coefficient 1/D! (D=0 gives exactly one). This is a score-sequence enumeration, NOT an isomorphism class or H-spectrum enumeration.

An explicit coefficient compiler for large n: write t for b-word length n−1 and x for excess. Let I(t,x) sum one monomial per allowed interior positive-run shape, with exponent t^length x^δ; let J(t,x) sum over left-boundary shapes (right same by reversal), where δ=mass − half squared increment energy minus the left endpoint for boundary shapes. For a fixed D retain shapes of δ≤D and mass≤3D. The positive zero-run function is Z=t/(1−t). The generating function, apart from the finite cases of a single run touching both endpoints, is
  1/(1−t) + (I Z² + 2 J Z + J² Z)/(1−I Z).
The omitted both-end cases have b-length≤3D, hence cannot affect eventual coefficients. This is finite rational coefficient extraction for every fixed D.

For D≤3 the interior shapes are (1,1), (1,1,1), (1,1,1,1) of costs 1,2,3; the sole boundary shape is (1,2,2,1), cost3. Thus for n≥6, with binom(a,k)=0 for a<k, the exact first rungs are
  S_0(n)=1,
  S_1(n)=n−4,
  S_2(n)=n−5+binom(n−6,2),
  S_3(n)=n−6+2+2 binom(n−7,2)+binom(n−8,3).
A single both-end run can't contribute for n≥7 at D≤3 since four distinct interior sites require at least eight mass; at n=6 any such run would have at least (1,2,2,2,1) and the interior bound forces it exactly, of cost4. At n=5 the regular case is the separate both-end cost2 exception.

For Δ=1 there is exactly one interior two-one run (n≥5); the associated three consecutive degree positions have the same score. Reversing ANY edge on that triple subtracts one from one degree, adds one to another, and restores the minimum sorted score sequence. Strict Landau implies the repaired board is strong. Thus the edit distance is precisely ONE for every Δ=1 board, rather than the generic 6Δ bound.

## 4. Source's c3≤10 window and independent checks

The S4 window n=9,10,11,12 has D≤3,2,1,0, respectively. The entire strong score menu contains just 20,18,8,1 score sequences respectively. This compresses the archived isomorphism census but doesn't replace it for arbitrary observables. H≠21 had already been established by its finite reduction and the known strong Hamilton minimum; no new global H-gap claim here.

Independent reviewer confirmed the exact cut identity, sharp B≤3Δ, interval repair, finite score-run polynomial, physical leading construction and one-flip Δ=1. Independent exhaustive sorted Landau score vectors (pruning B>9) verified all three formulas for n=6..16, and detected the n=5 regular exception. Results:
```json
[{"n":5,"hist":[1,1,1,0],"f":[1,1,0,0],"visited":3},{"n":6,"hist":[1,2,1,2],"f":[1,2,1,2],"visited":7},{"n":7,"hist":[1,3,2,3],"f":[1,3,2,3],"visited":14},{"n":8,"hist":[1,4,4,4],"f":[1,4,4,4],"visited":27},{"n":9,"hist":[1,5,7,7],"f":[1,5,7,7],"visited":49},{"n":10,"hist":[1,6,11,12],"f":[1,6,11,12],"visited":86},{"n":11,"hist":[1,7,16,20],"f":[1,7,16,20],"visited":143},{"n":12,"hist":[1,8,22,32],"f":[1,8,22,32],"visited":229},{"n":13,"hist":[1,9,29,49],"f":[1,9,29,49],"visited":359},{"n":14,"hist":[1,10,37,72],"f":[1,10,37,72],"visited":554},{"n":15,"hist":[1,11,46,102],"f":[1,11,46,102],"visited":840},{"n":16,"hist":[1,12,56,140],"f":[1,12,56,140],"visited":1248}]
```

Standalone finite shape compiler for cost≤3:
```js
const D=3, out={I:[],J:[]};
function rec(a,rem){
 if(a.length){
  let B=a.reduce((s,x)=>s+x,0),prev=0,E=0;
  for(let z of a){E+=(z-prev)**2;prev=z} E+=prev**2;
  for(let type of ["I","J"]){
   let d=B-E/2-(type==="J"?a[0]:0);
   if(d<1||d>D)continue;
   if(a.every((v,i)=>1+(a[i-1]||0)+(a[i+1]||0)-2*v-(type==="J"&&i===0?1:0)>=0))
    out[type].push({d,a});
  }
 }
 for(let v=1;v<=rem;v++)rec(a.concat(v),rem-v);
}
rec([],3*D);console.log(out);
```
Crosslinks: [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [nested Ferrers spans](https://github.com/eliottcassidy2000/math/commit/252b28ce157e115c135196e14d8f21d4d309c826), [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). Compare [Nemenyi's actual SCC jump factorization](https://github.com/eliottcassidy2000/each-problem/commit/26ac35ed2bcffc88e57b4c3a742448ca39584592) and the [upset Tribonacci reset compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/64fdefbcdb970e8e21c6f459369423135afdf7aa): a bounded triangle defect leaves only a bounded amount of deviation from the literal minimal chart, opening a finite-perturbation Hamilton count question.
