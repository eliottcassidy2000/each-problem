# Arbitrarily many pairwise crossing, multiplicatively independent Hamilton toggles in strong tournaments

For every k≥2 and t≥0, there is a family of strong tournaments of order 5k+t+2 with a common named Hamilton spine and k forward arcs whose endpoints pairwise interlace along that spine. The exact unrestricted Hamilton count, on Boolean toggle state x, is
```
(1 + 8^k 2^t) ∏_{i=1}^k (13 + 2x_i).
```
This is an infinite strong family after the [eight-site fixed-spine counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/076081ea155acf2d4b170c79a427f9fc212fd816). It does not contradict the [transitive-baseline obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/aca1fc4da60c98ace38af815ba95f67c4b3911d3). Different bit vectors of the same weight need not give different Hamilton counts.

## A proportional one- and two-path port

Use the five-site tournament A with outgoing row bitmasks (18,8,3,5,14), and toggle 4→1 to 1→4, changing the masks to (18,24,3,5,12). Define H as the Hamilton-path count and F2 as the ordered two-path cover count, with empty parts allowed: F2(A)=sum over subsets S of H(A[S])H(A[S^c]). The port vectors before and after are (H,F2)=(13,104),(15,120). In particular the exact ratio F2/H=8 is unchanged, unlike the single-vertex clone repair.

To check the numbers, for each of the two row lists set D(1<<v,v)=1. For each subset S and terminal v, update D(S∪{w},w) by D(S,v) when v→w and w∉S. Sum the terminal entries to get each H(S), assigning H(∅)=1, and evaluate the indicated 32-term sum for F2. The common directed path (0,1,3,2) covers all the vertices other than 4.

## Construction and complete path enumeration

Make X the ordered stack of k copies of the port, followed by a transitive t-site suffix. Every cross-block arc points forward. Order forces every Hamilton path of a subset to visit its nonempty blocks in order, so H and F2 both multiply across the stack. The empty-allowed F2 for a transitive t-site tournament is 2^t and H=1.

Add two named vertices u,v with X→u→v→X. This wrapper is strong regardless of the contents of its modules. In a Hamilton path either u,v occur consecutively in this order, giving the ordered split of X into the part before and after them, or v is first and u last, giving a single path through X. Indeed u has only one outneighbor, v, and v has only one inneighbor, u. Thus the count is H(X)+F2(X), proving the displayed formula. This counts all traversals, not just one contiguous marked sector.

For a common spine, first take the site 4 from each copy in order; then take u,v; then take the path (0,1,3,2) in each copy in order and finally the transitive suffix. No toggled arc belongs to this spine. For distinct copies i<j, their marked endpoints occur in order 4_i,4_j,1_i,1_j; both arcs are initially forward. Hence the k arcs are pairwise crossing. Every factor genuinely changes the count when its bit is flipped. For k=2 and t=0 the explicit order-12 table is (10985,12675,12675,14625).

The construction uses the [common-port wrapper principle](https://github.com/eliottcassidy2000/each-problem/commit/a1ecc6aa9f9dd539b0a25c44d90c2a99524e5d94): the decisive property is proportionality of the two count registers across the actual flip. It is not a realization of every 13/15 product without the wrapper prefactor, and not a Chan–Pak coverage theorem.

Three archive parallels: [factorized Fourier decay](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22174-L22182) singles out the constant factor needed to keep a recurrence multiplicative; [endpoint-owner budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39075-L39085) motivates preserving both boundary reads; [regular-solid recursion carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69870-L69879) separates repeating local marks from an actual global construction.
