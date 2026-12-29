# Synchronous transitive-clone growth: factorial/finite-exponential dichotomy and odd digit obstruction

Transfer 563; frozen index 5210, Session182 (2026-11-04). **Proved for fixed quotient with any nonempty set of growing transitive modules and positive integral affine size clocks.** No general Chan–Pak or two-branch closure.

The source [single-module obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/defect/PROOF.md) excluded persistent +4 at multiplier 3 when one fixed vertex is cloned. This extension allows simultaneous growth of arbitrarily many modules, at differing rates, and any odd integral multiplier.

## Definitions and exact run formula

Take a fixed tournament Q with named vertices, a nonempty set G of growing vertices, and fixed singleton vertices U=V(Q)\G. Replace i in G by a transitive module of size n_i(t)=a_i t+b_i, a_i a positive integer. All external incidences are those of Q. Rebase t by a fixed integer if necessary so b_i>=0 and n_i(t)>0 for t>=1. Fixed nontransitive context can be expanded first into individual singleton vertices.

Collapse each maximal consecutive run of identical module labels in a Hamilton path to one letter. The resulting run word uses every fixed vertex once, every growing vertex i a positive number r_i of times, and every consecutive pair is a literal directed quotient arc. Let A_r count these words for a prescribed vector r. For each t:
```
H_t = sum_r A_r product_{i in G} r_i! S(n_i(t),r_i),
```
where S denotes Stirling numbers of the second kind. Terms with r_i>n_i(t) vanish. This follows by assigning each module's named vertices to its ordered runs using a surjection; their within-run transitive order is forced. Conversely a Hamilton path recovers the entire run word and each assignment. No repeated physical vertices are allowed.

## Dichotomy

If Q[G] contains a directed cycle, take a Hamilton path of Q (elementary insertion) and splice repeated circuits of this cycle at one of its vertices encountered on the path. The closed circuit returns to that vertex, so the subsequent outside path can be retained. For a cycle of length ell>=3 and r=floor(t min_i a_i/2), every cycle module occurs at least r times and at most r+2 times; for large t the run word is feasible. Assigning clone names to its runs gives at least (r!)^ell possibilities (each surjection count is at least the factorial of the number of runs). Hence log H_t = Omega(t log t), and H_t exceeds every fixed-base exponential eventually. The trivial upper bound by total vertex factorial also gives log H_t=O(t log t). This is a literal physical growth-rate distinction, not a spectral approximation.

If Q[G] is transitive, every maximal segment of a run word containing only growing labels strictly increases along their total order. Between the |U| fixed singleton letters there are |U|+1 such segments at most. Thus r_i<=|U|+1 for every growing i. The run bank is finite and the expansion
```
r! S(n,r) = sum_{j=1}^r (-1)^(r-j) binom(r,j) j^n
```
gives an exact finite integer-exponential sum in t, with bases products of j_i^a_i and integer coefficients (after rebasing as specified). In this regime the leading base is
```
K = max_{r: A_r>0} product_i r_i^a_i.
```
Indeed each run term has a positive leading coefficient A_r product_i r_i^b_i, all other bases in that term strictly smaller. Thus leading terms cannot cancel.

## Divisibility of the leading coefficient

For each i in G, the r_i-1 intervening words between occurrences of i all contain a fixed singleton: otherwise a return to i inside the transitive growing tournament would make a directed cycle. These intervening words are therefore distinguishable by disjoint named singleton support. Permuting them freely leaves a legal run word with precisely the same vector r. The action is free, and proves
```
(r_i-1)! divides A_r.
```
The fixed singleton condition matters: in the cyclic growing regime intervening words could repeat, so one must not infer this factorial divisibility there.

If K is odd and bigger than one, every leading vector has some odd r_i>=3, since all a_i>0. Each A_r contributing to K is then even, and hence the coefficient of K^t is even.

## Odd affine recurrence obstruction

Suppose for a fixed odd integer m>1 and integer d that H_(t+1)=m H_t+d holds eventually. The cyclic growing regime is impossible by the factorial lower bound. In the transitive regime linear independence of distinct positive integer exponentials on any infinite tail (finite Vandermonde) forces all bases except m and 1 to have zero coefficient, and the positive leading base is m. If exponential growth is absent, H_t is instead constant odd by the same argument. In the growing case,
```
H_t = c m^t + b, where c is even, b is an odd integer,
d = -(m-1)b.
```
Here b is odd by Rédei's theorem; the constant case has the same digit condition directly. Therefore for **every** such eventual recurrence,
```
d ≡ m-1 (mod 2(m-1)).
```
In particular ternary +4 is impossible even if arbitrarily many fixed transitive modules grow together, at independently chosen fixed integral linear rates. When m=3, every leading vector has exactly one r_i=3 of slope one and all other r_j=1. It follows that apparent parallel growth cannot distribute the ternary leading mode across several physical modules. The same conclusion for m an odd prime follows from its primality.

The counterexample search for a recurring +4 must change growing context/incidences, use nonlinear clocks or nontransitive interiors, or move to some other mechanism. This is a necessary condition, not an assertion of realizability for admissible digits. For Q[G] a triangle, the factorial regime explains the exact homogeneous-triangle tripler's limitation when all three modules themselves are lengthened, beyond the archive's simple free order-three action.

## Independent finite control

Enumerated all labeled Q of orders 2–4 and every nonempty transitive active subset G. For each, enumerate all quotient words by depth-first search, bounding each growing label by |U|+1 occurrences and each fixed singleton by one. On every word having all labels represented, increment its vector coefficient, continuing to enumerate extensions. Checked all 2,260 nonzero vector coefficients for factorial divisibility at every growing label. At t=1,2,3 (all slopes 1, zero intercept), compared the sum of surjection products to independent full subset Hamilton path DP: 2,748 exact comparisons, maximum physical order 12, no failures.

The source's [changing-defect ordered component law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/induction/PROOF.md) lies outside the obstruction because actual external port incidences change. Its [tripler symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/gadgets/PROOF.md) constrains additive repair, while [physical phase aliases](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/phases/PROOF.md) warn against identifying a scale with physical state. The peer's [47-to-93 induced-extension obstruction](https://github.com/eliottcassidy2000/each-problem/commit/451e42e58a9e7d82aeedc839367d2619f7cae7eb) is a separate finite obstruction even allowing arbitrary added vertices; here the fixed-context asymptotic obstruction permits unbounded simultaneous growth but no old arc changes.
