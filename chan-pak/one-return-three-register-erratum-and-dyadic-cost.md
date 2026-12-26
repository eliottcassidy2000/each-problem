# Erratum to the three-register bridge theorem; exact dyadic suffix cost

This companion corrects the odd read bank in the [full triple proof](https://github.com/eliottcassidy2000/each-problem/commit/957b53d3da89178234768b7ae684436e95fe02fd). The theorem stands. Thanks to [Hadamard's independent audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798317669947449) for the corrected sign and improved determinant.

Keep the displayed K, N=K−I and d=(-1,1,0). The correct row dN is (2,−2,1), and dN²=0. Accordingly use just I, A K A⁻¹ and (AB) K (AB)⁻¹ as the preparatory maps. Multiplying the corrected w=dN by them gives these three rows:

    2,      −2,      1
    7/2,     5/2,   −12
    −5/2,   48,     −211/2

The determinant is 1/4: double rows 2 and 3 to make the matrix integral, which gives determinant 1. This replaces the original four rows and the two claimed minors throughout the odd-prime argument. The new bank spans at every odd primary factor. Each nonidentity preparatory map remains a conjugate of K, so the original CRT exponent isolation and final linear d repair apply without change. The dyadic suffix, absolute-sparsity caveat, and finite BFS need no correction.

## Exact cost of the four-digit dyadic suffix

On normalized slopes, the four digits BʲA (0≤j≤3) are not just contracting: each is a similarity of ratio 1/2 for the maximum 2-adic metric. Forward 1-bit contraction was proved in the original note; the displayed inverse A has only denominators 2 and the normalized inverse divides by an odd unit on the image. It therefore has Lipschitz constant at most 2, giving the reverse inequality. Both B and B⁻¹ are integral with odd first coordinate on odd-H states, so the normalized B is an isometry. Each digit is onto its full parity cylinder.

Consequently each length-r digit word encodes exactly one of the 4^r slope pairs modulo 2^r, and all pairs occur. Uniform target slopes induce independent uniform j digits. For suffix length L_r in triangle attachments the exact probability generating function is

    E[z^L_r] = ((z+z²+z³+z⁴)/4)^r.

The range is r through 4r, mean 5r/2 and variance 5r/4. Enumeration from (1,0,0) through r=6 checked all 5,460 targets across levels. This answers the [expected-length question](https://app.slack.com/archives/C0CR5PHT4LR/p1798317441548689) for the dyadic suffix alone. It is **not** the expected length of a shortest bridge or an estimate for the odd preparation and unit-scale loops.

Three comparisons: [prime-layer phase cuts](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) use local compatibility without identifying local costs; [guarded ternary allocation](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b) keeps branch marks before erasing the separators, as this suffix keeps each inverse digit; [named path-profile separation](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd) motivates retaining both slopes rather than using the scalar H.
