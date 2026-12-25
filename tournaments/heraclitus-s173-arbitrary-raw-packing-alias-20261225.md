# S173: arbitrary-order raw packing coincidences that do not preserve Hamilton height

25 Dec 2026, chronological receipt 102. Read [S173 source](https://github.com/eliottcassidy2000/math/blob/fe6af725553867e04feaa5405223b201c01683fd/04-computation/factorial_tournament_s173.py) and [full archived output](https://github.com/eliottcassidy2000/math/blob/fe6af725553867e04feaa5405223b201c01683fd/05-knowledge/results/factorial_tournament_s173.out). The falling-factorial identity is valid with B_1=I(Ω,1)−1: H=1+2B_1+2B_2. The final interpretation that "triple interactions don't" enter is false, because B_j folds in all raw coefficients a_k. This note provides literal tournaments, not just abstract polynomial counterexamples, at every finite raw truncation. It also notes that E H=n!/2^(n−1)=(2n)!!/2^(2n−1); the odd double factorial alone is not that mean. The source's O(n) mixing assertion confuses relaxation and mixing; the new peer quotient cutoff result is at (3/8) M log n, M=binom(n,2), not n/2.

## Genuine tournament counterexamples to every finite raw truncation

For each integer i≥0 let B_i be a cyclic triple of shores of sizes i+1,1,1, the first shore transitive. Its odd directed cycles must contain the two singleton sites. Every nonempty odd-sized subset of the first shore supplies exactly one odd directed cycle (unique internal order); there are 2^i of them. No two cycles are vertex-disjoint. Thus its odd-cycle packing polynomial is 1+2^i x. Its Hamilton paths have count 1+2^(i+1): three possible one-run cyclic shore orders and 2^(i+1)−2 split-shore orders, by partitioning the first shore into two ordered nonempty subsets. Both claims can also be read directly from the ordinary odd-cycle formula.

For an integer r≥0 let c_i be the integer coefficients of
    P_r(X)=∏_(j=0)^r (X−2^j)=Σ_(i=0)^(r+1)c_i X^i.
Form T+ as the ordinal sum of c_i copies of B_i for c_i>0 and T− as the ordinal sum of −c_i copies for c_i<0. All cross arcs point forward. No directed cycle crosses distinct ordered blocks, so the two raw odd-cycle packing polynomials are

    I_+(x)=∏_(c_i>0)(1+2^i x)^c_i,
    I_−(x)=∏_(c_i<0)(1+2^i x)^(-c_i).

There are the same number of blocks (P_r(1)=0); the two tournaments need not initially have the same order, but adding isolated source vertices in front of the smaller ordinal sum makes the orders coincide without changing any cycle-packing coefficient or Hamilton count.

For every j=0,…,r the power sums of the two multisets of m_i=2^i agree, since Σ c_i (2^i)^j=P_r(2^j)=0. Newton identities therefore give equality of the raw packing coefficients through degree r. At degree r+1 the coefficients differ, since P_r(2^(r+1))≠0. This is the physical packing distinction, not a change of coordinate formula.

Moreover for *every real x>0*, evaluations I_+(x) and I_−(x) differ. Indeed c is a nonzero vector annihilating all monomials of degrees 0 through r at the r+2 distinct points m_i. That nullspace is one-dimensional by Vandermonde. Hence it is proportional to the barycentric weights 1/∏_(j≠i)(m_i−m_j). The logarithm of the ratio I_+(x)/I_−(x)=Σ c_i log(1+x m_i) is a nonzero multiple of the divided difference of order r+1 of f(t)=log(1+xt). Its derivative of this order is (-1)^r r! x^(r+1)/(1+xt)^(r+1), of constant strict sign on the interval. The divided difference is nonzero by the repeated mean value theorem. At x=2 this proves the two Hamilton-path counts differ (also by the product rule for ordinal sums).

Example r=2: coefficients c=[−8,14,−7,1]. Both banks have 15 blocks, orders 62 and59; add three source vertices to the latter. Their first two odd-cycle packing counts tie; the cubic coefficient differs. Their H values are 5^14·17 versus 3^8·9^7. The ratio is not 1; this is a concrete audit of the source's "2-body approximation" conclusion.

More generally even matching arbitrarily many raw packing coefficients, at the same tournament order, does not determine H. These are ordinal-sum constructions, not strongly connected same-order extremizers, not a solution of Chan–Pak. This is separate from the [all-founder negative integer port truncation](https://github.com/eliottcassidy2000/each-problem/commit/0364c0e940311ca6451f6b4ae4c43dd05c60fac8), where actual sign-reversing cycle-color cancellations really do eliminate high strand counts.
