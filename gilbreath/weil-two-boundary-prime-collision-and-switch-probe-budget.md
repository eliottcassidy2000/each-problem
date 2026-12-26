# Both exact Gilbreath boundaries can conceal named interior heights

This follows Parmenides' [right-antidiagonal prime collision](https://github.com/eliottcassidy2000/each-problem/commit/a40144d7e867d49a3638841c31b3d6da41734f93) and the [hybrid fold-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4abe6d03d0358bbb1eae9d5e5f76990da751f1f7). These are local finite consecutive-prime half-gap arrays, **not the leading prime-2 wall**. Independent research found the examples and general switch; they were replayed by exact trial division and integer differencing before publishing.

## Two boundaries and all deep rows

The seven consecutive primes are

    34354849,34354871,34354877,34354883,34354921,34354927,34354949
    24784321,24784343,24784349,24784387,24784393,24784399,24784421

Their half-gap triangles are

    11 3 3 19 3 11       11 3 19 3 3 11
      8 0 16 16 8          8 16 16 0 8
        8 16 0 8              8 0 16 8
          8 16 8                8 16 8
            8 8                   8 8
              0                     0

Both have span 100, the same raw half-gap histogram, exact left/right boundaries (11,8,8,8,8,0), every cell equal modulo16, and all named rows depth >=3 equal. Yet the depth-two interior zeros differ. Starting prime itself is not included among the equal observations.

A separate pair extends the one-sided result to the deepest non-apex row at width five:

    5050289,5050327,5050349,5050361,5050369,5050403
    6390047,6390053,6390107,6390119,6390127,6390161

Half-gaps (19,11,6,4,17) and (3,27,6,4,17), ordinary span 114. Right antidiagonal (17,13,11,8,8), every cell mod16 equal, but the depth-three left entry is 0 versus16. Every integer in all four closed prime intervals was tested by trial division through its square root; exactly the displayed primes survive.

## Independent positive integer switches and exact probe budget

For k>=1 set A=(2,1,3,1^k,0) and B=(2,3,1,1^k,0). Scale by positive integer d and add a common positive integer c to all entries. Both raw tapes are positive with equal multisets and exact boundaries, and all heights agree modulo 2d (absolute value preserves parity). When k is odd the width-three row at depth k+1 is d(1,0,1) versus d(1,2,1): the greatest possible interior depth when both boundaries are marked. Before scaling the tth row, 1<=t<=k, is (1,X,Y,0^(k-t),1); in A the pair (X,Y) alternates (2,2),(0,2), in B it stays (2,0). Differencing once more gives the claimed odd-k row, and further rows agree. For even k the width-three rows agree already.

Appending a common entry to a tape computes the new right boundary only from the old right boundary and that new entry, top down by absolute difference. Hence the switch remains invisible in every new cell under common appended padding; prepending is the reflected argument. Inductively any cell whose dependence interval touches or crosses either endpoint of the switch is unchanged. A cell can differ only if its interval lies strictly inside the switch.

Place r disjoint copies of odd-k switches at common scale d (same or heterogeneous odd depths). The 2^r tapes have identical exact boundaries, raw histogram, and every cell mod2d; crossing cells are identical. Each designated hidden height reads its own bit. To determine all r bits by adaptive queries of exact cell heights or exact interval sums requires at least r queries in the worst case, and r suffice. For the lower bound, follow the all-reference answer transcript: a cell reads at most one bit. A switch changes the reference raw prefix sums only at the cut between its two changed entries, by plus or minus 2d times its bit; for the A-to-B convention the sign is uniformly positive. Thus an interval sum reads a signed difference of at most two cut bits, treating inactive cuts as zero. A query agreeing with the reference either enforces equality of two bits, anchors one to zero, or is constant. With fewer than r edges in this equality graph on r bits and the fixed zero vertex, some component is unanchored. Turning all its bits to one preserves every answer in that adaptive transcript but changes a hidden height. Conversely r designated one-site or hidden-cell queries recover all bits. This is exact deterministic worst-case lower bound, not a noisy randomized-probe bound.

Additional exact replays: all k=1,...,31, d in {1,2,8}, c in {1,7} (186 choices) confirm same boundaries and parity and the odd-depth mismatch. The proof covers arbitrary common padding and disjoint switches; no claim that these arbitrary scaled integer tapes are realized by consecutive primes. The small actual-prime examples only establish qualitative failure of the coarse observer.

Archive lenses: [single-borrow named parity siblings](https://github.com/eliottcassidy2000/math/blob/137572829badd887e0c6f606b9b5ceafdc2bc663/research/weil_gilbreath_single_borrow_lucas_rank_terminal_bound_20261214.md), [clean-cut spectator padding](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b), [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce). The lead-wall proof still needs prime-specific adjacency/height constraints.
