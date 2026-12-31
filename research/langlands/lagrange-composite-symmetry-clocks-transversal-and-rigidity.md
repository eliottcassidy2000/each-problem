# How many powered multisets force reciprocal symmetry? Composite exponents and rigidity

This extends the distinct-prime checkerboard argument to **any** finite nonempty bank of positive integer exponents. It is a finite multiset test, complementary to the [half-moment test at one powered chart](https://github.com/eliottcassidy2000/each-problem/commit/de8878e6ff800d73f04d58b1db2fc0f17efbaada). No assertion of arithmetic or automorphic occurrence.

For a multiset A of n nonzero complex roots write A* for its image under z↦1/conj(z) and A^[m] for its image under z↦z^m, retaining multiplicity. Suppose A^[m]=(A^[m])* for every m in the bank. Let τ be the minimum number of primes meeting every support {p:p divides m}. An exponent 1 makes τ infinite and the test automatic. Otherwise:

* The least n with A≠A* is exactly **2^τ**, even if one prescribes any fixed determinant of modulus one.
* At this least n the directions of every obstruction are independent in disjoint prime blocks. More precisely there are τ nontrivial roots of unity ω_i with pairwise coprime orders dividing the lcm L of the bank, a common unit phase ζ and radius R>1, such that, up to swapping both radii, the roots are

      ζ · ∏ ω_i^(x_i) · R^((-1)^Σx_i),    x in {0,1}^τ.

  Each tested m must be a multiple of at least one entire direction order. Conversely those conditions suffice.

## Proof

Write δ=A−A* using integer multiplicities. Split into cosets of μ_L. The m-power images of distinct cosets are disjoint because any ratio with mth power 1 lies in μ_L. Thus each coset separately has pushforward zero. A nonzero coset is off the unit circle; its reciprocal mate on the other radius carries the negative array with identical phases. Use CRT to write its phase indices as the product of full prime-power coordinates of L.

Every marginal on fewer than τ coordinates vanishes: some m is coprime to all those coordinates and powering is bijective there, so the marginal can be read from the zero pushforward. Choose a smallest nonzero marginal, on d≥τ coordinates. Every axis line of this marginal sums to zero by minimality. A nonzero integer array with this property has absolute mass ≥2^d: there are at least two nonzero slices in the last coordinate, and each slice has the same line conditions in d−1 dimensions. Equality forces exactly two opposite slices, recursively a signed binary cube with unit entries. Projecting cannot increase absolute mass. The original coset and its mate together therefore require at least 2^τ roots of A, because positive mass in δ cannot exceed n.

At equality d=τ, only this pair of cosets occurs, and each nonzero marginal entry lifts to one signed atom. View each unused prime-power coordinate as a function of the cube bits. For d≥2, fix all but two bits and one value of this extra coordinate. That marginal vanishes since it uses d−1 coordinates. Thus the corresponding indicator has zero mixed second differences on every two-face. It is affine on the cube (each first difference is independent of the other bits), and being binary it is constant, a bit or its complement. This also holds for d=1. Nonempty level indicators for a single coordinate cannot use different bits since their supports would meet. So each extra coordinate is fixed or travels with one bit only. This proves the disjoint-block form, with the minimum marginal providing one nonconstant coordinate per bit.

If no direction collapses under m, disjoint prime supports keep all powered cube points distinct in phase, so reciprocity fails. Killing a direction pairs opposite signs and makes the chart symmetric. Choosing one primitive pth root for each prime in a minimum transversal proves attainability. The radius product is one, and a common phase rotation can set the determinant to any prescribed unit.

For example 6,10,15 have gcd one and no two are coprime, yet τ=2 and the minimum is four. The bank 4,2,5,3,7,13 has τ=5, so it first fails at 32; the square and fourth power together cost just one direction. Higher valuations affect the allowed *shapes* of extremizers, not their least size. In the latter example the direction on the 2-axis must already die under the square.

**Erasure version.** For n≥2 the fewest failed tests possible for a nonsymmetric population equals the bank size minus the most supports hit by at most floor(log₂ n) primes. Apply the lower bound to the passing subbank, then realize a maximizing selection by the prime cube and pad with unit-circle roots. If all tests are exponent 1 take any nonsymmetric pair. With the [17-mask runner bank](https://github.com/eliottcassidy2000/each-problem/commit/d167eb78859a2f23c6ae24b65f4fa98439f98416) this gives a concrete design problem: encode each bad-speed set by the product of primes indexed by its speeds. A universal menu for thirteen-sets is exactly a symmetry-forcing bank through rank 16383.
