# Closed all-length single-cycle Walsh coefficients

Source: [Opus S35c8 / THM-081](https://github.com/eliottcassidy2000/math/blob/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac/01-canon/theorems/THM-081-walsh-cycle-formula.md).

Use edge signs as in THM-081, count each directed k-cycle modulo cyclic rotation (not reversal), k>=3. Let S be a nonempty selected edge set with e edges. If S is a linear forest with c nontrivial paths, let m=n-e-c. Then

    hat c_k[S] = epsilon 2^(c-k) binom(m,k-e-c) (k-e-1)!

if every path length is even and e+c<=k<=n; otherwise zero. A binomial outside range is zero. Epsilon is the product of traversal signs of the paths, independent of reversing any even path.

Proof: the k-cycle must include all e+c vertices of S, and k-e-c extras can be chosen from m. Contract each path to one block, leaving k-e blocks. There are (k-e-1)! cyclic arrangements, even in the one-block case (close the single path with its unused closing edge). Orient each path in either direction. The sum of traversal signs is zero if any path has odd length and otherwise is epsilon 2^c. THM-081 weights each arrangement by 2^-k. A full simple cycle support is the only other possible nonempty support: it contributes just its two orientations when k=e, giving epsilon 2^(1-k) for even k and zero for odd k. Any other edge set cannot be contained in one cycle. The empty support is binom(n,k)(k-1)!/2^k.

This gives exact lengths, not just a signed count of possible cycles. In particular the parity cancellation is individual to each contracted path; even total edge parity is not sufficient. The formula can be applied to even k as well, with the special even closed support retained. Compare the named-pair versus trace distinction in the recent degree-two DRT observer.