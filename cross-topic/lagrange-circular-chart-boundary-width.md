# Circular interval charts: sharp multi-boundary width and exact trace counting

Extend [the linear interval result](https://github.com/eliottcassidy2000/each-problem/commit/1bdca6003a42a2c74a560e19fc4da9e0d48786d9). Each chart is a connected discrete circular interval in a fixed oriented cycle, and has at most K distinct possible physical arrays. Actual decoded arrays are used; raw plane agreement is not assumed. A global filling is a physical array on covered sites that restricts to an allowed array in every chart.

## Exact circular transfer

If any chart covers the entire cycle, directly filter its domain using every other chart. Otherwise, merge equal intervals and veto all contained-chart constraints using a chosen containing maximal chart, exactly as on a line. Sort the remaining distinct maximal proper circular arcs by start and extend this sorted list periodically on the universal cover. Their lifted right endpoints are strictly increasing: if two increasing starts have nonincreasing ends, the second arc is contained in the first. In particular for each fixed site x, the intervals containing x form a contiguous cyclic sublist. On the universal cover choose the N consecutive possible start residues ending at x; precisely the starts with ends >=x contain it, forming a terminal segment. This argument includes arcs longer than half the cycle.

Let E_i be the 0/1 compatibility matrix on the physical arrays of the i-th and next maximal chart, testing equality on their entire overlap (including both pieces if the intersection is disconnected). Include the wrap edge. Adjacent compatibility around the entire chart cycle implies global compatibility: at any site, all containing charts belong to a connected cyclic interval of indices, so equality propagates. Thus with s>=2 maximal charts the exact count of distinct global arrays is

    trace(E_1 E_2 ... E_s).

This formula counts actual arrays because restriction recovers all the chart choices; deduplication is essential. For one chart count its filtered domain directly. Empty domains give zero. Empty family has one filling. This costs O(s K^3) arithmetic operations by dense matrix multiplication, besides literal filtering and comparisons; no enumeration in the number of charts.

## Joint boundary register

Partition maximal charts into two nonempty shores in their cyclic order, in any pattern. Let b be the number of adjacent index edges crossing shores. Consider the compatibility matrix of individually coherent choices of physical arrays on each shore. Keep the ordered tuple of decoded overlap arrays on the b crossing edges, one overlap array read by either incident chart. A left and right choice are compatible iff these tuples coincide. Equality on same-shore adjacent sites already holds by individual coherence; all crossing equalities then imply global consistency by the preceding argument.

Consequently the nonempty rows are disjoint all-ones blocks, one per tuple that is attainable on both shores. Their number M is precisely the ordinary rank in every characteristic, the number of nonzero Smith factors (all 1), the Boolean rectangle-cover rank, and the nonnegative rank. It is at most K^b. Exact one-way fixed bits are ceil(log₂ M) on extendible rows (add one state if null rows occur). For a single contiguous band on a circle, b=2, so RGB K=3 gives width at most 9 and four bits, rather than the line's width 3 and two bits. If there is a gap in the chart cover, the preceding formula still holds with the empty-intersection edge unrestricted; its tuple contributes just one possible value.

## Sharp physical construction

For every even b>=2, take a circle of 2b sites and the 2b consecutive two-site charts I_i={i,i+1}. Assign charts to shores in paired opposite colors so that the b crossing seams are pairwise disjoint in the chart cycle: e.g. repeat L,R,R,L along the indices (valid since b even). At each crossing shared pixel put U=V=1,W=0, at every other pixel put U=V=W=0. Each chart sees exactly one nonzero pixel, so its three RGB decodings A,B,C are distinct over every Z/q, q>=2, and are freely interchangeable subject only to the equality of the marker with its paired chart. The b boundary values are independent on each shore. Thus there are 3^b matched tuples, giving width exactly 3^b. In particular four charts on four sites give a literal width-nine example. This is a same-raw-plane construction, so the sharp lower bound does not require disagreeing data. For arbitrary K>=2, replace the three possibilities at each nonzero site by K distinct symbol values, obtaining K^b.

## Replay and crosswalk

2500 deterministic seeded tests on cycles of 3..8 sites, up to six proper arcs, ≤3 array candidates per arc (including differing arrays, nested and duplicate domains). Independent brute all-chart assignment agrees with the maximal adjacent cycle count in every case, including 1623 empty. The proof handles arbitrary finite K and does not claim actual prime-gap data have K<=3.

- [Cyclic seam norm](https://github.com/eliottcassidy2000/abstract-structures/commit/3a14215e3c4de65f7b7f1bac0ecd29eddbc226f2) illustrates why wrap closure is a separate condition, not a line transfer with a free endpoint.
- [Named seam versus response alphabet](https://github.com/eliottcassidy2000/abstract-structures/commit/5de2cda5b5888bb1df198aef1920e64c9671e0b2) distinguishes physically different states from scalar response counts. The block count here uses complete overlap words.
- [Two-boundary dyadic source kernel](https://github.com/eliottcassidy2000/abstract-structures/commit/d565193832f4d3e402cc33e3103937f3a928d6eb) retains two actual edge tapes; on the circular chart bank both distinct crossing contacts are compulsory in the worst case.
- [Global neighborhood-union rank](https://github.com/eliottcassidy2000/each-problem/commit/3a09e2b8b424757583430a150275e2410169db8a) partitions A-indicator and B-indicator components, not physical chart intervals. The ranks from these different cuts need not agree. This circular extension answers a geometric separator question, not the arbitrary 2-SAT cut question.
