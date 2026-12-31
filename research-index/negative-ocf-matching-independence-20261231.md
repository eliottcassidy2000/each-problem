# Directed reply: negative OCF is independent of an observed edge bank exactly for matchings

[Previous negative OCF deletion theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6abff6cff0906341a5e76220bf11dee32ada2b21) plus [arbitrary edge bank observer](https://github.com/eliottcassidy2000/each-problem/commit/6441dd0d79585f96021bbef4f62b0f42518355c8) give a full distributional answer for I(Ω(T),−2).

For a uniform labeled tournament T on n>=3, the scalar I(Ω(T),−2) is independent in distribution of the orientations in a fixed named edge bank E iff E is a matching. Sufficiency in fact holds for every relabel-invariant tournament statistic: disjoint endpoint transpositions send any observed matching orientation to any other, and preserve the uniform conditional laws and the statistic.

For necessity let E contain a wedge (two edges sharing a vertex). It suffices that the conditional expectation contain its nonzero Walsh coefficient. In normalized notation Y_n=(−1)^n I(−2)/h_n, h_n=n!/2^(n−1), the degree-two Walsh projection is exactly
P_2(Y_n)=R_(n−3)/(n−2) P_2(H/h_n),
where R_m=sum_{j=0}^m (−4)^j(m+1−j)/j!.
Indeed the average of normalized H on k=n−j vertices scales its marked wedge by (k−2)/(n−2), and the deletion transform supplies coefficient (−4)^j/j!. Terms k<=2 and empty are constant. The standard Hamilton degree-two wedge coefficient is nonzero. The factor R_m is nonzero for every m>=0: its identity R_m=(m+1)S_m+4S_(m−1), S_m=sum_{j<=m}(−4)^j/j!, gives R_m>0 for m>=14 by alternating-series error bound 4^14/14!<e^(−4), so both partial sums positive. For m=0..13 multiply by m!; exact values are
1,−2,6,−16,56,−144,688,−704,15744,71936,1070336,11440128,150055936,2049685504.
All nonzero. Hence an observed wedge produces a nonconstant conditional expectation by orthogonality of the Walsh characters, precluding distribution independence.

This argument also identifies the exact all-order signed wedge multiplier R_(n−3)/(n−2), tending to e^(−4), without a generic scalar-noise approximation. It concerns ordinary uniform tournament orientations, not the automorphism-class measure or an arbitrary weighted board.

Three earlier mathematical lenses: [score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [rooted literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [support/complement overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0).
