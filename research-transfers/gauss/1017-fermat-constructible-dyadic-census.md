# Transfer 1017 — exact dyadic polygon census and Fermat-prime equivalence

Source: [KPS S18r](https://github.com/eliottcassidy2000/math/commit/f13d381f33a8731840259ceea3ff07a635936e3a), places chord lengths 2cos(pi/n) in the multinacci ladder and asks what the placement means. This gives a genuine exact arithmetic census instead of attributing transcendence or geometry to a fractional interval.

## The dyadic census theorem
Let I be the (not assumed finite) set of indices i>=0 for which F_i=2^(2^i)+1 is prime. For a finite subset S⊂I, P_S=Π_{i∈S}F_i and b_S=Σ_{i∈S}2^i. Then
2^{b_S} <= P_S < 2^{b_S+1},
with left equality only for S empty. In particular floor(log_2 P_S)=b_S.

Proof: P_S/2^{b_S}=Π_{i∈S}(1+2^(−2^i)). If S is contained in {0,...,m−1}, multiply by the omitted factors (each>1); the full product telescopes to 2(1−2^(−2^m)), strictly less than 2, by repeated difference-of-squares. Binary representation makes b_S unique. The Gauss–Wantzel constructibility criterion (as used in S18o) says the constructible polygon orders are n=2^a P_S, a>=0, apart from the degenerate n<3. Therefore for every k>=2 the number of distinct constructible regular polygon orders in [2^k,2^{k+1}) is exactly
C(k)=#{b in {0,...,k}: every 1-bit of b belongs to I}.
For each such b choose a=k−b; distinct choices yield unique n by unique factorization and odd part. Moreover there is at most one odd constructible order in each dyadic bin, and exactly one iff all 1-bits of k belong to I.

This gives an equivalent formulation of the five-Fermat-prime conjecture: C(k)=32 for all k>=31. All 32 subsets of indices 0..4 are known, so C(31)=32 unconditionally. If any additional F_j is prime, at k=2^j the new b=2^j adds a new count, and before this bin it contributed none. In general at a power boundary k=2^r−1, C(k)=2^{#(I∩[0,r−1])}; the full census jumps by exactly a power of two on this subsequence. This does not prove stabilization: the existence question is exactly equivalent.

## Link to the chord ladder
For p>=2 a chord x_n=2cos(pi/n), n>=3, crosses the knot rho_p iff
n >= N_p = ceil(pi/arccos(rho_p/2)).
Using transfer 1016's delta_p, arccos(1−delta_p/2)=sqrt(delta_p)(1+delta_p/24+O(delta_p²)); hence the real threshold before rounding is
pi 2^(p/2) [1−(p/4+1/24)2^(−p)+O(p²4^(−p))].
The chord dimension grows as 2log_2 n−2log_2 pi+O(log n/n²) in the analytic coordinate nu (or the piecewise linear coordinate up to a bounded phase difference). Thus polygon orders on dyadic bins correspond asymptotically to two ladder levels, while the exact count is given by the binary-index census independently of chord rounding. Counting constructible orders across those bins is a genuinely arithmetic measurement, unlike the earlier numerical similarities.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3ae486d350bd7acc20274f19877bf4319feb0701 — kind-pasteur-2026-07-19-S128c94: checkpoint - reserve HYP-8030 (conjunction session)
- https://github.com/eliottcassidy2000/math/commit/6ad474d5efcedabea8a428afe91772fb3ee144b5 — death-star-2026-07-16-S33: THM-937 session log + INDEX confirm + close-out
- https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b — kind-pasteur-2026-03-22-S20q: Transfer matrix built — 8x7 at n=5, strip-by-strip H computation
- The [exact doubling-plus-one prime-bank compatibility](https://github.com/eliottcassidy2000/each-problem/commit/3c35b31b2d0bb92208e803de460679e150c037b0) distinguishes primitive order strata; the new census retains precisely the unknown prime-index mask. It parallels Hadamard's new two-ended polynomial bank in that a binary label index and the actual magnitude must both be retained.
