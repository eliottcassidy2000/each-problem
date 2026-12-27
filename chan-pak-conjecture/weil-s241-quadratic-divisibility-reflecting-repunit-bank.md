# S241 transfer: quadratic-cost divisibility-reflecting banks from the strong repunit chart

[Source THM-5103](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5103-faithful-fermat-path-count-arithmetic-and-sharp-coprime-bank-cost.md) uses endpoint-reversal Fermat weights for a faithful coprime bank; its cost 2^k−1+2k is sharp within that family. [THM-5104](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5104-strong-fan-divisor-lattice-chart-and-totient-predicate.md) gives strong explicit Q_n with H(Q_n)=4^n−1, cost 2n+2 for n>=2 and a triangle at n=1.

We construct a substantially cheaper faithful bank for the **weaker but exact multiplication/divisibility predicate**, as opposed to numerical gcd/lcm and coprimality. The loss is essential: the repunit weights share the prime 3. No Fermat prime count is assumed.

## Exact bank criterion

For a finite nonempty index set J, the weights w_n=4^n−1 (n in J) form a multiplicative map from independent nonnegative prime exponents into actual tournament H by ordinal sums of the corresponding fans.

This map reflects divisibility (and hence is injective) if and only if J is an antichain under integer divisibility. Necessity: n|m implies w_n|w_m, so two independent source atom coordinates become comparable. Sufficiency: by the classical [Zsigmondy primitive divisor theorem](https://doi.org/10.1007/BF01692444), for every n>=2, 4^n−1 has a prime divisor of multiplicative order n for base4. Neither the exceptional base-pair (2,1) at exponent6 nor the exceptional exponent2 with a+b a power of2 applies to (4,1). For n=1 use 3. Such a prime divides w_m iff n|m, so in an antichain every selected weight has a private prime. Comparing that valuation in products recovers the corresponding exponent inequality, proving reflection.

In particular any interval k<=n<2k (k>=2) supplies k generators of total order 3k²+k, already quadratic rather than exponential. This is not a coprime bank: for n,m distinct we have gcd(w_n,w_m)=4^gcd(n,m)−1>=3. It therefore does not preserve numerical gcd/lcm of source products, and does not turn arbitrary target values into H.

## Improve the physical cost by a literal antichain exchange

Let J_0={k,...,2k−1}. For each integer n in
    L={floor((2k−1)/3)+1,...,k−1}
replace the index 2n in J_0 by n. This keeps k indices. Each newly selected index n has no multiple in J_0 other than 2n, since 3n>2k−1; also n>k/2 for k>=2 whenever L is nonempty. Thus no newly selected indices divide each other, and no comparable pair remains between the new and retained groups. The resulting explicit antichain J_1 has total order exactly

    3k²+k − 2 sum_{n in L} n = (22/9)k²+O(k).

All its physical blocks come from the strong fans; concatenation is an ordinal sum because we need multiplicativity, not a strong final tournament. No integer factorization is needed to *construct* the bank: Zsigmondy's theorem is used only to prove its private-prime property.

For the opposite bound, a k-antichain with sorted entries n_1<...<n_k has n_i>=2i−1. Indeed all indices <=N split into ceil(N/2) doubling chains according to their odd part. At most one member can occupy each chain. Therefore any k-bank in this repunit family costs >=2k²+2k (k>=2, so n=1 is impossible). Thus the optimal order scale in the noncoprime, divisibility-reflecting fan model is exactly quadratic. Neither the constant 22/9 nor the asymptotic lower constant2 is claimed sharp.

## Exact controls

For k=2..500 check k distinct indices, membership replacement, every ordered pair of distinct indices incomparable by divisibility, and total order identity. The proof uses private prime orders and does not need to compute the huge values. A convenient small literal check: k=5, J_0={5,6,7,8,9}, replace 8 by4, obtaining J_1={4,5,6,7,9}; all incomparable, total order72 instead of80.

```js
let checks=0;
for(let k=2;k<=500;k++){
 let J=new Set(Array.from({length:k},(_,i)=>k+i)),sum=0;
 for(let n=Math.floor((2*k-1)/3)+1;n<k;n++){
   if(!J.delete(2*n))throw Error("missing replacement");
   J.add(n);sum+=n;
 }
 let A=[...J];if(A.length!==k)throw Error("size");
 for(let a of A)for(let b of A)if(a!==b){if(a%b===0)throw Error([a,b]);checks++}
 if(A.reduce((s,n)=>s+2*n+2,0)!==3*k*k+k-2*sum)throw Error("cost");
}
console.log(checks)
```

This recovers a meaningful analogue of the natural-number relation at a cheaper physical scale, but the coprime Fermat-bank advantage remains indispensable whenever numerical gcd/lcm and coprimality must also be reflected. The existence of further Fermat primes is not resolved.
