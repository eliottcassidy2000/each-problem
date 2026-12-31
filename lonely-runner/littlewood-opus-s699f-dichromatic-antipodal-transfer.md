# S699f: exact balanced dichromatic cuts and the antipodal tie-completion partition function

Sources [S699f broadcast](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1004-from-opus-2026-06-06-opus-s699f-everything-as-grap.md), [actual finite code](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/everything_as_coloring_s699f.py). The example uses the AP positions 1,...,n−1 mod n (site 0 removed). Draw i→j iff 0<(j−i) mod n<n/2. For even n this is an oriented graph with missing antipodal edges, NOT yet a tournament; the archive's test for reverse directed triangles assumes missing edges are impossible. We analyze actual acyclicity, then all tournaments completing the missing antipodal edges.

Count unordered bipartitions into nonempty acyclic shores. Balanced means sizes differ by ≤1, so these partitions really maximize the number of opposite-sign pairs in the complete pair graph. This is not a count of distinct physical pair-sum denominators or a claim for arbitrary LRC tight speed configurations.

## Arc and source lemma
A shore is acyclic iff contained in a closed forward grid arc of length floor(n/2). A source of the acyclic digraph has no incoming edges, so all others lie in its forward arc; conversely listing along such an arc makes every existing arc forward. Odd n gives a unique source in each nonempty acyclic shore. For even n, a source is unique except an antipodal pair with no other sites, or an empty shore (excluded). For n=2m≥8, an antipodal pair cannot be one shore of a valid partition: the complementary shore would have size 2m−3≤m+1 only if m≤4; at m=4 the complementary shore must occupy a full closed semicircle of five sites, leaving its complement three consecutive sites which cannot include an antipodal pair. Thus all valid partitions have unique named sources in the stated range.

## Odd n=2m+1 (m≥2)
For sources a,b label them so their shorter clockwise gap is d≤m. Each source arc has m+1 sites. Covering all but site 0 requires d=m or m−1, since their union misses m−d sites. For d=m there are n−2 eligible source pairs (exclude either source equal to zero). The sole overlap is b and is forced to B; no free choice. Exactly m of these put zero in B's arc (excluding its source), hence balanced; m−1 unbalanced. For d=m−1 the omitted site must be a−1=0, so a=1,b=m. The second overlap site b+1 is free, giving one balanced and one unbalanced partition. In total **m+1 balanced and m unbalanced**, n acyclic bipartitions. Thus the existence of a balanced acyclic cut does not imply every balanced cut is acyclic or every acyclic cut balanced.

## Even n=2m (m≥4), missing antipodal edges
Source arcs both have m+1 sites. The shorter clockwise source gap is d=m,m−1,m−2.
* d=m: m−1 antipodal source pairs not touching 0. Their common endpoints are forced opposite, so all are balanced, one partition per pair.
* d=m−1: n−2 source pairs. Overlap {b,b+1}, with b forced B. If b+1=0 one choice; otherwise two. If zero is in A-exclusive (m−2 pairs), only assigning the free site to A is balanced; if in B-exclusive (m−1 pairs), both choices are balanced. This gives 4m−5 total, 3m−3 balanced.
* d=m−2: the single missing site is a−1=0, giving a=1,b=m−1. Overlap has b,b+1,b+2; the last two optional, four partitions, three balanced.
Totals: **5m−2 partitions, 4m−1 balanced, m−1 unbalanced**. Small n=4 and6 have the exceptional source-multiplicity degeneracies (direct counts 3 and11).

## Complete tie orientation: all completions, exact partition function
There are L=m−1 remaining antipodal pairs (i,i+m), i=1,...,L. Let x_i=1 mean i→i+m and define the orientation sign t_i=x_i, t_(i+m)=1−x_i. An acyclic shore containing both endpoints of its full arc must have the forward antipodal edge (otherwise any interior site completes a directed triangle); a shore not containing both endpoints imposes no constraint. In this range no valid partition has a two-site antipodal shore, as proved above.

For d=m all m−1 cuts survive and remain balanced. For d=m−2, source a=1,b=m−1, the t_b edge is required, and t_a required exactly when second optional vertex b+2 goes to A. Counts are 2x_L(1+x_1) total and x_L(1+2x_1) balanced. For d=m−1 the zero-overlap case a=m contributes 1−x_L; missing endpoint case a=1 contributes 1+x_1, all balanced. Pair each other a=i with a=m+i, i=2,...,L. The first has zero in B-exclusive, so both choices are balanced if permitted, total (1−x_(i−1))(1+x_i). The second has zero in A-exclusive, total x_(i−1)(2−x_i), balanced x_(i−1)(1−x_i). Summing the paired terms gives 1+(x_i XOR x_(i−1)) total, 1+x_i−2x_ix_(i−1) balanced.

Writing T for all valid cuts, U for unbalanced, B=T−U, and J for adjacent sign changes, this gives exactly
    T=2m−1+J+x_1+x_L+2x_1x_L,
    U=Σ_i x_i.
Equivalently T=2m−1+2R+2x_1x_L where R is the number of runs of 1. This is a literal tie-induction answer; there is no need to equate different coloring problems or assume a standard deletion-contraction recurrence for geometric realization.

Extrema over all tie completions:
* min T=2m−1 (all zero); max T=3m+1 if m even, 3m if m odd (maximize changes with both endpoints one).
* min B=m+3 (one run of ones of length L−1; all-zero and all-one handled separately); max B=2m+1+floor(m/2). Indeed 2R−Σx≤R≤ceil(L/2), and isolated ones including both endpoints attain ceil(L/2), earning the bonus two.
* uniform tie choices have E T=(5m−1)/2 and E B=2m.

The exact two-variable generating polynomial over tie completions is a two-state transfer:
    Σ_x z^T w^U = z^(2m−1) Σ_(a,b∈{0,1}) w^a z^(a+b+2ab) (K^(L−1))_(a,b),
    K_(i,j)=z^(i XOR j) w^j.
Thus even in the simplest circle model, edge-completion choices change the vertex coloring counts; a balanced diameter cut only witnesses existence. In odd n the fraction of all balanced cuts that are dichromatic is 2(m+1)/binom(2m,m), tending exponentially to zero. Neither orientation completion nor gauge makes all balanced cuts equivalent.

Exact brute checks: all unordered acyclic partitions of deleted grid through n=16, all 248 missing-antipodal completions of m=4,...,8, and the extrema through m=10, no discrepancies. Independent proof audit of source-pair formulas and exceptional cases. This is the stated AP grid, not arbitrary round tournaments/worry sets or a Lonely Runner proof.
