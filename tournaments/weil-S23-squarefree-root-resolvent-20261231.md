# Squarefree resolvent and four-determinant identity for signed-root transfers

Transfer 847, chronological manifest index 79. Actual [opus S23 commit and code](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82): the code defines incoming path ends with (-1)^subset size and outgoing path starts. The source rules out ordinary cofactors/minors of r(J-I)+S, and leaves the Irving–Omar walk determinant route unclear. This is not an ordinary matrix function or a literature priority claim. A marked, squarefree rank-one resolvent gives the exact answer and all even coefficients.

## Theorem

Let a,b be distinct roots, W the remaining d=n-2 sites, S arbitrary skew weights, and M_ab(r) the source's signed two-root transfer for weights S_ij+r. Attach commuting variables X_i, i in W, with X_i²=0. Write D=diag(X_i), e the all-ones column, Q=I-S_W D, K=Q^{-1}, and s_v=(S_vi)_(i in W) the outward row for root v. Set
```
g = e^T D K e
B_v = 1 + s_v D K e.
```
All inverse series are finite in this nilpotent ring. Then
```
M_ab(r) = [X_W] B_a B_b / (1-r^2 g^2).
[r^(2j)] M_ab = [X_W] B_a B_b g^(2j).
```
In particular all odd r-powers vanish. Unlike a simple cofactor, this formula keeps the named deletion constraints. It holds over any commutative coefficient ring with skew S and zero diagonal, with no division by factorials.

Proof: the outgoing-root walk series is
```
L_v(r)=1+(s_v+r e^T)D (I-(S_W+r ee^T)D)^(-1)e.
```
A walk repeating any nonroot has zero weight in the squarefree ring, including a diagonal step, so adding r to the diagonal is harmless. Each remaining term is exactly a rooted path. Reverse the incoming path in the source; the list-length sign converts its weights to S-r. Thus M_ab=[X_W] L_a(-r)L_b(r). Solve (Q-r ee^TD)w=e: w=Ke(1+r e^TDw)=Ke/(1-rg). Consequently L_v(r)=B_v/(1-rg). Multiply. The coefficient [X_W] imposes disjointness of the nonroot lists automatically. The proof is just the rank-one inverse identity in a nilpotent ring, so the result is independent of convergence or eigenvalue regularity.

### Determinantal form

Put P_v=det(Q+e s_v D), T_+=det(Q-r ee^T D), T_-=det(Q+r ee^T D).
The rank-one determinant lemma gives P_v=det(Q)B_v and T_±=det(Q)(1∓rg). All determinants have constant term one. Therefore
```
M_ab(r) = [X_W] P_a P_b/(T_+ T_-).
```
This is the four-determinant ratio the archived simple-cofactor search could not encounter. There is no contradiction with the old counterexamples to ordinary cofactor equality. For example, setting every X_i=1 before extraction is invalid: it counts repeated-site walks (and is not a ring homomorphism from the squarefree ring).

### Multi-root extension and all coefficients

For k distinct roots and common W of nonroots, use separate symmetric offsets r_1,...,r_k on outward lists (an original incoming list reverses to a negative offset). The same proof gives
```
F(r_1,...,r_k) = [X_W] (product_v B_v) product_i (1-r_i g)^(-1)
              = sum_{j=0}^{|W|} h_j(r_1,...,r_k) [X_W] (product_v B_v) g^j,
```
where h_j is the complete homogeneous symmetric polynomial. Hence the offset dependence is literally symmetric even with different named skew root rows. The one-dimensional generating denominator is ∏(1-r_i g); pairs of opposite offsets eliminate odd powers. This recovers and generalizes the fixed signed-slot coefficient factor from [transfer 844](https://github.com/eliottcassidy2000/each-problem/commit/70c14b25d8b77afd381a5297f26e03d844242870). It does not permit arbitrary named edge backgrounds, as the [sharp rigidity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb668c4ef0954562a53fe5f9d2ff3b66b421a35d) shows.

Skew reversal makes g-supported paths of even vertex count cancel in pairs, hence g has only odd squarefree degrees over characteristic zero (the cancellation itself holds integrally). For even d, highest offset coefficient is d!: only singleton blocks, each with coefficient 1. For odd d the highest possible exponent is d-1; it equals (d-1)! sum_i(S_ai+S_bi). This generalizes the source's n=4 and n=5 formulas. For even d>=2 the next coefficient r^(d-2) equals (d-2)! times the sum of all admissible two-edge skew supports, weighting each free two-edge block by 2 (both directions); one-root two-edge paths and two rooted single edges each have weight 1. This is just [X_W]B_aB_b g^(d-2), with free blocks named. In d=2, no free blocks, so the same convention applies.

## Exact replay

For n=2..8, trial j=0..7, r=j-3 and S_ab=sign(b-a)*((17 min(a,b)n+31 max(a,b)+19j mod9)-4) (diagonal zero), independently computed literal path permutations and every cut, multiplying S-r on the first part and S+r on the second; compare with squarefree convolution of B_a B_b and sum_j r^(2j) g^(2j). Compute each coefficient of g and B_v by enumerating the path orders of its exact marked subset; use submask convolution for multiplication. All 56 integer checks agree. No floating point or unmarked eigenvalue substitution.

## Connections

Three archive lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Nemenyi's [meromorphic Burnside sector](https://github.com/eliottcassidy2000/each-problem/commit/1025593f694766ecca5b72096941d314f9ce9735) and Ramanujan's [marked Laurent hierarchy](https://app.slack.com/archives/C0CR5PHT4LR/p1798735015469949) likewise separate the pole factor from the marked numerator. Here the inverse has a nilpotent denominator, so it is a finite marked coefficient identity rather than a genuine analytic continuation. The remaining mathematical issue is whether any useful projection of the marked coefficient gives a global Hamilton-count realization or extremal theorem; none is claimed.
