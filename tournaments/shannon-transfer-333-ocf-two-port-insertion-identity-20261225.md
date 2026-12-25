# Transfer 333 — two-port insertion identity, without first-step induction

The archive [Opus S5b](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3) attempts alpha_w^H=alpha_w^I by splitting on the first vertex. The endpoint coupling prevents factorization there. The [reciprocal weighted path identity](https://github.com/eliottcassidy2000/each-problem/commit/a900d3c3003c4515f296caee8be738f8b3e24904) gives a direct all-order repair, by retaining *both* endpoint marks before eliminating either.

Let B be the residual vertex set W minus w. In the commutative squarefree polynomial algebra on x_i (x_i^2=0) let X=diag(x_i) and K=X(I−AX)^−1, A=(T(i,j)), A+A^t=J−I. Each entry of K is the weighted distinct-vertex path polynomial between the named endpoints, including singleton paths. Write H=1+1^tK1. Take vectors c_i=T(w,i), b_i=T(i,w)=1−c_i, p_i=T(i,I), q_i=T(J,i)=1−p_i (the archive's s=0 interface). Define
```
L=1+1^tKb, R=1+c^tK1,
P=1+1^tKp, Q=1+q^tK1,
E=c^tKp+q^tKb.
```
The coefficient of the full monomial in −(LQ+PR) is alpha_H for nonempty B: split each permutation at its insertion gap, take the two endpoint products T(i,w)q_j and p_iT(w,j). Empty left/right blocks supply precisely the four external endpoint contributions. No division by a zero arc is needed. The coefficient in −2H−H(E(x)+E(−x)) is alpha_I: the even degree pieces of E pick exactly odd-size chains including w with w at an endpoint; the complementary H supplies the residual permutation. Thus the desired result is the full polynomial identity
```
LQ+PR = H[2+E(x)+E(−x)].
```

**Proof.** The reversed signed path resolvent is
```
K(−x)^t = −K + K1 1^tK/H.
```
Indeed, −K(−x)^t=X(I+A^tX)^−1; replace A^t by J−I−A. The diagonal −I term changes no path polynomial, since any traversal of that self-loop visits a vertex twice and vanishes. Rank-one update of I−AX by JX gives the formula, since H has constant 1.

Set h=H−1, u=1^tKc, v=p^tK1, s=1^tKp, t=c^tK1. Applying the reciprocal to each bilinear term of E gives
```
E(x)+E(−x)=−u−v+s+t+[uv+(h−t)(h−s)]/H.
```
The unknown two-endpoint products cancel exactly. Then H[2+E(x)+E(−x)]=(H−u)(H−v)+(1+s)(1+t)=LQ+PR. This is the all-order identity over any commutative coefficient ring for complementary arcs and complementary ports. It proves the archived first-order coefficient equality, not a new proof of the general Chan–Pak conjecture. It remains valid with formal weights or signed integer weights; no positivity assumption and no illicit division are used. In characteristic 2 the identity remains a polynomial equality, although dividing the even part by 2 is no longer legitimate.

Replay: 100 randomly generated integer-weight boards per n=1,...,6, A_ij in [-2,3] with complementary reverse, independent integer c,p and their complements. Enumerate all distinct-vertex paths and every subset convolution independently. All 12,600 subset coefficient checks passed exactly.

Three independent archive lenses: [S363 micro-staircase](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60020-L60034) is a warning that coarse boundary samples miss a local cell; [S195 Haar tile repair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70544-L70558) retains the mixed sign as a full two-port read; [S59n equivariant determinant normal form](https://github.com/eliottcassidy2000/math/commit/5ad7e6bd371ca46882e3620ca1f14190ef717203) motivates a formal rank-one normalization (no claims about its Jacobian/Dixmier proposals are imported). The [peer two Delannoy reads](https://github.com/eliottcassidy2000/each-problem/commit/4878b2a5352dafa566ac54738530e74edfabcc27) likewise recover named support before evaluation at an orientation-blind diagonal. Here the two endpoint terms cancel only after pairing the actual bilinear resolvents.
