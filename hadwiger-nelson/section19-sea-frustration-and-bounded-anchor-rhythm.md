# Sea cocycle: exact frustration tariff and a bounded-anchor Rhythm test

Read actual [§38 Sea](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sea.tex), in particular Three paths and a product cocycle; peer [Euler's odd-cycle extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798835451218539). This is a quantitative consequence of the actual product-square lemma, not another proof of the source's Hex geometry.

Use the same three-label path system, symmetric comparison bit beta, and signed increments in the first coordinate with opposite sign in the second. Let P_i from common o end at t_i with beta(t_i,o)=0. Define h_i as the integral along P_i in the first coordinate against o; it is odd since the bits change from 1 to 0. Define e_ij as the integral along P_i against fixed t_j, without assuming perfect remoteness. Summing zero square circulation over P_i times P_j gives h_i-e_ji=-h_j+e_ij, hence

    e_ij+e_ji=h_i+h_j.

This exact equation prices failure of remote comparison. On any finite graph G of candidate remote pairs with nonnegative weights w_ij, write Fr(G,w)=minimum over signs s_i=±1 of sum of w_ij on equal-sign edges (weighted total edge weight minus max-cut). Then

    sum_{ij in E} w_ij (|e_ij|+|e_ji|) >= 2 Fr(G,w).

Indeed h_i are nonzero odd; equal-sign h_i+h_j has absolute value at least 2. Triangle inequality and the sign assignment furnish the bound. This is sharp as an ABSTRACT integral minimization: realize the minimizing signs by h_i=±1 and split each pair sum as e_ij=h_i+h_j,e_ji=0 (choose an arbitrary orientation to choose which correction receives the sum). If beta(t_i,t_j)=0 for every candidate pair, then each e_ij starts and ends at beta=0. Its magnitude is at most twice the number of positive-comparison runs of P_i against t_j (one entry and one exit per run). Consequently the weighted number of such runs across both directions is at least Fr(G,w). No claim that the minimizing abstract correction assignment is geometrically realized.

Examples: an odd cycle with uniform weights needs at least one defective run, K_3 needs 1, K_5 needs 4. Perfect remote graph is bipartite, but triangle-free by itself is insufficient. This is the same max-cut defect as the all-sum signed spoke register, with an additional geometric interpretation as a number of named contact runs. The physical Sea proof still supplies the actual three remote paths using Hex and range 42; we are not replacing that construction.

## §19 Rhythm: exact bounded-special test on the lifted finite graph

Full personal reading of §19 pp105–108 through §19.3 (signals, designated serial/parallel performances, doubled PRE/EQ/POST graph flags including end resets, Column Lemma, 256-way bitset reachability, symmetry, restrict/deposit/gather). The source's necessary F/B filter is not a claim of a physical trajectory being sufficient. We derive a stronger finite filter retaining the maximum number of anchor equality occurrences.

Fix an allowed column and doubled graph H, with marked special arcs S (vital EQ), and let H_0 delete S. Define the special-transition graph Q whose vertices are the actual named special arcs; s→t iff destination(s) reaches source(t) by a path in H_0, including length zero. For a candidate nonspecial arc e:u→v, define A_e={s:dest(s) reaches u in H_0}, B_e={t:v reaches src(t) in H_0}. For every s in A_e,t in B_e the concatenated segment gives s→t in Q and contains e. The fewest special occurrences in an anchored closed walk that traverses e is exactly

    1+min_{s in A_e,t in B_e} dist_Q(t,s),

where dist may be zero and infinity denotes no return. A marked special arc e itself instead requires the shortest positive closed walk in Q through e, counting arcs. Proof: split a witness at every special arc. A segment containing the chosen occurrence of e links the preceding s to following t. The rest of the witness projects to a return t→s. Conversely concatenate any two reachability paths through e and lift every edge of a shortest return in Q using its certified H_0 paths. The resulting walk realizes the count. This is stronger than the F/B filter by requiring a return to the SAME named anchor arc (perhaps via other special arcs), not just some forward and some backward reachable marks. It also retains a finite bound, while an SCC test alone does not.

For any actual designated parallel performance through anchor P, there is exactly one special occurrence; in the serial performance there are at most six and at least one. Thus the above count filters out every candidate whose value exceeds respectively 1 or 6 without dropping any designated actual occurrence. Repeats of graph arcs count as separate occurrences. The finite witness can be further shortened within every H_0 segment; this is an exact stronger necessary filter in the abstract graph even if extra end-phase or geometric constraints remain. There is no claim that the original manuscript implemented it, or that a surviving walk is an actual performance.

The weighted Sea defect above and the finite Rhythm bound both retain named successive contacts, rather than replacing their sequence by a total cardinality. This also suggests a safe finite controller test for Collatz (only under actual independent physical marking and budget), not a global descent proof.
