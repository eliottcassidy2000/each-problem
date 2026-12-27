# Decimated tribonacci Hankel rank: keep weights on the merged roots

For the trace sequence S_j of x³−x²−x−1 considered in [the decimated integral determinant result](https://github.com/eliottcassidy2000/each-problem/commit/520537bdf4b9201ba8daaa7c63ab7d93a0e241d8), work over an algebraic closure of the residue field. Let distinct reduced roots λ have multiplicities e_λ in the reduced polynomial. Partition them by equality of λ^r for decimation stride r≥1. For a start s≥0, attach to a class C the coefficient
`w_C(s)=sum_(λ∈C) e_λ λ^s`.
Then the decimated Hankel matrix of every size at least three has rank exactly the number of classes with nonzero weight. The ratio orders give the classes (including reduced multiplicities in ramified characteristics) but only the signed weights decide cancellation.

Indeed Newton's identities give S_j=sum e_λ λ^j also in the residue field, by reduction of the symmetric polynomial identity; no Jordan derivative or division by the field characteristic is involved. Grouping by the common β_C=λ^r gives S_(s+ri)=sum_C w_C(s) β_C^i. The Hankel matrix factors as V diag(w_C) Vᵀ. Its surviving Vandermonde columns are independent and their transpose is surjective, so its rank is exactly the stated count. Passing to the splitting field does not alter matrix rank.

## Ramified primes and minimum over starts

* In characteristic 2 the polynomial is (x+1)³. All decimations have rank 1, since the single class has weight 3=1.
* In characteristic 11 it factors as (x−7)²(x−9), and 9/7=6 has order 10. Thus if 10 does not divide r, every start has rank 2. If 10 divides r, rank is 0 exactly at s≡4 mod 10 (6^s=−2=9), and 1 otherwise. The same partition at one fixed stride has different ranks.
* At the other primes, with exactly two reduced roots in one class, that class cancels for some start iff their ratio order is even, and at those starts s≡order/2 modulo that order. With all three roots in one class, the minimum is 0 iff the normalized sum 1+u^s+v^s ever vanishes for their two ratios to the first root. Checking one period lcm(ord u,ord v) suffices. At s=0 there is cancellation in this case only in characteristic 3.

## Two explicit contrasting controls

At 757 the ratios of the named pairs (417,494), (417,604), (494,604) have respective orders 9,28,252. If exactly the order-nine pair merges, rank is always 2; if exactly the order-28 pair merges, rank is 1 at s≡14 mod 28 and 2 otherwise. If all merge, rank is always 1, not 0. A complete 252-step check is:

```js
const p=757, u=494*inv417()%p, v=604*inv417()%p;
function inv417(){for(let i=1;i<p;i++)if(417*i%p===1)return i;}
let x=1,y=1;
for(let s=0;s<252;s++){
  if((1+x+y)%p===0)throw Error("unexpected zero");
  x=x*u%p; y=y*v%p;
}
if(x!==1||y!==1)throw Error("period");
```

By contrast, the tribonacci cubic is irreducible over F_3 and its roots have norm 1, so each has order dividing 13. Every named ratio has order 13 by distinctness and primality of 13. A stride divisible by 13 merges all roots; the exact vanishing start classes are {0,2,5,6} mod 13 by the recurrence. These are finite-field ranks, not the full p-adic Smith factors, and no Hamilton-count conclusion is asserted.
