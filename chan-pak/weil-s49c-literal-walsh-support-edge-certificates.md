# Literal Walsh support versus physical edge-query cost (S49c)

**Complete scoped theorem, not a proof of Chan–Pak or H2 vanishing.** Source: [actual S49c casual writeup, all 194 lines](https://github.com/eliottcassidy2000/math/blob/73ef48638286e61cd4771edd1f97a9946befc708/06-writeups/casual-writeup.md); it conflates orbit classes with labeled nonzero Fourier characters, and coefficient compression with edge-query compression. The topological claim in that document remains conjectural despite its assertive wording. The following is an independent combinatorial audit.

## 1. Exact support census, including its growth

Let x_ij=+1 if i defeats j and -1 otherwise for i<j; extend skew-symmetrically. The normalized count H(T)2^(n-1)/n! is the expectation, over a uniform permutation pi, of the product of (1+x_(pi_i,pi_(i+1))) over its n-1 successive slots. Thus an edge subset F has a nonzero Walsh coefficient only if it is a vertex-disjoint union of paths (and isolated vertices); orient every nontrivial path in a reference direction. The permutations containing F in consecutive slots correspond to independent reversals of its path blocks and permutations of the resulting n-|F| blocks. Reversal of an odd-edge path changes sign and cancels; every even-edge path is sign invariant. Consequently if all nontrivial components have even edge length, the coefficient has absolute value 2^k(n-|F|)!/n!, where k is their number. This is the exact named support, including the empty set.

The number S_n of labeled characters therefore has exponential generating function

    sum S_n z^n/n! = exp(z + z^3/(2(1-z^2))).

A singleton has weight z; a path on odd h>=3 labels has h!/2 unoriented realizations, hence species weight z^h/2. The disjoint set construction proves the identity. For n=1,...,7 the counts are 1,1,4,13,91,511,4516. In particular the actual compression ratios at n=5 and 7 are 1024/91 and 2097152/4516, about 11.25 and 464.38, not the archival 341 and 100,000. Counting unlabeled shapes or grouping equivalent coefficients is a different compression question.

Moreover log(S_n/n!)=sqrt(n)+O(log n). For the upper bound use nonnegative coefficients at r=1-1/(2sqrt(n)): log(S_n/n!) <= r+r^3/(2(1-r^2))-n log r = sqrt(n)+O(1). For the lower bound choose k=floor(sqrt(n)/2), and s in {0,1} with n-s-k even. Select exactly k nontrivial blocks, s singleton blocks. Their total excess beyond length three is 2m=n-3k-s, so their contribution to S_n/n! is 2^(-k)/k! times binom(m+k-1,k-1). Since k=Theta(sqrt(n)), the binomial logarithm equals (k-1)log(n/2)-log((k-1)!)+O(1). Stirling yields sqrt(n)+O(log n) for the log of this single contribution. Thus the count of named characters is n! exp(sqrt(n)+O(log n)), still much smaller than 2^binom(n,2).

## 2. Exact edge certificates at the unique-ranking value

Work in the physical individual-edge query model. H(T)=1 iff T is transitive: a cyclic triangle has three Hamilton paths; each extends by repeatedly inserting an outside vertex at some legal slot, preserving the three distinct relative orders. Existence of a cyclic triangle is equivalent to nontransitivity. Conversely a transitive tournament has only its sorted Hamilton path.

Fix the transitive board in order 1,...,n. A set F of edges may be left unknown in a certificate of H=1 iff F is a matching of the consecutive-edge path P_n. Necessity: if ij is unknown with j>=i+2, flipping only ij creates a directed triangle with an intermediate label. If two consecutive unknown edges i,i+1 and i+1,i+2 share a vertex, flipping both creates a directed triangle using the fixed long edge i,i+2. Sufficiency: unknown edges in such a matching can be flipped independently, precisely by disjoint adjacent transpositions of the order. All completions are transitive.

Therefore the minimum certificate cost at EVERY H=1 input is binom(n,2)-floor(n/2), sharp with the physical order known. On the fixed board the number of k-dimensional all-H=1 subcubes containing it is binom(n-k,k). Across all labeled boards their number is n! binom(n-k,k)/2^k, because each subcube has exactly 2^k transitive completions. Inclusion-maximal certificates' free sets are maximal matchings; at a fixed board their count obeys a_n=a_(n-2)+a_(n-3) for n>=3, with a_0=a_1=a_2=1. Split on whether edge 12 is present; if not, edge 23 is forced by maximality. This is a literal two-clock recurrence on a marked physical spine, not a numerical analogy.

## 3. Randomized obstruction

For any randomized adaptive algorithm that outputs H exactly with probability >=1-epsilon on every board, compare the forward transitive board T0 to T_e obtained by flipping just one nonconsecutive edge e. Couple internal randomness. If e is never queried on T0, the entire transcript and output agree; since H differs, the two error probabilities sum to at least Pr(e never queried on T0). Hence each of the binom(n,2)-(n-1) nonconsecutive edges is queried on T0 with probability >=1-2epsilon. The expected number of distinct reads at T0 is at least (1-2epsilon)(n-1)(n-2)/2. In particular exact evaluation (even just distinguishing H=1 from H>1 without a distance promise) has quadratic edge-query cost. This does not rule out approximating H multiplicatively on typical random tournaments or testing transitivity under a far-from-property promise.

## 4. Replay

Enumerated every labeled board for n=1..6 (33,867 total), computed H by subset endpoint DP, applied the integer Walsh-Hadamard transform, and matched every nonzero position with the even-edge-path forest predicate (degree <=2, each component a tree, even edge count). Actual support counts 1,1,4,13,91,511. At the fixed transitive board tested each free subset and its completions until a nontransitive value was encountered; 35,270 completion inspections. Free cube histograms by dimension: (1); (1,1); (1,2); (1,3,1); (1,4,3); (1,5,6,1). n=7 support count follows from the proven EGF. All checks are integer exact.

Replay sketch (edge masks lexicographically ordered, bit=1 reverses forward arc):
```
for n in 1..6:
  H = [subset_endpoint_DP(T(mask)) for mask in 0..2^C(n,2)-1]
  for F in masks:
    good = all(H[x]==1 for x subset F)
    assert good == (F consists of disjoint consecutive pairs)
  W = integer_FWHT(H)
  for F in masks:
    assert (W[F]!=0) == (components of F are even-edge paths)
```

## Connections and boundaries
- [Exact wedge-graph binary rank](https://github.com/eliottcassidy2000/math/commit/937b25122120be9a045db5b83a25397566a41c3d) recognizes support but explicitly makes no physical query reconstruction claim. The new lower bound supplies precisely the latter distinction.
- [Disjoint wheel matching survival](https://github.com/eliottcassidy2000/math/commit/4efb344724b70d834ae172d3786a0775b7ddd756) shows that apparent pair independence need not extend to an entire choice cube; here a matching on the actual linear order is sufficient, and the count is exact.
- [Petersen physical edge-query obstruction](https://github.com/eliottcassidy2000/math/commit/7336ba412fea90c4afd99970d37c3fe49f358eca) separates named reads from derived aggregates. The coupling proves this separation asymptotically for Hamilton counting.
- [Peer whole-coefficient Farey decoder](https://github.com/eliottcassidy2000/each-problem/commit/3599175a40c9f966d0d6b5c8cc0a64657117d41e) recovers weights by a handful of periodic coefficient FUNCTIONS, not scalar samples. Likewise a compact analytic register is not a free physical query oracle.
- The OCF does not generally follow from unmarked power traces: at length six repeated walks already require named overlap corrections. The earlier published H=21 obstruction, counterexamples to asymptotic Paley maximality, and named H1 good-vertex theorem should remain distinct from H2=0, which this note does not prove.

