# Exact commuting cut rank under every Paley translation subgroup

In the [signed Clifford switching lift](https://github.com/eliottcassidy2000/each-problem/commit/c1df7a1bf5145c6f800bd224f691f4a7138ff585), let q=p^f≡3 mod 4 be the order of a Paley tournament. Fix **any** additive translation subgroup U of size u=p^r. Its largest invariant totally singular cut subspace has dimension
```
(q−u)/2 − [f−r odd]      if q≡3 mod 8;
(q−1)/2                 if q≡7 mod 8.
```
In particular at q=27, translation sizes 1,3,9,27 give ranks 12,12,8,0. Thus a single cyclic translation still permits the full ordinary rank; independent translation directions reduce it. This concerns signed commuting cut registers, not ordinary Hamilton counts.

## Decompose the actual even-shore carrier
For odd order a cut is its unique even vertex set, with polar dot product and quadratic form weight/2 mod 2. Write m=q/u. There are m regular U-orbits, the translation cosets. Over F2 each regular block splits into its trivial constant and augmentation modules because u is odd. Hence the even-shore space splits orthogonally into the even subspace of the m constant coordinates and m copies of the regular augmentation block. The quadratic form on the constant coordinates is again weight/2, since each active coordinate contributes u odd repetitions. Its Witt index is (m−1)/2 for m≡1,7 mod8 and (m−3)/2 for m≡3,5 mod8, by Re(1+i)^m. No nontrivial isotypic term can mix with this trivial block under an invariant projection.

If q≡3 mod8 then p≡3 mod8 and f is odd. The order of 2 in F_p* is even (the quadratic character of 2 is negative since p≡3 mod8, while p−1 has exactly one factor of 2), so inversion of a nontrivial character is in the same binary Frobenius orbit. Every nontrivial simple is thus self-dual, appears m times, and its isotypic block is nondegenerate because it pairs only with its own dual. A U-submodule of that block has dimension a multiple of the simple's dimension. An isotropic submodule can use at most (m−1)/2 copies since m is odd. This upper bound is attained simultaneously without any Hermitian normal-form assumption: pair m−1 actual cosets via arbitrary equivariant identifications, and put a diagonal copy of the whole augmentation module on each pair. Its even weight doubles, hence is divisible by four. Add an optimal trivial block; m is 3 mod8 exactly if f−r is odd. This gives the formula.

If q≡7 mod8 then p≡7 mod8, f is odd and the order of 2 is odd (it divides (p−1)/2), so nontrivial simple types pair with distinct duals. Take the whole isotypic block on one side of each pair. The polar form vanishes there, and the quadratic form restricts to an invariant linear functional, necessarily zero since these types have no trivial quotient. This attains half the total nontrivial dimension. The trivial block also has full Witt index because m is 1 or 7 mod8. That attains the ambient maximum.

On an invariant singular subspace the central sign extension is elementary abelian. An arbitrary linear section can be averaged in the binary vector spaces over the odd group U, making it equivariant without altering its projection. Thus these ranks lift to actual equivariant commuting signed involutions. No claim is made here for combining a translation subgroup with its nontranslation normalizer.
