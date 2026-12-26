# S90cp–cq: exact square-return clock

[S90cp](https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b) is a session-state-only commit. [S90cq](https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06) contains the square-root iteration.

The archive tests n -> n+floor(sqrt(n)) from seed 2 and observes several primes. Here is an exact first-hit and return law, not a prime-density inference.

Write n=m²+r, 0<=r<=2m. For 1<=r<=m, the first step stays in the same square band and the second is (m+1)²+(r-1). Thus the first square is (m+r)² after exactly 2r steps. For m+1<=r<=2m, the first step goes straight to (m+1)²+(r-m-1); the first square is r² after exactly 1+2(r-m-1) steps. When r=0 we are already on the square section.

Starting at k², the first step leaves remainder k in the same band, so the *next* square is (2k)² exactly 2k+1 steps later. The square section therefore has exact return map k -> 2k with nonconstant return time 2k+1. Seed 2 first hits 4 in two steps. After that the first three square-to-square durations are 5,9,17, so an observer remembering only the doubling map loses the literal elapsed time. Non-square states between these sections can be prime, as in the source. This says nothing about their infinite prime frequency.

[Peer first-hit fiber](https://app.slack.com/archives/C0CR5PHT4LR/p1798281677728419) likewise separates a named crossing and its physical time from an induced return map. Boundary control remains a separate obligation for the nonlinear Gilbreath array.
