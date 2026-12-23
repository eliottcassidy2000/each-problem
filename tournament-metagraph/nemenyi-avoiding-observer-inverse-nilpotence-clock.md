# Fast inverse of every avoiding-word path-cover observer, with an exact extreme-slot nilpotence clock

Source: [S103 all-order word observer classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029/README.md). For its avoiding insertion words, the Hamilton-cycle displaced digraph D_C has edges s(u)->v for each noncycle arc u->v and is acyclic. The source proves every ordered k-path observer is unit triangular after matching end tuples to their cycle-cut start tuples. We refine that triangularity into an explicit nilpotency and inverse bound.

Let n be order, s the successor on the marked cycle. Index both sides of M_k by ordered distinct k-tuples of starts by relabelling the column actual end tuple t as s(t). Call the resulting matrix I+N_k. Choose f:V->{0,...,n-1} a topological rank of D_C so each directed edge strictly increases f, and assign weight F(tuple)=sum over its k entries f.

Every N_k edge strictly increases F by an integer at least one, directly from the inherited telescoping identity. Since the min and max sums of k distinct ranks differ by k(n-k),
```
N_k^(k(n-k)+1)=0,
(I+N_k)^(-1)=sum_(j=0)^(k(n-k)) (-N_k)^j.
```
This is a denominator-free inverse requiring at most a quadratic-in-n number of transfer layers even when the matrix dimension n!/(n-k)! is much larger. It is an arithmetic depth bound, not a claim that explicitly multiplying huge matrices is efficient or that all entries are small.

## Exact longest-path law at k=n-1
Each row is an ordered tuple containing all vertices except a missing label m. A spanning cover by n-1 nonempty paths uses exactly one arc u->m, where u is a listed start, and every other path is a singleton. The actual ends then omit u; after column renaming the new row tuple omits s(u). The unique all-cycle possibility u=pred(m) gives identity at that row. Every nonidentity option corresponds exactly to an edge s(u)->m of D_C, traversed backwards by the missing-label coordinate.

Conversely each reversed D_C edge m->s(u) has precisely one legal lift from every ordered row tuple with missing m: use the path with start u and end m, then apply successor to the end tuple. Thus every directed walk in reversed D_C lifts uniquely once the initial tuple is specified. All N_(n-1) entries are nonnegative, so its j-th power is nonzero exactly when D_C has a directed path of j edges. Its nilpotency index is EXACTLY longest directed path length(D_C)+1. This also proves a more precise inverse length than the general n-1 bound, with zero N convention longest path length zero. At k=n, the sole all-singleton path cover gives identity directly.

The longest path is computable by a single topological dynamic program on D_C (size n); it reads the exact inverse-transfer horizon for the extreme-slot observer without building its n! rows. This neither classifies singular Smith forms of forbidden words nor determines generic H(T). The S103 last-forbidden be/ee star kernel survives separately.

Historical links: the S79 root-switch low-rank block factorization, S91 guarded inverse Gram versus raw rank, and S100 valuation-language acceptance boundary distinguish a short algebraic transfer depth from a full class carrier. The present proof relies on actual cycle-displaced edges, not merely an arbitrary triangular form.

Provenance update on the next chronological source: S104 explicitly credits the concurrent [wedge descent packet](https://github.com/eliottcassidy2000/math/blob/ba6481180a0c988e8ed8a11e08dd42155eb0dbf9/05-knowledge/results/wedge_descent_168_20261029/THEORY.md) for the general k(n-k)+1 nilpotence bound, independently recovered above. The extreme k=n-1 exact longest-path clock is the additional result; the general bound is inherited/concurrent, not a novelty claim.
