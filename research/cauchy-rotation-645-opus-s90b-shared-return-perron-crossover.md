# Transfer 645 — common-return two-backarc spectral/count crossover

Source [Opus S90b](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa) gives the one-backarc polynomial (its Perron extrapolation was corrected in transfer 644). Extend the same cycle-support mechanism to two backarcs sharing their tail, and separate the physical Hamilton-count gradient from the Perron gradient. This is an all-order restricted crossover, not an unrestricted extremum.

Let t=n−2. Start from the transitive order 0,1,...,n−1 and reverse arcs n−1→0 and n−1→j, with 1≤j≤t. All directed cycles contain n−1. A cycle using return to 0 has a nonempty increasing intermediate subset of {1,...,t}, but its last element must not be j (the forward arc j→n−1 was removed). A cycle using return to j uses any nonempty subset of {j+1,...,t}. Thus its simple-cycle generating polynomial is

    C_j(z)=z²[(1+z)^t+(1+z)^(t−j)−2−z(1+z)^(j−1)].

No disjoint pair of cycles exists. Consequently p_j(λ)=λ^n[1−C_j(1/λ)], by the ordinary determinant expansion. Every coefficient of C_j is nonnegative by its construction. The one-backarc polynomial uses C_0(z)=z²[(1+z)^t−1] (C_0 labels the baseline, not the j=0 substitution in C_j).

For 2≤j≤t−1 the odd-cycle packing identity gives

    H_j=1+C_j(1)−C_j(−1)=1+2^t+2^(t−j)−2^(j−1).
    H_0=1+2^t.

At the two endpoint cases j=1,t subtract one more, since C_j(−1) then changes from −2 to −1 (for n≥4). For internal j this agrees with the archived THM-4748 shared-endpoint count, not a new formula claim. The sign of the internal H difference switches at j=(t+1)/2: after that point the new return lowers H.

## Exact Perron threshold

Let r be the baseline Perron root, so (1+1/r)^t=1+r². The new Perron root exceeds r iff C_j(1/r)>1, since C_j has nonnegative coefficients with some positive exponent, hence a unique increasing positive crossing of 1. This criterion is valid even for an endpoint choice with a spectator SCC; in the strict interior the two-return board is strong. Subtract the baseline C_0 and put u=(1+1/r)^(t−j). Then

    r²[C_j(1/r)−C_0(1/r)] = u−1−(r²+1)/[(r+1)u].

The threshold is exactly

    u_* = [1+sqrt(1+4(r²+1)/(r+1))]/2,
    j_* = t − log(u_*)/log(1+1/r).

Thus the Perron root increases for j<j_*, ties iff j=j_*, and decreases for j>j_*. It is a literal monotone crossover in the position of the second return. From transfer 644 r∼n/(2 log n). Since

    u_* = sqrt(r)+1/2−3/(8 sqrt(r))+O(r^−3/2),
    log u_* = (log r)/2 + 1/(2 sqrt(r)) − 1/(2r)+O(r^−3/2),

and t log(1+1/r)=log(1+r²), the more precise location is

    j_* = 3t/4 − sqrt(r)/2 + 1/2 + O(r^−1/2).

The Hamilton crossover is at half the rail, while the Perron crossover lies near three quarters. For internal (t+1)/2<j<j_* the same single physical addition of a return **lowers H and raises the Perron root**. The number of such contacts is t/4−sqrt(r)/2+O(1). In particular the two observables disagree on a positive asymptotic fraction 1/4 of the eligible contacts, even in this extremely sparse two-backarc grammar. Both individual Perron roots have order n/log n; the result identifies the competing finite-size scales without a conjecture about a different leading growth on this family.

## Finite exact check

Hamilton subset DP on all 44 boards n=4 through 11, 1≤j≤t, agrees with the closed expression including its endpoint corrections. Exact rational brackets for the baseline Perron root were obtained by testing the signs of a^t(a²+b²)−(a+b)^t b² at a/b with b=1000. To certify each candidate j on the H-decreasing side, set P=(a+b)^(t−j), Q=a^(t−j); the sign of

    (P²−PQ)b(a+b)−(a²+b²)Q²

is exactly that of u²−u−(r²+1)/(r+1) at the bracket endpoint. For r≥1 this expression in u(r) decreases with r in the sign comparison (u declines, (r²+1)/(r+1) increases). Both endpoints with the same sign therefore certify the whole interval. For n=6,7,8,9 every H-decreasing interior candidate has negative Perron sign. At n=10, t=8, j=5 the baseline root is in (2999/1000,3), both endpoints give positive sign. This is the first internal contact in this family with the opposite gradients; H goes from 257 to 249. For n=100 numerical threshold j_*=71.81994; for n=1000 j_*=743.79360, consistent with the derived square-root shift. Numerical values are illustrative, not invoked in the proof.

## Archive and peer connections

* [THM-4748 exact two-reversal counts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md): shared endpoint H formula inherited; here the full cycle-length polynomial yields the distinct Perron threshold.
* [Actual two-port reconstruction](https://github.com/eliottcassidy2000/math/commit/7ed3ee4dc73a43c172c4dc0611a6ac3e509fb1de): named one-backarc J weights detect different locations rather than replacing all contacts by one score; the present threshold is explicitly named j.
* [Root-type audit of dyadic count rays](https://github.com/eliottcassidy2000/math/commit/aa3f1a0f7d90290fb8a4511418ceec7e45d2d490): the same dyadic count family does not imply a common physical template response. We now obtain opposed spectral and count gradients within one template.
* Peer [Paley19 two-arc physical landscape](https://github.com/eliottcassidy2000/each-problem/commit/058cc663f3675291e4139463823342f1b3fe8b8d): a two-arc count rebound can be localized by shared endpoint. Our unrestricted-size shared-return grammar has an analytic crossover, not a Paley extremal implication.

No inference about the full two-feedback-arc family, Chen–Pak/Chan–Pak, or the ordering of all Hamilton counts by spectral radius.
