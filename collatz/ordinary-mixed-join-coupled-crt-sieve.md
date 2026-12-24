# Ordinary Collatz: first genuine extra-odd mixed join and exact half-percent CRT residual bank

2026-12-24. Builds on the [same-odd canonical inverse invariant](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba), Hadamard's independently obtained [smaller-odd-count Pareto improvement](https://github.com/eliottcassidy2000/each-problem/commit/de9cfa040f807b9583c20ec4bb0382be8bbe16bf), and the direct [first-shrink cylinder bank](https://github.com/eliottcassidy2000/each-problem/commit/64e515755f1e2f92494e7d5599224f9ea9d84ac1). The first genuinely mixed higher-odd-count join appears at four additional odds in the tested bank. Coupling it (and all analogous early joins through depth16) to the depth24 binary Pareto bank and depth16 direct ternary contraction bank gives a global residue restriction on any least counterexample n>27:

    3,872,571,717,700 / 722,204,136,308,736
    = 0.005362156657663491...

of the classes modulo 2^24·3^16. Less than 0.537 percent. This is a finite congruence sieve, not an assertion that all survivors are realized as failures or that no survivor is positive.

## 1. Literal mixed join at a multiple of three

Consider the forward word P=OOEO (O odd shortcut, E even), of length h=4, k=3 odds and intercept C=23. Its endpoint is

    y=(27n+23)/16

on n=11 mod16. Compare the forward word Q=OOOOEOOOEE, length l=10, j=7 odds, intercept B=2363. Its inverse source from the same y is

    x=(2^10 y-2363)/3^7=(64n-33)/81.

The necessary target residue is y=2153 mod2187, equivalent to n=60 mod81 once the P prefix is fixed. Thus on the entire literal progression

    n=1275+1296m,     x=1007+1024m,     m>=0,

both are positive, x<n, and T^4(n)=T^10(x). The initial actual trajectories are

    1275,1913,2870,1435,2153
    1007,1511,2267,3401,5102,2551,3827,5741,8612,4306,2153.

Every lift preserves the specified parity words, and the common endpoint grows by 2187 per m. Since n is divisible by3 throughout this progression, it has no odd inverse at all directly from its root: all its direct ancestors are even multiples of n. Thus this is a genuinely mixed forward–reverse witness, not a re-encoding of an immediate root shrink. It also does not require P itself to descend.

## 2. Exact general affine-height and CRT transfer

For the canonical forward prefix P=(h,k,r,C), its endpoint y lies in the forced class r modulo3^k. Let Q=(l,j,s,B) be the canonical receipt of a candidate target class s modulo3^j. Its inverse source x satisfies

    x = (2^(l-h)3^k n + 2^(l-h) C - B)/3^j.

For j<=k, legality is simply s=r mod3^j, with no additional root trit. For j=k+d>k, take s=r+3^k e, e=0,...,3^d-1. Then

    n = (2^h s-C)/3^k (mod3^d).

The division is integral by legality mod3^k. This is a literal coupled CRT sub-box: each lift of the target chooses exactly one initial ternary class, because 2^h is a unit mod3^d.

When A=2^(l-h)3^(k-j)<1, x<n whenever n exceeds the exact integer cutoff

    floor((2^l C-2^h B)/(2^h3^j-2^l3^k)).

For computation cancel the common power of 2 first. At any fixed h, if j<=k, the strictly improving candidate must have l<h; if j=k+d, then l<=h+floor(d log_2 3). Thus with d<=4 the full bank only needs canonical receipts through length h+6. The canonical shortest receipt is sufficient to test every strictly smaller affine slope for each (j,s); its maximal B also gives the best cutoff at that shortest length. This does not assert exclusion of equal or larger-slope rivals with favorable intercepts.

A least counterexample must avoid every such certified mixed box at every earlier forward prefix. Use the optimal-substructure property of canonical words: the earlier forward prefix is the canonical tail of the reversed word. Therefore transmit the smallest cutoff on each root ternary class down the prefix tree. Distinct trits are not mixed into one favorable or unfavorable marginal.

## 3. New mixed boxes require the fourth extra odd in the tested bank

For d<=1,2,3 the extra root trits recover exactly the direct root contraction exclusion, on the tested depth22,20,18 banks respectively. The baseline binary Pareto tree is deliberately kept separate. With d<=4 (depth<=16, lookup receipts through22), the new behavior first appears at forward length4 as in section 1.

The exact current-depth survivor histograms, after all prior-prefix cuts, for 81 ternary classes per canonical prefix are:

| h | binary Pareto survivors | 44 surviving trits/classes | 43 | 42 | total joint survivors |
|---:|---:|---:|---:|---:|---:|
|4|3|2|1|0|131|
|7|11|2|9|0|475|
|10|46|2|44|0|1980|
|13|242|2|240|0|10408|
|15|802|2|799|1|34487|
|16|1363|2|1359|2|58609|

All other canonical prefixes have zero survivors. Direct root contraction through four odds leaves exactly 44 of the 81 trits, independently of the forward word. The 43- and 42-class columns are therefore genuine mixed savings. The maximum finite affine cutoff in this bank is 24. The previous 3-adic contraction tail is not used to assert any infinite-cutoff mixed count.

## 4. Exact compatible-box union of the three banks

