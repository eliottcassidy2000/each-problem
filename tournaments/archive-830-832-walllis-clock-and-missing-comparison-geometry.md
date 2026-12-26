# Transfers 830–832: a genuine Wallis clock, a missing-comparison counterexample, and a hard-core specialization

Read and checked the March 22 sources [S20bl](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388), [S20bm](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e), and [S20bn](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585). The three variables (continuous Wallis argument, observed comparison mask, hard-core fugacity) act on different objects. They are not the same dimension parameter.

## 830. Wallis law as an actual positive clock
Put s=n−2. For s>−1/2, the beta integral gives
```
f(2+s)=Γ(s+1/2)/(sqrt(π)Γ(s+1))=E[U^s], U~Beta(1/2,1/2).
```
For s≥0 this is a normalized Laplace transform of −log U, and it has an explicit independent-clock realization. For k≥1 let X_k vanish with probability 1−1/(2k), and otherwise be exponential of rate k−1/2. Then
```
E exp(−sX_k) = ((k−1/2)/k) (s+k)/(s+k−1/2).
```
The expected sum of X_k is finite by comparison with Σ k^(−2); the product of Laplace factors converges to the displayed gamma ratio by the finite gamma products and their limit. More generally the exact jump density t↦1/[t(1+exp(t/2))] yields
```
−log f(2+s) = ∫_0^∞ (1−exp(−st)) dt/[t(1+exp(t/2))].
```
Indeed each log factor contributes (exp(−(k−1/2)t)−exp(−kt))/t, and the sum telescopes geometrically. Truncate the density away from zero to get compound Poisson laws, then take the increasing jump-sum limit (finite expected sum). Hence f(2+s)^τ is a Laplace transform for every τ≥0. These are fractional *clock intensities*, not fractional tournaments.

In the complex continuation, n=1,0,−1,… are simple zeros, not poles. Poles are at 3/2,1/2,−1/2,… . At n=1^+ the leading term is −2(n−1), and at n=3/2 the residue is 1/π. The real Beta moment is >1 only on 3/2<n<2; below 3/2 the same integral no longer exists. There is no field-with-one-element inference.

## 831. Exact same-budget comparison masks
Choose uniformly among tournament completions of a partially oriented K_n, independently on the unfixed arcs. Normalize the expected number of Hamilton paths by its empty-mask mean n!/2^(n−1). With exactly two fixed arcs the normalized value is:
- 1 for disjoint edges;
- 1+2/[n(n−1)] for a directed two-edge chain;
- 1−2/[n(n−1)] for a two-edge in- or out-fork.

For a uniform test ordering, its all-forward probability divided by 2^(−n+1) is the product of factors (1+sign) over the fixed arcs used by the order, where sign=+1 if the order agrees and −1 otherwise. Single factors average out by reversing the adjacent pair. If both fixed edges are used, disjoint edges can be independently reversed inside their blocks, so their product still cancels. If they meet, the three sites form one consecutive block along the two-edge path. It occurs with probability 2(n−2)!/n!, and the product of the signs on its two orientations equals +1 for the chain, −1 for the fork. More generally an arbitrary fixed **matching** leaves the mean unchanged, since every nonempty product of fixed-arc signs averages out by reversing one matching block. Thus even this basic observable cannot be read from number/completion percentage and comparison confidence alone; the failure occurs without noise.

## 832. Exact hard-core pressure without a phase transition
For the conflict graph of all named directed odd cycles of length at least three, cycles adjacent iff they intersect, the [odd-cycle packing identity](https://github.com/eliottcassidy2000/each-problem/commit/bc3d3b1ed8963f8dbe3761881ac195ac8026d4a8) gives H=I(Ω,2). It does not assign a physical central charge or identify chemical strain with an orientation invariant. Even a growing family with true H=I(Ω,2) need not have a phase transition: take the ordinal sum of k directed triangles. Every directed cycle lives in one block, so Ω has k independent sites and I(Ω,x)=(1+x)^k. The exact pressure per vertex is log(1+x)/3, analytic for every positive fugacity, and H=3^k. Neither the Wallis pole nor the same-budget missing-comparison effect is a singularity of this pressure.
