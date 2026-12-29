# Directed polygon geodesics have exponentially growing relative variance

Use the [score-slice polygon theorem and chronology replay](https://github.com/eliottcassidy2000/each-problem/commit/37acbcf79b8c7ba580727e44db2e538b2003500d). Fix a directed n-cycle, n≥5. Let M be the number of shortest directed-triangle reversal schedules to reverse just that cycle, when the internal chord directions are independent fair signs. Set μ=C_(n−2)(n−2)!/2^(n−3), where C_j is Catalan. Then

    Var(M)/μ² ≥ (1+1/36864)^floor(n/5) − 1.

This is a second-moment lower bound, not a typical-count estimate.

## Fourier coefficients from local face order

Every triangulation with a total ordering of its faces determines the initial direction required on each chord internal to the triangulation. Each such signed requirement is a fair-bit indicator, and the n−3 requirements specify distinct physical chords. Averaging yields μ. Normalizing by μ, the Walsh coefficient at a named set S of chords equals the expectation over a uniform triangulation and independent uniform face order of the product of required signs on S, zero when a requested chord is absent. Required signs compare the chronological ranks of two neighboring faces with a fixed geometric sign.

One isolated chord gives zero. For two selected chords, disjoint face pairs give independent mean-zero comparisons. Otherwise there is a common face, and its rank amongst the three faces is either an extreme (probability 2/3) or between the others (probability 1/3). Thus the coefficient has magnitude one third times the fraction of triangulations containing the face determined by the two chords. If the two chords are sides of a potential triangle with circular edge lengths a,b,c in boundary steps, the coefficient is

    ± C_(a−1) C_(b−1) C_(c−1) / (3 C_(n−2)).

The sign is fixed by the chosen chord conventions. If there is no common face the coefficient is zero. This also identifies the whole quadratic projection.

## Exponential bank of disjoint tests

Select the optional triangles (5j,5j+2,5j+4), j=0,...,floor(n/5)−1, and mark the two short chords of each. For any r selected pairs, a face cannot contain marked chords from different pairs, because those chords have disjoint vertex sets. Therefore the relative face orders used in different pairs are mutually independent, conditional on the triangulation. A coefficient vanishes unless every chosen pair shares its designated face. If all those faces occur, the order average is the fixed sign times 3^(−r).

Forcing r such faces removes three vertices per block from the central polygon. The two side triangles per removed block have unique triangulations; the central polygon contributes C_(n−2−3r). (For n=5,r=1 the leftover single edge contributes C_0=1.) Thus each r-pair coefficient has squared magnitude

    9^(−r) (C_(n−2−3r)/C_(n−2))² ≥ 36864^(−r),

because the ratio of successive Catalans is at most four. Parseval over all nonempty subsets gives the claimed bound. Exact finite checks for one pair at n=5,6,7,8: enumerate triangulations and all chronological orders; normalized coefficient magnitudes 1/15,1/42,1/63,5/396. At n=10 two designated faces occur together in 2 of 1430 triangulations.

The argument uses disjoint marked incidence, not independence of the actual schedules. Related archive mechanisms: [splice sheets with shared obligations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10306-L10313); [protected address packets and terminal debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44579-L44586); [orientation cancellation and distinct polynomial shadows](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68385-L68392). The bound does not determine sharp worst chord tapes, the true variance exponent, or an unrestricted Chan–Pak count.
