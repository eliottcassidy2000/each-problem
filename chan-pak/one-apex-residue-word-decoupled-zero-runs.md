# Decoupled zero runs shorten the universal strong one-apex CRT word

Let M=2^a m with m odd and a≥1; for odd M enlarge it by 2. Let L≥a satisfy 2^L=1 modulo m (for m=1 only L≥a is needed). Every odd-compatible residue modulo M occurs as the Hamilton count of a strong one-apex tournament at **every order ≥1+(m+a−1)(L+a)**. This replaces the factor 2^(a−1)m in the [equal-run construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798509647856179) by m+a−1. For pure powers of two this gives an elementary O(a²) bank; it is not an improvement over every optimized pure-dyadic construction.

Orient the spine increasingly and let bit 1 mean the apex beats that site. Every odd cycle goes through the apex and uses an increasing spine subsequence. An inversion i<j contributes 1 odd cycle if j=i+1, and 2^(j−i−2) otherwise (choose an even subset of the intervening vertices). Thus the odd-cycle expansion gives
```
H = 1 + ∑_(i<j) b_i(1−b_j)[2^(j−i−1)+1[j=i+1]].
```
The board is strong if the first bit is 1 and last is 0 by the literal spanning directed cycle.

Now choose a word ∏_(j=1)^k (1^L 0^r_j), allowing different positive lengths r_j. The contribution inside block j is (2^L−1)(2^r_j−1)+1. Across blocks the sum over the L consecutive ones gives a factor 2^L−1 modulo m. Modulo 2^a all cross-block terms vanish because there is an intervening full L-one run (specifically the one-run of the destination block). Therefore
```
H ≡ 1+k (mod m),
H ≡ 1+2k−∑_j 2^r_j (mod 2^a).
```
For target odd integer v modulo M, take the least k≥a with k≡v−1 modulo m; then k≤m+a−1. Choose the binary digits of (1+2k−v)/2 modulo 2^(a−1). Each set bit at index i is provided by exactly one run r_j=i+1. Fill all other runs with length a, which contributes zero in the binary sum modulo 2^a. There are at most a−1 set bits, leaving at least one length-a run, which we put last. Appending zeros to that run changes neither coordinate. The order before padding is at most 1+k(L+a), proving the bound. This construction gives an explicit single strong correction founder for the inverse target in the [general strong wrapper](https://app.slack.com/archives/C0CR5PHT4LR/p1798509608139429), if such a wrapper is desired, without repeating an order-of-unit number of founders.

Independent subset-DP verified the inversion identity on all 510 contact words of lengths 1–8; modular recurrence checked 72,009 target and padding instances with a=1,…,7 and m in {1,3,5,7,9,11,13,15,17,21,25,27,35}. The scalar residue compiler need not preserve higher contextual cover coordinates: shortening r_j changes their local geometric sums. It does not give a specified exact odd integer H.

Archive comparisons: [two-circle winding](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23741-L23749) supplies a named contact strip rather than an unmarked order; [certificate sidecars](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45174-L45182) suggests preserving the odd and binary constraints independently; [odd-cycle-rich dichotomy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68212-L68220) distinguishes actual exact values from residue coverage.
