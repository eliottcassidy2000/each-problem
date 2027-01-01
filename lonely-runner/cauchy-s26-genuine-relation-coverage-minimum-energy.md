# Genuine relation coverage can have asymptotically Sidon energy (rotation S26)

Source: [actual June 19 S26 HYP-2639](https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564), including its literal visible_folds and relation_covered functions. First audit: for a row containing 0, visible_folds includes (0,x,x) for EVERY nonzero x. Consequently all_nonzero_covered is automatic for the zero-anchored rows and random samples, independent of actual short relations. Excluding the identical-term folds, the displayed KPS A row (0,3,5,16,28,30,33,35) leaves 16 uncovered: genuine folds are (3,30,33),(5,28,33),(5,30,35); no midpoint triples; collision pair sums 33,35,38,63, none contains 16. The KPS B row (0,4,12,15,20,21,25,31) still covers every nonzero label using genuine motifs, so the counterexample survives with that row. This correction does not invalidate the independent Freiman theorem or empirical LRC estimates.

## Sharp energy theorem

Let S be n distinct integers, n>=3. The balanced-relation hypergraph has one hyperedge for each nontrivial pair-sum collision, including a three-site midpoint (two distinct unordered representations of the same sum, one of which can be diagonal). Equivalently merge all vertices in each nontrivial sum fiber. Assume every label occurs in a nontrivial balanced relation. Let E(S)=# ordered (a,b,c,d) with a+b=c+d. Then
    E(S) >= 2n²-n+4 ceil(n/3).
Equality is possible for EVERY n>=3, even with S strictly positive, primitive, and with no visible folds a+b=c (even permitting a=b). If the balanced-relation hypergraph is required to be connected, the sharp minimum is instead
    E(S) >= 2n²-n+4 ceil((n-1)/2).
Thus even connected genuine coverage can carry only O(n) extra energy above Sidon, rather than a large additive-energy signal.

Proof. At each sum s let r be the number of distinct off-diagonal unordered pairs and δ∈{0,1} the number of diagonals. The pairs within the fiber are disjoint (a+b=s uniquely determines b from a), with exactly 2r+δ participating sites. Its contribution above the Sidon baseline is
    (2r+δ)²−4r−δ = 4r(r−1)+4rδ.
For a nontrivial fiber (r+δ>=2), this is at least (4/3)(2r+δ), with equality only r=δ=1. Full genuine coverage implies the sum over fibers of 2r+δ is at least n. Each energy excess is divisible by four, proving the first bound.

For connectivity, a hyperedge on 2r+δ sites has rank at most 2r+δ−1; the sum of these ranks is at least n−1 if the hypergraph is connected. The same excess is at least 2(2r+δ−1) in every nontrivial fiber, giving the second bound after rounding to a multiple of four. The inequalities are immediate at r=1,δ=1 and r>=2.

Construction for arbitrary n: use disjoint radix-coordinate clusters of size three, plus a cluster of size four or five if needed. Each cluster has a private translation-coordinate, and private one- or two-dimensional difference coordinates. The shapes are
    3: {0,b,2b}
    4: {0,b,2b,4b}
    5: {0,b,2b,c,2c}
with b,c independent radix directions. Encode these abstract coordinates by distinct powers of 10 (all two-term digit coefficients <=8, no carries). The only nontrivial sum fibers are exactly one midpoint for a triple and two midpoints in a size-four or size-five cluster. A sum involving two different clusters uniquely names their translation coordinates and its endpoints, so it creates no extra collision. Each cluster contributes 4 or 8 to energy excess, and the total is 4 ceil(n/3). The sumset is exactly n(n+1)/2−ceil(n/3), nearly Sidon as n grows. Use b=1 in the first cluster, so gcd of differences is one; translate every point by an integer larger than the largest unshifted point to obtain positive primitive points and rule out every fold. This affine translation preserves all balanced relations.

For the connected version, share a single origin among private legs {0,b_i,2b_i}. For even n, replace one leg by {0,b_1,2b_1,4b_1}. With radix-independent directions the same digit argument excludes extra pair-sum collisions: all nontrivial fibers are the stated midpoints. The common origin joins every leg; the count is (n−1)/2 for odd n and n/2 for even n. Translate as above. This reaches the second bound. Both exact formulas independently replayed on n=3,...,30 (56 integer constructions); the proof gives all orders.

## Consequences

The normalized ratio E(S)/n³ tends to zero even under full and connected nontrivial balanced-relation coverage, and the size of S+S exceeds the Freiman 3n−4 window by a quadratic amount. Therefore neither coverage nor connectivity alone yields the structural theorem sought in HYP-2639. The missing input must be quantitative overlapping relation density, or the actual observer-dependent primitive additive relations and signed harmonic weights. This is a genuine extremal obstruction independent of the source's vacuous-zero bug; not a counterexample to LRC.
