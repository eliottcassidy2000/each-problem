# An exact height gate whenever every second square-sum edge has one fixed label

Let x₁,…,x_N order [1,N], N≥3. Require x_i+x_(i+1)=B at every even edge index i; leave the odd positions entirely unrestricted for the moment. This extends the matching side of the four-rail reflection construction to any word with a fixed alternating label, without a drift sign or periodicity assumption.

An ordering exists under these relaxed rules if and only if
```
N even: B ∈ {N−1,N,N+1,N+2,N+3};
N odd:  B ∈ {N,N+1,N+2}.
```
Moreover the unpaired endpoint register is exact:
```
N even, B=N−1: {N−1,N}; B=N: {N,N/2};
B=N+1: any one complementary pair {x,N+1−x};
B=N+2: {1,(N+2)/2}; B=N+3: {1,2}.
N odd, B=N: first vertex N; B=N+1: first vertex (N+1)/2;
B=N+2: first vertex 1.
```

Proof: All prescribed edges form a matching of reflection x↦B−x. The occupied labels in this reflection graph form disjoint two-cycles; unpaired vertices are precisely those with a reflected value outside [1,N], together with the fixed point if any. A full ordering spends all but two vertices when N is even, or all but one when N is odd. For B in [2,2N], the number of unmatched sites outside the reflected interval is |B−(N+1)|, with one extra site iff B is even (its midpoint). Outside this B range a prescribed edge is impossible. For even N, the sole case with zero unmatched sites is B=N+1; omit any one two-cycle then. In every other admissible case the unmatched sites are exactly the named endpoint register. All selected pairs may be ordered and individually oriented independently. Thus the number of relaxed orderings with m=floor((N−1)/2) prescribed edges is 2^m m! for odd N, 2^(m+1)m! for even N off the central case, and N·2^m m! in the central even case.

## What survives with a square requirement

If B is required to be a square, all actual square-sum paths with this alternating-label pattern therefore lie at at most 4 sqrt(X)+O(1) distinct heights N≤X. In the relaxed model this count is exact asymptotically: an odd square B admits B−3,…,B+1 (five heights), an even square B admits B−2,…,B (three), and these bands are disjoint for sufficiently large squares. Their actual intersection with full square-sum paths can be smaller because the other joins were not tested. For a Hamilton cycle with one full alternating matching, the matching alone instead forces even N and B=N+1 an odd square; no other height is possible.

The finite reflection-gate replay swept N=3,…,100 and every B∈[2,2N], comparing the size of the unmatched set with the available endpoints (9,996 tests). It does not claim to extend the peer's Pell-based classification once all other labels must be squares.
