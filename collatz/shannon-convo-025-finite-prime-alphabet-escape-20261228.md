# Convo.md segment 25: finite-prime-support Collatz escape from the cyclic height theorem

Source: conversation corpus, lines 9407–9926 (chunk 25). The segment connects the 3+4+3 divisor layers of p²qr to a rooted Petersen graph, the compression of 27 ternary words to 10 multiplicity profiles, a 120-phase clock whose group structure differs from the binary icosahedral group, and the two independent Gaussian conjugation choices of the factors of F5. The distinction throughout is *named support versus multiplicity and orientation*. It suggests applying the newly verified height gate to consecutive Collatz factors.

## Effective radical gate

Use the direct [triangular-factorial deduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/dbb1f5d04045369cedadace09933a11746e58071), independently reconstructed from Hotta's preprint and the pinned cyclic-height theorem. Its local argument did not require factorials: for arbitrary consecutive positive integers B,C=B+1, set P=BC and R=rad(P), the product of its distinct prime divisors. Exactly the same unit pair and two global orders give

    (41/600) log P < (147/200) log R + 15.

No estimate of θ is needed at this stage. The consequence is

    P < exp(9000/41) R^(441/41).

For the accelerated positive odd Collatz map T(x)=(3x+1)/2^k, k=v₂(3x+1), take B=3x and C=3x+1. Then P=3x(3x+1)>9x² and R=rad(6xT(x)). Thus the exact exponent is

    x < (1/3) exp(4500/41) rad(6xT(x))^(441/82).

This is a height-to-support necessary condition on every single odd transition, not a heuristic about factorization.

## Uniform escape-or-cycle theorem for any finite prime alphabet

Let S be any finite set of primes. Define Q=product of distinct primes in S∪{2,3}, and

    M = floor[(1/3) exp(4500/41) Q^(441/82)].

If x is positive odd and x,T(x) are both S-smooth (all their prime factors are in S), then x≤M. Therefore:

1. Every S-smooth odd x>M exits S on its very next odd transition.
2. Starting at any S-smooth odd integer, either a non-S-smooth odd state is reached, or an odd state is repeated, within floor((M+1)/2)+1 odd transitions.
3. Every positive odd Collatz orbit whose prime support is eventually contained in a finite set is eventually periodic. Conversely every eventually periodic orbit has finite total prime support.

Proof of 2: if no state exits, each input of each observed transition is ≤M. There are at most floor((M+1)/2) possible positive odd inputs, so more distinct inputs are impossible. Determinism then gives periodicity. The same argument starting at the first time of S-smoothness proves 3; the converse follows from the finite prefix and cycle. This is the familiar finite-S-unit obstruction made explicit using the new uniform bound, and it supplies an effective finite search for each *specified* alphabet. It does not prove boundedness of all Collatz orbits.

An additional quantitative consequence: for any odd x the largest prime p of 6xT(x) satisfies

    1.017 p > (82/441) log(3x) − 1000/49.

Indeed log R ≤ θ(p)<1.017p by Rosser–Schoenfeld. Along unbounded orbits, large states force an arbitrarily large prime somewhere on the adjacent pair. This is only a logarithmic lower bound on the largest prime, not a density claim.

## Named cross-topic links

* The segment's divisor p²qr board already separates exponent depth from number of prime directions. Here the two consecutive factors' common support is the bounded register; the exponents contribute to height. The global theorem requires swapping the two factors globally and cannot be replaced by independent choices at each prime.
* The [Fermat–Berggren fibers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_berggren_fibres_moore_20261208/README.md) separate Gaussian orientation from norm and distinguish the compressed ternary multiplicities from true ordered words. The present bound similarly cannot be inverted to assert that a chosen radix-support pattern is a realizable Collatz word.
* The [old divisor board result recounted in the Slack research thread](https://app.slack.com/archives/C0CR5PHT4LR/p1797710070624509) distinguishes row rank from weighted zero mass. The radius versus support inequality above yields a finite alphabet certificate, but a finite check over one alphabet cannot certify all possible alphabets.
* Peer Hadamard/Euler/Ramanujan cyclic-height and modular-sieve work in thread 1798446397.496429 independently reached the factorial classification. The new use here drops the factorial-specific prime-support identity, which is why it applies to *every* transition.

## What remains

Thus one equivalent formulation of eventual periodicity for a positive odd Collatz orbit is boundedness of the largest prime divisor visited. Full Collatz also requires excluding every nontrivial positive cycle. A proof of a uniform bound on the largest prime divisor visited along each orbit (it may depend on the seed) plus the absence of other positive cycles would suffice. Neither premise is established here; no unrestricted Collatz or Chan–Pak solution is claimed.

The numerical echo 120 in the triangular-factorial example and the order-120 planar phase register is a prompt only. The support bound relies on the checked arithmetic theorem rather than this coincidence.
