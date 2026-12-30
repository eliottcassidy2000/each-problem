# A growing mark that contracts every 7/4 first-return length at first power

The [47-or-128 result](https://github.com/eliottcassidy2000/each-problem/commit/2ff8505f68e919dcc7a9436e6821de16001cdbcb) separates two particular lengths. Here is a positive result for **every** length, including all negative terminal windings and arbitrary clusters of k=1. It is a sufficient local selection rule, not a claim that the unfiltered inverse tree or a particular birth bank obeys it.

Work at any positive odd terminal y. Consider all physical odd accelerated first returns x→y taking m odd transitions and K halvings. Thus K_j is the cumulative halving count at the j-th odd transition, D_j=7j−4K_j>0 for 1≤j<m, and D_m≤0. Write G=3^m/2^K. Keep a family of sources, potentially different for every y.

**Long-clock theorem.** For each (m,K) with K≥49, require only that distinct retained sources for that particular (y,m,K) be at distance at least K² from one another. No separation across different clocks is required. Then

    sum over all retained long returns G < 37/50.

One residue modulo any M_(y,m,K)≥K² suffices, and the residue can change completely with the two clocks. In particular restricting to one lift modulo 11^ceil(2 log₁₁ K) works, or one lift from the Moore cover ladder 7·3^h with 7·3^h≥K². Such a mark takes O(log K) bits. The bound is deterministic, not an expected value under equidistribution.

**All-clock corollary.** If, in addition, all retained sources for one y lie in one common residue modulo 2^49, now allowing all K, the total gain is at most 3/4. One explicit sufficient prescription is a residue modulo 2^max(49,ceil(2 log₂ K)) per (y,m,K) whose lowest 49 bits are common at y. The whole forward parity tree above this common part need not be specified. These results price a specified mark, not the union over all marks.

## Proof

For a positive odd start x, put K_0=0 and

    y=G(x+B),     B=sum_(0≤j<m) 2^K_j/3^(j+1).

At each j<m we have K_j≤7j/4. Put θ=2^(7/4)/3>10/9, by 128>(10/3)^4. Then

    0<B≤(θ^m−1)/(3(θ−1))<3 θ^m.

Consequently at fixed y,m,K all admissible x lie in an interval of length less than 3 θ^m. Each x determines its own unique forward word. The prescribed spacing gives at most 1+3 θ^m/K² sources, regardless of 3-adic arithmetic or the time of their intermediate dips.

As m≤floor(4K/7), the total long gain is bounded by the sum of two parts. The unit contribution for one clock is

    sum_(K≥49) sum_(1≤m≤floor(4K/7)) 3^m 2^(−K)
    < sum_(K≥49) 3^(1+floor(4K/7)) / 2^(K+1)
    = 2187387387373550976 / 3386706919782612992
    < 646/1000.

Indeed shifting K by seven multiplies the majorant by 81/128; sum K=49,...,55 and divide by 1−81/128. The spacing remainder is at most

    sum_(K≥49) (3/K²) sum_(1≤m≤floor(4K/7)) 2^(7m/4−K)
    ≤ 3/(1−2^(−7/4)) · sum_(K≥49) 1/K²
    < (9/2) / 48 = 3/32.

The sum is strictly less than .73975, hence below .74. This also gives a generalization: replace K² by a spacing L_K and 3/32 by (9/2) sum_(K≥49) 1/L_K. In particular K(log K)^(1+ε), multiplied by a suitable constant, suffices for any fixed ε>0.

For the all-clock assertion, a common residue modulo 2^49 fixes the first 49 shortcut parity bits, including the parity at times 0 through 48. If any retained source completes its first accelerated return with K≤48, every one of those sources makes the same first return with the same (m,K) and same parity word (the odd arrival at K has actually been seen). That word is an injective affine map on its cylinder, hence there is only one source at this y. Its gain is at most 3/4: the maxima for m=1,2,3,4 are 3/4,9/16,27/64,81/128, and adding four multiplies the maximum by 81/128. If no short return occurs apply the long-clock theorem. We do not infer completion at time 49 from only 49 bits.

## Physical forest consequence and limits

In any tree whose inverse rows obey the all-clock prescription at every vertex, each generation's gain sum is at most (3/4)^j. No independence between choices is needed. In a positive escaping-debt model 3d(x)=2^k d(Sx)+1, so p=1/d satisfies p(x)≤G p(y). The full price of the marked forest, root included, is at most 4p(y).

There is an ordinary harmonic bound too. Read the concatenated inverse word from the terminal: the last h odd transitions have taken at least 7h/4 halvings for every h, by subtracting any still-positive proper forward prefix from the completed block, and then concatenating completed blocks. Thus the total affine offset in y=G_total x+c over any concatenation is

    c ≤ sum_(h≥1) θ^(−h)/3 < 3.

At y>3 this gives sum 1/x ≤4/(y−3) over the entire marked tree, with path multiplicity. In particular, summing such forests over a root bank with finite reciprocal mass gives finite mass when the roots are ≥5.

A single arbitrary orbit can always be marked after the fact. That alone pays nothing about the union over all orbits. The open selection problem is to prove the spacing or a comparable summable density bound **simultaneously for the physical population** at issue. The joint [11×47 law](https://github.com/eliottcassidy2000/each-problem/commit/e403af851e8360d659b38f2d7c80c962b5917a65) for sampled words does not provide that deterministic selection.

## Small integer check of constants

```js
let U=0n;
for(let K=49;K<=55;K++)
  U+=3n**BigInt(1+Math.floor(4*K/7))*2n**BigInt(55-K);
const a=128n*U,b=47n*2n**56n;
if(a*1000n>=646n*b || a*1600n+150n*b>=1184n*b) throw Error("bound");
console.log(String(a),String(b));
```
