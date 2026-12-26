# Erdős #142: a span-free upper bound on an outer release bank

This extends the [named blocker graph](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) and [two-exterior repair](https://github.com/eliottcassidy2000/each-problem/commit/f2370f4b15eb24582a8ceab16715b72cc2c02537) by an inequality applying simultaneously to **all** released candidates, for any fixed deleted owner set. Both signed means and the fixed-length asymptotic remain open.

Let A⊂[0,N) be 3-AP-free, D⊂A with |D|=k, H≥1 an integer and Δ=r₃(N+H)−|A|. Define R to consist of the individually insertable sites a for A\D in the outer half [N+ceil(H/2),N+H). Then for s=|R|,
```
r₃(s) ≤ (16/3)(k+Δ).
```
The right side has no H except the actual extremal deficit Δ. In particular on a plateau, any k-site deletion can individually free at most k exp(O(sqrt(log(2+k)))) sites in the outer half, no matter how far the plateau extends. More generally replace k by k+Δ. When k+Δ=0 the bank is empty.

## Why the old set cannot conflict with two outer insertions

If N+ceil(H/2)≤a<b<N+H, then 2a−b≥N+1. Thus the only possible endpoint in the old interval for an AP containing both a and b does not lie there. (Old points are all smaller, so they cannot be the middle or right endpoint.) Since each r∈R is already safe individually against retained old points, every 3-AP-free subset B⊂R can be inserted simultaneously. It follows that its maximum possible size α(R) satisfies α(R)≤k+Δ. The improvement comes from relating α(R) to |R| rather than the physical window length.

## Exact cardinality transfer for any finite integer set

For s≥1 let q be the largest odd integer ≤s. Choose a cyclic 3-AP-free palette C⊂Z/q of size at least r₃((q+1)/2), by putting an interval maximizer on [0,(q−1)/2]; the absolute endpoint deficit |u+w−2v| there is at most q−1, so no wrap creates any progression. Around each palette point c/q on R/Z put the open arc of half-width 1/(4q).

Choose a,b independently Haar uniform on R/Z. Mark an integer x∈R if ax+b belongs to a palette arc, and keep just one representative per occupied arc. For distinct x,y, (ax+b,ay+b) is Haar uniform on the two-torus because the integer matrix has nonzero determinant and defines a surjective torus map. The expected marks are s|C|/(2q); the expected number of unordered pairs in the same arc is binom(s,2)|C|/(4q²). Keeping one per class loses no more than the collision-pair count. Thus some realization keeps at least
```
|C| · [s/(2q)−s(s−1)/(8q²)].
```
This is at least 3|C|/8, both for q=s odd and q=s−1 when s is even. A progression among kept integers forces its three labels c₀,c₁,c₂ to obey c₀+c₂−2c₁≡0 mod q: the sum of centered arc errors has absolute value strictly less than 1/q. Its labels are distinct since we kept one per arc. This contradicts the cyclic palette. Therefore α(R)≥(3/8)r₃((q+1)/2)≥(3/16)r₃(s), where the last inequality is the two-piece interval partition bound. This argument applies to arbitrary widely separated integer inputs; it makes no assumption of randomness on A. The growth corollary uses the usual Behrend lower bound for r₃; the displayed exact inequality does not require any asymptotic input.

## Extra geometry and limits

The argument extends to any candidate bank on one side for which 2·min(R)−max(R)≥N, and to its reflected form on the left. It is a uniform **upper** bound on the size of a release bank for a specified owner deletion; it does not say there is an owner deletion with a profitable bank. It therefore cannot prove the signed means by itself. The next useful step is either a smaller number of slots charged for actual maximizers, or a lower bound for cheap covers on a positive fraction of named seams, where this span-free cap can control repeat ownership.

Three old lenses:
- [Fat holes and thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9): the positive width of the palette cells must be genuine, while the buffer prevents a wrap at the target.
- [Three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa): the two-coordinate projection preserves a precise relation, but here exact AP preservation requires the extra open-cell margin.
- [Signed Hamilton motif elimination](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4): coincident names carry a separate correction. The collision-pair term here is explicitly paid rather than assuming distinct original sites stay distinct in the compressed read.
