# S311: exact odd-cycle packing Walsh coefficients via contracted path blocks

Source: [March 24 S311](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). It attributes bandlimiting of the odd-cycle independence polynomial at z=2 to a half-tile cutoff, then to complement cancellation. There is instead a precise coefficient formula for the *whole packing polynomial*, not just its evaluation.

For a tournament T let P_T(z)=Σ_{packs} z^{number of cycles}, over vertex-disjoint directed simple odd cycles of length ≥3, including the empty pack. This is the odd-cycle conflict graph independence polynomial. Its evaluation P_T(2)=H(T) is the tournament identity used in the archive. The following does not require that identity except when comparing to H.

Use a physical orientation sign for each unordered pair. An individual directed cycle of length ℓ has indicator 2^−ℓ times the product of (1±x_e) over its edges. Fix a Walsh support F. To contribute, every edge of F must belong to the chosen vertex-disjoint cycle pack. If F has degree≥3 anywhere it cannot contribute; an even cycle in F cannot lie inside a directed odd cycle, and a whole odd cycle component cancels with the reverse orientation (odd selected sign product). Hence surviving F must be an undirected linear forest.

Write k=|F| and c=#nontrivial path components. If some path component has odd length, reverse its traversal inside a contributing directed cycle completion while leaving the other contracted blocks in the same order. This is a sign-reversing involution because the chosen selected edges on this path reverse in sign; other selected edges, occupied vertices and number of directed cycles remain unchanged. If the path were the whole directed cycle minus its closing edge, its reversal would still be a distinct directed cycle (the original odd cycle forces its path length even, so this odd-length case cannot produce a problematic singleton). Thus such coefficients vanish.

## Exact coefficient formula for the even path forest

Assume all c nontrivial components have even edge lengths. Contract each to a named marked block of odd vertex size (at least three). The remaining u=n−k−c unmarked blocks are singleton vertices. Choose s of those u singleton blocks to include in the cycle pack. All marked blocks are necessarily included. On these c+s labeled blocks consider permutations π whose cycles have odd length, with fixed points allowed only on marked blocks. A fixed marked block means close that path by its endpoint-pair arc, giving a legitimate odd directed cycle. Every larger odd block cycle lifts to an odd directed cycle because each constituent block has odd vertex size; the only admissible singleton block cycles are the marked ones. Each marked path can be traversed in either of two ways.

Let Λ_{c,s}(z)=Σ_π z^cycles(π) over these allowed permutations. Then the coefficient of the physical Walsh monomial F in P_T(z) is exactly

sign(F)·2^(−k)·Σ_{s=0}^u binom(u,s)2^(−s) Λ_{c,s}(z).

Here sign(F) is the product of orientation signs along any arbitrarily chosen directions in its even path components, relative to the coordinate convention. Either direction has the same product. Proof: each lifted directed packing includes k+c+s original vertices, so its indicator expansion contributes factor 2^(−k−c−s). For each contracted permutation there are exactly 2^c lifts, one per chosen block reversal, including when a marked block is alone. Since directed cycles are already counted by permutations (cyclic rotation does not produce another permutation), there is no further factor for cycle origins. Multiply to get 2^(−k−s). All contributions of each fixed support have identical sign, and Λ has nonnegative integer coefficients. Thus there is no mysterious complement-based cancellation of surviving even path monomials for positive z.

An immediate finite generating expression for Λ is

Λ_{c,s}(z)=c!s! [a^c b^s] exp(z a + z Σ_{j≥3 odd}(a+b)^j/j).

Indeed a labeled odd cycle of length≥3 has exponential generating function (a+b)^j/j; marked singleton cycles contribute za and unmarked ones do not. This also shows explicitly that only the numbers of marked and optional singleton blocks matter, not the individual even lengths.

## Exact top degree of the entire polynomial

Put d=2 floor((n−1)/2). No surviving linear forest with all even lengths can have more than d edges. For n odd, a top support is one Hamilton path; closing that path gives exactly two directed cycles and coefficient ±z·2^(1−n). For n even, the two-component even path forest either has one isolated vertex (coefficient ±z·2^(2−n)) or two nontrivial paths (coefficient ±z²·2^(2−n)); the odd block cycles cannot combine two blocks into one since a two-block cycle would lift to an even cycle. These are precisely the top path-support types. For any z≠0 these top coefficients are nonzero.

On pinning the spine, the all-free top path from [S310](https://github.com/eliottcassidy2000/each-problem/commit/2654c3bf4315f3df3628ccc4875c2a97c85d95a5) still survives as no higher degree term exists. Thus for n≥4 and every nonzero real or complex z the exact pinned polynomial degree is d. At z=0 the polynomial is identically 1. Evaluating at z=2 recovers the exact Hamilton top coefficients. This is stronger than the archived bound at one particular evaluation; it follows from local path-block cancellation and not from interpreting the entire pinned chart as complemented.

## Scope

The coefficient law separates the odd-cycle pack generating polynomial from its one particular Hamilton value. It explains the true top support behind the archive's bandlimit. It is compatible with the [signed moment formulas](https://github.com/eliottcassidy2000/each-problem/commit/2341cad2b33e9b1594fd611f2d11aa734513db57) and [same-summary geometric obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c0acc145654d9624c92bc448b81b453499d67123), rather than a lossless class-encoding theorem. This is not a calculation of every lower-degree coefficient after pinning: such coefficients sum the relevant physical coefficients over fixed-spine subsets.

Independent proof review confirmed the coefficient formula, orientation multiplicities, singleton-loop rule and top-degree consequences.