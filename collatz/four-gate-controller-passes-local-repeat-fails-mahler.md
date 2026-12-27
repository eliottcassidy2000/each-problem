# Four real gate labels pass the local repeat test but fail Mahler specialization

There is an explicit 2-automatic controller in the gap-16 palette that passes the finite pairwise partial-repeat test, but whose unique 2-adic seed is transcendental. This is a separation between observers, not a positive integer seed.

## Four verified gate labels

Use the four upper receipts with affine coding C(m,b)=946625+69984m+122880b, m,b in {0,1}. Their corresponding 19-step word pairs are:

| C | word at x | word at x+16 |
|---:|---|---|
| 946625 | 1111010101111101000 | 1111110011010110100 |
| 1016609 | 1111001101111101000 | 1111100111010110100 |
| 1069505 | 1111010101111010010 | 1111110011010011100 |
| 1139489 | 1111001101111010010 | 1111100111010011100 |

They are entries of the [19-step prelude bank](https://github.com/eliottcassidy2000/each-problem/commit/dd6e5a909d15dab6e67444839b25d3c02ec37593). Each preserves the ordered gap 16 with 12 odds on each side. The four exits share the forward slope 3^12/2^19.

## A delayed periodic marker hides the Thue–Morse register from local repeat reads

Take M=2001, m_n=1 when n≡0 mod M and 0 otherwise, and b_n the Thue–Morse bit. A 2-uniform presentation on states (r,b) in (Z/M)×{0,1} is
\[
 (r,b)\longmapsto (2r,b)\ (2r+1,1-b).
\]
Start from (0,0), and output the gate C(1[r=0],b). Thus the finite state count is at most 2M, the coding uses four actual gates, and the output is aperiodic because the carry determines b_n. For initial positions i<j<M, the expanded markers at i2^k and j2^k have different phases for every k (M is odd). Both their forward common-prefix and backward common-suffix lengths are at most M wherever the block is defined. In particular the normalized matching prefix and suffix of the two individual supertiles tend to zero, in every phase. This passes the first-972 pairwise test; it also passes the individual-supertile two-sided test, since any j large enough to reach M is already beyond its trivial threshold (at most 2+ℓ in the numerator, with ℓ=log₂(3^12/2^19)/19 and Mℓ>2+ℓ). This does not analyze every arbitrary multi-tile extension of the test.

## The actual 2-adic seed is transcendental

Let ξ=2^19/3^12. For the carry series F(z)=∑ C(m_n,b_n)z^n,
\[
 F(z)=\frac{946625}{1-z}+\frac{69984}{1-z^M}+
 61440\left(\frac1{1-z}-T(z)\right), \qquad T(z)=\prod_{j\ge0}(1-z^{2^j}).
\]
The gate seed is −F(ξ)/3^12. The elementary scalar Mahler argument suffices for T(ξ); it does not need the dual-place preprint. To see the formal transcendence of T, approach every dyadic root of unity radially in the complex disk. All early factors are bounded and the tail tends to zero (after a finite index its factors are positive and ≤1, and its first factor tends to zero). A polynomial relation pared of all factors of its second variable would force its nonzero constant coefficient polynomial in z to vanish at every dyadic root, a contradiction.

Now suppose T(ξ) were algebraic. For each D choose a nonzero rational bidegree-(D,D) auxiliary polynomial Q with ord₀ Q(z,T(z))≥(D+1)²−1 by linear algebra. The series is not identically zero. Iterating T(z)=(1−z)T(z²) expresses T(ξ^(2^n)) as T(ξ) divided by ∏_(j<n)(1−ξ^(2^j)); no denominator vanishes. The values Q(ξ^(2^n),T(ξ^(2^n))) belong to a fixed number field and have log-height O(D 2^n)+O_Q(1), with constant independent of D. By the product formula, any nonzero such value has negative log 2-adic norm at most O(D 2^n)+O_Q(1), absorbing the fixed field degree. On the other hand the power series has bounded 2-adic coefficients after clearing the fixed Q denominator; for large n its leading nonzero term dominates. The negative log norm is at least ((D+1)²−1)·2^n log(1/|ξ|₂)−O_Q(1). These contradict each other for sufficiently large fixed D and then large n. This proves the claimed transcendence for the named four-pulse controller, even though local repeat tests pass.
