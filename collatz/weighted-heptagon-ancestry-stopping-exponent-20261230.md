# Weighted heptagon stop: shrinking the nonnegative-winding Collatz ancestry bank

30 December 2026. Extension of [Cauchy's physical zero-winding heptagon](https://github.com/eliottcassidy2000/each-problem/commit/83bd6cd6a1ee48bce128fdbb523fd59ef3b10867), not a claim of Collatz convergence. The prior fixed block count gives exponent log_81 64≈0.94639 for roots with arbitrarily deep nonnegative-winding inverse ancestry. We replace fixed block depth by a stopping time on the accumulated ternary denominator, retaining the actual physical words.

## Weighted stopping theorem

Let T(x)=x/2 if x even, (3x+1)/2 if x odd. For seven shortcut steps with parity word w and r odd sources,

    T^7(x)=(3^r x+c_w)/128.

An integer target y has an integral predecessor for that word exactly when 128y≡c_w mod 3^r, and the predecessor then has the required source parity cylinder (provided it is positive). The latter follows because the source cylinder is the unique residue mod128 making 3^r x+c_w divisible by128; 3^r is odd. The winding convention is 7(r−4). For nonnegative winding, r∈{4,5,6,7}, with alphabet counts 35,21,7,1.

Define β as the unique positive root

    35·3^(−4β)+21·3^(−5β)+7·3^(−6β)+3^(−7β)=1.

The left side is strictly decreasing from 64 to zero. Numerically β≈0.862432235959; equivalently u=3^β is the unique positive root >1 of u^7−35u^3−21u²−7u−1=0. This is a defined algebraic scale u, not an assumed transcendence claim.

**Theorem.** The count of positive integers y≤X admitting arbitrarily many physical nonnegative-winding inverse heptagons is O(X^β). More generally the same bound holds if each counted y admits at least ceil(L/4) inverse heptagons with L=ceil(log_3 X), X≥2. Consequently this integer root bank has finite reciprocal sum. The analogous subset of Z_3 admitting infinite inverse words has Hausdorff dimension at most β in the natural 3-adic metric.

Proof. Assign every seven-step word w the probability 3^(−βr(w)). The alphabet has total mass one. Read inverse words from the target toward successively older predecessors, stopping at the first word for which the cumulative odd count s reaches L. All branches stop by ceil(L/4) blocks, and s is between L and L+6. Hence the stopped prefix bank has total probability one, as an ordinary finite rooted prefix partition. Each stopped word has probability 3^(−βs)≥3^(−β(L+6)); therefore the number of stopped words is at most 3^(β(L+6)).

Composition of the affine inverse maps along a stopped word yields a single congruence class for y modulo 3^s: equivalently the forward composite has slope 3^s/128^h and offset rational with 2-power denominator. Since all intermediate denominators are powers of 3, integrality at each intermediate step implies this congruence. For an upper bound no converse or positivity assumption is needed. Since 3^s≥3^L≥X, each class contains at most one positive integer ≤X. Thus the count is bounded by 3^(β(L+6))≤3^(7β) X^β. The dyadic grouping proof of reciprocal summability follows from β<1. In Z_3 each stopped cylinder has diameter 3^(−s)≤3^(−L), and the sum of their β powers is exactly one before overlaps. For any d>β the d-cost is ≤3^(−(d−β)L), proving the Hausdorff upper bound. ∎

The earlier 64^h bound used the worst modulus 81^h for every word. This clock charges every extra odd source separately. The sharper exponent is still not zero, and reciprocal summability of this root bank does not independently prove that escaping orbits meet it.

## Strictly positive winding

If each tile is strictly positive winding, r≥5. The same proof gives exponent β_+ defined by

    21·3^(−5β_+)+7·3^(−6β_+)+3^(−7β_+)=1,

approximately 0.5856586679967, using ceil(L/5) inverse blocks. The condition is **every** inverse tile strictly positive; a positive mean winding or a long forward ascent is not this condition.

For marked targets y=1+729u or 2+729u and u≤X, each stopped cylinder pulls back to at most one residue class modulo 3^s/gcd(729,3^s). Taking L=ceil(log_3(729X)) leaves at most one u per class and preserves the same exponent up to an absolute constant. Thus the prior conditional boundary-coverage route gets a genuine smaller arithmetic budget, but the missing orbit-coverage theorem is still needed.

## A literal first-cylinder nesting law and dimension lower bound

For any word with r≥s0 odd positions (s0≤7), retain only its **last s0 odd positions**, erasing the earlier odd flags. In the offset formula c_w=Σ_(odd position j)2^j 3^(# subsequent odds), all erased terms are divisible by 3^s0; the retained terms are unchanged. Therefore the r-odd target congruence projects into the target congruence for an s0-odd word modulo 3^s0. This holds for any fixed shortcut block length, using its same power-of-two denominator.

In particular all r≥4 heptagon target cylinders project into the 21 balanced target residues mod81. Exact counts of distinct target residues at each modulus and their projections to mod81 are:

| r | words | distinct mod3^r | distinct mod81 |
|---:|---:|---:|---:|
|4|35|21|21|
|5|21|16|11|
|6|7|7|5|
|7|1|1|1|

The union of all 64 first-level target cylinders is exactly the union of the balanced 35 cylinders (21 disjoint mod81 classes), not an independent sum of all four winding bands. At greater depth the extra carry in the inverse source remains physical, so this identity alone does not justify multiplying the 21 count across all words.

For the 3-adic infinite-word set, select one balanced word from each of the 21 target classes. The corresponding forward affine contractions x↦(81x+c)/128 on Z_3 have common ratio 1/81 and pairwise disjoint images. Their IFS attractor, characterized by all infinite compositions, is contained in the nonnegative-winding ancestry set and has dimension log_81 21≈0.69281093729. The usual mass distribution argument is direct: Bernoulli weight 21^(-h) on a level-h cylinder of diameter 81^(-h), with disjoint images, gives that dimension. This is a statement in Z_3, **not an existence proof for positive natural roots** of infinite paths.

Thus the nonnegative-winding 3-adic set has rigorous dimension bracket

    log_81 21 ≤ dim ≤ β≈0.862432,

while physical positive owners have the proved O(X^β) count. The strict-winding analogue gives lower log_243 16 from the sixteen distinct r=5 emissions and upper β_+.

## Exact seven-word bank replay

```js
const rows=[];
for(let p=0;p<128;p++){
 let r=0,c=0;
 for(let j=0;j<7;j++)if(p>>j&1){r++;c=3*c+2**j}
 if(r<4)continue;
 let m=3**r,y=0;while((128*y-c)%m!==0)y++;
 rows.push({p,r,c,y});
}
const base=new Set(rows.filter(w=>w.r===4).map(w=>w.y));
for(let w of rows)if(!base.has(w.y%81))throw Error("nesting");
const hist=[4,5,6,7].map(r=>{
 let a=rows.filter(w=>w.r===r);
 return [r,a.length,new Set(a.map(w=>w.y)).size,
 new Set(a.map(w=>w.y%81)).size];
});
if(JSON.stringify(hist)!=="[[4,35,21,21],[5,21,16,11],[6,7,7,5],[7,1,1,1]]")
 throw Error("counts");
console.log(hist);
```
All finite checks use exact integer arithmetic. The exponent theorem is a prefix-mass proof, not an extrapolation from those counts.

## Connections

- [Physical zero-winding tree](https://github.com/eliottcassidy2000/each-problem/commit/83bd6cd6a1ee48bce128fdbb523fd59ef3b10867) preserves winding as a marked affine carry. The weighted stopping law charges each positive winding rather than using the worst modulus.
- [Ternary valuation address and heptagon cover](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d) separates mod7 phase from unwrapped winding; the present prefix weight depends on the latter and cannot be recovered from mod7 alone.
- [Finite LRC orbit pivot](https://github.com/eliottcassidy2000/each-problem/commit/9d045838ce246b6ad5cf940589fb3dffd6cca0ee) likewise counts named physical slots rather than abstract state labels. Here cylinder nesting is a literal congruence overlap; the prefix-mass proof needs no conjectured independence.
