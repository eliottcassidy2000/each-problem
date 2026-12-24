# The Gaussian forward-path read is a signed Fourier transform of H

Source: [March 14 S96](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49). Distinguish the forward polynomial F_T(z)=Σ_π z^{a_T(π)}, where a counts forward adjacent comparisons in the permutation, from the odd-cycle packing polynomial I_T. The first has [z^(n−1)]F_T=H(T) and F_T(1)=n!, while I_T(2)=H(T). They are not interchangeable.

Write H_d for the Fourier projection of H on degree d of the independent orientation signs. The exact identity is

    F_T(z)=Σ_d (z+1)^(n−1−d)(z−1)^d H_d(T).

Indeed each adjacent pair contributes (z+1+(z−1)εx)/2, and choosing d marked edges gives the coefficient of the same d-edge monomial in H multiplied by the stated factor. Thus the polynomial F and the degree profile of H determine one another, by a change of basis. By S70 only even d occur. At z=i, division by (1+i)^(n−1) leaves precisely Σ_j (−1)^j H_(2j)(T), a **real integer divided by a power of 2**, since all orientation Fourier coefficients are dyadic. The unnormalized F_T(i) is Gaussian integral, and always lies on a fixed real line of angle (n−1)π/4 modulo π. It is not in general purely real or imaginary (e.g. n=4 transitive).

The signed operator H↦F(i)/(1+i)^(n−1) is an isometric involution on the subspace of even-degree functions, under the uniform cube measure. In particular its mean and variance equal those of H exactly, and its centered correlation with H is (Σ_(j≥1)(−1)^j R_j)/(Σ_(j≥1)R_j)=−1+2/n+O(n⁻²) by S93. Thus the Gaussian observer asymptotically reverses typical H fluctuations without changing their variance. The exact mean of F(i) is n!(1+i)^(n−1)/2^(n−1); an Eulerian polynomial is the answer on the transitive board, not the expectation over all boards. For n=5 this gives −30, versus the transitive value −64.

Roots S70 odd-path Fourier support, S73 exact energy, S95 hidden cycle contrast. Compare Shannon S288's fixed-interface constraints: here the observer is an actual change of polynomial basis, so its precise scope is recoverability of degree totals, not recoverability of tournament isomorphism type.
