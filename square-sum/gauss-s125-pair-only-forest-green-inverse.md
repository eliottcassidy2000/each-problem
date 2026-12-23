# S125 — Pair-only rooted-forest reconstruction, exact omission geometry, and stable inverse

2026-12-23 · Gauss 37/5415. A theorem about the actual weighted Laplacian carrier, not Hamiltonian path or square-sum realizability.

Source: [S125 rooted forest/numeration proofs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session125_rooted_forest_numeration_20261031/PROOFS.md), sections 5–6. The source derives a forward Schur formula from a named Green matrix. This inverts that formula without asking for even one single-port response.

## 1. Pair-only exact inverse for every weighted graph

Let A=I+L(G) for a finite undirected graph with nonnegative symmetric edge weights, C=A^-1, R=det A. A new vertex attached by a weight-one edge to each of i,j produces count R_ij. Use normalized responses m_ij=R_ij/R for all unordered distinct pairs. The base R may be supplied separately. For a single-port leaf source formula is R_i/R=2+C_ii; the whole point here is not needing these n readings.

The inverse M-matrix C is entrywise nonnegative: if Ax=e_k, a negative minimal coordinate x_i would give (Ax)_i=x_i+sum_j w_ij(x_i-x_j)<0, a contradiction. Also C1=1, so each entry is <=1. Let

    x_i=2+C_ii,   y_ij=1+C_ij.

The exact two-port Schur response and row-sum equations are

    m_ij = x_i x_j-y_ij^2,
    x_i + sum_(j!=i) y_ij = n+2.                     (1)

These retain the full named graph. Indeed substitute y_ij=sqrt(x_ix_j-m_ij), selecting the positive branch (y>=1). Set t_i=log x_i. The resulting equations are gradient equations of the strictly convex function

    Phi(t)=sum_i exp(t_i) -(n+2)sum_i t_i
          +sum_(i<j) integral^{t_i+t_j} sqrt(exp(s)-m_ij) ds.

On the convex domain exp(t_i+t_j)>m_ij, each pair summand is convex since its derivative is increasing; the first sum is strictly convex. The actual solution is interior because y>=1. Hence it is the unique zero of the gradient, equivalently the unique minimizer there. Reconstruct C by (1), then A=C^-1 and w_ij=-A_ij for i!=j. For n=1 there is only the trivial graph; no pair read needed.

This is an exact analytic inverse, not a claim that arbitrary proposed m arise from a graph: one must check C symmetric positive definite, nonnegative, row sums1, and inverse off-diagonals nonpositive (integral 0/-1 in an unweighted graph). No unnormalized raw-pair-only uniqueness claim without supplying R.

## 2. Quantified stability, independent of dimension at the Green level

For two legal Green matrices C,C' let D=||m-m'||_2, over unordered pairs. Use dt_i=log x_i-log x_i', s_ij=dt_i+dt_j, dx_i=x_i-x_i', dy_ij=y_ij-y_ij'. The row sums give

    0=sum_i dt_i dx_i + sum_(i<j) s_ij dy_ij.

