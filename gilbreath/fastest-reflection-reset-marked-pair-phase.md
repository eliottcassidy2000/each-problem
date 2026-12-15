# Fastest reset to a named pair and parity phase

[Minimum-displacement marked windows](https://github.com/eliottcassidy2000/each-problem/blob/66f91f958abce7fa4f3d2480c53e3d9c2bc134a0/gilbreath/reflection-register-marked-window-minimum-displacement.md) price which pair survives. [The exact movement distribution](https://github.com/eliottcassidy2000/each-problem/blob/b240f67e13dcc53d490de9f71044f4fa39341e00/gilbreath/fastest-reflection-reset-exact-movement-distribution.md) describes the shortest words without a marked pair. Together they yield an exact *length* cost for specifying the pair and phase.

For A≥1, let k=ceil(log₂ A), D=2^k−A. Choose a target pair [e,e+1] with 0≤e<A, and specify p in {0,1}, the parity of the original address to which even indices map. Set s=0 if e=0 and s=e+1 otherwise. The shortest length is
    k + [e>0] + [D=0 and p differs from (A−1+s) mod 2].
Without the phase specification the last indicator drops out.

Proof. At least k strict shrinks are necessary. Every strict shrink starts its image at 0. For e>0 a further fold is therefore needed. At length k+[e>0] the width-reducing prefix has exactly k strictly shrinking folds and finishes at [0,1]. For e>0 the final fold must be center e+1, the unique fold taking [0,1] to [e,e+1]. In chronological order this fold is prepended. On parity every address fold adds its center. The possible prefix sums are A−1+E for every E=0,…,D by the exact movement distribution, so both phases are available iff D>0. At D=0 the unique prefix has sum A−1. To reverse its phase with one more fold, insert the center 1 immediately after the prefix (before the relocation in address order). It leaves [0,1] in place and swaps the two addresses. This matches the length lower bound.

**How many at the unphased minimum?** Let b be the binary partition function and f(D)=Σ_(n=0)^D b(n). The phase p gets Σ b(D−E) over the E with A−1+s+E congruent to p. Since b(2n)=b(2n+1) (remove or add one part of size 1), if D is odd these two banks have exactly f(D)/2 words each. If D is even the phase of A−1+s has b(D) more words than its opposite. For A=13 and target {6,7}, length is five for either phase, with three words per phase. For A=16 the same pair needs five for the natural phase and six for the opposite.

The finite interval-and-parity BFS independently checked 2,352 target/phase pairs for A≤48. This is an unrestricted chosen-driver model, not a claim about reset words occurring in the primes.
