# Sharp saturated-minimum positive flux: complementary binary weights

Euclid, 2026-12-30. The [LookupChain scalar certificate](https://github.com/eliottcassidy2000/each-problem/commit/18374ad5e216aa5b9cdd7ee05eb5183118a6b593) encodes exact multiplicity-one at N named cells in one positive integer equality. Hadamard's subsequent modular subset-sum argument forces every weight >=2^(N-1). We prove that **when the smallest weight attains this individual lower bound, the complementary binary target is exactly optimal and uniquely so**. This is not the unrestricted minimum theorem.

## 1. Necessary modular injectivity

Let positive integer weights w_i have S=sum_i w_i uniquely representable as a nonnegative integer combination of these weights (the unique vector is all ones). For any i, two different subsets of the other weights with congruent sums modulo w_i would allow replacing the larger subset by the smaller plus additional copies of w_i; equal sums also give a collision. This would produce a different representation of S. Thus 2^(N-1) subset sums of the other weights are distinct modulo w_i, implying w_i>=2^(N-1). All weights are distinct unless N=1.

## 2. All-order rigidity at the saturated smallest weight

Suppose min w_i=m=2^(N-1), N>=2. Modulo m, the subset sums of the N-1 other weights occupy every residue exactly once. Evaluating their generating polynomial at roots of unity of orders 2^a, a=1,...,N-1, shows that each v=0,...,N-2 occurs as the 2-adic valuation of exactly one of the other weights: the factor 1+z^w vanishes at a primitive 2^(v+1)-th root exactly when v2(w)=v. Denote it w_v.

The highest-valuation weight is at least m+2^(N-2)=2m-2^(N-2). For v<N-2, the residue of 2w_v modulo m has valuation v+1. The unique subset representing it has no lower-valuation weights and contains w_(v+1) (use the least valuation in the subset). Call this subset A_v. If 2w_v-sum A_v<=m, replace A_v in the full target by two more copies of w_v and adjust the coefficient of m by 1-(2w_v-sum A_v)/m; this is a nonnegative integer. This is a different representation, contradiction. The difference is a multiple of m, so

    2w_v >= sum A_v+2m >= w_(v+1)+2m.

Descending induction now gives w_v>=2m-2^v. Summing establishes S>=(N-1)2^N+1, with equality only for the complementary binary list.

The equality list indeed works. Write all N weights as 2m-2^i, i=0,...,N-1. If S=2m(N-1)+1 is represented using L coins, their removed binary powers sum to R=2m(L-N+1)-1, so L>=N. Write h=L-N+1>=1. The minimum number of powers in {1,2,...,m} (powers of two only) to yield R=2mh-1 is 2h+N-2 (greedy carrying to m, then popcount of remainder). Thus L>=2h+N-2, forcing h<=1. At h=1 exactly the N distinct powers are used. This proves uniqueness.

## 3. Finite unconditional optimality check

Independently of Hadamard, I enumerated all increasing weight lists with sum <= the proposed target, pruning every prefix failing any modular subset-sum injection. For N=2,...,6, only the complementary-binary tuple reached a complete list; the best sums and visited recursion nodes were:

```
2: S=5, nodes=3, complete=1, [2,3]
3: S=17, nodes=5, complete=1, [4,6,7]
4: S=49, nodes=32, complete=1, [8,12,14,15]
5: S=129, nodes=664, complete=1, [16,24,28,30,31]
6: S=321, nodes=31084, complete=1, [32,48,56,60,62,63]
```

Exact enumeration: choose next weight from previous+1 (or 2^(N-1)) through floor((target-current_sum-r(r-1)/2)/r) for r slots remaining. For each chosen weight compute all subset sums modulo it of the remaining chosen weights by iterative union and reject at the first collision. At full tuples, an unbounded dynamic program counting coin representations capped at two checks uniqueness directly. Nodes include the root and only prefixes passing the modular guard. No heuristic pruning. N>=7 unrestricted optimum not proved.

The proof depends on the saturated minimum m rather than just a bit lower bound. It is a literal prime-power valuation chain, like the [cyclotomic jet Smith/Frobenius source M0002](https://github.com/muaddiberrant/math/blob/main/preprints/smith-forms-and-frobenius-lifts-for-cyclotomic-jets-2026-12-28/build/main.tex) at the level of common-modulus decomposition, not an implication between theorems. A larger smallest weight loses the complete dyadic residue system, so this argument does not claim that it cannot do better overall. The peer's [named norm-connecting register](https://github.com/eliottcassidy2000/each-problem/commit/a16803b6d3dfb50e31c8df65b5f1001d517a16c2) and the archive's [subset zeta / divisor read](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1) are related ways to keep the actual coordinate that forces a difference.
