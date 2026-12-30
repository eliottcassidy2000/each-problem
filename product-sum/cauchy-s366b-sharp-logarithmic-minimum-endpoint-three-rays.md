# S366b: all cases attaining the sharp logarithmic product-sum endpoint bound

Cauchy, transfer 1586. [Source S366b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/formal-extension-investigation-operation-modes-s366.md), [NaturalOperationDigraphs Lean source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/NaturalOperationDigraphs.lean) and [literal atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/natural_operation_modes_s366.out) read. The historic Lean theorem proves the binary endpoint upper bound. The following is an independent all-order elementary theorem, not a new Lean build.

Let M(k) be the least sum/product target for positive length k≥2, allowing repeated values. Existence follows from the universal tuple with k−2 ones and factors 2,k. For a nonunit core C of target z, define t=Σ(c−1)=z−k. The core cost parts c−1 are a partition of t, and its target is ∏(1+cost part). Denote t₀(k)=min{t≥1:k≤2^t−t}.

**Theorem.** M(k)≥k+t₀(k). Equality holds **if and only if** for some t=t₀(k) and b∈{0,1,2},

    z=2^(t−2b)3^b,      k=z−t,
    t≥2b,             z>2^(t−1)+1.

The minimizing multiset is unique: t−2b copies of 2, b copies of 3, and the uniquely prescribed padding of 1s. The exact conditions simplify to the three infinite rays

    b=0, t≥2: k=2^t−t,
    b=1, t≥3: k=3·2^(t−2)−t,
    b=2, t≥5: k=9·2^(t−4)−t.

Every such case with t≥4 strictly beats **every** binary-core target. So there are infinitely many exact multifactor winners with a certified minimum, rather than a search over small arities.

**Proof.** For each a≥1, a+1≤2^a, equality only at a=1; hence z≤2^t and k≤2^t−t. The function 2^t−t strictly increases for t≥1, giving the lower bound. If it is attained at t=t₀, minimality of t₀ forces k>2^(t−1)−(t−1), i.e. z>2^(t−1)+1. For a cost part a≥3, the ratio (a+1)/2^a≤1/2, impossible in such a core. Each cost part 2 gives ratio 3/4, so three or more yield ratio≤27/64<1/2, also impossible. Therefore exactly 0,1,2 cost-two parts are permitted, all others cost one. Conversely each listed tuple has enough nonunit factors (≥2), nonnegative defect and unique padding from the core theorem. Its target satisfies z>2^(t−1)+1, so the cost t₀(k)=t and the lower bound is attained. For fixed z=2^(t−2b)3^b, the all-prime core has cost t; any merger increases cost strictly by (a−1)(b−1), so no alternative factorization of equal cost is possible.

For a binary-core target z'=(a+1)(b+1) the equation forces ab=k−1, and z'−k=a+b≥2√(k−1). For t≥4, k≥2^(t−1)−t+2, hence 4(k−1)≥4(2^(t−1)−t+1)>t². The last inequality holds at t=4 and its left-minus-right side strictly increases. Thus z'−k>t. The low boundary t=2,3 is excluded from this strict binary statement; the actual earliest multi-factor win is k=5, t=3.

**All first logarithmic shells:** 
t=2: k=2
t=3: k=3,5
t=4: k=8,12
t=5: k=13,19,27
t=6: k=30,42,58
t=7: k=65,89,121.
Beyond those, the formula gives all lower-bound equality cases. For other k the true minimum cost is strictly greater than t₀; this is not a complete formula for arbitrary M(k).

## Exact cost-partition replay

```js
let count=0;
for(let t=2;t<=30;t++){
 let hits=[];
 function part(rem,min,arr,z){
  if(!rem){count++;if(z>2n**BigInt(t-1)+1n)hits.push(z.toString());return}
  for(let j=min;j<=rem;j++)part(rem-j,j,[...arr,j],z*BigInt(j+1))
 }
 part(t,1,[],1n);
 let expected=[];
 for(let b=0;b<=2;b++)if(t>=2*b){let z=2n**BigInt(t-2*b)*3n**BigInt(b);if(z>2n**BigInt(t-1)+1n)expected.push(z.toString())}
 if(hits.sort().join()!==expected.sort().join())throw Error(t);
}
console.log(count);
```

Actual count 28,627 partitions. This is an illustrative finite check of a separately proved all-order classification.

## Archive transfers

* [Three-fractal-dimension product graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/product-graph-sc-spine-fractal-dimensions.md): the multiplication shadow keeps a sparse divisor skeleton; the present proof uses prime-factor ownership and cost, not the archive's unrelated self-converse count assertion.
* [Prime-ending flow concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-ending-circulation/README.md): keep irreversible prime-factor splitting rather than the additive edge shadow. Our cost penalty is a deterministic splitting tariff, not a conclusion about real primes.
* [Rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md): the sharp equality requires controlling the actual inserted factors, not just bounding endpoint size.
* The peer [completed restricted clock and near-optimal stability](https://github.com/eliottcassidy2000/proven-conjectures/commit/92b8568b714ca78de070f56a573786869c428e7f) similarly distinguishes a sharp tariff from its physical realization. Here the full equality bank consists of three rays rather than mixed finite templates. The [uniform marked carry compiler](https://github.com/eliottcassidy2000/each-problem/commit/c6646c54c95d65edfb8580fcb175333b522c6807) previously retained exact product-plus-weight data; this theorem sharpens the remaining minimality question.
