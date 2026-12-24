# S6169 — Sharp 5040 determinant tariff for centered five-root Pollock moment collisions

Source: [odd pair matrices, Moore Gram and Pollock fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_pair_matrices_moore_gram_and_pollock_fibers_20261126/README.md).

**Theorem (proved).** Suppose A,B are distinct centered multisets of five integers with equal power sums p_1,p_2,p_3,p_4. Their root polynomials differ only by the constant term, by Newton identities. The nonzero product gap Δ=∏A−∏B is divisible by **5040=7!**, and the least positive magnitude is exactly 5040. This is a sharp obstruction to the missing fifth coefficient in the Pollock Gram observer; not a Pollock covering theorem.

### Integer factorial and valuation proof

The polynomial difference is constant, so for every a∈A, the absolute product ∏_{b∈B}(a−b)=|Δ|. The fifth power sums differ by 5Δ. Since the polynomial binom(x,5) is integer-valued even on negative integers, and all lower sums agree, summing this polynomial on the two sides shows Δ/24∈Z.

**Prime 2.** Since Δ is even, the two root polynomials have identical reductions modulo 2: their parity multiplicities are identical. If either parity occurs at least four times, a root in that parity sees at least four even factors in the product, so v2Δ≥4. Otherwise the multiplicities are 3 and2. The majority consists of even roots because both sums are zero. If v2Δ=3, every same-parity difference between majority roots is 2 mod4. Thus all three even roots of A have one residue mod4 and all three of B have the other. Their squared sums differ by 12≡4 mod8, while the two odd squares on each side are all 1 mod8. This contradicts equal p2. Therefore 16 divides Δ.

**Prime 3.** Since Δ is divisible by3 the residue multiplicities coincide. One of the three classes has at least two roots, hence the product formula gives v3Δ≥2.

**Prime 5.** If 5 did not divide Δ, the residue supports would be disjoint. Let c_r be the difference in multiplicity at each r in F5. Equal p0 through p4 give five Vandermonde equations, so c_r=0 mod5. Since the supports are disjoint and each total is5, each multiset lies in a single residue, say a and b with a≠b mod5. Write elements of A as a+5k_i. Centering gives Σk_i=−a. Hence p2(A)≡−5a² mod25 and p3(A)≡−10a³ mod25, and likewise for b. Equality forces a²=b² and a³=b³ mod5, hence a=b, contradiction.

**Prime 7.** The multiplicity difference c_r has Σc_r=0 and ||c||_1≤10. Equal p0 through p4 imply that its reduction over F7 lies in the two-dimensional orthogonal complement of polynomials of degree≤4. This complement is exactly the affine functions A+Br, because sums of powers 0 through5 vanish mod7 and the five evaluation rows are independent. If B≠0, the seven residue values comprise all F7; even their least absolute representatives have total absolute value 12, impossible. If B=0 and A≠0, represent A by a∈{1,...,6}. Each integer c_r∈[−5,5] congruent to a must equal a or a−7; zero total forces exactly a negative entries, yielding positive mass a(7−a)≥6, also impossible. Thus c mod7=0, and the multiplicities agree exactly since |c_r|≤5. This proves 7|Δ.

Multiply the coprime tariffs: 16·9·5·7=5040.

### Sharp witness and exact replay
[
 A=(-9,-5,-1,7,8),\quad B=(-8,-7,1,5,9).
]
Both have p1=0,p2=220,p3=0,p4=13684. Products are −2520 and2520, giving |Δ|=5040. Their Gram parameters are Q=110,B=0,p4=13684. Each gives the same positive Pollock representation 5F(c)+110c for every c≥10. At c=10 that is 1925. The two fifth coefficients are different despite identical Gram matrix.

Independent finite cross-check: enumerate sorted five-tuples in [−31,31] with sum zero by choosing the first four entries in nondecreasing order, forcing the fifth, and keying by p2,p3,p4. In JavaScript exact integer arithmetic (values <2^53), 89,064 tuples, 25 repeated-key distinct multisets; gcd and minimum nonzero product gaps both 5040. The proof does not depend on this range.

### Connections
Archive roots: [mod12 Collatz carry and divisor grades](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod12_quadruples_and_divisor_grades_20261126/README.md), [weighted odd passages](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_weighted_passages_first_crossing_20261126/README.md), [Pollock joint local moment filter](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_joint_local_moments_and_selector_20261126/README.md). This is an integer-root condition, not a real-valued positive-semidefinite Gram condition.

Peer bridge: [Cauchy's Eulerian congruence and boundary coefficient observer](https://github.com/eliottcassidy2000/each-problem/commit/a939ee6be7b0e07245be083c51a06a80d891aeae) uses actual prime-dependent factorial vanishing. Here the first factorial24 does not exhaust the obstruction: uniform multiplicities, lifted centering, and the affine F7 dual sharpen it to7!. No general transfer between the tournament polynomial and this moment collision is asserted.
