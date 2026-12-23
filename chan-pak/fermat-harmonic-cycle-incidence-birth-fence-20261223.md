# All-order tournament count search: harmonic cycle-incidence birth fence

Source: [exact_reader_price_catalan_20261116](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/exact_reader_price_catalan_20261116), README §D and ARITHMETIC.md. Rotation base 1240 / revised expanded 5942. The source strips singleton strong components and bounds the remaining number of vertices by 3(H−1)/2. This note gives a smaller computable bound of (1+o(1))H/log H, without any Chan–Pak assumption.

Let H(T) count directed Hamilton paths. Use the inherited positive identity H(T)=Σ 2^j over packs of j disjoint directed odd cycles of length ≥3, including the empty pack. For n≥3 set
  B(n)=1+2(n−2)+2 Σ_(5≤k≤n, k odd) ceil(n/k).
Then every strong n-vertex tournament satisfies H≥B(n).

Proof of triangle term: start with a directed triangle S. If S is not all vertices, either an outside vertex has both an in- and out-neighbor in S, or all outside vertices uniformly dominate or are dominated by S. In the first case a directed path inside S from an out-neighbor of x to an in-neighbor of x contains an edge completing a triangle with x; adding x preserves strength and adds at least one triangle. In the second case write A→S→C for the two outside classes. Strength forces both to be nonempty and an edge c→a from C to A; add a,c, producing |S| new triangles c→a→s→c, enough to charge two fresh vertices. Starting with one triangle on three vertices, induction gives at least n−2 distinct triangles.

Proof of every larger cycle-length term: fix any vertex v. A shortest cycle containing it is a triangle (the chord from v to its second successor either shortens the cycle or gives a triangle). Given any v-containing cycle C of length k<n, a mixed outside vertex inserts along an edge of C, yielding length k+1. If none is mixed, use the same two outside classes and edge c→a. Replace an old vertex other than v by the two-vertex path c→a; the predecessor of the deleted vertex points to c and a points to its successor. This again gives a cycle of length k+1 through v. Thus for each k all n marked vertices are covered by directed k-cycles; each distinct cycle covers k, so there are at least ceil(n/k) of them. Retain only odd k≥5 in the positive packing law, and ignore all multi-cycle packs. This proves B.

Define g(h)=max{n≥3:B(n)≤h} for odd h≥3, g(1)=0. For the general tournament strip singleton SCCs, with nontrivial SCC counts h_i≥3 and product H. Every possible count H can be searched through
  C(H)=max over multiplicative partitions H=∏h_i of Σg(h_i).
The empty case H=1 is transitive. This is computable by divisor recursion C(h)=max(g(h), max_(d|h,3≤d≤sqrt(h)) (C(d)+C(h/d))), C(1)=0. No guesses about which factors themselves occur are needed for a safe upper bound. Retain the namings of actual SCCs when searching.

Exact values (H, old fence, C(H)): (49,72,14), (63,93,17), (83,123,21), (89,132,22), (343,513,65), (1025,1536,164).

Asymptotic: B(n)=n log n+O(n), by the odd harmonic sum and the O(n) ceiling error, hence g(h)=(1+o(1))h/log h. Uniformly over multiplicative partitions, if all h_i≤sqrt(H), the sum of sizes is O(sqrt(H)log H) since B(n)≥n and there are ≤log_3 H factors. Otherwise exactly one factor h*>sqrt(H), and all others' sum of sizes is ≤ their product H/h*≤sqrt(H), with no contribution if the product is empty. The large term g(h*)≤(1+o(1))H/log H since x/log x increases for x>e. The one-factor formal partition attains the asymptotic for the fence itself. This is not a lower bound on the actual minimal tournament order at any count, and no count-spectrum conjecture is resolved.

## Structural bridges

- The archive's "pay the contact" cut and subtripling grammar become a variable-size birth rule: one new mixed vertex, or exactly two opposite-shore vertices, with a positive triangle charge. This is not the zero-regiment single-orbit descent claim.
- Odd Moore cycles and vertex-marked odd-cycle packs now have a joint harmonic incidence budget; lengths are not replaced by a mere total triangle count. The 3→5 transition is the first additional summand, not an equivalence to Pollock.
- Compare Shannon's cyclic-three module contraction: uniform outside orientations to a directed triangle imply an actual module only when no mixed outside vertex exists. The paired exit in this proof retains the direction of the cross edge and prevents false contraction.
- The old 8/9 and 7/21/63 arithmetic seed separates finite search from prime-hitting: this fence decides whether a supplied count has a witness by a finite computation; it gives no universal constructive proof that all nonexceptional counts occur.
