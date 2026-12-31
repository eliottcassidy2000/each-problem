# DRT equal-toll rectangle cubic duality

Peer: [Hadamard toll-six census](https://app.slack.com/archives/C0CR5PHT4LR/p1798716225951099). Primary data: [McKay DRT19 strings](https://users.cecs.anu.edu.au/~bdm/data/drtourn19.txt), both read. Encode upper triangle lexicographically, 1 meaning i→j. Each board has order 19, degree 9.

For any doubly regular T on n=4t+3, with degree d=2t+1 and pair common outdegree t, put o(S)=|intersection of out-neighborhoods| for a triple S. By inclusion-exclusion the complement of their union has size t-o(S). The full nonarc rectangle counts are
R_3b=sum_S binom(t-o(S), b).
In particular if A_33 counts all-arc 3x3 ordered rectangles,
R_33+A_33 = binom(n,3)binom(t,3) - binom(t-1,2)n binom(d,3) + (t-2)binom(n,2)binom(t,3).
Indeed the pointwise identity binom(t-x,3)+binom(x,3)=binom(t,3)-binom(t-1,2)x+(t-2)binom(x,2). Sum x and binom(x,2) by common predecessor sets of one/two vertices. Thus the entire first differing toll-six term, when all smaller rectangle coefficients match, is exactly the negative of the all-arc 3x3 difference. R_33 also has named diagonal information: the intersection with the triple is either empty or its unique source; the latter exists iff the triple is transitive. Its contribution to R_33 is sum over transitive S binom(t-o(S)-1,2). No cyclic triple can intersect its opposite nonarc shore.

Independent literal enumeration at n=19 yields these distributions (C=cycle, T=transitive; counts by (type,common out,common in)):
Board I C(1,3):57; C(2,2):171; C(3,1):57; T(1,2):342; T(2,1):342.
Board II C(1,3):39; C(2,2):207; C(3,1):39; T(0,3):9; T(1,2):333; T(2,1):333; T(3,0):9.
All-arc 3x3: I CC=57, II CC=30 CT=9 TC=9. Therefore A_33=57 vs48 and universal sum=456. Nonarc 3x3: I TT with diagonal contact 342, CC disjoint 57. II TT with contact 360, CC disjoint30, CT disjoint9, TC disjoint9. Thus the net gap +9 separates as +18 contact rectangles and -9 disjoint rectangles, so deleting diagonal contacts reverses the ranking.

Replay: loop over increasing triples i,j,k, form their common out-neighbors and nonarc common target set (including diagonal zeros). Loop over all increasing triples in either target set, tally by both induced types and intersection size. Counts are ordered by shore role, not by permutations within either shore.

Archive comparisons: [DRT transitive exchanges](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/doubly-regular-transitive-exchange-connectivity.md), [marked crown zero rectangles](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-crown-connected-complement-rank-many-color-zero-frontier.md), [Paley/Moore matching register](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/paley_doubling_moore_primitive_20261204/README.md). The crown comparison is only a transfer of the need to retain named intersections; no Gilbreath or Chan–Pak proof.
