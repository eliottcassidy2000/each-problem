# Transfer 574 — almost all orientation information survives the named triangle observer

Source [Opus S71q](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5), symbolic constraints and the proposed 27% information fraction. A scalar H cannot carry a positive fraction of uniform labeled arc entropy because log2(n!)=o(binomial(n,2)); transfer 570 already supplies that correction. Here is a contrasting asymptotic for the *named* observer, including its leading exponentially small ambiguity beyond global converse.

Let T be uniform on the 2^m labeled tournaments, m=binom(n,2). Let C(T) be the vector indicating whether each named 3-subset is cyclic (equivalently its named Hamilton path count). Then, with entropies in bits,

    H_ent(T|C(T)) = 1 + (binom(n,2)+n) 2^{−(n−2)} + O(n^6 2^{−2n}).

Equivalently H_ent(C)=m minus this expression. Thus this observer leaves essentially one bit, in sharp contrast to a scalar Hamilton number, and the first extra loss comes from twin pairs and singleton source/sink decompositions. No claim about the *unmarked* triangle count or uniform distribution on isomorphism classes is made.

## Exact generic fibers

Use the known C3-structure theorem (Boussaïri–Ille–Lopez–Thomassé) in [Gauss's named Rédei–Berge reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6): two labeled tournaments have the same cyclic triples iff they are connected by reversals of modules (including the full set). A module is a set M such that every outside vertex sees all of M uniformly. This theorem is an input, not re-proved here.

If T is prime, the fiber consists of T and its converse, of size two. If T has exactly one proper nontrivial module M, and |M|=2 or n−1, the fiber has size four, for n≥4. It suffices to verify that reversing M produces no new proper nontrivial module. Reversing the whole board preserves all modules. A possible new module N must overlap M without containment: disjoint and containing modules have the same external edges, and a module contained in M remains a module under reversal there. Intersecting modules have a module as intersection, and overlapping modules have a module as union. Indeed comparison with a common vertex proves the union condition; comparison with whichever of M,N excludes the outside vertex proves the intersection condition.

If |M|=2, the union M∪N would be a pre-existing module (the changed edge is internal), so must be V. Then N=V minus one vertex of M, and that vertex sees N uniformly. M's two endpoints both see V\M uniformly in the same direction, so V\M is a module already before reversal, contrary to the uniqueness of M (for n≥4).

If |M|=n−1, N contains the outside singleton and intersects M. The intersection is a module inside M even before reversal, so must be singleton {u}; N is a pair. Since the outside singleton sees all M uniformly, the new pair condition forces u to see M\{u} uniformly, again making the n−2-set a pre-existing module. Thus no new modules occur. The two independent commuting reversals change nonempty disjoint edge sets (internal M versus its complement in the edge set), so the four boards are distinct.

## Probability of all exceptional fibers

For fixed set S of size k the event of being a module has probability 2^{−(k−1)(n−k)}: each outside vertex imposes k−1 independent matching-bit conditions. For k=2 or n−1 this equals 2^{−(n−2)}. Let X count modules of these two sizes; E X=(binom(n,2)+n) 2^{−(n−2)} for n≥4.

The probability of an intermediate-sized module 3≤k≤n−2 is O(n³ 2^{−2n}): the endpoint terms k=3,n−2 have exponent 2n−6, and for 4≤k≤n−3 the exponent is at least 3n−12, with total binomial counts at most 2^n.

The total sum of pair-event probabilities for two distinct extremal-size modules is O(n⁴ 2^{−2n}):
- Two disjoint twin pairs each constrain their comparisons with the n−4 remaining sites. The four cross arcs have to agree after a consistent reference orientation. Probability 2^{−2(n−4)−3}=2^{−2n+5}.
- Two intersecting twin pairs force the triple union to be a module. For the pair-event upper bound this is at most 2^{−2(n−3)}.
- Two sets of size n−1 force both excluded vertices to be uniform to the remaining n−2 vertices; there are at most four choices for their two uniform directions and two choices for their mutual edge. Probability at most 2^{−2(n−3)}.
- A twin pair inside an n−1 module additionally constrains the internal independent tournament: conditional probability 2^{−(n−3)}. If the pair instead contains the excluded vertex, that vertex's uniform comparisons to the other n−2 force its partner's orientations to those same sites. The joint event imposes at least 2n−4 independent comparisons up to two choice bits, hence is at most 2^{−2n+6}.

Let bad mean either an intermediate module or at least two extremal modules. Then P(bad)=O(n⁴2^{−2n}). On the good event, the conditional labeled fiber logarithm is 1+X. On the bad event it lies between 1 and m. The difference from 1+X is bounded in magnitude by O(n²), since X≤binom(n,2)+n. Under the uniform labeled law all boards in a given fiber are equiprobable, so the conditional entropy is exactly the expected log2 of the fiber size. Taking expectation now gives the displayed formula, with error O(n^6 2^{−2n}). This is stronger than simply observing that prime tournaments become typical: the first entropy correction has a prescribed physical module source.

## Controls and archive joining

Enumerate every tournament mask at n=4,5,6 (33,856 boards). Construct the bit vector of named cyclic triples and its multiplicity. Enumerate every proper vertex subset of size at least two as a candidate module, checking all outside vertices. Record (prime, exactly one proper module of size 2 or n−1, other):
- n=4: (0,40,24), 11 distinct signatures.
- n=5: (264,0,760), 208 signatures.
- n=6: (10320,11088,11360), 8563 signatures.

In every generic case the observed fiber size is exactly 2 or 4 as proved. Numerical conditional entropies are 2.96936, 3.04025, 2.60196 bits, respectively; these low orders are not an estimate of the asymptotic remainder.

Archive joins:
- [Cut-marked module reversal thresholds](https://github.com/eliottcassidy2000/math/commit/9d5b411bb1da128d248396cb47991fe3dea0b31d) shows an observer that can see inside the module by retaining switched cut contacts. The unswitched named C3 observer cannot; this difference is exactly the entropy defect.
- [Two rotating prime quotient clocks](https://github.com/eliottcassidy2000/math/commit/2d33bff4471c8c8f30a137c2af460ea57d83f6bf) separates true prime symmetries from twin modules. The present calculation counts the latter under the random labeled law rather than under a prescribed automorphism.
- [Tiling fiber and automorphism weighting](https://github.com/eliottcassidy2000/math/commit/f3d2ee15bb35e07d2f334316a880de8f69a8d93f) illustrates why entropy must be measured with the actual labeled probability, not equal class weights.
- Gauss's named observer equivalence above is the indispensable peer theorem. The [new weighted defect histogram](https://github.com/eliottcassidy2000/each-problem/commit/95999f2dbcb43a067bdb25baa8a821d738251dd0) is a complementary example in which even a full unmarked polynomial can lose pack information; here keeping the labels sharply restores nearly all of it.

The asymptotic does not prove that a small adaptive bank can recover named triples or that scalar H has asymptotic entropy of any particular subleading size.
