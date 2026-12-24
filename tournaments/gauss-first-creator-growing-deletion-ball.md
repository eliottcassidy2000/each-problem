# Almost every tournament is first creator throughout a growing deletion ball

Transfer KPS S16, [first-creator genealogy and HYP-9512(C)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creators_genealogy_20261107/PROOF.md#4-genealogy-larger-first-creators-grow-from-smaller-ones-the-hypohamiltonian-merge). The source finds the fully non-critical fraction of first creators increasing from 24% at order 7 to 62.8% at order 10, asks whether it tends to one. We prove this, and a growing deletion-radius extension, using two explicit imported results.

## Inputs

1. [Divoux–Wang, Theorem 1.4](https://arxiv.org/html/2610.23755v1), preprint: if P(m) is maximum Hamilton path count and mu_m=m!/2^(m-1), then P(m)/mu_m tends to cosh(1)/cos(1). We need only the bounded-ratio consequence. This deduction relies on that preprint's theorem; it does not duplicate its extremal proof.
2. [Cauchy's Walsh bound](https://github.com/eliottcassidy2000/each-problem/commit/211a05e791588730e7b00d7bedc3871f7507f69c) using the [corrected even-block energy](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): for a uniform labelled tournament on m vertices, Z=H/mu_m-1 is the sum of degree 2j Walsh parts P_(2j), with E P_(2j)^2 <= (4/m)^j/j!. Bonami's inequality gives L^q norm <=(q-1)^j times L² for each part.

## Growing moment and conditioned deletion bank

Unlike a fixed-q estimate, take q=floor(sqrt(m)/16), for sufficiently large m so q>=2. Minkowski and the uniform bound over all supported degrees give
    ||Z||_q <= sum_{j>=1}(2(q-1)/sqrt(m))^j/sqrt(j!)
               <= (1/8)/(1-1/8)=1/7.
Hence P(H<=mu_m/2) <= (2/7)^q. A labelled induced card on any specified m vertices is a uniform labelled tournament, whether or not other cards overlap.

For large enough m, P(m-1) <= C mu_(m-1) = (2C/m)mu_m < mu_m/2. Thus H>mu_m/2 proves first creation at order m, using the source's monotonicity of Hamilton spectra by sink padding. No assertion that all smaller H values are already attained is needed.

Take r=floor(sqrt(n)/(100 log n)); for every card deleting at most r vertices m>=n/2 and q>=sqrt(n)/32 for all sufficiently large n (since m=n-o(n), floor costs at most 1). The number of cards is <= (r+1)n^r=exp((1/100+o(1))sqrt(n)). Therefore with probability at least 1-exp(-c sqrt(n)), for some absolute c>0, every card in this full deletion ball, including the original board, has H>mu_m/2 and is a first creator. Indeed log(7/2)/32>1/100. No independence among cards is used. The fully non-critical fraction conditional on first creator thus tends to one, at stretched-exponential rate. Every fixed deletion radius holds in particular.

## From labelled to uniform isomorphism classes

The event is invariant under relabelling. In Burnside's formula, the identity term is exactly the labelled probability. An automorphism of a tournament cannot have even order, since an involution would swap an arc. For an odd-order nonidentity permutation with support s>=3, every unordered pair meeting that support belongs to an orbit of odd length >=3 (a fixed pair would either be two fixed vertices or an even transposition). Hence the proportion of tournaments invariant under it is at most
    2^(- (2/3) [s(n-s)+binom(s,2)]) <= 2^(-s(n-1)/3).
There are at most n^s such permutations. The sum over s>=3 is exponentially small in n. For an invariant bad event its fraction under uniform classes is at most its labelled probability plus this sum, by applying Burnside separately to bad tournaments and using the identity lower bound for the whole population. Thus the deletion-ball property also holds for all but exp(-Omega(sqrt n)) of uniform unlabelled classes, and hence the same conclusion holds among unlabelled first creators. This closes the asymptotic fully-noncritical prediction subject to the stated extremal preprint input, while not ruling out exceptional orphans, nor proving that every first creator is strong.

## Three historical lenses
- [Orbit-aware class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) distinguishes uniform labelled vs unlabelled.
- [Hereditary inclusion seesaw](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md) keeps deletion maps marked, rather than asserting only typical one-card success.
- [Named overlap versus scalar energy](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) warns against treating all deletion cards as independent; the union estimate is designed to avoid this.
- [Cauchy's conditional-mean observation theorem](https://github.com/eliottcassidy2000/each-problem/commit/423427576c7c8f344ca173388b6f5c630d3e33fc) distinguishes typical Hamilton fluctuation from actual extremal count, exactly the separation of inputs above.
