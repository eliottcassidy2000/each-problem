# Exact all-time source avoidance and component counts without the wall word

The [sector occupancy flux reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/af52c6a69d11ba54491ae9f1a145cc7b267ea03f) shows that the full timed word determines the speed multiset and even isolated closed-safe times. Conversely one can compress the global source question into a fixed-dimensional lattice polytope. This computes all source components (including isolated points) and exact safe measure without expanding the possibly height-linear periodic word.

Let r be the fixed number of moving runners, distinct or not, with positive integer speeds v_1,...,v_r <=H. Let lambda=A/B be a rational threshold with 0<A<=B/2. Consider t on [0,1], and the closed safe set S={t: ||v_i t||>=lambda for every i}.

## One lattice point per closed component

For each runner the safe lifts in one period are the disjoint closed intervals
```
I_i(k_i)=[(k_i+lambda)/v_i,(k_i+1-lambda)/v_i],
k_i=0,...,v_i-1.
```
For a vector k=(k_1,...,k_r) the common intersection exists iff every lower endpoint is <= every upper endpoint. Multiplying the denominators gives the explicit integer polytope
```
0 <= k_i <= v_i-1,
v_j(B k_i+A) <= v_i(B k_j+B-A)  for all i,j.
```
Denote it P. Every integer point k∈P yields exactly one nonempty closed interval (possibly a singleton), whose endpoints are the maximum of the lower endpoints and minimum of the upper endpoints. Two distinct k vectors differ in some runner's interval index; those intervals are separated by a positive forbidden gap, so the two resulting intersections belong to different connected components. Conversely every component has a unique index vector. This proves a literal bijection, preserving even the isolated closed-safe wall events; no genericity assumption is needed.

Thus all-time closed source avoidance is exactly P∩Z^r=empty. Counting these lattice points gives the number of closed safe components. Replace every pair inequality by the integer-strict version (right side minus one) to obtain P_open. Its integer points correspond bijectively to positive-length components. Their difference in counts is the exact number of isolated closed witnesses. The upper bound lambda>0 matters for the strict separation of intervals.

The polytope has O(r²) integer inequalities, dimension r, and coefficients of O(log H+log B) bits. Hence [Lenstra's fixed-dimensional integer programming theorem](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf) decides exact avoidance in time polynomial in the binary encoding length, for each fixed r. [Barvinok's fixed-dimensional lattice-point theorem](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Barvinok/barvinokpolytime.pdf) computes the closed and positive-length component counts in the same fixed-dimension polynomial-time sense, including their bit-length output. No enumeration of rational wall times or H-height cutters is required. The fixed-dimension constants are not asserted practical at 13 or 18 runners.

## Exact measure with one extra integer variable

Let D=B*lcm(v_1,...,v_r). Every component endpoint is an integer multiple of 1/D. Define the bounded integer polytope Q in r+1 variables (k_1,...,k_r,u) by
```
0 <= k_i <= v_i-1, 0 <= u <= D,
D k_i + D A/B <= v_i u <= D(k_i+1)-D A/B
for all i.
```
The integer points of Q are in bijection with safe grid times u/D, since every such time has exactly one interval each runner. Let N_Q be that count and N_P the closed component count. For a closed component [a,b] on this grid, there are D(b-a)+1 grid points. Distinct components are separated by a positive open forbidden interval, so their grid points are disjoint; a singleton contributes exactly one. Summing gives the exact safe measure
```
measure(S)=(N_Q-N_P)/D.
```
The denominator D may be numerically huge, but log D<=log B+sum_i log v_i, polynomial in input size. Barvinok applies directly in fixed dimension r+1. This is a compact exact way to recover source mass, component count and isolated witness count, rather than reading all wall transitions. It preserves both open and closed conventions.

## Height and exact maximum

The maximal clearance is rational with reduced denominator at most 2H. At a local maximum of the minimum of the piecewise-linear tent functions, either an active ascending and descending branch meet, yielding t with denominator dividing v_i+v_j and a rational margin with denominator <=v_i+v_j, or one active tent itself peaks at 1/2. Compactness ensures a maximum exists. Two distinct rational numbers with reduced denominators <=2H differ by at least 1/(4H²). Using the P feasibility test in binary search to a narrower interval, then rational reconstruction by continued fractions, recovers the exact maximum in polynomial bit time for fixed r. One can alternatively use the threshold predicate alone for the all-time avoidance test.

A deterministic polynomial-time decision procedure gives a polynomial-size execution transcript that can be checked by replay, with no claim here of a short human-friendly inequality certificate. It does not establish a bounded height H for potential counterexamples, prove the general Lonely Runner conjecture, or convert an arbitrary untimed word to its original speeds.

The structure is a direct geometric compression of the literal periodic word: retain the integer interval address of every runner, enforce all pairwise endpoint comparisons, and count the exact common intervals. The [named phase-lift obstruction](https://github.com/eliottcassidy2000/each-problem/commit/840fc43df339f088ad4c6bc73c163ff517fd57a9) showed that a finite phase-only bank forgets independent physical lifts. Here the integer speeds and their endpoint magnitudes are retained in the inequalities, which is why the all-time question, including closed equality, is exact.
