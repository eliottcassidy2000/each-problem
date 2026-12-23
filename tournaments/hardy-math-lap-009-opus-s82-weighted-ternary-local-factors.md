# opus Nov 6 S82: proof of the weighted ternary local factors

**Proved asymptotic representation mass, not a pointwise coverage theorem.** Source: [S82 mass law and explicit conditional prediction](https://github.com/eliottcassidy2000/math/blob/c940db05a44f878337083945e0a9433b6a21fcf5/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md). The archived 2^35 coverage is a single run; not independently repeated here. The conditional mod-3 factor is now derived without an independence assumption.

## 1. Weighted residue equidistribution

Let g(0)=1, g(2m+1)=g(m), g(2m)=g(m)+m+(m mod2). The earlier run statistic Q is defined by the complementary rule (increment only for appended 1). Summing both increments over all prefixes gives

    g(v)+Q(v)=1+v-(v mod2)
    g(v)≡1+v-(v mod2)-v²+r(v) (mod 3).

Indeed the prefix integers sum to v−s_2(v) and their parity sum to s_2(v)−(v mod2); the [historical S13 result](https://github.com/eliottcassidy2000/each-problem/commit/568ba58413767995fc3d031b31a40dfaeb4c00ae) proves the Q congruence and all mixed character rates. Its matrix argument is uniform from every initial hidden state (finite set). Thus reading t free middle bits, between any fixed prefix and fixed nonempty suffix, gives (v mod3,g(v) mod3) within O((sqrt3/2)^t) of uniform. The fixed suffix acts on (v mod3,r mod3) by an invertible affine map for either middle terminal bit; it also fixes final parity. The joint middle distribution is uniform up to the same error, including for either terminal bit.

For v in [2^n,2^(n+1)) retain L bits at each end of its n low bits. These name one dyadic cell in (v/2^n−1, rho(v)), where rho is the complemented reverse low-bit fraction. Each such cell has exactly 2^(n−2L) words. The middle estimate applies uniformly inside it; every geometric cutoff bounded by a monotone curve touches O(2^L) cells, out of 2^(2L). Parity is determined by the first rho bit. Therefore all nine residue pairs are distributed within this cutoff with normalized error

    O(2^-L+(sqrt3/2)^(n−2L)).

Choose L=floor(alpha n), alpha=log(2/sqrt3)/(log2+2log(2/sqrt3))=0.1466524737... . The error is O(2^(-alpha n)). This argument also applies to bounded Lipschitz weights via approximation by cell constants. The linearisation g(v)=v rho(v)+O(log(v+2)), from S82's exact digit formula, moves a scaled threshold by O(log(v+2)/v) when the coefficient ratio is bounded. One can simply include every cell meeting the widened strip; its area is O(log(v+2)/v), and the same boundary count applies. Thus the middle mixing survives actual magnitude thresholds, not just unweighted parameter sampling.

## 2. F2: fixed bank local means

For Phi=a g(v)-b e(v)+c(1+v), where a,c>0 and e(v)=[v even], restrict to Phi<=X. The odd-parameter mass divided by X tends to

    A0=(1/a) log((c+a/2)/c),

and the even-parameter mass divided by X tends to

    A1=(1/a) log((c+a)/(c+a/2)).

This follows by integrating 1/(c+a rho) over [0,1/2] and [1/2,1] respectively; the cutoff and residues are separated by Section 1. Error is O_{a,b,c}(X^(1−alpha)), summing geometric shell errors. The possible v=0 convention changes O(1).

If at least one of a,c is nonzero mod3, each of the three output classes gets (A0+A1)/3 by the uniform two-coordinate character result. If both are zero mod3, odd parameters land at class 0, even at −b exactly; there is no mixing. For a bank of physical odd-valued triples the mean multiplicity on odd class j is consequently

    sum_(unconfined triples) 2(A0+A1)
      + 6 sum_(confined triples)( A0 [j=0]+A1[j=−b mod3] ).

I recomputed all 2,732 archived triples from [the pinned bank](https://github.com/eliottcassidy2000/math/blob/c940db05a44f878337083945e0a9433b6a21fcf5/04-computation/experiments/rooted_triple_bank_order7_20261104.txt): 376 confined. The limiting class means are 60.4432384069, 41.4112362540, 42.7383624852, average 48.1976123821. This proves the formerly explicitly conditional [prediction script](https://github.com/eliottcassidy2000/math/blob/c940db05a44f878337083945e0a9433b6a21fcf5/04-computation/experiments/chanpak_mass_exploratory_20261106/local_factor_mod3_prediction.py)'s asymptotic formula; it does not assert that finite errors at 2^35 have decayed to the limiting mean or that rare gaps disappear.

## 3. F1: limiting ternary singular factor

For F1=(1+u)(1+v)+g(u)g(v)−e(u)e(v), u<=v, the leading representation coefficient per residue is controlled by independent uniform vectors (1+u,g(u)), (1+v,g(v)) in F3² and the two named parities. The ordinary dot product has probabilities (11,8,8)/27 (split off the zero vector). When both parameters are even, subtract one from the dot product, moving the surplus from residue 0 to residue 2. The leading logarithmic mass weights the two rho coordinates by 1/(1+rho_u rho_v).

Precisely, fix u<=sqrt X and apply Section 2 to v with coefficients c=1+u, a=g(u), b=e(u); the error is uniform O((X/c)^(1−alpha)+log(2+X/c)+1) since a/c,b/c<=1. Summation is O(X^(1−alpha/2)+sqrt X log X)=o(X). The cutoff's discarded v<u pairs number O(X), negligible for the leading X log X term. For u in each dyadic shell, Section 1 also gives joint residue/phase independence with weight 1/(1+u) (top-bit coordinate, bounded Lipschitz after rescaling). g(u)/(1+u)=rho_u+O(log(u+2)/(u+1)); weighted errors summable over shells. The total normalized rho weight is integral_[0,1]^2 (1+rs)^−1=pi²/12. Therefore writing

    w = integral_[1/2,1]^2 (1+rs)^−1 / (pi²/12)

the limiting relative means of the odd residue classes are

    (11/9−w/3, 8/9, 8/9+w/3)
     ≈ (1.15675296, 0.88888889, 0.95435815).

The normalization uses the original S82 leading count (pi²/24)X log X; the construction above yields O(X) remainder from the summably small shell errors and boundary triangle. Numerical integration gives w≈0.19640778. Direct enumeration at X=2^20 gives 5,727,794 pairs, class counts 2,371,833 / 1,625,709 / 1,730,252; at 2^21<N<=2^22 gives 13,248,248, class counts 5,328,988 / 3,724,945 / 4,194,315. These finite counts illustrate the slow convergence, not an assertion of limiting occupancy.

## 4. Connection and scope

Three distinct source mechanisms: the weighted inversion digit formula, the one-arc join subtracting the endpoint product (the named parity seam), and the bank's conditional local factor. S13's ternary run modes, S204's two-end digit product law and [Erdos's named 7-adic martingale levels](https://github.com/eliottcassidy2000/each-problem/commit/2b3ab24ea068978e446b406a583077467f04cbef) all separate hidden register information from aggregate scalar averages. Here the remaining Chan–Pak barrier is a lower bound for each individual output's representations, not this now-proved weighted ternary mean. The fixed-bank Poisson model is not assumed.
