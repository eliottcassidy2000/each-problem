# Sharp hidden-variable exponent in the actual GLn Plane inductive grammar

Pinned source: [CompressionStatements](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/CompressionStatements.lean) (whole); [PlaneNetworks](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneNetworks.lean) lines 1–180 (in particular Plane.le_pow); [Digits](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Digits.lean) (whole); [InductionStep](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/InductionStep.lean) (whole). This is a source-derived quantitative refinement, not a Lean patch or independent verification of the source's global conclusions.

In the actual Plane m k l F inductive definition, a cap has one named input and costs at least one. A merge increases boundary length by one and sums over one hidden index; a split decreases length by one and sums over two. All local tests are Boolean, and cap values are <=1. The original Plane.le_pow bound is F(ys)<=m^(2k). There is an exact sharper bound.

**Theorem.** If Plane m k l F, m>=1, and Below m l ys, then 1<=l<=k and
```
q = k-1-((k-l) mod 2)
E(k,l) = (3q-l+1)/2
F(ys) <= m^E(k,l).
```
For every admissible m,k,l the class contains the constant function m^E(k,l) on valid input words. Thus this is the optimal uniform exponent in the declared Plane grammar, including the parity correction.

Proof: count actual merge M and split S constructors in a witness. Since the cap can carry padded cost, M+S<=k-1. The final boundary length l=1+M-S, hence 1<=l<=k and M+S has parity l-1. It is at most q. Induction from the cap bounds each merge by one factor m and each split by m^2, so F<=m^(M+2S)=m^((3(M+S)-l+1)/2). To attain E, start at a cap of value 1 and cost 1+((k-l) mod2). Repeat merge-then-split (q-l+1)/2 times (boundary lengths 1,2,1), and then perform l-1 merges. Every predicate is identically true. Therefore every sum realizes exactly m or m^2 times the old constant. This witness realizes the bound even for a single valid named input, and all hidden-index choices are admissible. The numerical 1/2 and 3/2 factors arise from the literal two/one and one/two summations, not a claimed relation to the Collatz map.

**Round compression consequence.** In exists_digits, let K0=CQ+K+1 be the uniform term cost used by the actual proof. The source uses N(ys)<=m'^(2K0), where m'=2^(C n). Our bound gives N(ys)<=m'^(floor(3(K0-1)/2)), uniformly in l>=1; retaining l yields a stronger bound. Consequently its weighted digit size upper exponent D can be lowered from C+K+2 C K0 to C+K+C floor(3(K0-1)/2), using the identical summation argument. The number of terms and the other K,K' hypotheses are unchanged. This is a proposed local quantitative simplification, not a claim to have rebuilt the full Lean repository.

The actual InductionStep also proves card_counts by injecting a counter into its first r coordinates, each in [-2^r,2^r], and uses an upper bound 2^((r+2)r). In the core call the count coordinate 2 is already fixed at -1, so r>=3 whenever the tiles are nonempty, and the sharper exact combinatorial capacity is (2^(r+1)+1)^(r-1). This is a separate savings of one whole counter coordinate. It cannot replace the CutClaim or DrawClaim: their actual geometric assertions are needed to map these names to drawn tiles.

**Dependency ledger.** RoundClaim (statement and proof) depends on TreesClaim, CutClaim, DrawClaim, CrossingBuilt. `exists_sized` introduces a size counter without changing value. `exists_digits` upgrades the tree decomposition to bounded signed terms, and `agree_prod` in Digits groups discarded terms by their integral digit labels, separating integer loss from small error in Agree. `core` cuts into bounded patches, invokes draw, and uses two error/count coordinates to guarantee the reduced size; `roundClaim` pads n to 2n and extends counters to close the announced tolerance. The proof is not an ordinary low-rank factorization: signed terms, integral shifts and literal counter nonnegativity are essential. The stronger exponent does not establish Seed.claim or validate the still-to-be-traced premises.

**Exact finite replay.** Enumerate all abstract boundary-length walks of actual constructor length <=k-1, starting at 1, staying positive; charge merge=1, split=2. Pad cap cost to reach k. Dynamic program max cost by ending length equals E(k,l) for every k<=100, l<=k (5050 checks). See executable expression:
```js
for(let k=1;k<=100;k++){
 let D=new Map([[1,0]]), R=new Map(D);
 for(let j=1;j<k;j++){
  let A=new Map();
  for(let [h,v] of D) for(let [d,c] of [[1,1],[-1,2]]) if(h+d>=1)
    A.set(h+d,Math.max(A.get(h+d)??-1,v+c));
  for(let [h,v] of A) R.set(h,Math.max(R.get(h)??-1,v));
  D=A;
 }
 for(let l=1;l<=k;l++){
  let q=k-1-(k-l)%2;
  if(R.get(l)!==(3*q-l+1)/2)throw Error('failure');
 }
}
```
The calculation is independent of the Lean proof and makes the mark/cost balance transparent.
