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
