# A tilted synchronization obstruction at the entire fixed-weight clock

Let T(n)=n/2 on even n and (3n+1)/2 on odd n. Fix any nonzero integer shift d. On the dyadic shell [2^m,2^(m+1)), condition the first m shortcut parity letters of y to have exactly q ones, with q/m→α in (1/2,1). Then at least a fraction **2α−1−o(1)** of those actual starts satisfy

    T^m(y+d) / T^m(y) <= 2/3 + o(1).

Thus they do not merge synchronously by time m. This extends [Hadamard's tilted initial-clock obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798739152541909) past the short hypergeometric prefix to the full conditioned clock. It applies in particular at α=.609089... used in the [one-shot image bound](https://github.com/eliottcassidy2000/each-problem/commit/3f40a982d73ab0559761e9ad001b3314079dc6ac), giving a nonmerge fraction at least .218179... on that stratum. It is not a lower bound on the number of distinct global images: many other displacements can still coalesce.

## First negative excursion under an iid tilt

Use the [coupled slope register](https://github.com/eliottcassidy2000/each-problem/commit/d08c4d14bdd89a004a6a229c0b906d16f4353458), but give the y parity letters iid Bernoulli(p) with p>1/2. On every stopped cylinder the future y word has this law. The first mismatch is after the deterministic v2(d) matched moves, and its slope goes to −1 with probability p. Each later mismatch is decided before reading its bit (it is equivalent to an odd current offset), so the embedded slope walk jumps down with probability p and up with probability 1−p. At nonzero slope s a waiting period of at least R fixes a dyadic residue of depth max(0,R−v2(3^s−1)), or is impossible. Under the tilted address law its probability is at most p^max(0,R−v2(3^s−1)). In particular the next mismatch occurs almost surely. Starting at −1 the return probability is (1−p)/p, by biased gambler's ruin. The probability of going negative at the first mismatch and never returning is 2p−1.

A late *finite* return is exponentially unlikely in a square root of the clock. More precisely, if τ is the first return from the first mismatch and U is large, then

    Pr(U < τ < ∞ and first mismatch goes to −1) <= C exp(−c sqrt(U)).

The constants can be uniform for p in a compact subset of (1/2,1) and fixed d. Among returning walks, having at least K mismatches before return has probability O((2 sqrt(p(1−p)))^K): count all jump strings ending at zero, which have prescribed numbers of up and down jumps differing by one, and sum the geometric bound. If a late return uses fewer than K mismatches, some wait exceeds U/(2K); while processing the first K mismatches, |s|≤K+1 and v2(3^s−1)≤2+log2(K+1). The preceding conditional waiting bound and union bound cost at most K·p^(U/(2K)−O(log K)). Choose K of order sqrt U.

## Fixed-weight transfer through all m letters

Tilt at p=q/m. Conditioning on exactly q ones among the first m letters gives the uniform fixed-weight word law. Its first u letters differ in TV from iid Bernoulli(p) by at most u(u−1)/(2m), by sampling labeled sites with versus without replacement. Use u=ceil(A(log m)^2) with A a large fixed constant. Hence the early event that the first mismatch went negative and has not returned by u has conditioned probability at least 2p−1−O(log^4(m)/m). Any first return between u and m is contained in the late-finite-return event above; conditioning multiplies the iid bound by at most O(sqrt m) because the conditioning has probability asymptotic to [2π m p(1−p)]^(−1/2). Choosing A large makes the subtracted error negligible. Thus a fraction 2p−1−o(1) of full fixed-weight words retain negative slope through m.

The m-bit shortcut parity chart is a bijection on residues mod 2^m, and the dyadic shell contains each residue once. Accordingly this is an exact physical fraction, not a model for integer parity independence. At time m write the literal integer endpoint as 3^u(n+S)/2^m with 0≤S<2^m. Negative slope means u_x−u_y≤−1. Since y≥2^m and d is fixed,
```
T^m(y+d)/T^m(y) <= (1/3)(y+d+2^m)/y <= 2/3+o(1).
```
No accidental unequal-slope integer coincidence is possible on this event. Since equality at any previous time persists, this controls the whole synchronous clock, without charging one exceptional integer per cylinder.

Archive parallels: [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) separates a central conditional band from a pointwise rate; [parity-cylinder descent obstruction](https://github.com/eliottcassidy2000/math/commit/3f44c026e2cff50c1f4e98812d83177aa6a92fe8) keeps the physical height separate from the symbolic choice; [stopped-cylinder comparison](https://github.com/eliottcassidy2000/math/commit/a8cd89a3bb90ab0211dda94349d3ec8345713c7a) distinguishes a resolved finite prefix from permission to resample a later state.
