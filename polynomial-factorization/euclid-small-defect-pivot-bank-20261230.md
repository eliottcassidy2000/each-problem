# Small-defect pivot selection in random-projection factorization

2026-12-30. Source: X. Ye and Z. Zhang, [Factoring Integer Polynomials by Random Projections, v1](https://hexagonmath.org/pdf/2612.07225v1), §5.2 (Prop. 5.2) and §5.3. This is a scoped strengthening of the pivot-selection subroutine, not an independent proof of the paper's bit-complexity theorem or of rational cubic solubility.

## Claim

Let V be a coordinate subspace over a field, dimension h, containing W spanned by the indicators of a partition into t nonempty blocks. Choose h pivot coordinates, and normalize the basis rows so restriction to the pivot set is the identity. Write e=h−t, and b for the number of blocks with multiple pivots.

Make the conflict graph whose vertices are the normalized rows, adjacent iff their supports meet. Take a **maximum-cardinality** independent set J of this graph. Mark its complement; test the rows of J individually for being genuine one-pivot block indicators, and mark each failure. With exact tests the resulting bank contains every pivot belonging to a multiple-pivot block and has size ≤2e+b≤3e. With the randomized candidate and divisor tests of Prop. 5.2, true singleton pivots in J never fail, and the same upper bound holds on every draw; the probability some bad pivot is omitted has the same union-bound estimate as the source. Compared with the paper's greedy matching selection bound 4e, this gives a smaller bank, at a parameterized search cost.

## Proof

Every block has at least one pivot (otherwise its indicator vanishes on the pivot basis). The sum of the normalized rows indexed by its pivots is exactly that block's indicator, by injectivity of pivot restriction. A one-pivot block therefore has its actual indicator as its normalized row; call those rows good. They form an independent set G. The remaining set B has e+b rows since a block with j≥2 pivots contributes j−1 to e.

Let D⊆J∩B consist of the selected bad rows meeting the support of at least one omitted good row. If every pivot row of a multiple-pivot block belonged to J, those rows would have disjoint supports. Since their sum is the block indicator, each such row would vanish outside the block (no cancellation between disjoint rows is possible), so none would lie in D. Otherwise the number of its rows in J is at most j−1. Summing over blocks gives |D|≤e.

Replace D by all good rows outside J. This leaves an independent set, because good rows are mutually disjoint and all J-neighbors of an omitted good row belong to D. Maximal cardinality implies |G\J|≤|D|≤e. Marking every row outside J and all failed rows in J thus marks at most |B|+|G\J|≤2e+b. In exact tests all bad rows are marked (a normalized unit-pivot row cannot be an indicator of a block with several pivots or a union of blocks); in the paper's tests the only residual risk is missed bad rows inside J, with disjoint supports and total degree at most n. The same candidate construction and fresh-prime test applies without changing its correctness guard.

The proof works over any field for exact indicators; the paper's particular modular divisor tests are on the binary support chart.

## Algorithmic window

The conflict graph has a vertex cover B of size e+b≤2e, not known to the algorithm. A stage with e≤2s can find a minimum vertex cover by branching on an uncovered edge, testing budgets from 0 through 4s. Each branch adds one of the endpoints, so the total search takes O(2^(4s)h²) elementary operations with a direct adjacency-matrix implementation. Building the graph costs O(hrh) Boolean operations for r original local factors. Taking the complement gives the required maximum independent set. Run this variant only when s≤floor(log₂(r)/4); then the search costs O(r³), as does the graph construction. Thus at these final small-defect stages, the extra search does not enlarge the polynomial matrix-and-test cost of Prop. 5.2, and the restart cap on |I| can be 6s rather than 8s. In the source Eq. (5.5) precision rule, the weighted total of local modulus bit lengths is consequently at most 6nY+n(log₂ p+1) instead of 8nY+n(log₂ p+1). This improves that local tariff, not the paper's asymptotic exponents. For larger s keep the original selection algorithm; maximum independent set is not assumed polynomial in unrestricted graphs.

## Sharpness of arbitrary maximum-set tie choice

Take three pivots and the binary normalized matrix [I₃ | (1,1,1)ᵀ], blocks {1,2} and {3,4}. All three rows meet in column 4. A maximum independent set consisting of row 1 is allowed. Its individual test fails, and all 3 pivots are marked: e=b=1. Disjoint repetitions attain 3e. Such a partition is compatible with the four local factors of (X²−6)(X²−19) at p=5: first pair roots ±1, second pair roots ±2; both quadratic factors irreducible over Q and reduction squarefree. This does not establish optimality among all adaptive selection algorithms, only tightness of the stated guarantee for arbitrary maximum-cardinality choices.

## Exact finite replay (18,000 cases)
The following standalone JavaScript constructs normalized charts with genuine block indicators and checks every independent-set mask, including worst tie choices; the exhaustive inner check is only a test, the theorem above is uniform.

```js
let seed=123456789;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
let tests=0,tight=0;
for(let h=2;h<=10;h++)for(let trial=0;trial<2000;trial++){
 let groups=[];for(let i=0;i<h;i++){let j=rand(groups.length+1);if(j===groups.length)groups.push(0);groups[j]|=1<<i}
 let e=h-groups.length,B=groups.reduce((s,g)=>s|(pc(g)>1?g:0),0),G=((1<<h)-1)^B;
 let adj=Array(h).fill(0);
 for(let j=0;j<2*h;j++){let owner=rand(groups.length),m=0;for(let k=0;k<groups.length;k++){let s=rand(1<<h)&groups[k];if((pc(s)&1)!==(k===owner?1:0))s^=groups[k]&-groups[k];m|=s}for(let i=0;i<h;i++)if(m>>i&1)adj[i]|=m^(1<<i)}
 let best=-1,worst=-1;
 for(let s=0;s<(1<<h);s++){let k=pc(s);if(k<best)continue;let ok=true;for(let i=0;i<h;i++)if((s>>i&1)&&(adj[i]&s)){ok=false;break}if(!ok)continue;let miss=pc(G&~s);if(k>best){best=k;worst=miss}else if(miss>worst)worst=miss}
 if(worst>e)throw Error("bound");
 tests++;if(e&&pc(B)+worst===3*e)tight++;
}
console.log({tests,tight}); // 18000, 2331
```

## Archive and transfer
* [Full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633): a small exceptional budget does not imply one fixed low-dimensional subspace across instances. Here the blockwise cancellation argument tracks named rows instead.
* [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): retain exact membership of block indicators before using a rank count.
* [Collatz two-block residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): a ledger on two blocks can retain the carry term that an aggregate rank hides. The present proof is a cancellation of normalized rows, not a Collatz descent.
* [Hadamard's local precision Smith tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798668149334449): when the local precisions are unequal, the actual chosen sites control the weighted bit budget. This result improves the number of selected sites in §5.3's small-defect window.

Next test: can a polynomial-time packing or vertex-cover relaxation guarantee 3e without knowing the partition, at large e? The factorization compiler applies to finite algebraic coordinate algebras after they are constructed. The unresolved rational cubic point-height or Kummer membership step is not supplied by a better factor recombination algorithm.
