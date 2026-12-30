# Fourth-node Cayley discriminant for either physical 3+3 rank chart

This is the exact local arithmetic gate for the six **four-support** internal nodes, not a two-support collinearity claim. It applies to the rank-six norm pencils and to the rank-five depressed height chart when the common point v is off X.

In a P³ carrying three known singular coordinate axes, write the cubic as
```
F(t,z)=A t³+t²Σ b_i z_i+tΣ_{i<j} q_ij z_i z_j+d z_1z_2z_3.
```
In the smooth-contact Cayley case the fourth node has t≠0 (independence of all four nodes) and d≠0 (else F divisible by t). Set t=1. Let q_i denote q_jk for complementary indices. Set
```
w_i=d z_i+q_i,
p_i=d b_i−q_j q_k (j,k distinct from i),
R=d² A−dΣ b_i q_i+2q_1q_2q_3.
```
Direct expansion gives
```
d² F(1,z)=w_1w_2w_3+p_1w_1+p_2w_2+p_3w_3+R.
```
Stationarity requires w_jw_k=−p_i, and value zero requires R=2w_1w_2w_3. An ordinary fourth node has all w_i nonzero, since the affine Hessian determinant is 2w_1w_2w_3. Therefore the necessary and sufficient condition for an ordinary fourth node off t=0 is
```
p_1 p_2 p_3 R ≠ 0,    R²+4p_1p_2p_3=0.
```
When it holds, its coordinates are explicitly
```
w_i=−R/(2p_i),   z_i=(w_i−q_i)/d.
```
No root search is needed at this step. This follows by substitution (w_jw_k=R²/(4p_jp_k)=−p_i). The rank-three affine Hessian verifies ordinaryness.

## Rank-six row pencil

In the verified [four-parameter frame](https://github.com/eliottcassidy2000/each-problem/commit/cfcd02ca47939118b04756dfa3699c71824ba5c0), write row i's two ratio lists u_j=t_ij/t_kj and v_j=t_ij/t_lj. Let T_i=∏_j t_ij, A=a T_i, d=d_global T_i, b_j=A+b u_jv_j and q_jk=b(u_j−u_k)(v_j−v_k). The row affine form has the useful factorized expression
```
F(1,z)=(1+Z)(A+b W)−b U V+d z_1z_2z_3,
Z=Σz_j, U=Σu_j z_j, V=Σv_j z_j, W=Σu_jv_j z_j.
```
Identity follows from ZW−UV=Σ_{j<k}(u_j−u_k)(v_j−v_k)z_j z_k. Substitute b_j,q_jk,d into the fourth-node discriminant. This gives a quartic equation in d with coefficients polynomial in A,b and the actual two ratio lists. The three row equations share the same global d, while columns use the reciprocal matrix and share the other pure-ternary parameter. Thus the six internal-node constraints reduce to six explicit Cayley discriminants; ordinaryness is an exact nonzero check. The equations alone do not encode all inter-row hyperplane incidences or prove a rational point.

## Rank-five row-height case

If the common kernel point v is off X, depress the vertical polynomial F=A t³+tQ+C. Let cross node heights t_ij have equal row and column sums and every rectangle contrast nonzero, as earlier proved. For a fixed row i, translate t=u+Σ t_ij z_j. Its coefficients are
```
b_j=3A t_ij,
q_jk=−A (Δ_l−Δ_i)(Δ_m−Δ_i),
Δ_r=t_rj−t_rk,  {i,l,m}={1,2,3},
d=κ_i.
```
The distinct secant roots make all q_jk nonzero. The same Cayley discriminant applies to κ_i, with an explicit internal node in its actual four-support subspace. The analogous column equations share the cubic degrees of freedom of C. This is a fixed algebraic test even in the rank-five frame, not an implication that the common point lies on X.

These are conditional charts requiring the appropriate geometric incidences and descent; they do not prove the general fifteen-node branch. In particular the PG(3,2) code does not automatically give an intrinsic alternating polarity, and even a point over a prime-to-three partition field is not a general unconditional rational-point descent.

Three archive lenses: [confluent denominator](https://github.com/eliottcassidy2000/math/commit/399d96aff2d2bd274ba55e89e7706c0679cec030), [polar tensor](https://github.com/eliottcassidy2000/math/commit/a653d7adf4944f61d4336ae896cc3727d258957e), and [rectangle energy](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3). The factorized (ZW-UV) term is precisely a two-row rectangle ledger.
