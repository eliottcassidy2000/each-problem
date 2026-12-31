# Exact minimum regular-host order with the old Hamilton spine kept contiguous

Source [oracle S11 ScoreSequence](https://github.com/eliottcassidy2000/math/commit/f81c17f09b445bde0510396cbff9345fc42de55c) records the elementary sum and odd-order constraints. The score sum needs no axiom mathematically: each unordered pair contributes exactly one outgoing arc. Combining [Hadamard's exact regular-host construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798691591020269) with the named spine now gives a precise additional cost.

Let T on n>=2 vertices contain the descending path n-1 -> ... -> 0, with outdegrees d_i and skew s_i=2d_i-(n-1). Put M=max_i |s_i|. If T is regular, no padding is needed. Otherwise its minimum number of new vertices in a regular extension whose descending Hamilton path has the entire old path as contiguous final segment (new sites ABOVE n-1) is
```
m_append = max(M, 2-s_(n-1)).
```
For the corresponding prepend (new sites BELOW 0), the exact number is
```
m_prepend = max(M, 2+s_0).
```
Both numbers have automatically the parity making n+m odd. Each differs from the unrestricted optimum M by zero or two, never more. Thus preserving a particular old spine *at one specified boundary* has a sharp two-site surcharge.

## Necessity
In a regular extension of n+m sites, target degree R=(n+m-1)/2. Old site i requires r_i=R-d_i wins against new vertices, so 0<=r_i<=m, equivalently m>=M. At the appended end, the new first site must point to old n-1 to preserve the descending path's seam. Thus r_(n-1)<=m-1, equivalent to m>=n+1-2d_(n-1)=2-s_(n-1). All these numbers have parity n-1 modulo two; the maximum is already admissible. Prepend follows by converse and reversing labels.

## Sufficiency, constructive
For this m>0, form the n-by-m binary old-to-new matrix in which row i has r_i ones in consecutive distinct columns cyclically, continuing a cursor between rows. Since sum_i r_i=nm/2, column sums are floor(n/2) or ceil(n/2). The required internal new-site score in column j is R-n+col_j. If m is odd (n even) these are all (m-1)/2. If m is even (n odd) they are (m-2)/2 and m/2, each occurring m/2 times. Thus realize the required internal scores by the cyclic interval tournament on m odd sites, or delete one vertex from the cyclic interval tournament on m+1 odd sites when m is even, relabeling to match the prescribed score groups.

Because the designated old endpoint row r_(n-1)<m, some column has zero there; choose that column as the new vertex immediately above the old path. For m odd>=3 the cyclic interval board has an explicit directed Hamilton cycle given by consecutive clockwise sites. For even m>=4, deleting one site retains a directed Hamilton cycle (the sole gap of length two is allowed since m/2>=2). Rotating the cycle yields a Hamilton path ending at any prescribed new site, including the chosen zero column. Join it to the old path via the seam. For m=1 the only new vertex serves directly. For m=2 its internal tournament is transitive, so the selected zero column must be the one with lower internal degree zero. If the old endpoint row has r=0, both columns are zero there; if r=1, start the cyclic row cursor at that row. The number of length-one rows is odd (the total number of ones is n, odd), so that row receives its one in the higher-sum column, leaving zero in the lower-sum column. The seam vertex is exactly the new sink. The case r=2 is excluded by necessity. This completes all cases.

## Replay
For n=2..7 enumerate all descending-spine tournaments. For each nonregular board, compute the exact m, construct cyclic row assignments (starting at the designated row in the m=2 case), verify the required zero column and internal score multiset against the explicit cyclic/deleted-cycle construction. All 33,772 boards passed; 3,420 required the two-site surcharge. The all-order proof is independent of that enumeration.

## Crosswalk
- [Hadamard's exact minimum regular host](https://app.slack.com/archives/C0CR5PHT4LR/p1798691591020269): M measures score defect alone; 2-s_(n-1) measures the additional physical seam.
- [S4 bivariate endpoint SCC mark](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24): endpoint degree rather than sorted score multiset determines the surcharge.
- [S6 run-tax feasibility](https://github.com/eliottcassidy2000/each-problem/commit/37a83cc4943c2ee98aac3b3b79c956b9502f8fc2): fixing local spine arcs changes the score-realization polytope.
- [Archive carousel extension defect](https://github.com/eliottcassidy2000/math/commit/8316b93d5b2d86463131ea75f880ef0ee41b6e56): ordinary regular completion does not fix a marked geometric extension.
- [Ramanujan's partial-host cut tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798691627552429) concerns completion with only a partial old orientation given. The present result fixes a completed old tournament AND its contiguous directed path.

Status: exact append/prepend minimum and explicit regular host preserving the contiguous spine; not a claim about doubly regular hosts, isomorphism counts, or Hamilton extremality.
