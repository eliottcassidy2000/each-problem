# The tournament square-order cokernel is a rank-one extension, not necessarily a symplectic double

Source [mac-mini S2, OPEN-Q-095](https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890), asking for a tournament Sha-like finite abelian group and the Smith data behind det(I+2A)=Pf². The following gives its exact extension structure and determinantal divisors from a marked alternating normal form. No Tate–Shafarevich group or arithmetic conjecture is identified with it.

## A universal even alternating carrier

Let A be adjacency, S=A−Aᵀ, u the all-one column, M=I+2A=S+uuᵀ. In even order take K=S, v=u. In odd order take the even skew border

  K = [[S,u],[-uᵀ,0]],  v=e_last.

Then K is a nonsingular integral alternating matrix in even dimension 2m: Pf(K) is odd because every perfect matching term is ±1 and the number of matchings is odd. In odd order, integral row/column elimination of the last diagonal 1 in K+vvᵀ leaves S+uuᵀ=M; hence coker(K+vvᵀ)≅coker M. In even order this is immediate.

Take integral alternating Smith normal form by unimodular congruence: K≅⊕_{i=1}^m d_i [[0,1],[-1,0]], d_i>0 and d_i|d_(i+1). Within each 2×2 block a determinant-one integral change sends the transformed vector v to (g_i,0), where g_i is the gcd of its two coordinates (possibly zero). Ordering first and second axes separately yields

  K+vvᵀ ≅ [[ggᵀ,D],[-D,0]],  D=diag(d_i).

Swapping columns of the two halves gives [[D,ggᵀ],[0,−D]]. Thus determinant has magnitude ∏d_i²; M≡I mod2 also explains why the cokernel has no 2-primary part at all.

## Exact extension and its splitting test

Put G=⊕ Z/d_i. A presentation of coker M has generators a_i,b_i and relations

  d_i a_i=0,
  d_i b_i=g_i t,  t=Σ_j g_j a_j.

The a_i generate a literal copy of G: if a linear combination of presentation columns has zero b-coordinate, all coefficients of columns containing a b_i must vanish, because each d_i≠0. Quotienting by these a_i gives a second copy of G. Thus

  0→G→coker M→G→0.

The particular extension splits iff each relation g_i t can be killed by changing the lift b_i by an element of G, equivalently

  gcd(d_i,d_j) divides g_i g_j for every i,j.

Equivalently d_i|g_i² for every i: necessity follows from i=j; sufficiency follows prime by prime from v_p(g_i)≥ceil(v_p(d_i)/2), which implies v_p(g_i g_j)≥min(v_p(d_i),v_p(d_j)). If all these hold then the group really is G⊕G. Conversely if coker M is abstractly G⊕G, the extension must split: for every prime-power p^r the p^r-torsion sizes in the exact sequence force the torsion map onto G[p^r] to be surjective. Lift each p-primary cyclic generator to an element killed by its own order, giving a section. The criterion concerns the actual alternating carrier's G, not an arbitrary possible double decomposition.

## The full Smith tariff

Let L be the multiset of 2m labeled entries (d_1,…,d_m,d_1,…,d_m) on the diagonal of the triangular presentation. Write Δ_k for the kth determinantal divisor, Δ_0=1. Then Δ_k is the gcd of

* the products of every k-element subset of L; and
* g_i g_j times the products of every (k−1)-element subset of L excluding the upper copy i and lower copy j, for every i,j.

The second bank is empty for k=2m; zero products cause no problem. To prove it, compare the selected row and column index sets of a minor. If they coincide, triangularity makes the determinant the diagonal product. If their symmetric difference has one index on each side, the only possible nonzero off-diagonal replacement is a row from the upper bank and a column from the lower bank; the determinant is then the corresponding signed product in the second bank. In general expand determinants multilinearly in the diagonal and rank-one correction. Terms with two or more columns drawn from the rank-one correction vanish, so if the index sets differ by two or more entries the minor is zero. These cases exhaust the minors.

Consequently at any prime p the valuation of Δ_k is the smaller of the sum of the k smallest diagonal valuations (with multiplicities), and, for each i,j, v_p(g_i)+v_p(g_j) plus the (k−1) smallest diagonal valuations after removing the two marked positions. The successive differences give every Smith exponent. This reduces all minors of the original board to a rank-one marked register on its alternating carrier.

## Why square order is not an alternating-pairing proof

At order 3 take the directed triangle. M is I+2 times its cyclic adjacency, hence det M=9 and Smith form (1,1,9) (a unit 2-minor is immediate). Its cokernel is cyclic Z/9, which cannot carry a nondegenerate alternating pairing to Q/Z. The even order 4 example given by a directed triangle with a stacked source has M block triangular with an additional unit pivot and the same cyclic group. Thus already in both parities the proposed symplectic group inference fails: square order holds, but an alternating perfect pairing on this cokernel need not exist. The obstruction is an odd-prime **nonsplit extension** despite the determinant being a square; it is not a 2-primary Cassels–Tate defect.

Independent exact minors through n=5: for n=3, 2 labeled boards have cyclic order9, 6 trivial; n=4, 16 have cyclic order9, 48 trivial; n=5, the cyclic orders 9,25,49,81 occur 240,144,120,40 times and 480 boards are trivial. Exact integer determinant-divisor replay of 300 diagonal and marked vector examples (dimensions 2,4,6) verified all 1,200 nonzero-size tariff equations against literal minors. The proof itself works all orders.

Archive lens: the source's self-dual-middle reflection, marked-integral-lattice, and period-vs-cokernel concepts in abstract-structures. The correct shared feature with a finite symplectic group is a square order on an alternating **carrier**; the literal tournament cokernel retains a rank-one extension that the scalar square forgets. This is not a BSD proof, or a claim that the split criterion tracks a previously proposed tournament parity.
