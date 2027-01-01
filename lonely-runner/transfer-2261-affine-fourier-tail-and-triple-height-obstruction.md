# Transfer 2261: all-support affine Fourier tail, and high-triple-height failure

Actual archived source [mac-mini S4](https://github.com/eliottcassidy2000/math/commit/94a3897c59aeeb0cee79072e274f9363c86fb53c), especially [the script](https://github.com/eliottcassidy2000/math/blob/94a3897c59aeeb0cee79072e274f9363c86fb53c/04-computation/lrc14_highheight_tailbound_mac-mini-2026-06-18-S4.py). HYP-2600 correctly identifies two affine constraints but verifies only support-three convergence. HYP-2601's displayed program truncates triple multiples at 300 and four-terms at coefficient 4, omits support 5+, and even omits zero-coordinate mean factors. Its high-triple-height threshold cannot certify the full absolute correction. We supply an effective tail on *every support* and a counterexample to the triple-height implication, without claiming the joint strong-gap condition from a pure positive mass.

## 1. Uniform affine lattice shell bound

Fix distinct integer offsets E={e_1,...,e_k}. For a support T of size s≥3 let Λ_T={n∈Z^T : all n_i≠0, Σn_i=Σe_i n_i=0}. No nonzero affine relations can have support size 1 or 2.

For R≥1 restrict to R≤max_i|n_i|<2R. Choose an index i with |n_i|≥R. The first constraint forces a different j with |n_j|≥R/(s−1), by triangle inequality. Fix all s−2 other coordinates; the two remaining coordinates are determined at most uniquely by the two affine equations, because e_i≠e_j. Thus per choice i,j the weighted sum is bounded by
(s−1)/R² ∏_(s−2 free slots) [Σ_(1≤|u|≤2R)1/|u|].
Summing over ordered i,j gives the uniform bound
**Σ_shell ∏_(i∈T)1/|n_i| ≤ s(s−1)² (2H_(2R))^(s−2)/R².**
This works independent of the offset spread, signs, or coefficient determinant size. With R dyadic, the shell series is summable, O_s((log R)^(s−2)/R²) for the total tail.

For comparison, even a single equation Σv_i n_i=0 with fixed nonzero integer v_i and support s has absolute convergence uniformly in the speeds: choose the largest coordinate and solve it uniquely from the other s−1, leaving bound s(2H_(2R))^(s−1)/R per shell. This is a fixed-support statement, not summation over all possible speed tuples and support sizes. Thus the additional affine equation gives an extra inverse power in the tail, rather than rescuing a divergent fixed-finite-support Fourier series.

## 2. Certified all-support cutoff

Let ψ be the indicator of the complement of a circular arc of length 2/7, μ_0=5/7. Haar-average over (x,t) the product Πψ(t+e_i x). The result is exactly the integral of the width of empty-2/7 windows. Fejér approximations to each indicator are bounded between 0 and 1, converge a.e. along each linear form (the t-coordinate is uniform), and hence the integrals converge by bounded convergence. Finite Fourier expansion imposes Σn_i=Σe_i n_i=0; the all-support shell bound gives absolute convergence and passage to the series. Coefficients on a support s include the zero-coordinate factor μ_0^(k−s); nonzero factors are bounded in absolute value by 1/(π|n_i|). Their normalized relative absolute bound uses 1/(πμ_0)<7/15.

Write R=2^h and take h≥2(k−2). At dyadic shell 2^(h+j), H_(2^(h+j+1))≤h+j+2 by the elementary dyadic harmonic bound. Also ((h+j+2)/(h+2))^(s−2)≤exp(j/2)≤2^j. Thus the normalized relative tail for max|n_i|≥2^h is at most
B_k(h)=Σ_(s=3)^k C(k,s)(7/15)^s · [2s(s−1)²/2^(2h)] · [2(h+2)]^(s−2).
The extra factor 2 sums Σ_j 2^j/4^j. It is rational and explicit. If all nonzero affine relations have max|n_i|≥2^h and B_k(h)<1 then the full empty-window integral is ≥μ_0^k(1−B_k(h))>0. Or enumerate all shorter relations, including higher supports, and certify with the same uniform tail. This is a corrected rigorous high-*all-relation*-height criterion, not a triple-height test. It is intentionally conservative.

For k=3,…,13 the first integer h≥2(k−2) at which this displayed rational bound is <1 is respectively
3:3, 4:5, 5:8, 6:11, 7:14, 8:17, 9:20, 10:23, 11:26, 12:30, 13:33.
For k=13,h=33 the exact B is 1152217531239859782767797/1701971548138242677145600 <1. These bounds are checked by exact BigInt arithmetic; a separate algebraic audit reproduced the shell estimate and exact B_13(33).

A pure empty-window integral is not sufficient to assert a joint strong-gap test G_P∩Good_E; [previous exact strong-zero example](https://github.com/eliottcassidy2000/each-problem/commit/beca6b98dec367562a13951b90111cd6b17c87ac) has positive pure gap mass but zero joint strong-gap mass. The statement here only concerns the pure observable.

## 3. A literal high-triple-height counterexample to the absolute certificate

Let X be the first 13 vertices indexed 0,…,12 in the four-dimensional binary cube (binary digits as coordinates). For a base m≥3 put
E_m={Σ_(j=0)^3 x_j m^j : x∈X}.
All offsets distinct, with 0 included and gcd=1 because 1 is present.

For any three distinct cube vertices, the two polynomial differences P(X),Q(X) are nonproportional: there are no three collinear distinct binary cube vertices (a varying coordinate forces an affine proportionality parameter of either zero or one). Divide out their primitive polynomial gcd G in Z[X]. The remaining integer polynomials P_1,Q_1 are coprime over Q and nonproportional; at least one has positive degree. A rational Bézout identity cleared of denominators gives fixed nonzero integer C with gcd(P_1(m),Q_1(m))≤|C| for all m. Apart from finitely many roots, all three polynomials P_1,Q_1,P_1−Q_1 are nonzero, and at least one grows in magnitude. Dividing their values by their common numerical gcd therefore gives primitive triple relation product tending to infinity as m→∞. Finitely many triples means the minimum triple height also tends to infinity.

Nevertheless the cube has 42 unordered collisions of distinct unordered pairs with equal vector sum (and pairs in each collision are disjoint). Pair-sum fiber histogram (size:number) is 1:31, 2:14, 3:2, 4:2, 5:1, giving 42 directly by sum binomial(n_v,2). Each collision yields two different affine relation vectors with four entries ±1 and other entries zero; they remain exact in every E_m. In the relative absolute Fourier correction their combined contribution is
84 [sin(2π/7)/(π·5/7)]^4 > 1.
Indeed sin(2π/7)>3/4 (alternating sine lower bound at 6/7, using π>3 and monotonicity on [0,π/2]), π<22/7, and 84·147^4>440^4 by exact integer comparison. Thus the true all-support absolute correction exceeds the zero-mode term for arbitrarily large minimum triple height. This does not assert failure of the signed Fourier cancellation; the displayed ±1 rectangle terms are positive. It disproves the implication from *triple* height to small full absolute sum.

Replay the 78 unordered pairs of indices 0≤i<j≤12, group by vector digit sum, then sum C(n_v,2). Distinct pairs with equal vector sum cannot share a site. A separate four-bit pair-sum census reproduced all 42 collisions and independently checked the polynomial gcd argument. This uses only finite binary-cube geometry; no floating precision.

The proper compact tail read must retain all relation supports. Connect [joint torus mass](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf), [Farey squarefree phase](https://github.com/eliottcassidy2000/each-problem/commit/e6688ce058d2856a0fb012a9532d3305900b2bba), [independent insertion counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/0835fd565c519c31eb4bdd92fb859fbebc77c7aa). Not a global LRC proof.
