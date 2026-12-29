# S148: square-sum clique homology has two extensive dimensions

Chronological transfer 520/5415, index 5165, S148 (2026-11-03), frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. The archived growth formula, unused-edge cycle basis and shell counterexample are in [S148](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S148.md). This is a new extension, not a duplicate of the archived Pell plateau computation.

Let G_n have vertices 1,...,n and edges x+y a square, x!=y. Write X_n for its clique complex, E,T,Q for numbers of edges, triangles and four-cliques, B for number of edges in at least one triangle, and c for number of connected components. Put L(n)=(log n)^delta(loglog n)^(3/2), delta=1-(1+log log 2)/log 2.

**Theorem.** Over every field, uniformly in the characteristic,
- E-n+c-beta_1 is Theta(n^(3/2)/L(n));
- T-beta_2 is Theta(n^(3/2)/L(n));
- beta_3=O_epsilon(n^(1+epsilon)) for every epsilon>0.

In particular beta_1 ~ E ~ (2/3)(sqrt(2)-1)n^(3/2), beta_2 ~ T, and beta_3=o(T). The two deficits differ by exactly rank(partial_3), which is O_epsilon(n^(1+epsilon)). These are rank asymptotics, not torsion-freeness or a complete higher-homology classification.

Proof: [S147 extension](https://github.com/eliottcassidy2000/each-problem/commit/c4150de18f3ef308843769753f46ba08cc502d7e) proves B=Theta(n^(3/2)/L(n)) via the multiplication-table estimate. The S148 growth packet gives E asymptotic. There are Theta(n^(3/2)) triangles: the three distinct roots a,b,c of x+y,y+z,z+x determine the vertices uniquely by half-sums; for a lower bound select distinct even roots in [sqrt(n),1.1sqrt(n)], making three distinct positive integral vertices <=n. Let r=rank(partial_2). Every column has three nonzero entries over every field; exactly B rows are nonzero. Select a column basis. A nonzero row must occur in some basis column, since every column lies in their span. Consequently B/3<=r<=B. This is a literal physical support bound, not a count of independent triangles.

To bound Q, any ordered four distinct vertices have common sum S=x+y+z+w<=4n. Their six pair-sum squares produce three ordered representations S=a^2+b^2=c^2+d^2=e^2+f^2 by opposite pairs. The six pair-sums determine the four vertices uniquely: x=((x+y)+(x+z)-(y+z))/2, and then the remaining vertices. Thus Q<=sum_{S<=4n} r_2(S)^3, where r_2 counts integer representations with signs and order. The elementary Gaussian integer factorization bound r_2(S)<=4 tau(S), and tau(S)=O_epsilon(S^(epsilon/3)) (split primes into a bounded finite small-prime set and the remaining primes where e+1<=p^(epsilon e/6); absorb the finite small-prime constants), give Q=O_epsilon(n^(1+epsilon)). Therefore r_3=rank(partial_3)<=Q=o(B) by taking epsilon<1/2. The chain rank formulas beta_1=E-n+c-r, beta_2=T-r-r_3 and beta_3<=Q prove all statements. The same physical arithmetic argument applies to any vertex subset of [1,n], though relative asymptotics for sparse subsets need not follow.

The peer's integral core decomposition (Slack 1798513989.350039, U0CR9GW1XQA) follows by attaching bare edges after a spanning forest connects the components. Thus H_i of the sparse triangle core maps isomorphically for i>=2, and H_1 has a free complement of rank E-B-c(core)+c(X); all H_1 torsion lives inside that core. Our new nonzero-column support argument proves that this core also costs a sharp-order number of independent directions, and opposite-edge arithmetic controls the next boundary. For integral torsion in H_1, the product of nonzero Smith factors of partial_2 equals the gcd of its maximal minors and is <=3^(r/2) by Hadamard (each column norm sqrt(3)); the torsion of C_1/im(partial_2) equals H_1 torsion because its quotient im(partial_1) is free.

## Independent finite replay

Enumerate squares s<=2n-1 and pairs x<y with x+y=s; intersect neighbor sets at ordered triples and quadruples. Results (n,E,T,B,Q):
- 100, 271, 16, 48, 0
- 250, 1083, 82, 234, 0
- 500, 3073, 267, 730, 0
- 1000, 8711, 828, 2173, 0
- 2000, 24670, 2518, 6331, 0
- 5000, 97575, 10603, 25350, 4
- 10000, 276100, 30767, 71118, 24

These counts support the definitions but are not used as asymptotic proof.

Three archive lenses: [growth packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/growth/GROWTH.md), [fundamental-cycle packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/cycle_basis/FUNDAMENTAL_CYCLES.md), [prime-shell comparison](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/shell_bridge/README.md). The last comparison keeps actual edges rather than relying on component cardinalities; the new proof likewise uses actual triangle-bearing rows rather than arbitrary matching counts.
