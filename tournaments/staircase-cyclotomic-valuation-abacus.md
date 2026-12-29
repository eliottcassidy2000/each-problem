# Staircase root valuations and marked abacus runners

The [staircase root-valuation formula](https://github.com/eliottcassidy2000/each-problem/commit/6a26061dec5df33ce3b42f7b17371e81be53ee9b) is the shadow of a literal shape reduction. For any partition λ with tableau major-index polynomial F_λ, the q-hook formula and [the abacus hook correspondence](https://arxiv.org/pdf/1911.03135#page=9) give
     
    v_(Phi_d) F_λ = floor(|core_d(λ)|/d).
     
Indeed the number of hooks divisible by d is the total size of the d-quotient, which is (|λ|−|core_d(λ)|)/d. The q-factorial contributes floor(|λ|/d). In particular vanishing at a primitive dth root tests whether the core has size ≥d, not whether the core is nonempty.

Here is the full marked chart for a staircase δ_m. Use m beads at the beta positions 1,3,...,2m−1, and number the d runners by s=0,...,d−1. For even d no odd beta position can move up by d into a gap: the core is δ_m and every quotient is empty.

For odd d=2l+1, let c_s be the count of odd positions ≤2m−1 congruent to s. On nonempty runner s the levels are τ_s,τ_s+2,...,τ_s+2(c_s−1), with τ_s=0 for odd s and 1 for even s. The corresponding quotient partition is δ_(c_s−1+τ_s); empty runners stay empty. This gives every runner separately, which the root valuation cannot read.

Write m=ad+r and h=min(r,d−1−r). The packed abacus has a full initial prefix of length ad, then the residues of the first r odd numbers modulo d. For r≤l those residues are 1,3,...,2r−1. For r>l, they consist of an initial prefix of length 2(r−l), then that prefix length plus 1,3,...,2h−1. A full initial prefix contributes only zero rows to the corresponding partition. Thus the actual d-core is δ_h. For d=9 and m≡4 the core is δ_4, with 10 cells: the first odd cyclotomic zero comes from this residual shape, not from an odd-axis bulk term.

For example d=9, m=3 and m=5 have the same core δ_3 and every odd-d=9 root valuation agrees (zero). Their marked quotient charts differ: m=3 has all runners empty; m=5 has a single δ_1 on runner 0. This is not a replacement tableau involution or an interpretation of the binary pin reflection. It shows exactly what a marked hook decomposition retains after the scalar observer has forgotten it. Archive lenses: [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [Young staircase hook stripping](https://github.com/eliottcassidy2000/math/commit/83ad66be0d84e132a8e54696b25556fa5bc820a5), and [HYP-2198 signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md).
