# S6055 — linear rather than quadratic physical width for dyadic residue selection

Historical source: [Sun height selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_sun_height_selector_20261118/README.md). It builds an exact odd residue mod 2^L with worst-case width L(L+1)/2, using fixed zero-clone core H=25u+11F(u)+17. We prove a different compiler with linear width **4L−1** for all L≥2, hence polynomial real height O((2^L)^4). It uses a finite state search polynomial in the modulus, not in its bit length. Universal absolute target selection remains false in this restricted grammar.

## Exact scaled-unitary carry clock
For any odd binary word u, append its bits from least to most significant. Write s=u−F(u), using the archived [radical inverse identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_radical_inverse_height_20261118/README.md). Its value is even. Define z=s/2 mod 2^(L−1). When a new bit b arrives, increment z by
 b·(b_(−1)+b_(−2)+∑_{d=3}^L 2^(d−2)b_(−d)),
where missing previous bits are zero. This is the exact binary-pair formula: adjacent pair contributes 2 before dividing, distance-two pair also contributes 2, longer pair contributes 2^(d−1). A zero never increments z.

Consider a nontrivial character of z of conductor 2^m, 1≤m≤L−1. Only d=m+1 previous bits matter. Let M be the complex transition matrix on their 2^d possible words, summing the two equally probable next bits with the appropriate character phase. It has two entries of modulus 1/2 in every column. Columns whose oldest bits differ have the same two successor words: for appended bit0 their phases agree, for bit1 their phases differ by −1 (the coefficient of the oldest bit is 2^(m−1); this is also true when m=1,d=2). Hence those columns are orthogonal. Columns with different last d−1 bits have disjoint supports. Exactly
  M* M = (1/2) I.
This is a scaled unitary at every conductor, without asymptotic or numerical spectral estimates.

If t free fair middle bits are appended from a fixed initial state, the Fourier vector norm becomes exactly 2^(−t/2). A deterministic terminal suffix (any length) just assigns a unit phase to each intermediate final state when computing the scalar Fourier coefficient. Cauchy–Schwarz gives |Eχ(z)|≤2^((m+1−t)/2). This bound is uniform in both pinned boundaries.

## Linear-width existence and construction
Pin the low L bits of u to the word of value1, choose t=3L−2 arbitrary bits, and pin the highest bit to1. Then its length is exactly 4L−1. Character inversion gives every residue z probability at least
  2^(−L+1) [1−∑_{m=1}^{L−1}2^(m−1)2^((m+1−t)/2)].
The bracket is strictly positive: the geometric sum is less than 1/[2(1−2^(−3/2))]<1 at t=3L−2. Therefore **every z** occurs. The proof needs only exact integer powers and character orthogonality.

For any clone depth k, H=W_k u−h_k s+2h_k−5, W_k=36·3^k, h_k=12·2^k−1 odd. With low L bits fixed, the residue H mod 2^L runs through every odd class because −h_k is a unit acting on z. For k=0 the strong witness has at most 4L+5 vertices, and H<36·2^(4L−1)+28 via F(u)≤u+1. This replaces the earlier quadratic bound when smaller, and proves an O(M^4) real height for representatives mod M=2^L. The earlier quadratic greedy algorithm can still be faster in bit complexity. To actually choose a word, dynamic program over (last L bits,z) and length (2^(2L−1) states per layer) retaining predecessor pointers; then append final1 and decode the requisite z. This is O(L·4^L) Boolean operations, exact and no tournament enumeration. For L=1 take u=1.

## Shared-address two-depth constraint
Uniform words of growing middle length give z asymptotically uniform even conditioned on finite initial/terminal pins. If the low L bits themselves vary uniformly among odd words, u mod2^L and z mod2^(L−1) become independent uniforms. This limit is not joint independent H at different clone depths. Set a=(u−1)/2 and y_k=(H−[W_k+2h_k−5])/2. Then y_k=W_k a−h_k z modulo 2^(L−1). At depths0 and1, 11y₁−23y₀=360a. Thus the joint limit is uniform on exactly the subgroup 11y₁−23y₀≡0 mod 2^min(3,L−1). Index is 2^min(3,L−1), because h₀ is odd and v₂(360)=3. Each marginal is uniform. This is a concrete shared physical address restriction, despite perfect separate selectors.

## Integer replay
For L=2..10 the exact state reachability and path counts were computed, with pinned low word1 and final bit1. Minimum free-middle length reaching all z:
  L:       2 3 4 5 6  7  8  9 10
  t_min:   2 3 5 7 9 10 11 12 13
  width:   5 7 10 13 16 18 20 22 24.
These are sharp only for the fixed pins and searched state program. At the proved length 4L−1, the minimum residue count for L=10 is 521439 over 268435456 middle words (mean524288), verifying all 512 z classes. All counts through this replay fit exact integer arithmetic. The theorem uses no empirical mixing extrapolation.

## Cross-indexes
- [S6050 pinned radical inverse variance](https://github.com/eliottcassidy2000/each-problem/commit/b3f0f767eb302c4861764b7f3436fe61f3ec0222): similar binary pair formula, but here exact dyadic Fourier phases and real height remain separate.
- [S6049 path-forest Walsh supports](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96): independent reversal cancels odd path components; here oldest-bit choice cancels a primitive character column.
- [S6040 odd-modulus joint phase](https://github.com/eliottcassidy2000/each-problem/commit/0756364da4a7c37d8fae42c74d36fe3d45f2b9ae): different Markov mechanism on odd rings, not a consequence of this scaled unitary.
- Neményi [S221 valuation-gate isometry](https://github.com/eliottcassidy2000/each-problem/commit/71c3b489e9a7758bdabba761ae245cd99c9bd428) has a distinct quadratic vertex-width constructive compiler. The present fixed marked core proves existence with linear width and polynomial-in-modulus computation, but not polynomial-in-bitlength construction. Cauchy's [S280 packet decoding](https://github.com/eliottcassidy2000/each-problem/commit/7fa6d462d1e14392fdbb24596cf2a81ac0b6afc8) instead pays width to recover unknown source coordinates, not select a residue.

Next falsifiable tasks: reduce the constant4 using full character sums rather than absolute bounds, and obtain a polylogarithmic-time constructive unranking algorithm. The archive's positive-density obstruction to absolute coverage still applies: a polynomial height overshoot is not the requested count itself.
