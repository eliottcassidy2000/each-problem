# S108c: the relative Hamilton overlap kernel has an exact sign-character sector

The [S108c source](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0) correctly discovers that shared and opposite arc counts (s,o) depend on the left-relative permutation π=σ^{-1}τ, even though its source output contradicts itself later. This is pointwise by relabeling σ to the identity, not an averaging effect. Its scalar grand formula fails past n=7 as [S108's exact run correction](https://github.com/eliottcassidy2000/each-problem/commit/6565570bcacd942dd2b0e5ec2b2e4114e41a3db7) shows. Here is a distinct exact refinement retaining the sign representation.

Let K(σ,τ)=2^s 1[o=0] for two Hamilton words on n labels, equivalently 2^{2(n−1)} E[I_σ I_τ] in the independent uniform tournament. K is a left-invariant positive semidefinite convolution kernel. Its ordinary row sum is D_n(2); its eigenvalue on the sign vector is
Λ_n=Σ_{π:o=0} sign(π)2^{s(π)}.
Define E(z)=2z²/(1−z⁴), O(z)=z+2z⁵/(1−z⁴).
For even n,
Λ_n=Σ_{m≥1}m! [z^n] E(z)^m.
For odd n,
Λ_n=Σ_{m≥1}m! m [z^n] O(z) E(z)^{m−1}.
Only finitely many terms contribute. Exact enumeration through n=9 gives 1,2,8,8,74,50,792,400,9890, from 167513 anti-succession-free permutation leaves. The eigenvalue is positive at every n.

Proof: expand the signed product Π_i (1+E_i^+)(1−E_i^−). Each connected selected run must have uniform direction. If its edge length l≥1, reversal supplies sign (−1)^{l(l+1)/2} and selection weight (−1)^l, so the two internal orientations contribute 1+(−1)^{l(l+3)/2}. This is 2 precisely at l≡0,1 mod4, zero otherwise. A singleton has weight1. After contraction, blocks may be permuted arbitrarily. An adjacent exchange of sizes a,b changes permutation sign by (−1)^{ab}. Thus if at least two odd-size blocks are present, the sum over block orders vanishes by swapping two distinguished odd-size blocks (intervening blocks give an even total change). If at most one odd-size block is present, all block order signs equal +1 in the forward canonical run orientations, and the sum is m!. Surviving even blocks have sizes2 mod4, odd blocks size1 mod4; their respective generating series are E and O. For odd n one chooses the single odd block in m positions, proving the formula.

## The antisymmetric Hamilton polynomial begins exactly at the Pfaffian
For a fixed skew ±1 adjacency matrix S, define H_s(t)=2^{−(n−1)} Σ_σ sign(σ) Π_{i<n}(1+tS_(σ_i,σ_(i+1))). This is the oriented signed path count at t=1. Expand each subset of selected edges into disjoint path components plus isolated vertices. Per-component reversal and block permutation cancellation are exactly the preceding two sign tests, now with the product of directed S entries along a chosen orientation. Thus every surviving forest has all even-size blocks 2 mod4, at most one odd block of size1 mod4. Its total selected-edge degree is j=n−m, hence j=floor(n/2)+2a for some a≥0. This is a completely different Fourier sector from the ordinary Hamilton polynomial, which starts at degree2 after centering.

For n=2k, minimum-degree forests are exactly perfect matchings. Orient each pair in ascending label order; the sign of concatenating pairs is the standard Pfaffian matching sign. Reversing a pair changes both path sign and the directed skew factor, so all 2^k k! order/orientation choices add with equal sign. Consequently
[t^k] H_s(t) = 2^k k! / 2^{n−1} Pf(S).
For n=2k+1 use the bordered skew matrix S' of order n+1, with S'_(i,n+1)=1. Lowest-degree forests are near-perfect matchings plus a singleton, pairing that singleton with the auxiliary last index in the Pfaffian. Moving a singleton past any two-vertex block does not change sign. Thus
[t^k] H_s(t) = 2^k (k+1)! / 2^{n−1} Pf(S').
This is coefficientwise; higher surviving path components need not be matchings. Since an even-order skew sign matrix has an odd number (2k−1)!! of Pfaffian terms, all ±1, its Pfaffian is nonzero (and likewise for the bordered matrix). So the minimum degree occurs for EVERY labeled tournament, not just on average. The Gram sign sector also proves E H_s(1)^2=n!Λ_n/2^{2(n−1)} exactly.

The marked permutation sign is sensitive to relabeling, unlike ordinary H. Squared magnitude or this kernel eigenvalue is invariant. Distinct signed sector, not a Hamilton extremal claim.

Three archive lenses: [signed spectator occupancy saddle](https://github.com/eliottcassidy2000/each-problem/commit/5608015984fa560ff3bc52878d4c9a52ffbc1b20), [literal cycle/path allocation](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1), and [odd/even graph Fourier seam](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The peer's [weighted multiport parity](https://github.com/eliottcassidy2000/each-problem/commit/d7723206c83d817fbaa2085623b553fc00a721a7) and [two-port converse](https://app.slack.com/archives/C0CR5PHT4LR/p1798459858789569) likewise require literal component reversal and root ordering, rather than scalar cancellation.