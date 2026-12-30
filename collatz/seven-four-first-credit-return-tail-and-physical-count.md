# The 7/4 first-credit-return tail: exact rate, physical count, and the missing pointwise bridge

Sources: [archived 7/4 minimal credit and physical cylinder transfer](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md); [Principia campaign v2, pinned 3cb98a9](https://huggingface.co/datasets/principia-math/collatz-campaign/blob/3cb98a97e88251b7b290135ff993662ae8d0a11d/README.md). In the pinned community export, KilledGapTailCore.mass_eq_zero_of_summable_tail (KilledGapTailCore.lean:53) concludes x=0 from nonnegativity, summability of p and the explicit hypothesis x≤Σ p(n+N) for every N. It does not supply that majorization for an individual Collatz seed. FluxNamedLimit.nonReach_density_le_tail (FluxNamedLimit.lean:179) instead bounds the limiting density given verified initial convergence below X. These are examples of checked scopes in the data, not an identification of the announcement's exact declaration or a fresh kernel run.

## A weaker sufficient checkpoint

For positive odd u, let k_i be the accelerating halving exponents, K_j their sum and D_j=7j−4K_j. The first j≥1 for which D_j≤0 guarantees that some iterate through j has gone below u, for u>1. Indeed if all previous odd iterates are at least u, then T^j u/u ≤ (3+1/u)^j 2^(−K_j) <1, since (10/3)^4<2^7. Thus one return to nonpositive credit debt is enough for induction; a uniform maximum debt bound is not needed at that first stop. Universal finite return for u>1 is equivalent to Collatz: the forward direction is strong induction; the reverse follows since after reaching 1 all k_i=2.

## Sharp exponential rate of the unreturned certificate

Let A_j be the event D_i>0 at every 1≤i≤j. For Haar odd 2-adics a finite k-word has mass 2^(−K_j) and exactly one odd start cylinder modulo 2^(K_j+1). Put γ=7/4, b_j=ceil(γj)−1, and

    β = 2^(γ log₂ γ − (γ−1) log₂(γ−1) − γ) = 0.9822411969…

There are binom(b−1,j−1) positive k-compositions of total b. Thus A_j has mass at most Σ_{b=j}^{b_j} binom(b−1,j−1)2^(−b). The reverse successive term ratio is 2(b−j)/(b−1), asymptotically bounded by any fixed number between 6/7 and 1 throughout the sum. Stirling at b=b_j gives upper O(β^j/√j).

For a lower bound use just b=b_j. The total increment is positive. In each cyclic rotation class of its increments there is a word with all partial sums strictly positive: start immediately after the **last** global minimum among the partial sums before the end. The wrapped part is positive because the total is positive. Each rotation class has at most j words; all words here have the same mass. Thus the Haar mass of A_j is Ω(β^j/j^(3/2)), proving the exact exponential rate β without pretending to compute the polynomial prefactor.

## Transfer with literal seeds and a hard height horizon

The marked words in A_j give disjoint cylinders of modulus at most 2^(b_j+1). If X≥2^(b_j+2), each contains, in [1,X], between half and twice the expected number of its odd starts (with harmless endpoint changes). Therefore the physical count has bounds of order X β^j between the same two polynomial prefactors. In particular taking j=floor((4/7)log₂(X/4)) certifies descent by this checkpoint for all but O(X^(1−η)/√log X) odd starts up to X, where η=−(4/7)log₂β≈0.01477186. Here the exceptional set is relative to the **7/4 checkpoint**, not a count of nonconvergent starting values. The restriction on X and j cannot be dropped from this counting transfer.

Even the exact exponential rate does not settle universal return. The nested unreturned cylinders include k_i=1 forever, a null 2-adic path at −1, whose first j-step cylinder has least positive representative 2^(j+1)−1. Thus a vanishing cylinder budget alone is compatible with a surviving path; extracting a statement about a named positive integer needs the arithmetic-height cut or a pointwise comparison charging that integer a nonvanishing amount until it is discharged. This states the missing hypothesis, not a substitute proof.
