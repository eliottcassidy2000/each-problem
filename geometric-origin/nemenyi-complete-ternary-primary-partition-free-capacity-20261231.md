# Complete ternary primary-support banks: exact partition-free capacity

2026-12-31. Continuation of [binary central bank coloring](https://github.com/eliottcassidy2000/each-problem/commit/026278fb0cdc52c781055b9353000399a5c61bd2) and [marked incidence-lattice recovery](https://github.com/eliottcassidy2000/each-problem/commit/d98d766be4610369a7f6acba8c2207ca9a04927d). The classical input is [Frankl and Kupavskii, Partition-free families of sets, arXiv:1706.00215v1](https://arxiv.org/pdf/1706.00215), Theorems 1–2, including the stated m≥6 restriction for residues 0 and 2. This is a new application of that result, not a new proof of the Kleitman conjecture.

Give each triple of M named cyclic components a distinct odd prime, and multiply that prime into exactly those three component orders. Assume M≥3. A bank of k binary tensor words has k-bit columns, regarded as subsets of [k]. It separates the full scalar kernel iff every triple of columns has rank three over its assigned prime. The columns must be distinct and nonempty. Any three distinct nonempty binary columns are dependent over an odd prime iff one support is the disjoint union of the other two: a dependency has all coefficients nonzero, hence forbids singleton occupancy patterns. If a triple occupancy pattern occurs, pair patterns are forbidden, making the columns identical. Otherwise among the three pair patterns, all three give determinant ±2, while exactly two give a disjoint-union relation. One pair pattern alone leaves repeated or empty columns. This proof holds uniformly across ALL odd primes, so distinct labels on the triples cause no arithmetic ambiguity.

Consequently optimal complete-ternary bank capacity is exactly the maximum partition-free family size on [k]. Put a=floor(k/3). The exact capacity is

    C(k) = sum_{j=a+1}^{2a+1} binom(k,j)

for k=3a+1 with a≥1, and all k≥18 (Frankl–Kupavskii Theorem 2 for residues 0,2 requires a≥6). For k≤4 the exact census below gives capacities 1,2,4,10. The symmetric band of layers a+1 through 2a+1 always gives the stated lower bound at every width, but for unverified smaller k in residues 0 and 2 we do not assert the upper bound. For M≥3 and valid widths, the minimum k is the first with C(k)≥M (any subfamily of the extremal band works). Since both omitted binomial tails are geometric up to constants around k/3, Stirling gives 2^k−C(k)=Θ(k^(-1/2)2^(H_2(1/3)k)), where H_2(1/3)=0.918295834... . The triangle capacity approaches all binary words exponentially in relative loss, but the missing words are substantial absolutely.

## One added binary-primary support

A prime can only impose one named support in this scalar-register model. Add prime 2 on any q of the M components. Necessarily q≤k. The band includes consecutive layers of proper sizes, so the span of its vectors over F_2 is all F_2^k: for every i the indicator difference of a set excluding i and its extension by i is e_i. Select any q independent columns, assign them specifically to the binary-primary support, and fill the other M−q columns from the band. Thus at valid widths the complete odd-primary triple capacity survives this extra condition exactly if q≤k. This is a *joint* primary-rank certificate, not merely a count of separate binary and ternary labels.

## Exact saturated row support cost

At M=C(k), define D(k)=sum_{j=a+1}^{2a+1} binom(k-1,j-1). This is the row degree of the symmetric extremal band. It is the minimum possible largest row degree over all maximum-capacity banks in the ranges of the source's extremal classifications:
- k=3a+1, a≥1: the symmetric band is the unique extremizer, hence the conclusion.
- k=3a, a≥6: the alternative extremizer replaces every (2a+1)-set containing one marked site x by the a-sets containing x. The exchanged layers have equal cardinality; the degree at x is unchanged at D(k), while degrees elsewhere decrease. So the maximum is still D(k).
- k=3a+2, a≥6: the symmetric band is invariant under complementation, with D(k)=C(k)/2. The alternative is the double of the k−1 band, obtained by permitting a free extra bit. Old coordinates in that doubled band have strictly larger degree than C(k)/2: the old band consists of a complement-balanced interval of layers plus the high layer 2a+1. Thus it cannot improve the max row budget.

Adding any q≤k binary-primary marks is compatible with the optimal band and therefore leaves this saturated width bound exact. This gives a sharp physical capacity and row-arity boundary, whereas the abstract group has minimum unrestricted generator number three. The question of geometric origin for the supplied tensor words remains entirely separate.

## Exact ledger

k=18: capacity 226916, minimum saturated maximum row weight 118456
k=19: capacity 463828, minimum saturated maximum row weight 236912
k=20: capacity 927656, minimum saturated maximum row weight 463828
k=21: capacity 1870816, minimum saturated maximum row weight 966416
k=22: capacity 3803648, minimum saturated maximum row weight 1932832
k=23: capacity 7607296, minimum saturated maximum row weight 3803648
k=24: capacity 15315539, minimum saturated maximum row weight 7852453

Exhaustive small-width independent check: 32906 families, with (k,max family size,number of maximizers) = [[1,1,1],[2,2,3],[3,4,11],[4,10,1]]. Verifier:

```js
let tests=0;
for(let k=1;k<=4;k++){
 let z=(1<<k)-1,edges=[];
 for(let a=1;a<=z;a++)for(let b=a+1;b<=z;b++)if(!(a&b))
  edges.push((1<<(a-1))|(1<<(b-1))|(1<<((a|b)-1)));
 let M=0,C=0;
 for(let mask=0;mask<(1<<z);mask++){
  tests++;if(edges.some(e=>(e&mask)===e))continue;
  let n=0;for(let j=0;j<z;j++)n+=(mask>>j)&1;
  if(n>M){M=n;C=1}else if(n===M)C++;
 }
 console.log(k,M,C);
}
console.log(tests);
```

Archived links: [marked Frankl 161 fibers](https://github.com/eliottcassidy2000/math/commit/8deefef1d97cc9b85434b1e2bd06799635153e9e) retain actual individual column incidence (a different conjecture); [four-window mixed checksum](https://github.com/eliottcassidy2000/math/commit/a74d3e01e46170d169d540f6f02e7faf30367419) distinguishes two-site from joint code restrictions; [triangular gnomons](https://github.com/eliottcassidy2000/math/commit/7e7fb287b5c67b3726d8445819b7f56e543982dd) give another add/mult interface. The precise Ferrers band selection here is a proven classical combinatorial input to the new marked central-register reduction; it does not settle the union-closed sets conjecture or Long's general comparison.
