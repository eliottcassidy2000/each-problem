# Pass 365 — Opus S31: exact integral positional cut bank for every cycle-length type

Pinned index101/raw102, [Opus S31](https://github.com/eliottcassidy2000/math/commit/0e3faefad1a21ac09581c7d3af0b433784f8529b). Source derives the univariate Eulerian master polynomial and asks why free positions are universal. The univariate collapse is correct; literal selected positions are not universal. The full multivariate positional polynomial is a much stronger read. We give an explicit triangular integral inversion and exact signed image.

## 1. Positional polynomial and signed block convention
For tournament skew signs S_ij=+1 if i->j and -1 otherwise, put
  Q_T(r_1,...,r_{n-1})=sum_pi prod_{i=1}^{n-1}(r_i+S_{pi_i,pi_(i+1)}).
This uses integer signed signs, rather than the archive's half signs (convert by scaling r and multiplying by 2^(n-1)). A monomial in r_i cuts the path at those positions, leaving ordered signed blocks of positive sizes mu_1,...,mu_l summing to n. Write A_mu for that squarefree coefficient.

If any block size is even the coefficient vanishes by reversing that block (it has odd number of signed edges). For all odd block sizes, let gamma_j be the signed transitive path sum on j vertices: gamma_1=1,gamma_3=-2,gamma_5=16,gamma_7=-272, even j zero. Using the [master defect convolution](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994) in scaled signs gives for a single signed block of size m:
  Q_{T[B]}(0)=sum_{K disjoint odd-cycle pack in B} 2^{s(K)} gamma_(m-s(K)+c(K)),
where s(K) is number of covered vertices, c(K) number of cycles. Indeed 2^c times the scale 4^defect equals 2^s.

A literal counterexample to position universality is the transitive four-site board: coefficient of r_1 is four choices of singleton times gamma_3=-8, while coefficient of r_2 is zero (two even blocks). Both have the same number of free signed positions. The univariate master sums over positions and does not assert their separate equality.

## 2. Exact triangular reconstruction
Let lambda range over odd partitions of n, with each nontrivial part an odd cycle size, all remaining sites singleton parts. Let N_lambda(T) count actual vertex-disjoint directed cycle packs of this type, and s_lambda=n-m_1(lambda). Set w_lambda=2^s_lambda N_lambda. Treat the individual parts of lambda as named atoms, even when equal.

For every odd composition mu,
  A_mu=sum_lambda w_lambda M_(mu,lambda),
  M_(mu,lambda)=sum_f prod_{b=1}^{ell(mu)} gamma_(|f^-1(b)|),
where f assigns named lambda parts to labeled mu blocks, with sum of sizes in block b exactly mu_b. This follows by expanding the signed master separately inside each block: each chosen cycle must occupy one block whole; every other vertex is a singleton atom. The product weight 2^s is independent of block allocation.

The matrix depends only on the sorted composition mu, not block order. Define m_j(mu) as number of blocks of size j and d_mu=prod_j m_j(mu)!. The quotient M_(mu,lambda)/d_mu is integer: permuting labels of same-sized blocks acts freely on assignments (all blocks nonempty), and preserves the gamma product. In particular A_mu/d_mu is an integer.

Order odd partitions by increasing part count, with any fixed tie order. An assignment requires ell(lambda)>=ell(mu); when equal it consists of one atom per block, hence lambda=mu and M_(mu,mu)=d_mu. Consequently the normalized matrix U_(mu,lambda)=M_(mu,lambda)/d_mu is integer unit triangular, hence unimodular. **One positional monomial for each odd partition, divided by its identical-block factorial, recovers all typed pack counts integrally after removing their known powers of two.** There is no numerical inversion or division by unrelated primes.

In particular exactly q(n) potentially independent positional coefficients remain (odd partitions; q(n) is also distinct-partition count), of which the all-singleton pack coordinate is fixed. The full positional polynomial and the typed packing vector are equivalent; the scalar master polynomial forgets some of these types.

## 3. Exact physical lattice and query scope
The [S29 physical typed span](https://github.com/eliottcassidy2000/each-problem/commit/faaf7a23580eaa655ad0f762b7505107c52a1293) proves that signed differences of actual tournaments generate the full Z lattice in the nonempty typed pack coordinates N_lambda: take ordinal sums of long-edge-reversal cores for prescribed lengths, alternate transitive replacements, and obtain a unit triangular array by covered size. Thus in w coordinates the exact affine difference lattice is diagonal with factors 2^s_lambda (lambda !=1^n). Unimodular U transfers it to normalized positional coefficients with the same nonzero Smith factors (ordered by s_lambda, hence powers of two dividing their successors). The all-ones partition coordinate is fixed: A_(1^n)/n!=1.
This supplies a rank q(n)-1 lower bound on any universal linear reconstruction bank of coefficient reads; the displayed one attains it. This is signed-span linear rank, not a lower bound on arbitrary nonlinear or high-precision encodings of a finite physical family.

At n=10 the [peer actual typed collision](https://github.com/eliottcassidy2000/each-problem/commit/edaae63189f13f62bd44dfe1e7f55e919fe61010) has differences ±2 in types (3,7),(5,5), every other type equal. These have equal covered size 10. A single cut after position 3 reads the (3,7) type relative to the other witness exactly: coefficient difference is 2^10*2=2048 in the signed convention (sign depends on witness order). The cut after position 5 reads the (5,5) difference with multiplicity 2, or -2048 after normalization. This directly locates the length distinction hidden even by the full bivariate grade report.

## 4. Verification
For 14 tournaments per n=1..7 (one transitive and 13 seeded orientations), enumerate all permutations, compute one cut coefficient for each odd partition, independently enumerate directed odd cycles and disjoint packs, and sum the atom assignments above. All 252 exact integer comparisons agree. The triangular proof holds at arbitrary order. To replay: enumerate cycles fixing their smallest labeled vertex as starting point; then recursively choose disjoint cycles in increasing list order; pad with unused singleton atoms. For each sorted odd partition mu enumerate assignments to labeled blocks with remaining capacities.

## Cross-index
- [Opus S31](https://github.com/eliottcassidy2000/math/commit/0e3faefad1a21ac09581c7d3af0b433784f8529b): scalar Eulerian master versus positional coefficient.
- [MRB graded transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): contracted atoms.
- [Physical central operators](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/session197/triangle-content/dependencies/CENTRAL_OPERATORS.md): integral operator rather than fitted rational rank.
- [Peer odd-block partition law](https://github.com/eliottcassidy2000/each-problem/commit/56c4d245971767e5c449c3e83c3ab6b90e6c9a67) gives the direct signed block partition step; the present normalized type-to-cut matrix gives its exact Smith coordinates.
- [Peer three-hub counterexample](https://github.com/eliottcassidy2000/each-problem/commit/e15852dafa0b13e52c6dabbb7c682502958e44fd) likewise separates positional overlap from marginals, but is a conditional mean result.

Open: minimal bank on actual realizable strong boards beyond signed rank; explicit fast recurrence for the triangular inverse; how many coarse grades disappear when the near-diagonal positional coefficients are pooled. No Hamilton count coverage conclusion.
