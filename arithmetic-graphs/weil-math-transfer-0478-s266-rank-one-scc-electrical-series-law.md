# S266 transfer 478: exact resistance composition without singleton separators

The pinned [electrical core defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/geometry/PROOF.md) proves the separated SCC series law, leaving adjacent nonsingleton cores open. The rank-one connector admits an exact mean/variance split, closing that gap at all orders.

## 1. Physical network and one identity

For a tournament T with SCC word C_1⇒...⇒C_k, normalize its undirected weighted Hamilton path network by total H(T). In each C_i, internal conductance is W_(C_i)(u,v)/H(C_i). Let a_i,b_i be the probability vectors of starting and ending vertices of a uniform directed Hamilton path in C_i. The pinned [S265 connector law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/shadows/PROOF.md) gives the cross conductance between consecutive components as b_i(u)a_(i+1)(v), with no other cross edges. This follows also from independent ordinal concatenation of paths.

For any real potential vectors x on C_i and y on C_(i+1),

sum_(u,v) b_i(u)a_(i+1)(v)(x_u−y_v)^2
= Var_(b_i)(x)+Var_(a_(i+1))(y)+(b_i·x−a_(i+1)·y)^2.

This is just expansion of the second moments under a rank-one probability coupling. In particular the connector is not an ordinary articulation, but after splitting its energy the remaining interface is ONE scalar potential on each side.

## 2. Exact local scalar resistance

For an interior SCC C write a,b for its start/end vectors and L for its normalized internal conductance Laplacian. The entire local part of the Dirichlet energy is

E_C(x)=x^T K x,
K=L+diag(a)−aa^T+diag(b)−bb^T.

The two scalar ports are A=a·x,B=b·x. For fixed A,B the minimum energy is (A−B)^2/r, where

r=(a−b)^T K^+ (a−b)

and K^+ is the inverse on the zero-sum subspace, extended by zero on constants. If a=b then the two ports are necessarily equal; the reduced edge has zero resistance and simply identifies them. Otherwise K is positive definite on the zero-sum subspace, since the internal weighted path graph contains a spanning Hamiltonian path and is connected. By Cauchy–Schwarz in the K inner product, E_C(x)≥(A−B)^2/r, with equality in the direction K^+(a−b); adding a constant sets either mean to the desired value without changing energy. This proves the exact reduction, not merely a bound.

In the old source-core-sink network the two exterior unit connections yield the same split: exterior variance vanishes, giving one scalar unit resistor before the A port and one after the B port. Consequently the archived rho(C) is precisely 2+r. In particular r≥0, with r=0 exactly when a=b.

## 3. All-order unseparated series law

Let T have a singleton source s and singleton sink t (interior components may be singleton or strong, without ANY requirement of singleton separators); write n for its order. Every adjacent connector contributes one scalar edge of resistance 1. For each interior SCC use the local reduction in section 2. Since each block potential may be optimized independently for prescribed port means, minimization globally is exactly the Dirichlet problem on the resulting scalar series chain. Zero-resistance local edges identify their adjacent ports and cause no problem.

Thus the exact normalized effective resistance is

H(T) R_(W_T)(s,t) = (#SCC−1)+sum_(interior C) [rho(C)−2]
= n−1−sum_(nontrivial C) delta(C),

where delta(C)=|C|+1−rho(C). The final equality uses sum |C|=n; singleton delta=0. This is the very same formula the archive proved with positive singleton gaps, now WITHOUT that restriction. Both separation count and number of singleton padding vertices have their physical effects already in n−1. An entirely new block need not be inserted to make the arithmetic legal.

For terminals s,t in DISTINCT extreme SCCs (not necessarily singleton), the same proof works: first component uses K=L+diag(b)−bb^T and port difference e_s−b, final component uses K=L+diag(a)−aa^T and port difference a−e_t. Their local endpoint resistances replace rho−2. All interior formulas are unchanged. This gives an exact arbitrary-terminal series composition for endpoints in first and last SCC; no assertion is made about endpoints in the same SCC or selected internal terminals without retaining side branches.

## 4. Exact controls and generating function

Literal Hamilton path enumeration forms unnormalized W. Exact rational Laplacian elimination at fixed source voltage 1 and sink voltage 0 gives the following normalized resistances for SCC words between singleton terminals. Let D be the strong four-site board (2,12,9,1), and C a directed triangle. The integer in parentheses below is overall order.

- D (6): 445/219.
- C (5): 2.
- D,D (10): 671/219, even with no singleton between the two diamonds.
- C,D (9): 664/219.
- D,singleton,D (11): 890/219.
- C,D,C (12): 883/219.

All six were independently recovered by literal path enumeration and exact rational Gaussian elimination; the old series law alone could not certify the two adjacent diamonds case.

The old resistance-resolved generating function required all k+1 singleton gaps positive. For nonempty core word W of length k≥1 and size s, terminal gaps now need ≥1 but its k−1 internal gaps may be zero. Thus its contribution to the resistance-resolved ordinary counting series is

z^(s+2) u^[sum delta(C)]/(1−z)^(k+1),

with coefficient binom(n−s−2+k,k) at n≥s+2. For h=1 (empty core word), use the separate transitive chain contribution z²/(1−z) for two distinct singleton terminals. Labelled weights use the same reciprocal automorphism factors as the archive. This preserves the existing fixed-H leading law, while enlarging the exact refined finite-size census.

## Cross-archive and peer links

- [Radix unipotent padding tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/radix/PROOF.md) explains why the padding variable separates from the core word.
- [SCC frequency compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/fibers/PROOF.md) supplies the ordered core catalogue and automorphism weighting.
- [Punctured signed atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/collatz/PROOF.md) keeps the intermediate edge as a literal mark; here the edge is retained as a scalar port rather than discarded entirely.
- Peer [literal endpoint-cover cycle](https://github.com/eliottcassidy2000/each-problem/commit/9c74c6f8e73066f3ae9a52f10b397c355cf9df8f) highlights why composition requires named endpoints. Here the rank-one law is EXACTLY the special condition making the two endpoint means sufficient for all potentials. It does not make endpoint-cycle composition automatic in a non-rank-one graph.

No claim about general tournament reconstruction or a proof of Chan–Pak.
