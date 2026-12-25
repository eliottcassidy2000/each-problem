# Full CRT representation counts in short one-feedback windows

Continue the [physical-cutoff count](https://github.com/eliottcassidy2000/each-problem/commit/52dc366691c01c7dc61689dfe3cd575dc45d7cde), with B(n) and c(n) as there. Fix 0<epsilon<1/2. For X^(1/2+epsilon)<=W<=X and for every positive modulus M<=2^(eta_epsilon sqrt(log2 X)), uniformly in residue r, the number of reflected address orbits whose coefficient is in [X,X+W) and congruent to r mod M is

    W log(2)/M · (1+O_epsilon(2^(-delta_epsilon sqrt(log2 X)))),

for positive eta_epsilon and delta_epsilon. Moduli need not be odd. This is a local *representation* theorem rather than a theorem on distinct values or exact collisions.

## Verification of the mixed CRT character bound

Write M=2^a m (m odd), K=2M, and f(n)=(B(n)-1)/2. State n modulo K and f modulo M is closed under appending bits. Consider a nontrivial character on f, with dyadic component of order 2^b. If b>=1, set j=a-b, T=K/2^j=2^(b+1)m. For n=2^j u+r0, with u even and 0<=r0<2^j, pair n with n'=n+2^j. The difference between the two K-shift B increments, by the suffix formula, is
    [B(u+T+1)-B(u+T)]-[B(u+1)-B(u)] = -T/2.
Indeed B(v+1)-B(v)=-v/2-((v/2) mod2) for v even, and T/2 is even. The corresponding f increment difference is -2^(b-1)m. Its odd phase is trivial and its dyadic phase is -1. The K consecutive candidates in an aligned first block split into K/2 such pairs n,n'. Pick one of the two step-K edges with phase distance at least sqrt(2), since their phases are opposite. All chosen edges are disjoint inside two consecutive blocks of K addresses; each has matching output address mod K. The length ceil(log2(2K)) suffix interval starts at a multiple of 2^(j+1), so this choice is available for every incoming integer. It gives constant Fourier loss by pairing, as in the odd-modulus proof.

For a character trivial on the dyadic part, take the odd-m pair bank for B (division by two modulo m is permitted). Append the common bit 1 and then any common word of length a to each pair. Their final addresses match modulo 2M and the odd difference in f is preserved: each paired address first differs by 2m and subsequent B increments are congruent modulo m because previous address and parity agree. These completions supply the same paired fraction of the enlarged bit bank. Thus for every nontrivial f character the uniform Fourier sup-norm loss is exponential in t/log(2M) on t free middle bits, with arbitrary bounded terminal address test and fixed trailing digits, as in the previous proof. To read c(n), note c(n)=f(n)+ceil(n/2), and the second term modulo M is a function of the address modulo K.

## Count the rectangles inside the short window

Any relevant n is between X-O(log X) and 2(X+W), by c(n)=n(1+y(n))/2+O(log n), where y is the binary reversed-complement fraction. Hence all relevant address shells have k=log2 X+O(1) bits. Put J=floor((1-epsilon)log2 X/2), freeze the first and last J bits, and mix the remaining t>=epsilon log2 X-O(1) bits. The number of addresses in each rectangle equals its continuum product measure with coordinates n,y. The rectangles wholly inside the prescribed coefficient window, and those meeting its boundary, have total measure respectively W·2log 2+O(B0) and O(B0), where B0=X 2^(-J)+log X. For each fixed trailing window the two cutoff curves select an n interval, and thickening its endpoints by O(B0) gives these bounds on summing the y windows. In particular B0/W=O(X^(-epsilon/2)).

Crucially, apply the same residue mixer on the *whole boundary rectangles*: the residue-specific count discarded there is O(B0/M + B0 exp(-c t/log(2M))), not merely O(B0). Sandwiching the short physical window between the inner and outer rectangle unions now gives the claimed relative error for addresses if eta_epsilon is small enough. The continuum measure is the integral of 2W/(1+y) over 0<=y<=1, independently of X. Reflection preserves c, and at most O(sqrt X) addresses in the entire height range are fixed by reverse-complement. This contributes o(W/M) with the claimed exponential-in-sqrt-log error and halves the leading count.

In particular every interval above the square-root scale contains a physical coefficient in each compatible residue, with a count rather than just existence. This still leaves the common-integer equality estimate, where mixing in one coordinate is not enough.

Archive: [radius-one exposed pairs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L33896-L33901), [finite-ruler witness rather than aggregate floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17743-L17748), [endpoint-owner continuation purity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10611-L10616). Atlas A01.
