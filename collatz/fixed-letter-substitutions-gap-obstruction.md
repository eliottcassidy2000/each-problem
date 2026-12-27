# A fixed letter is not an escape from the binary Mahler obstruction

Consider a growing binary nonerasing substitution with one image a↦a and the other b↦a word containing c letters a and s letters b. Then any aperiodic fixed word has a 2-adic shortcut Collatz seed transcendental over Q. This closes the fixed-letter branch not covered by the positive expanding PF argument. It does not address the full two-growing-letter reducible branch or larger-alphabet codings.

If s=0 a fixed word has no b. If s=1 and the fixed word contains b, its first b forces σ(b) to start with b. In the growing case the image is ba^c with c>0, so the fixed word is eventually all a. Thus assume s≥2 and there are infinitely many b's.

## Specialization at the fixed weight

Give a weight ξ, equal to 2 if a is the even symbol and 2/3 if a is the odd symbol. Give b variable weight z and let α be its actual parity weight, the other of 2 and 2/3. Pulse on b, so the specialized prefix series is

    f(z)=Σ_(j≥0) ξ^Z_j z^j,

where Z_j counts a's before the j-th b, numbered from zero. At z=α this is one of the two parity prefix sums. The other is obtained by the rational prefix telescope (1−u)G+(1−v)F=1 at (u,v)=(2,2/3). Thus algebraicity of the Collatz seed would imply algebraicity of f(α).

The fixed letter a contributes no b-pulse. Grouping the fixed word into images gives the homogeneous equation

    f(z)=P(z) f(ξ^c z^s),

where P is the finite b-pulse polynomial of σ(b), with literal weights ξ,z. Along z₀=α, z_(i+1)=ξ^c z_i^s, P(z_i) is nonzero: its terms have strictly increasing 2-adic valuations in the order of the pulses, since v₂(ξ)=1 and v₂(z_i)>0. Also v₂(z_i)≥s^i and the rational heights of z_i are O(s^i). The factor 2 or 2/3 is fixed here; one does not assume both variables converge to zero.

## Rationality would bound the gaps and then make them periodic

Rescale the variable by an algebraic constant to conjugate z↦ξ^c z^s to z↦z^s. The resulting formal series satisfies a linear Mahler equation, so [Bézivin–Nishioka rational–transcendental dichotomy](https://arxiv.org/abs/1210.2070) implies that algebraicity of f as a formal power series would force rationality.

If f is rational, its rational coefficients satisfy some eventual recurrence Σ_(i=0)^t c_i ξ^Z_(j+i)=0 with rational c_i and c₀ c_t≠0. One can take rational recurrence coefficients by linear algebra on the rational coefficient sequence. Since Z_j is nondecreasing and v₂(ξ)=1, the first term would have uniquely smallest 2-valuation whenever

    Z_(j+1)−Z_j > v₂(c₀)−min_(i≥1,c_i≠0) v₂(c_i).

That is impossible. Thus all sufficiently late gaps g_j=Z_(j+1)−Z_j are bounded. Divide the recurrence by ξ^Z_j. The last nonzero term now determines ξ^(g_j+⋯+g_(j+t−1)), and hence g_(j+t−1), uniquely from the preceding t−1 gaps (ξ is not a root of unity). A finite deterministic state then makes the gaps eventually periodic, and so is the binary word, contrary to the hypothesis. Therefore f is formally transcendental.

## The value obstruction

If f(α) were algebraic, divide by P(z_i) along the orbit to see that all f(z_i) belong to one fixed number field and have absolute logarithmic height O(s^i). Apply the [single-variable auxiliary-polynomial argument](https://github.com/eliottcassidy2000/each-problem/commit/de708e2a6ac400a8b2300b6566dddb252acbf31e): bidegree D gives a nonzero composed series with vanishing order (D+1)^2−1, hence logarithmic smallness of order D²s^i at the marked 2-adic place. The height is only O(Ds^i)+O_P(1), contradicting the product formula for large fixed D. Here the coefficients ξ^Z_j are 2-adically integral, so the formal leading term dominates on sufficiently late iterates. Thus f(α), and therefore the seed, is transcendental over Q.

Atlas input: [same-address descent](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/same-address-descent) retains the literal affine weights. Three archive lenses: [Darby shift cones](https://github.com/eliottcassidy2000/math/commit/afe717818ae8fe316f6fe605467b96729f1515d9) motivate retaining the translated ray, the [signed handoff cylinder](https://github.com/eliottcassidy2000/math/commit/9b8ae3c02308cbbb63856099c1d7bcbafb9ff9a9) keeps the independent parity counts, and the [Jensen/overlap audit](https://github.com/eliottcassidy2000/math/commit/b17e63404c8e4f0901e136dac4dcebfaa7e56ca4) is a contrasting reminder that a mean cannot replace the named extreme gap. This is a substitution exclusion, not a theorem of general Collatz descent.
