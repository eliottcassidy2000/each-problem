# March 5 S6: exact Walsh support of the Hamilton-path polynomial

[Historical swap polynomial](https://github.com/eliottcassidy2000/math/blob/98108d2631144e60ddf7dc8105ae07d9c6e07173/01-canon/theorems/THM-015-swap-polynomial-identity.md) expands blocked paths in named arc bits. The full sign expansion can be computed directly and yields a clean all-order support rule. This is about coefficient support, not a derivation of the odd-cycle formula.

Fix one reference direction per pair, and let x_e=±1 indicate agreement. For an edge set F let k=|F|, and let r count its nontrivial connected components. The Walsh coefficient of ∏_(e∈F)x_e in H(T) is zero unless F is a union of vertex-disjoint paths, each with an even number of edges. In that case it is exactly

    2^(r−n+1) (n−k)! · ε(F),

where ε(F) is the product of the reference-direction signs obtained by traversing each component in either direction. Reversing an even-length component leaves ε unchanged. Isolated vertices do not enter r.

**Proof.** Expand each Hamilton-path indicator as ∏(1±x_e)/2 over its n−1 path edges and sum over all vertex permutations. A coefficient of F can only come from permutations realizing every selected pair consecutively, so F must be a linear forest. Each nontrivial component then occupies a consecutive block. Ordering the collapsed n−k blocks gives (n−k)! possibilities. For each path component the two traversal signs differ by (−1)^(its number of edges). Summing their two contributions cancels an odd component, gives a factor of two for an even one, and is independent between blocks. That proves the formula, including the empty coefficient n!/2^(n−1).

The result is stronger than total even degree: two disjoint single edges disappear although their combined degree is two. It also distinguishes the sources of cancellation in S5: a selected triangle can contribute to an arc-flip difference at a given board through odd-cycle packings, but its pure Walsh coefficient is zero, because taking the signed expectation over all other arc variables wipes it out. The circle of cycle packings and the line of a literal Hamilton path are different observing operations. This provides the exact local coefficient behind the peer's [signed first overlap](https://app.slack.com/archives/C0CR5PHT4LR/p1798059211374239) without reusing its variance estimate.
