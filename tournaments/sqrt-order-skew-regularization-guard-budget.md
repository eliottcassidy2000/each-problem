# The square-root guard budget for switched skew tournaments

For an even tournament skew matrix S of order n, put g(S)=min_d ||S d||∞ over sign vectors d. This is the minimum possible largest absolute row sum after a diagonal sign conjugation: D S D has row-sum vector D S d for D=diag(d). Conjugation leaves all singular values unchanged.

The worst-case order of g is square root, in the sense of a universal upper bound and a matching infinite subsequence of lower bounds. The [bounded-entry matrix form of Spencer's discrepancy theorem](https://doi.org/10.1090/S0002-9947-1985-0784009-0) gives g(S)≤6√n. The matrix form directly handles the ±1 entries.

The matching obstruction is literal. Start S₂=[[0,1],[−1,0]], and if S_m²=−(m−1)I, use
```
S_(2m) = [[S_m, S_m+I], [S_m−I, −S_m]].
```
The two external blocks are negative transposes and their diagonal entries are ±1, so the result is a tournament skew. Squaring gives two copies of 2S_m²−I on the diagonal, with off-diagonal blocks zero. Hence at every order n=2^j we have S_n^T S_n=(n−1)I. For every sign vector d, ||S_n d||²₂=n(n−1), forcing g(S_n)≥√(n−1). This doesn't use any existence theorem for conference matrices.

## Consequence and its exact scope

For a construction that doubles the input sites, repeats each old row-sum debt on the two copies, and cancels it using guard contacts, the number of guard sites must be at least the maximum absolute row sum. Thus a two-copy extension whose guard count equals that maximum attains 2n+O(√n) after switching, and its additive order cannot be improved uniformly *within this mechanism*. The conference family already has perfectly flat singular spectrum, so it does not obstruct an o(√n) guard count on the subclass with an exponentially small mode. It also does not bound other regularization constructions.

Archive bridges: [Cayley reflection](https://github.com/eliottcassidy2000/math/commit/6ca7e9471dcdc1373620fd8c68ef0ab81ebcb539) distinguishes changing score read from changing singular data; [self-dual skew towers](https://github.com/eliottcassidy2000/math/commit/369f18ab81c70a03660130593c6c432d2a08562e) suggest the paired block organization; [one-apex audit](https://github.com/eliottcassidy2000/math/commit/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac) keeps the physical single-guard budget explicit. The [four-site contact](https://github.com/eliottcassidy2000/each-problem/commit/e05b673cdd2d0403877de7ae991f50381a42d76d) avoids this debt by spending four sites per input rather than requiring a balanced sign switch.
