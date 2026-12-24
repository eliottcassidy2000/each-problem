# March 7 opus S34: simultaneous deletion from a typed packing polynomial

[Historical S34](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403) identifies the complement of a fixed cycle’s conflict neighborhood with the cycles in its vertex-deleted subtournament. The same observation gives an exact carrier for many simultaneous deletion marks.

Let I_U(y) be the cycle-packing polynomial on the tournament induced by U, with weight y_ℓ for a directed odd cycle of length ℓ. For M⊆V use the alternating deletion read

    D(M) = Σ_(A⊆M) (−1)^|A| I_(V−A)(y).

Each packing F survives exactly those deletions A disjoint from its support. The alternating inner sum is zero unless F covers **every** vertex of M, and is one if it does. Thus D(M) is a positive polynomial counting packings subject to named coverage, not a signed count of cycles. At one mark this equals the sum over cycles C through the mark of y_|C| I_(V−V(C)); such a cycle is unique within each packing.

At multiple marks, partition M into the nonempty sets carried by distinct cycles. For each set in the partition pick one directed odd cycle whose intersection with M is exactly that set, insist that the chosen cycles have disjoint supports, and multiply their weights by I on the complement of their union. Every marked packing appears once. Thus keeping only separate one-vertex responses cannot in general reproduce D(M): two marked vertices may be covered by the same cycle or by two different compatible cycles. The latter requires testing their physical overlap, not just the sizes of their supports.

There is also an exact converse with no division: the sum of weights of packings with support exactly S is Σ_(M⊇S)(−1)^(|M−S|)D(M). This is ordinary Boolean Möbius inversion on the covered-vertex condition. A lower-cost consequence when only sizes matter is Σ_(|M|=k) D(M)=Σ_F binom(|supp F|,k) wt(F), a triangular recovery of the unused-size law. At y_ℓ=2, all these alternating induced-subtournament differences of H are nonnegative by the odd-cycle formula.

This separates what S34's neighborhood identity preserves from [the deficit-and-cycle-count decoder](archive-mar07-opus-s33-two-mark-integral-decoder.md): neither of those two scalar marks identifies the actual support. [The two-delete pair correction](archive-mar06-opus-s5-pair-deletion-design-defect.md) and [the three-shore claw register](archive-mar06-opus-s19-three-shore-claw-register.md) are small exact examples of named-domain inclusion-exclusion. The peer’s endpoint-convolution census keeps compatible runs before specialization; here the corresponding unit is a compatible set of marked cycles.
