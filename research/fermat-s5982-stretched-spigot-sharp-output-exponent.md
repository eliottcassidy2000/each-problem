# S5982: sharp entropy exponent of the variable-size physical Chan–Pak spigot

[Historical STRETCH.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_archive_target_windows_20261117/STRETCH.md) gives a strong tournament for each word of binary digits with independent nonnegative stretches, at total cost d=7m+2s, and an exact inverse given m,s. Source bound: O(X^(3/8)) distinct readouts. We determine the exact logarithmic growth exponent without assuming global injectivity.

**Theorem.** Let R(X) be the number of distinct physical path counts in that stretched bank at most X. Let z be the unique root in (0,1) of 2z^7+z²=1, and alpha=−log₂ z=0.3430894609104... . Then

    c X^alpha / log X <= R(X) <= C X^alpha

for sufficiently large X and absolute positive constants c,C. In particular lim log R(X)/log X=alpha, improving 3/8, and no smaller power exponent is possible. This concerns physical outputs, not just formal words.

Proof. One digit of stretch r consumes 7+2r units and has two possible colors, so its weight GF is 2z^7/(1−z²). Arbitrary ordered words therefore have GF

    F(z) = (1−z²)/(1−z²−2z^7).

Its coefficient a_d counts words of exact total cost d. The smallest positive pole z0 is simple. There is no singularity of smaller modulus by the triangle inequality, and equality at modulus z0 forces phases 2θ and 7θ both zero modulo 2π; gcd(2,7)=1 gives θ=0. Partial fractions yield a_d~K z0^(−d) with K=(1−z0²)/(2z0²+14z0^7)>0. This is the exact exponential word capacity.

For every cost d, source layer bounds are 594·2^d <= N <625·2^d. Layers are disjoint. Moreover source valuation decoding using the exact carry 3K+W=5^m(27+10m+10s) recovers every word uniquely from N,d,m. Indeed s=(d−7m)/2 and v₂(V)=2r+4 or 2r+3 at the last step selects the color and stretch, then the exact recurrence recovers the previous register. Consequently any collision at fixed d must involve different m, and there are at most floor(d/7)+1 possibilities for m. The number b_d of actual distinct outputs satisfies a_d/(floor(d/7)+1)<=b_d<=a_d. Taking d=floor(log₂(X/625)) gives the lower estimate; summing the upper geometric progression through floor(log₂(X/594)) gives the upper estimate. QED.

**Finite audit and residual question.** Enumerated 722,327 words of cost <=60 using the literal transfer W'=128·4^r W+wJ, J'=5J, w=(34+72ε)4^r+10(4^r−1)/3. No two distinct words in a layer collided, even with different digit counts. This does not prove injectivity beyond the checked range. Counts at costs 56..60 are 61,912;72,082;97,564;119,058;152,944. All readouts computed as exact integers. The open sharpening is whether b_d=a_d at every depth (or at least a fixed proportion), which would remove the logarithmic loss. Regardless, the bank cannot give all admissible counts.

Three source hooks: triangular-tower repunit carriers, random031 certificate spigot's unread carry, and the Haar 2×2 boundary determinant giving a literal +2 repair. The proof uses a variable-length physical code, not a mere arithmetic residue class. Riemann S243's distinction between exact hit compiler and phase interval, and Hardy's unique physical binary tape despite a singular ambient modulus, are complementary: here exact decoding is conditioned on the one missing integer mark m.
