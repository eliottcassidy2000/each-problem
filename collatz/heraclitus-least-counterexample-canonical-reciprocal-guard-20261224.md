# Least-counterexample canonical inverse receipts: reciprocal guard and unbounded nonrepeating horizon

Extend [Boole/Kaczynski's canonical inverse receipt restriction and 24-step sieve](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba). The source establishes that a least positive nonconvergent integer n must use the canonical inverse word (shortest among the same odd count and ternary domain, then largest intercept) for every prefix with at most 2n odd moves. The actual height mark gives an exact multiplicative improvement.

## 1. Exact reciprocal guard

Use the ordinary shortcut T. On the actual forward prefix of length h with k odd moves write T^h(n)=(3^k n+C_h)/2^h and D_h=C_h/3^k as in the peer's proof. If z is the state immediately before an odd move, the affine recurrence gives exactly

    n+D_new=(n+D_old)(1+1/(3z)).

Even moves leave D unchanged. Consequently

    1+D_h/n = product_(odd departures z) (1+1/(3z)).

Every departure is at least n for a least counterexample. A same-odd-count legal inverse receipt shorter by d≥1 yields a positive x with x≤2^(-d)(n+D_h); the inverse operations on legal positive integers preserve positivity. Thus if the displayed product is <2^d that receipt would furnish a smaller nonconvergent start, impossible. In particular the exact canonical guard is product<2, certified by sum_(odd departures) 1/z≤3 log 2 (strictness of log(1+x)<x for nonzero x). At equal length, choosing the larger intercept would always give a smaller positive start, so the largest-intercept tie restriction does not need this guard at all.

## 2. Elementary distinct-unit horizon

A least counterexample n is odd (otherwise n/2 would be smaller). After its first odd step all states are units mod3, including all later odd departures. On a prefix with no repeated integer vertex, the k odd departures are distinct. Their increasing arrangement z_j, 0≤j<k, therefore satisfies

    z_j ≥ n+3j−2.

Indeed the odd units are the two residue classes 1,5 mod6, their successive spacings alternate 2 and 4, and the only possible extra odd nonunit is the initial n itself. If n is such an exception, the smallest eligible ordered list begins n,n+2,n+4,n+8,n+10,..., which obeys the bound. If n is a unit no exception is needed and even the n+3j−1 bound holds.

For n>5 put L_j=n+3j−2. Since
    1+1/(3z_j) ≤ 1+1/(3L_j) < (L_j/(L_j−3))^(1/9)
(the strict inequality follows by taking logs and comparing x with −log(1−x)), telescoping yields with k≥1

    1+D_h/n < ((n+3k−5)/(n−5))^(1/9).

Thus every no-repeat prefix of a least counterexample n>5 with
    k ≤ floor(511(n−5)/3)
odd moves must use its canonical receipt. The factor approaches 170.333... n, rather than 2n. At longer nonrepeating prefixes any receipt shortening by d with 3k≤(2^(9d)−1)(n−5) is still impossible. This is a height-dependent near-optimality condition, not a conclusion that the orbit falls.

## 3. Uniform thin-orbit theorem removes the horizon altogether for sufficiently large n

The archived [uniform thin-orbit ballot bound](https://github.com/eliottcassidy2000/math/blob/7b38a14cd16502c890e604edbd7fc6f373cb99cd/research/collatz-thin-orbit-logarithmic-ballot-improvement.md) proves for any nonrepeating positive orbit segment the number of visited values at most X is O(X^H(log X)^B log log X) with H=H_2(log_3 2)<1, and an absolute implied constant; the proof uses uniform dyadic-cylinder counting and a bootstrap by charged first drops. The subsequent [summable reciprocal carry note](https://github.com/eliottcassidy2000/math/commit/09b19c8122892b2cdb75af82da0f3029b69fb8f7) explicitly sums this estimate above any lower boundary. Applying it to all actual departures of the least-counterexample nonrepeating segment gives

    sum_(odd departures z) 1/z
        ≤ O(n^(H−1)(log n)^B log log n) = o(1)

uniformly in the length. Indeed the dyadic shell [2^j n,2^(j+1)n) contributes at most N(2^(j+1)n)/(2^j n), and H−1<0 makes the geometric series summable even with the fixed logarithmic factors.

For all sufficiently large hypothetical least counterexamples n, this total is <3 log2, irrespective of the odd count. Therefore **every prefix prior to the first repetition must be canonical, with no finite height/odd-count horizon**. In particular, a sufficiently large least counterexample whose forward orbit never repeats would have an infinite exactly canonical forward tape. The argument does not compute the absolute threshold n0 from the imported asymptotic constant; it cannot be combined with computational verification up to some particular height without first making that constant effective. Nor does it eliminate cycles, prove the infinite canonical tree has no positive realizations, or show a least counterexample exists.

Three archive lenses: the [reciprocal carry identity](https://github.com/eliottcassidy2000/math/commit/09b19c8122892b2cdb75af82da0f3029b69fb8f7) gives the summable rather than elapsed-time tariff; [canonical exact-depth fiber extinction bound](https://github.com/eliottcassidy2000/math/commit/6d1f98ebde769fdcdaec8f9d5fe96939c5a65142) controls a set of possible seeds, not this same-odd-count shortest word; [unequal-height canonical seams](https://github.com/eliottcassidy2000/math/commit/eafd2b86b24cad149d87eb37e64a00948c7b609c) distinguish shared marked records from independent rescaling. Here no inverse competitor is sampled or assumed independent: its shorter length and common legal residue are the actual witness. No ordinary convergence claim.
