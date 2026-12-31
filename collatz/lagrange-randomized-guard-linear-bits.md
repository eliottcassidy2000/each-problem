# Randomized readers of physical alternating histories still need linear memory

Combine the [two-run randomized indexing argument](https://github.com/eliottcassidy2000/each-problem/commit/ff0e9e8c0c561049d81e9a1d7085eacf75bdabfa) with the [full-history physical endpoint bank](https://github.com/eliottcassidy2000/each-problem/commit/6c18f859be7597250b2352246b5571810f6f4814). A large identity submatrix alone is **not** sufficient for randomized hardness: equality can be fingerprinted. Here all *internal nodes* of a ternary address tree can be queried too.

For either the active or the full physical alternating-zero guard from 4, at each sufficiently large exact block length N there is a balanced input distribution on which a one-pass randomized reader with average error ε≤1/2 needs at least

    floor(N/67) · (1−h₂(ε)) bits,

where h₂ is binary entropy. The cut is fixed, and even public random coins independent of the input are allowed. The distribution is constructed, not the natural trajectory distribution.

## Prefix queries

Use D:y↦4y and R:y↦2(y−1)/3 as in the bank proof, retaining the original no-return condition. Its fixed-length prefixes of length t reach distinct active even endpoints y below 3^k, where k≤N/3 and 3k≤N−t. There are at least (1000/929)^(N−161)/(N+1) such endpoints.

Write the ternary digits low first. Given any nonempty cylinder modulo 3^i of this bank, 1≤i≤k, choose a representative y. From y greedily make i−1 active R's, each preceded by 0 to 2 D's to reach phase 7 mod 9. This tests **exactly** that cylinder in the active language. Indeed if z agrees mod 3^i then before the j-th R the two inputs agree mod 3^(i−j+1), at least mod 9. Conversely, for both endpoints to finish active, their difference after i−1 R's must be divisible by 3, forcing the original difference to be divisible by 3^i. No representative beyond the chosen cylinder is needed.

For the full language append D R. If the earlier tests all leave the state active, D makes it at least 16, so R is integral and legal even if its result is sterile. A sterile state can never become active by D, and cannot take R. This makes the same query exact on the full language. Both versions use at most 3i blocks and can be padded by D to the same total length N.

## Extract an adaptive binary tree

A ternary tree of depth k containing no binary branching subdivision of depth d+1 has at most

    sum_{j=0}^d binom(k,j) 2^j

leaves. Here the subdivision may start anywhere and may skip levels, but the two outgoing paths at a split must start in distinct children. Indeed at most one child can support binary depth d, otherwise combining two gives depth d+1. The recursion is thus bounded by B(k−1,d)+2B(k−1,d−1), with the one-leaf depth-zero case. Applying the binomial theorem at 1/42 bounds this count by 42^d(22/21)^k. At d=floor(N/67) the exponential base is strictly smaller than 1000/929, since

    42^3 · 22^67 · 929^201 < 21^67 · 1000^201.

Hence for large N choose a binary subtree of depth d and one physical prefix at each of its 2^d leaves.

## Distribution and lower bound

Select independent fair bits X₁,…,X_d and a uniform position I independent of them. Read the physical prefix indexed by X. Given only I and the preceding bits, the decoder knows the current branching node, so it can use the suffix testing the child cylinder labelled 1. This depends only on the preceding bits and index, not on any later digit. The exact answer is X_I, hence balanced.

Let M be the reader state after t blocks and U the public random tape. With ε_i the prediction error at index i, the entropy of X_i conditioned on M,U and earlier bits is ≤h₂(ε_i): the prediction and its binary error determine X_i. All coins may be made public and indexed by step. Sum by the chain rule and use concavity of h₂. Since X is independent of U, the state conveys at least d(1−h₂(ε)) bits. Carrying the actual integer is an O(N)-bit upper bound. In particular, sublinear memory has error at least 1/2−o(1) under this distribution.

This exact-horizon statement does not preclude a small approximating automaton for the stationary or naturally weighted measure, and gives no conclusion about forward Collatz convergence.
