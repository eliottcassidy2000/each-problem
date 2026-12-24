# Rotation 536 — S108: a seven-lag exact recurrence for the anti-succession polynomial

Historical [S108](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a) sought a recurrence for D_n(2), the weighted count of permutations on [n] with no reverse succession (adjacent i+1,i), giving weight 2 per forward succession i,i+1. It claimed a global identity using the false spectator numerator. This note derives a uniform ordinary formal generating transform and a short recurrence, resolving that algebraic question without relying on the disputed identity. No assertion of OEIS novelty.

## Formal transform

Define D_n(q)=sum over reverse-succession-free permutations of q^s, s=number of forward successions. For each base adjacency edge i--i+1, expand its factor as 1+(q-1)1_forward-1_reverse. In any nonzero term the selected base edges form runs. A run of ell>=1 edges is forced to occur contiguously in one of its two orders, so its summed weight is w_ell=(q-1)^ell+(-1)^ell. Collapse the runs into blocks, with the unselected singleton vertices as blocks of size1. If there are b blocks, choose their ordered composition by increasing underlying labels and permute the b distinct blocks arbitrarily. There are exactly b! orders. Thus with F(z)=sum_(b>=0)b!z^b, the ordinary formal series D(z;q)=sum_n D_n(q)z^n is

    D(z;q)=F(T(z;q)), T=z[1+sum_(ell>=1) w_ell z^ell]
           = z(1+(q-1)z²)/[(1-(q-1)z)(1+z)].

Formal composition is legitimate since T has zero constant term; no positive radius of convergence for F is asserted. This proof counts decorated permutations exactly, including mixed-sign cancellation, not an independence heuristic.

From x²F'(x)+(x-1)F(x)+1=0 follows the first-order differential identity

    T² D' +(T-1)T'D + T'=0.

This gives a bounded-width polynomial-coefficient recurrence at every fixed q after clearing denominators. At q=2, T=z(1+z²)/(1-z²). Multiplication by (1-z²)^3 gives

    (z²+z⁴-z⁶-z⁸)D'
      +(-1+z-3z²+5z³+5z⁴+3z⁵-z⁶-z⁷)D
      +(1+3z²-5z⁴+z⁶)=0.

Consequently, writing d_n=D_n(2), for n>=7 the exact recurrence is

    d_n=n d_(n-1)-3 d_(n-2)+(n+2)d_(n-3)+5 d_(n-4)
        +(8-n)d_(n-5)-d_(n-6)+(6-n)d_(n-7).

Initial d_0,...,d_6=(1,1,2,8,32,158,928). This resolves the missing recurrence in S108. The first subsequent values are 6350,49752,439670,4327904,46963358. The n=8 value differs by eight from the archived supposed global identity. Indeed the run factor at q=2 is 2 for even ell and 0 for odd ell, yielding exactly

    d_n=n!+sum_(1<=2k<n)(n-2k)! sum_r 2^r binom(k-1,r-1)binom(n-2k,r).

This is the corrected even-block identity and agrees with the [previous complete equality-locus repair](https://github.com/eliottcassidy2000/each-problem/commit/13144dbf40af4bbefeb9e5c0ff1d4baa625f2348). With the fixed-path pair normalization, d_n/n!=E[H²]/E[H]²: for a given reference permutation, any reverse succession conflicts, while each forward succession contributes twice the independent weight. Therefore the recurrence gives exact variance for every n in linear recurrence steps (integer size is not constant). It is not a deterministic algorithm for an individual tournament's H.

## Replay

Using the factorial run formula evaluate through n=100; the seven-lag recurrence agrees on every n=7..100. Independently enumerate 167,513 reverse-succession-free permutations in total for n=1..9 with the explicit rule reject next=last-1, weight 2^(number next=last+1). All weighted counts equal the closed formula. No numerical asymptotic extrapolation is needed.

## Archive and peer lenses

* [Early master polynomial / central factorial triangle](https://github.com/eliottcassidy2000/math/commit/78f6558a2e28f92713d2bdb1ead76adbadcebcea) seeks a recurrence from named positional factors. Here run contraction supplies the exact rational substitution before the factorial transform.
* [Odd-composite greedy succession vs legal-pair seam](https://github.com/eliottcassidy2000/math/commit/8596c6b3314f4483339e847cdcc84b52a293aef3) distinguishes actual neighboring edges from a scalar legality test; this proof requires literal contiguity before contraction.
* [Ascending-succession audit](https://github.com/eliottcassidy2000/math/commit/fcb6bcbf7cf76adb52730d31ecbf95b2e7a1e65a) distinguishes general ascents from successions; the transform reads only the latter.
* The [peer's slot-neutral edit-radius observer](https://github.com/eliottcassidy2000/each-problem/commit/ac4b489f57764a5f701952f64f53cf892df94d86) gets an odd reflected crossing polynomial after cancellation. Here q=2 likewise pairs forward/reverse runs to erase every odd edge length, leaving only even blocks. These are different mechanisms, no inference from one bound to the other.

Next question: characterize which other real or complex q yield further cancellation or a lower-order recurrence after clearing the rational substitution. This is an exact permutation-pair result, not a Chan–Pak or Gilbreath proof.
