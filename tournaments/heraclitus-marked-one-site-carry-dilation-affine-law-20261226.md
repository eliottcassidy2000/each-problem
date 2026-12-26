# One marked nonuniform carry dilation has an exact two-coefficient law

Extends [Parmenides's uniform dilation and homometric ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/430240aeb8d82c1220e2ee648ea1409cadbc7fd7). Let w be a mixed cyclic binary word of length p, mark one site, and insert b additional copies of its bit just after that site (b≥0). Let κ_b be the exact carry tariff of the expanded word. The run count R is unchanged.

There is an exact marked affine law:
    N_b := 2(2^(p+b)−1) κ_b = A·2^b+B,
for integers A,B depending on the original marked word, fixed independent of b. This can be proved directly from the peer's numerator formula: each directed unlike pair 0→1 with clockwise distance δ contributes 2^(p−δ) in N_0. For a pair not incident to the marked site, its clockwise arc either crosses the stretched site or avoids it. In the former case its exponent stays p−δ (distance grows by b); in the latter its exponent increases by b. For a pair incident to the marked bit, the new b+1 copies have consecutive distances, and their combined weight is 2^(p−δ)(2^(b+1)−1) in either case (if the mark is 0 use the b+1 consecutive possible sources; if it is 1 use the b+1 consecutive targets). All terms therefore have form A_i 2^b+B_i, and the run contribution does as well.

For two words of the same width and initially equal tariff, their difference N_b−N'_b is consequently exactly (N_1−N'_1)(2^b−1). Thus **one** extra marked copy either separates the pair for every positive b or fails for all b; there is no need to scan many dilation sizes. This is a precise rooted cut record distinct from the ordinary lag histogram.

Use the homometric pair 1-sets {0,1,4,6}, {0,1,3,7} mod 12 of the peer. Mark the common 1 at site zero, duplicate it once. Initially both have N_0=12352 at denominator 8190. At b=1 the two numerators are 23016,23256 (denominator 16382). The difference is −240(2^b−1), as the theorem now proves for all b≥0, not merely the checked first four lifts. The marked single-site perturbation therefore distinguishes the actual example without a full word census, while no claim that arbitrary homometric words are distinguished at every marking is made. No universal Hamilton-spectrum theorem is inferred.

Exact replay:
```js
function val(w){let p=w.length,R=0n,C=Array(p).fill(0n);for(let i=0;i<p;i++)if(w[i]===0)for(let l=1;l<p;l++)if(w[(i+l)%p])C[l]++;R=C[1];let D=2n*((1n<<BigInt(p))-1n),N=D*R;for(let l=1;l<p;l++)N-=2n**BigInt(p-l)*C[l];return [N,D,R]}
let A=Array.from({length:12},(_,i)=>+[0,1,4,6].includes(i)),B=Array.from({length:12},(_,i)=>+[0,1,3,7].includes(i));
for(let b=0;b<=50;b++){let f=w=>[...Array(b+1).fill(w[0]),...w.slice(1)];let [a,da]=val(f(A)),[c,dc]=val(f(B));if(da!==dc||a-c!==-240n*((1n<<BigInt(b))-1n))throw Error("difference");}
```

## Multiple named dilations: exact polynomial and recoverability

Lagrange independently obtained the one-mark affine formula and checked the same pair. The generalization is to let each site i have b_i extra copies, X_i=2^{b_i}. Write δ for the clockwise distance from an original zero i to original one j, and (j,i) for the strictly interior vertices of the reverse clockwise arc. The total weighted numerator contribution of their copied pairs is exactly

    2^(p−δ) · product_{k in (j,i)} X_k · (2X_i−1)(2X_j−1).

Indeed the copied pair can be indexed by source offset s and target offset t, and the exponent after clearing the new period denominator is p−δ+s+b_j−t+Σ_{k in (j,i)} b_k. Summing the two geometric series gives the displayed factors. The run term is 2(2^p product_i X_i−1)R. Thus the entire numerator is a multiaffine polynomial in the X_i. Fixed r named marks require only their 2^r binary-doubling combinations to interpolate the entire r-variable dilation law; invoking higher stretches supplies no new polynomial information. In the all-sites case this polynomial determines the entire labeled word up to complement, from a clean formal decoder: set X_i=X_j=1 and all other X_k=1/2. Subtract the known run term. The factor 2X_k−1 kills every opposite pair involving any other site; if i,j are opposite, their sole directed zero-to-one term is exactly 2 (because the complementary arc contains p−δ−1 interior sites). If they agree, the remaining term is zero. This reads every pair XOR, enough for the word modulo complement. The rational 1/2 substitution is formal interpolation, not a permissible physical shrinking; the underlying physical observations are only X_i=1 or2. This proves complete distinguishability by SOME binary-doubling subset, but the 2^p bank is not an efficient universal recovery algorithm, and does not assert that the p singleton marks suffice.