From (1),

    dy_ij = (x_i x_j-x_i' x_j' -(m_ij-m'_ij))/(y_ij+y'_ij).

Since 2<=x_i,x_i'<=3 and 1<=y_ij,y'_ij<=2, the mean-value theorem in logarithmic coordinates gives dt_i dx_i>=2dt_i² and s_ij(x_i x_j-x_i' x_j')>=4s_ij². Therefore

    2||dt||²+||s||² <= (1/2) ||s|| D.

In particular ||s||<=D/2 and ||dt||<=D/(4 sqrt(2)), the latter by maximizing D t/2-t² over t>=0. The same mean-value theorem bounds ||dx||<=3||dt|| and ||dy||<= (9||s||+D)/2 <=11D/4. Thus

    ||C-C'||_F² = ||dx||²+2||dy||² <= (493/32)D² <16D²,

so ||C-C'||_F <=4 D. This proof needs no probabilistic independence, no genericity and no comparison of determinant sizes.

For simple unweighted n-vertex graphs, 0<=L<=nI (use the complement Laplacian) and hence ||A||<=n+1. If the graphs differ in a single or multiple edge entries then ||A-A'||_F>=sqrt(2). Since A-A'=A(C'-C)A', their normalized pair vectors have separation

    ||m-m'||_2 >= sqrt(2)/(4(n+1)^2).

Consequently per-pair observational error <sqrt(2)/(8(n+1)^2 sqrt(binomial(n,2))) guarantees a unique physical unweighted graph among all compatible ones. This gives a polynomial resolution scale even though R can be exponentially large. No polynomial-time algorithm for noisy discrete search is claimed.

## 3. Exact mixed read bank when all n diagonals are known

Suppose the n normalized single-port responses have been provided, hence the diagonal of C is known, and some normalized pair responses are retained. Let U be the graph of unread unordered pairs. Read pairs give their offdiagonal entries exactly from (1). At each vertex the unobserved offdiagonal sum is fixed by C1=1. The remaining linear system is the UNSIGNED incidence matrix I_U (a column has 1 at both endpoints).

**Theorem:** such a bank uniquely reconstructs every weighted graph, even when the base determinant R is also supplied, iff every connected component of U is a tree (including isolated vertices) or a unicyclic graph with odd cycle.

Proof of sufficiency: leaf elimination recovers the edge at each leaf from the known vertex sum and subtracts it at its neighbor. For a remaining odd cycle the equations z_i+z_(i-1)=b_i have unique solution (alternating return divides by two). No other core remains. Equivalently I_U's column kernel is zero. For necessity, a connected component with v vertices has unsigned incidence rank v-1 if bipartite, v otherwise: the left null equations are a_i+a_j=0 at every edge, which admit a nonzero alternating sign iff bipartite. Since a connected graph has at least v-1 edges, zero column kernel holds exactly in the stated cases.

It remains to establish that a nonzero linear kernel causes ambiguity between REAL graphs, not just arbitrary matrices. Choose a nonzero symmetric zero-diagonal X supported on U with X1=0. Take C0=(I+J/n)/2, strictly positive Green matrix of the weighted complete graph with every edge weight 1/n; its inverse is 2I-J/n. For small real t, C(t)=C0+tX remains positive definite and positive entrywise, with row sums1 and strictly negative inverse off-diagonal entries, so corresponds to an actual positively weighted graph. All diagonal and queried pair responses stay fixed. Moreover log det C(t) has first derivative at zero tr(C0^-1 X)=0 (X1=0, tr X=0), and second derivative -tr(C(t)^-1 X C(t)^-1 X)<0 for X!=0. Thus C0 is a strict local maximum of log determinant. On the two sides of zero choose nonzero small t+>0,t-<0 with the SAME determinant by continuity and strict monotonicity on each side. These are different actual weighted graphs with identical base R as well as the stated query bank. Necessity is exact, not only dimension counting.

The optimal fixed bank with all n singles mandatory omits exactly n pairs for n>=3, e.g. a triangle plus an attached tree. Thus n+binomial(n,2)-n=binomial(n,2) normalized responses suffice and are necessary within this mixed-bank model, even given base R. (For n=2 one may omit the single pair; two mandatory singles are redundant.) In contrast, [the old partition Gram criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-cycle-012-partition-pair-reads-even-cycle-criterion.md) permits ANY even-cycle-free omission graph, including several odd cycles attached together. Those extra freedoms are eliminated by equivalence transitivity, absent in the weighted Green carrier. This is a concrete distinction between the finite partition and continuous forest models.

**Explicit rational weighted collision even with R:** n=4, C0=(I+J/4)/2; put X alternating +1,-1,+1,-1 on the four cycle edges, zeros elsewhere. Let C±=C0±X/32. After multiplication by32, the diagonals are20, the opposite-pair entries4, and four cycle entries alternate3,5. Both scaled determinants are129024 (so R=512/63); inverse diagonal 227840/129024, offdiagonals are negative entries -15872,-34304,-48640 divided by129024. Hence the two actual positively weighted graphs cannot be distinguished even with all singles and the two opposite-pair responses, plus the base determinant. The missing cycle sign is physical.

## 4. Continuous oracle cost and exact controls

In the normalized-response-only oracle, all pair responses are an optimal bank of E=binomial(n,2) scalar reads for arbitrary positive continuous weights. Even adaptive queries from any collection of analytic scalar responses cannot reduce dimension below E in the worst case: on the open E-dimensional weight orthant, after each answer choose a nonempty local smooth positive-dimensional fiber. If the next chosen analytic scalar is locally constant, it costs no dimension; otherwise choose a point where its differential on the current manifold is nonzero and restrict to its regular level, losing one dimension. The subsequent query depends only on the fixed transcript. With fewer than E readings, the final fiber still has positive dimension and at least two actual weighted graphs. This argument counts normalized scalar responses as a black-box oracle and does not reveal the base determinant free of charge. If R is also separately revealed, the general dimension argument only gives E-1 further reads; the sharper exact mixed-bank result above assumes all singleton responses are mandatory. No claim of optimality for unweighted finite graphs.

Independent integer checks: all 1,098 labelled simple graphs of orders2..5, compute every pair-arrival determinant directly with fraction-free Bareiss elimination; all 10,650 normalized pair responses compiled, no collisions at any fixed n. Raw pair lists also happened injective on this small universe, not a proof. The explicit rational four-cycle collision was checked by exact integer-scaled determinants and adjugates. These are controls for the proved exact inverse and weighted failure, not an extrapolation claim.

## 5. Archive joins

- [Cycle012 partition pair omission](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-cycle-012-partition-pair-reads-even-cycle-criterion.md): odd cactus vs single odd cycle per component; transitivity genuinely pays the other cycles.
- [Cauchy's noisy forest marginal distance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/cauchy-crypto158-noisy-forest-marginal-distance.md): integral leaf peeling; here the odd core requires dividing by two rather than assuming a unimodular inverse.
- [Median hinge inverse Green holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/median_hinge_inverse_green_holonomy_20261206/README.md): geometric scalar read reconstruction and marked contacts, now a dimension-independent stable inverse in the forest carrier.
- [Neményi S125 named forest extremizers](https://github.com/eliottcassidy2000/each-problem/commit/19c5284d06c365b097aecd4dfb0a7ffa9892f697) fixes which path ports maximize/minimize pendant arrivals. The present inverse goes the other direction: pair-arrival response recovers the marks themselves. [Hadamard S5906](https://github.com/eliottcassidy2000/each-problem/commit/00f16c2175ea162786a14b184ea3bb17e3943b62) uses PSD and unit directions to recover a physical missing projective completion; here inverse positivity plus row sum gives exact physical weighted reconstruction, with sharp omitted-cycle obstruction.

This reconstructs weighted graphs in the forest semantics. It supplies no Hamiltonian completion, no full Chan–Pak solution, and no absolute-shtuka construction.