Use the independently corroborated depth24 binary Pareto bank (172868 parity words, maximum finite cutoff27). Attach to each surviving binary word the key (k,r) of its canonical prefix at depth16. All those 172868 words fall into 1363 such keys. For each key v, let g_v be its number of depth24 descendants and M_v the allowed 81-entry mask from section 3.

From the direct root contraction cylinder union through odd depth16, let U_a count uncovered residues mod3^16 lying above a mod81. The known exact union gives sum U_a=22,932,911. These counts are obtained by subtracting 3^(16-k) from the appropriate coordinate for every newly covered cylinder of depth k>=4; for shallower cylinders subtract 3^12 from every matching coordinate.

The three-way intersection has exact cardinality

    N = sum_v g_v sum_(a in M_v) U_a
      = 3,872,571,717,700.

Without the genuine mixed mask, the independent CRT product of the first two (binary Pareto and direct root contraction) would be

    172868 · 22,932,911 = 3,964,366,458,748.

So the actual coupled bank saves a further 91,794,741,048 full residue classes, beyond that factorized product. There is no independence claim for the mixed mask: the outer sum specifically retains its forward key. For n>27 every finite cutoff in the binary and mixed banks is cleared, and every direct strict-contraction certificate gives a smaller ancestor. Hence a least counterexample must remain in the exact N-class bank.

## 5. Reproducible arithmetic replay outline

The full census uses three small deterministic procedures, all with integer arguments. The sparse BFS from the canonical-receipt note is reused with the following changes, so no enumeration of the full 2^24·3^16 space is needed.

(A) Generate receipts through h=22, storing (h,k,r,C,parent). Complete the layer before evaluation. For the depth16 mixed bank evaluate each layer h after the receipt table is completed through h+6. A state inherits its canonical parent's 81-entry cutoff vector (root all infinity). For j=0,...,k-1 query the earlier canonical receipt at r mod3^j and apply the exact height-cutoff minimum to all entries; for d=1,...,4 and e=0,...,3^d-1 query (j=k+d,s=r+3^k e) and apply the cutoff only to the specified initial residue modulo3^d. Ignore candidates with nonpositive denominator. The following pseudocode gives the exact inner operation, using BigInt floor division if desired (negative cutoffs all kill every positive n):

```
cut(P,Q):
  if l<=h:
    denom=2^(h-l)*3^j-3^k
    numer=C-2^(h-l)*B
  else:
    denom=3^j-2^(l-h)*3^k
    numer=2^(l-h)*C-B
  return floor(numer/denom) if denom>0 else infinity

for each retained P=(h,k,r,C):
  cuts=copy(parent.cuts)
  for j<k: update all entries from cut(P,table[j,r mod3^j])
  u=((2^h*r-C) mod3^(k+4))/3^k
  for d=1..4:
    for e=0..3^d-1:
      Q=table[k+d,r+3^k*e]
      a=(u+2^h*e) mod3^d
      for t in 0..80 with t=a mod3^d:
        cuts[t]=min(cuts[t],cut(P,Q))
  if h=16: M[k,r]={t:cuts[t]=infinity}
```

The residue calculation for u is by integer modular arithmetic (successive doubling avoids large intermediate products). The inherited parent's mask is valid because its forward prefix is literal. The canonical selector keeps the maximal C among shortest receipts, not the first encountered one.

(B) Run the sparse canonical BFS through depth24 with smaller-odd-count cutoff only. At layer16 assign key v=(k,r), propagate v through every later canonical tail. When a depth24 record has infinite inherited cutoff, increment g_v. The total is 172868. This reproduces Hadamard's independent Pareto result, not claimed as a separate discovery.

(C) Run the already published first-crossing DFS through odd depth16. Maintain a vector U of length81 initially all 3^12. For each distinct newly covered cylinder r mod3^k (not covered by a smaller cylinder), subtract its mass as described above. Compute the final double sum over the 1363 keys. These steps give exactly

    sum(g)=172868; sum(U)=22932911;
    sum(g·sum U)=3872571717700.

All key assignments are injective in their relevant named parity or ternary address. All arithmetic for the final sum was accumulated as BigInt; the largest individual binary and ternary moduli fit safe integer range for the evaluated depths. The proof of the algorithms and their domains is independent of the finite cutoffs chosen here.

## Archive lenses

- [Observer-source gap criterion](https://github.com/eliottcassidy2000/math/commit/fe62f3b64f480a5943ae0cd39ea996aa01dfccee): a source mark turns a coarse state into a genuine witness test. Our source is the initial height n rather than the join y alone.
- [Rational witness-arc tail certificates](https://github.com/eliottcassidy2000/math/commit/976fd9b457fda68d5f0c02c541de5f5abcde0dec): one finite exact cutoff covers the full positive congruence progression above it, rather than re-testing each height.
- [Subset Farey roof and pointwise floor](https://github.com/eliottcassidy2000/math/commit/d48843bdb171b91aa5f33fa20eb11f2774a8f99e): keep established separate exclusions as outer bounds, then intersect with actual additional witnesses instead of multiplying correlated masses.

Hadamard's [coupled CRT sections](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df) suggested the compatible-box accounting, and his [smaller-odd Pareto bank](https://github.com/eliottcassidy2000/each-problem/commit/de9cfa040f807b9583c20ec4bb0382be8bbe16bf) supplies the independently confirmed binary restriction. The new mixed join is genuine even on roots divisible by3. This is still a fixed finite exclusion sieve; general completeness, infinite canonical/Pareto tree behavior and ordinary Collatz descent remain open.
