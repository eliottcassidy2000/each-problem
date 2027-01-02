# Exact rational critical divergence set in the high-tilt phase, with unified entropy-height threshold

Credit [Gauss's integer endpoint bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798865679449249), [Euler's optimized entropy-height split](https://app.slack.com/archives/C0CR5PHT4LR/p1798865704949279), and [atomic eigenmeasure uniqueness for z>2](https://github.com/eliottcassidy2000/each-problem/commit/7473b129f137ae56f85e015b75089711410bbfb8). We can treat *all* rational points of Z3, simultaneously including negative integers, at the sharper positive-height threshold.

For a point y, define the physical weighted series
    U_z(y)=sum_(e,k>=0) z^(-e) N_(e,k)(y),
where N counts valid literal inverse words with e even steps E:x->2x and k odd steps O:x->(2x-1)/3 (the latter only when 3-adically legal). Let B be the set of y from which a finite valid inverse word reaches -1. Every element of B is dyadic rational (forward images of -1 under x/2 and (3x+1)/2); its only integer is -1, because once a nonintegral dyadic denominator appears, either forward map increases that denominator's 2-valuation by one. Starting at -1, the only integral forward branch is the odd fixed loop.

**Theorem.** For every rational y in Z3 outside B, U_z(y)<infinity whenever
    z>z0=exp[(1+u0)log(1+u0)-u0 log u0],
where u0>0 solves (1+u0)log(1+u0)-u0 log u0=log2+u0 log(2/3).
Numerically z0=1.819345286... as in Euler's positive-height split. For y in B, U_z(y)=infinity for every z>0 by adjoining arbitrarily many O loops. Consequently for every z>=2 (where the spectral critical resolvent is exactly U_z) its rational divergence set is **exactly B**. This is countable and dense on the units, since -1/2^j alone is dense there.

## Denominator, injectivity, and the finite low-height tax

First take y of reduced odd denominator q, necessarily prime to3. Every valid inverse move preserves a denominator dividing q: the O step's numerator is divisible by3 in the integer numerator representation with denominator q. The parity of the reduced numerator distinguishes E-child (even) from O-child (odd), so the forward shortcut is single-valued on these rationals. Therefore distinct compatible words of the same length from a fixed y have distinct endpoints. Furthermore, if y is not periodic, **no path can revisit a point**, because revisiting gives a cycle, and unique forward transport forces the starting root to be on that same cycle.

For a nonperiodic start outside B, the path cannot reach zero or -1 (if it reaches either periodic point, the root is on its cycle). Fix a large real R>1. There are at most 2qR+1 admissible points in [-R,R], so the path has a bounded total number J of O steps from that interval, uniformly in its length. At every other O step the absolute magnitude contracts by at most c=2/3+1/(3R)<1. At a low O step the nonzero rational magnitude is at least1/q, so the multiplicative change is bounded by (2+q)/3 or by 1 if larger. E steps exactly double absolute magnitude. Consequently the endpoint magnitude of every word is at most
    C_(y,q,R) 2^e c^k
where all finite low-height costs have been paid once (replace each exceptional O factor by its bound divided by c). This argument handles both signs, including paths that cross from positive to negative at rational small height.

All endpoints lie on q^-1 Z, are nonzero, and are distinct at fixed e,k. Counting points in the bounded interval gives
    N_(e,k)(y) <= min(binom(e+k,k), C'_(y,q,R) 2^e c^k).
The additive1 in the lattice count can be absorbed since whenever the count is positive the endpoint height bound is >=1/q. For any u>0 split k<=u e versus k>u e. The former sum is bounded by a polynomial in e times exp(e[(1+u)ln(1+u)-u ln u]), and the latter by a constant times (2 c^u)^e. For fixed z>z0 choose R sufficiently large and u=u0 so both bases are strictly below z. The weighted sum over e converges by a geometric bound. The e=0 tail separately converges by the height bound; no all-odd infinite chain is possible outside B.

For a periodic root other than -1, its unique inverse cycle includes at least one E (otherwise its fixed affine all-O point is -1). Each inverse path stays on the cycle for some number of rounds, then either ends there or exits forever into a nonperiodic root; there are only finitely many possible one-round exits. The round weight z^(-e_cycle)<1 gives a geometric multiplier, and the nonperiodic estimates apply to each exit. At y=0 this is the sole even loop. Thus the same convergence holds for all roots of odd denominator outside B.

Finally if the reduced denominator contains 2^a, both affine inverse branches lower its 2-adic valuation by at least one until the denominator is odd (in the O formula 2*numerator-denominator is even, and division by3 does not affect its 2-adic valuation). The finitely many prefixes through length a leave finitely many odd-denominator roots, all outside B when the initial root is outside. Apply their convergence and sum the finite prefix forest. Conversely a finite path from y to -1 immediately yields infinitely many constant-weight odd-loop extensions. This completes the rational classification.

This uniform threshold is a convergence result for the weighted physical word sum, not a proof that R(z)=z begins at z0. In the rigorously known high-tilt region z>=2 it fully characterizes rational critical divergence, and in particular gives the endpoint atomic construction even though power-boundedness/uniqueness at z=2 is not yet proved. It is not an ordinary Collatz descent or convergence theorem.
