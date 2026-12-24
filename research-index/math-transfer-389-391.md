# Math transfer 389–391: endpoint-only recognition at seven and a marked port for lexicographic towers

1. [S116h3](https://github.com/eliottcassidy2000/math/commit/72d8475ec04efb1bc8c24eea7388b2d9835ac3ff): decimal leading digits as rotation by log10(2). The approximate ten-step return is not an actual period; likewise a constant endpoint sum should not be identified with an unmarked path count.
2. [S116h4](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5): Cayley linearization of hyperbolic tangent gives Q(tanh(s))=exp(2s). Keep an exact transform before averaging; here it is the run series, not an independence approximation for two endpoint checks.
3. [S116h5](https://github.com/eliottcassidy2000/math/commit/9042281011c369b8c8e916daf519411aca86a2ce): rational multiplicative orbits in a Cayley chart correspond to additive log orbits; what remains named within a quotient matters. The local statistic below does not identify distinct ports just because their founder counts agree.

## Seven vertices: even the pooled endpoint vector recognizes the two types

For a tournament T, let b_v,e_v count Hamilton paths starting or ending at v. Among all seven-vertex tournaments the following three separate tests give exactly the same two types as the [full position bank](https://github.com/eliottcassidy2000/each-problem/commit/41228a54fe238b2b462ad21f601ce5099852024f): b_v=H/7 for all v, e_v=H/7 for all v, or b_v+e_v=2H/7 for all v. The witnesses in lexicographic bit order are extension masks 17976 and 152180, H=175 and 189. This is an exact finite result, not a general vertex-transitivity criterion.

Replay: enumerate masks 0 through 32767 on six sites, retaining a mask if not previously marked by any relabeling of an earlier representative. Mark all its images under the 720 permutations. This gives 56 representatives. Adjoin vertex 6 in each of 64 possible orientation patterns, making 3584 tests. For each, compute last-vertex and first-vertex DP with singleton 1 and recurrences e_i(S)=sum_(j→i) e_j(S−i), b_i(S)=sum_(i→j) b_j(S−i), j in S−i. H is the total of either vector. Compare the integer tests 7b_i=H, 7e_i=H, 7(b_i+e_i)=2H. The two listed extensions are the only positive rows for each test. All underlying isomorphism types are covered, since deleting any vertex gives one of the six-site types. This is independent of the source's computation of interior positions.

## Exact port transfer for endpoint insertion failure

For a lexicographic composition T=F[T_1,...,T_q], let A be the founder 0/1 adjacency with zero diagonal and X=diag(x_1,...,x_q). The run-count matrix is

    L = X(I−AX)^(-1).

The coefficient of x^k in L_ij counts words of fiber indices of a path from fiber i to fiber j, with k_g runs in fiber g. Consecutive indices differ. The geometric series is truncated to the finite capacities.

To compute N0 from the [endpoint failure law](https://github.com/eliottcassidy2000/each-problem/commit/49ae4a4e8c9b7fe1bd0881a937ee7334323829bc), fix deleted v in fiber f. For a disjoint-from-v path from a to b, neither endpoint insertion is possible iff a→v→b. Sum over i,j and k as follows:

* If i≠f require i→f; if j≠f require f→j.
* Multiply the run coefficient by the count, in each surviving fiber, of **ordered** k_g-tuples of nonempty directed paths partitioning that fiber. Empty fibers use the empty tuple.
* In fiber f use its deletion card. Mark the start of its first path if i=f and require that it point to v. Mark the end of its last path if j=f and require v to point to it. If both apply, count the joint condition, not the product of the marginal counts.

Summing over v gives N0. Omitting all guards and using full fibers instead gives H. Every global path splits uniquely into maximal consecutive runs in each fiber, and every marked cover assignment glues along the indicated founder arcs. This proves both formulas; the four local mark types are indexed by the two guard bits. For equal vertex-transitive fibers it suffices to evaluate one deleted representative in each founder fiber and multiply its contribution by the fiber size. This is an exact composition rule, not a claim that the local tables are bounded in run count or that the large-tower asymptotic follows.

Independently checked all eight labeled three-vertex founders with equal fibers induced by 0,...,b−1 in directed C3, b=1,2,3. For the two cyclic founders N0 is (0,6,1134); for the six transitive founders it is (1,4,27). One evaluation enumerates all path permutations after each deletion; the other evaluates the port rule by enumerating local permutations with cut masks and founder words of length at most 3b−1. Both agree on all 24 inputs.
