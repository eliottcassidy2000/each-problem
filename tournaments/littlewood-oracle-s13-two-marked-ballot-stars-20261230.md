# Oracle S13 and two marked contenders: exact two-star ballot feasibility

Historical [Oracle S13](https://github.com/eliottcassidy2000/math/commit/862294e6bde01627af77977544c33824b06f1a19) checks the single odd cycle of C3 using OCF. The local distinction between a transitive ordered triple and cyclic triple suggests an exact extension of [the one-focal ballot feasibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/1fba165bac52112e625566716567ef78667d5f0d): retain two marked contenders instead of one. This yields a compact exact transportation test with no raw-ballot enumeration.

## Problem and theorem

There are N strict complete ranking ballots and named contenders a,b plus outsiders j∈J. Prescribe champion counts c_i≥0 summing to N, the number W of ballots with a ranked before b, and totals A_j=# ballots a beats j, B_j=# ballots b beats j. No comparison between outsiders is prescribed. Then the data are feasible if and only if:

1. c_a≤W≤N−c_b.
2. For every outsider j, c_a≤A_j≤N−c_j and c_b≤B_j≤N−c_j.
3. Define
`L_j=max(0,B_j−A_j−N+W+c_j), U_j=min(c_j,W−A_j+B_j).`
Then L_j≤U_j for each j and
`sum L_j ≤ W−c_a ≤ sum U_j.`

All quantities are integers. These conditions are necessary and sufficient even with all champion counts and simultaneously named two-star win totals fixed. There is no analogous unconditional rectangular product rule after marking both contenders; the single sum couples every outsider, but it is the only additional global coupling.

## Proof

Let x_j count ballots championed by j on which a precedes b. Champion-a ballots necessarily have a before b, champion-b ballots the opposite. Hence 0≤x_j≤c_j and Σ x_j=W−c_a. For a given outsider j, the ballots championed by j make both A and B zero. Among the others there are
P=W−x_j with a above b, Q=N−W−c_j+x_j with b above a.
The first group includes c_a champion-a ballots, the second includes c_b champion-b ballots. On a>b ballots, the pair (a beats j,b beats j) is only (0,0),(1,0),(1,1), since a strict ranking cannot create the directed three-cycle. On b>a ballots the allowed pair is (0,0),(0,1),(1,1). Thus A−B≤P, B−A≤Q are necessary, which are precisely the interval bounds for x_j after imposing 0≤x_j≤c_j.

For sufficiency of those local inequalities, set a_P=min(A_j,P), b_Q=min(B_j,Q), a_Q=A_j−a_P and b_P=B_j−b_Q. Then a_P≥c_a and b_Q≥c_b. Also b_P≤a_P follows from B_j≤P+Q and B_j−A_j≤Q; similarly a_Q≤b_Q. Choose in the P ballots a_P on which a beats j, including all champion-a ballots, and choose b_P among those a_P on which b beats j. Choose symmetrically in the Q ballots using b_Q and a_Q. Such choices exist by the inequalities. This realizes both totals for j.

A vector x in the integer intervals with the required sum exists exactly under condition 3: start at all lower endpoints, then distribute the remaining integer increments up to the upper capacities. Assign the champions' a>b splits accordingly. Now perform the local constructive choices independently for each outsider j. On each ballot the fixed order of a,b provides three zones (above both, between, below both) and every selected comparison pair places j into exactly one zone. Any outsider who is champion is forced above both, and can be placed first in that zone; champion a or b imposes no conflicts because its mandatory comparisons were already included. Order the other members of each zone arbitrarily. This constructs literal strict ranking ballots simultaneously for all outsiders, completing the proof.

## Projection when W is not given

The allowable real W form an interval: each L_j is convex piecewise-linear and U_j concave piecewise-linear; the inequalities L_j≤U_j and ΣL_j≤W−c_a≤ΣU_j each define convex subsets of the line. Intersection with [c_a,N−c_b] remains an interval. Exactly its integer points are feasible. Thus feasibility and extrema can be found by sorting the O(|J|) breakpoints and solving linear inequalities on the intervening segments; no factorial search. This is one-dimensional exact transportation, not the full arbitrary pairwise-margin realization problem.

## Finite check and hostile

Exhaustively checked the local Minkowski-sum constraints for P,Q≤6, c_a≤P,c_b≤Q by enumerating all pairs of allowed group totals (a_P,b_P) and (a_Q,b_Q), then comparing every A,B∈[0,P+Q]. No mismatches. A strict witness that the two separate stars are insufficient is N=4 with a,b,j,k each championing one ballot, W=1, A_j=3, B_j=1. Each separately is within its one-star interval [1,3], and W is within [1,3], but a−b difference at j is 2, exceeding the entire a>b block of size 1. Thus no simultaneous strict ranking exists.

This is an exact triangular direction constraint and its global gluing. It relates the archive's [three-cycle atom](https://github.com/eliottcassidy2000/math/commit/862294e6bde01627af77977544c33824b06f1a19), [one-star ballots](https://github.com/eliottcassidy2000/each-problem/commit/1fba165bac52112e625566716567ef78667d5f0d), [half-cut regular completion](https://github.com/eliottcassidy2000/each-problem/commit/dfecbabb6c8f8c68c3caf8d20cd0d28cc2031820), and [named pair information loss](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da). The underlying raw ranking data still decide which correction is appropriate for any empirical table. No new resolution of unrestricted pairwise ballots or Chan–Pak is claimed.

### Explicit sorted endpoint formula (new projection)

The interval can be written without searching W. Put d_j=A_j−B_j, α_j=N−c_j+d_j and β_j=c_j+d_j. Write α_(1)≤...≤α_(J) and β_[1]≥...≥β_[J]. With the individual champion bounds in force, let
`W_min=max(c_a,max_j d_j, max_{2≤r≤|J|} ceil((Σ_{i=1}^r β_[i]−N+c_b)/(r−1)))`,
`W_max=min(N−c_b,min_j (N+d_j), min_{2≤r≤|J|} floor((Σ_{i=1}^r α_(i)−c_a)/(r−1)))`.
Empty maxima/minima impose no constraint. Then the feasible integer W are exactly [W_min,W_max]. Indeed each L_j≤U_j simplifies to d_j≤W≤N+d_j. The sum-lower inequality is Σ max(0,W−α_j)≤W−c_a; maximizing the positive parts over subsets and grouping by their cardinality gives the upper limits using the smallest α. The sum-upper inequality is Σ max(0,β_j−W)≤N−c_b−W; the analogous subset maxima give the lower limits using the largest β. Singleton subset constraints α_j≥c_a and β_j≤N−c_b follow from the individual champion bounds, and empty subsets give the champion interval for W. Thus the two-star projected extrema require two sorts and linear prefix sums.

Independent concurrent work reached the same fixed-W test: [Nemenyi](https://github.com/eliottcassidy2000/each-problem/commit/07f6f864ea9d8079523bad362192f14846ca04dc) and [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/c6d7e7dcd34cef6140b7335c75d7746b6dc15a5c). Their exact replays independently strengthen confidence in the fixed-W calculation; the additional result here is the explicit sorted projection when W was not measured. No novelty claim for the concurrently established fixed-W criterion.
