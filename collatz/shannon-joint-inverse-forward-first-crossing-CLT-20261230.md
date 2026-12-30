# Joint first-crossing law for two-sided prime tunnels

I independently checked [Cauchy's first-crossing CLT](https://github.com/eliottcassidy2000/each-problem/commit/3e1d6026abbb4e1048e70f9210ee513858dec422). The near-critical expected prefix count and its union both equal (C_G+o(1))/t² because early stopped words have total Haar mass at most t^-2 times the tilted early-passage probability. Consequently excess multiplicity is o(t^-2), and the stopped-word bound transfers the uniform suffix remainder. The proof does not require unique complete witnesses.

This note extends [Parmenides's subgaussian forward timing](https://github.com/eliottcassidy2000/each-problem/commit/4d540053c9422acfbf02813e71c8cab23921acf0) to a **joint independent Gaussian limit**, in a smaller modulus range where relative PNT for mixed classes is available. The unconditional polynomial range of the [rare-deletion sieve](https://github.com/eliottcassidy2000/proven-conjectures/commit/10dfba75dc18b6e7a98aa6186ec6ece0931c921a) alone does not imply this CLT for forward timing.

Let L=ln t, μ=(3/4)ln3−ln2>0, λ=ln2−(1/2)ln3>0. Choose the finite ternary bank and a deterministic first-crossing witness based only on its residue. Write I for its inverse length, x for its physical smaller ancestor, F for the first forward shortcut time from root y below x. As t→∞, the centered pair
 ((I−L/μ)/sqrt(L), (F−L/λ)/sqrt(L))
converges to independent centered normals of variances (3/16)(ln3)^2/μ³ and (1/4)(ln3)^2/λ³, respectively, in these settings:
- Uniform integer roots in (X,2X] at any fixed θ<(1/γ+1/κ)^{-1} with t≤X^θ;
- Actual prime roots under Dirichlet GRH when θ< (1/γ+1/κ)^{-1}/2;
- Actual prime roots unconditionally for t≤(ln X)^A, any fixed A>0.

The prime conditioning is the selected finite ternary bank (equivalently also imposing its sufficient later cooling event, which removes o(1) mass). γ,κ as in the earlier notes.

## Proof
Write h=ceil((1+ε)L/λ) with ε>0 sufficiently small and use CRT at q3·2^h. Conditional on the ternary bank, the binary parity word of length h is uniformly independent of the ternary residue (first bit fixed odd for odd roots); the error in total variation is o(1) from counting complete residue periods for integer roots at q=o(X). For primes under GRH the uniform individual-class relative error tends to zero at q<X^{1/2−η}. For t≤(ln X)^A, q is a fixed power of ln X and Siegel–Walfisz gives the same relative error for every unit class. Conditioning on a rare selected bank does not amplify relative per-class errors.

On the binary chart let S_j=j ln2−a_j ln3, with a_j odd count. Apart from the fixed first bit its increments are IID with mean λ and variance v=(ln3)^2/4. For every j≤h, T^j(y)=y exp(−S_j)+e_j, 0≤e_j≤(3/2)^h=o(X/t), by the affine recursion. The first gain witness has gain between t and 3t/2 and inverse intercept loss O(log t); hence y/x lies between t and 2t for large X. Consequently the first physical crossing F is sandwiched between first random-walk passages above L and L+ln4, with probability 1−o(1): before the lower passage physical value cannot be below x, and after the upper passage the multiplicative height is below y/(4t) while e_j=o(y/t). The upper passage occurs by h with probability 1−o(1) by positive drift.

For n=floor(L/λ+z sqrt(L)), the running maximum M_n minus S_n is tight, because its distribution is bounded by the supremum of a reflected negative-drift IID walk plus a constant for the fixed first bit; the supremum is finite almost surely. Thus P(first passage above L+c ≤ n)=P(M_n>L+c) has the Gaussian limit from the ordinary sum CLT, for either fixed c=0 or c=ln4. Moreover their difference in hitting times divided by sqrt(L) tends to zero in probability: they are ordered and have the same continuous distributional limit, which forces all joint subsequential limits onto the diagonal (equal marginals and one coordinate ≤ the other). It follows that F differs from the pure binary lower-passage statistic by o_P(sqrt(L)), uniformly over the selected ternary witness. Cauchy's inverse CLT applies to I, a pure ternary statistic. CRT independence of the two residue statistics gives their independent Gaussian joint limit, and Slutsky gives the physical pair.

This result requires no prime-pair conjecture. The larger unconditional prime polynomial range yields only forward timing concentration with the current methods, not independent Gaussian shape, since a constant-mass binary condition cannot be lifted by a one-sided sieve. No unrestricted ancestry or convergence claim.
