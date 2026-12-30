# Exact two-sign-sector triple-crossing law; the balanced physical norm gate is geometrically integral

30 December 2026. Completes the determinant-four question in [balanced six-cycle cofactors](https://github.com/eliottcassidy2000/each-problem/commit/5ad1f667cadc871aa1821113b70b3b8926e55d3f) and the reducibility criterion from [Riemann's six matching tests](https://github.com/eliottcassidy2000/each-problem/commit/ff91ae4cc1347a685486b7257b22d2adbe1fd26b).

## 1. The exact geometric triple-crossing guard

Let V have offdiagonal entries one and diagonal entries t_i, and assume V totally nonsingular. Write d_i=t_i-1, D=prod d_i, Delta=det V=D+sum_{i<j} d_i d_j; all d_i and Delta are nonzero. Work over a field of characteristic not 2, after passage to an algebraic closure. Assume the squared-coordinate coefficient map in the [physical quadratic chart](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811) is invertible, so q is uniquely determined from z_j^2 by M=V^T O(q)V, M_jj=2 z_j^2, and g_i=M_jk+2 z_j z_k. Then a geometric common projective zero of g_0,g_1,g_2 exists **if and only if**

    Delta = 4
    OR
    R = Delta(Delta-4)^2 + 16 D(3 Delta + 4 sum d_i + 4) = 0.

In particular, the formerly promising identity-matched norm-gate E-line at Delta=4 is incompatible with the ordinary three-conic guard, for nonconstant and constant t_i alike.

## 2. Heron linearization: no loss of any projective site

Write U=V^-1. At a triple g-zero, M has diagonal 2z_i^2 and offdiagonal -2z_i z_j, so

    M = 4 diag(z_i^2) - 2 z z^T.

Conversely if U^T M U has zero diagonal, it equals O(q) for some q, and invertibility of the squared-coordinate map forces the actual q determined by z. The three g_i therefore vanish. The zero-diagonal equations, dividing by 2, are

    2 sum_j (U_ji z_j)^2 - (sum_j U_ji z_j)^2 = 0   for all i.

Choose square roots w_j of z_j and arbitrary square roots r_ij of U_ji. Heron's polynomial factors the negative of each left side as a product of four linear forms in r_i1 w_1,r_i2 w_2,r_i3 w_3 (overall sign immaterial). Consequently a triple zero exists iff some matrix with entries independently signed square roots of U_ji is singular. Over the algebraic closure every projective z lifts to w, and every nonzero kernel w yields z_j=w_j^2 nonzero. No torus assumption or loss at coordinate sides.

The inverse cofactor entries are U_ii=(t_j t_k-1)/Delta, U_ij=-d_k/Delta. They are all nonzero. Apply common row/column rescalings by square roots of d_i and divide all entries by a square root of -D/Delta. Each offdiagonal square then equals one; the three diagonal squares become

    A_i = 1 - Delta d_i/D,

by expanding t_j t_k-1. These rescalings preserve singularity. Row and column sign changes can normalize five of the six offdiagonal signs, since those positions form a connected bipartite six-cycle. Exactly two sign sectors remain:
- balanced sign product: all offdiagonals +1, determinant f_+=xyz-x-y-z+2;
- unbalanced sign product: one offdiagonal (0,1)=-1, the rest +1, determinant f_-=xyz-x-y+z.

The three diagonal signs remain arbitrary in both sectors. This is the actual finite sign compiler, not an assumption that square roots of the coefficients descend to the base field.

## 3. Norming the diagonal signs

Let A,B,C denote the three diagonal squares. For a polynomial f, set P_f=prod_{x=+-sqrt(A),y=+-sqrt(B),z=+-sqrt(C)} f(x,y,z). This is an integral polynomial in A,B,C, computed by three monic quadratic resultants. Vanishing is equivalent to a singular sign choice. The unbalanced sector has

    P_{f_-} = Q^2,
    Q = (ABC-A-B-C)^2 + 8ABC - 4(AB+AC+BC).

Substituting (A,B,C)=(1-Delta*d_0/D,1-Delta*d_1/D,1-Delta*d_2/D) gives exactly
    Q = Delta^3(Delta-4)/D^2.

For the balanced sector the same expansion gives
    P_{f_+} = Delta^5 R/D^4
with R as in Section 1. One compact unexpanded expression for P_{f_+} is simply the three successive monic resultants of xyz-x-y-z+2; the executable proof below verifies the rational polynomial identity exactly, not by sampling parameters. The only denominators D and Delta are nonzero by hypothesis; both directions of the guard therefore follow, in algebraic characteristic not 2.

## 4. Every geometric reducibility of the physical norm-ratio gate is excluded

Return to K/E cyclic cubic, with an equivariant totally nonsingular V, balanced offdiagonal six-cycle, full-spark unsigned cofactor B, invertible squared-coordinate map, and no common geometric g-zero. Normalize equivariantly by Hilbert 90 as in the preceding note. Let lambda=(det V)^2/2 be the actual scalar. All three transposition matching tests fail by that note, including the special constant diagonal branch (for which the exceptional scalar forces a triple crossing).

For completeness, the two nonidentity commuting permutations also impose Delta=4, just as the identity does. In the normalized symmetric chart put
    P_i=t_j t_k+1, R_i=t_i+1,
    e1=sum t_i, e2=sum_{i<j}t_it_j, e3=prod t_i,
    a=e3-e1, Delta=a+2.
B has P_i on diagonal and R_k at (i,j), k complementary. A cyclic column permutation reorders B so its diagonal entries are the three R_i. The offdiagonal rank-one completion consistency requires T=U0, where T=prod P_i and U0=prod R_i. In fact
    T-U0=(e3-1)(e1+e3).
Once it holds, the three completed diagonal differences are (up to cyclic reordering)
    (R_i P_i - R_j R_k)/P_i = (a+2t_i)/P_i.
Their product is N(a+2t)/T=N(a+2t)/U0. This is exactly the same scalar required for the identity matching. The earlier elementary identity
    2N(a+2t) - (a+2)^2 N(1+t) = -(a-2)^2 N(1-t)
forces a=2 because N(1-t) is nonzero by total nonsingularity. Thus any commuting line factor forces Delta=4, which Section 3 excludes by the physical guard.

Any geometric reducibility of a nonzero plane cubic has a geometric line factor. Full spark supplies the unique matching of its three row restrictions and three coordinate restrictions; six permutations exhaust the possibilities. All six have now been excluded, so the physical norm-ratio cubic is **geometrically integral**. It can still be singular or smooth. In a good inert residue characteristic not 2 or 3 (all specified guards preserved), absolute irreducibility yields a smooth residue point and Hensel lift. Over number fields this is not a global point theorem; arithmetic on a smooth genus-one curve remains a real missing step.

## 5. Exact symbolic verification

The following SymPy script establishes the stated norm identities as literal rational polynomial equalities over Q; the resultant polynomials are integral, and hence their identities also reduce in positive characteristic where the denominator guards hold. It independently uses no sampled coefficient or point census.

```python
import sympy as s
x,y,z,A,B,C=s.symbols('x y z A B C')
d,e,h=s.symbols('d e h')
D=d*e*h
Delta=D+d*e+d*h+e*h
sub={A:1-Delta*d/D,B:1-Delta*e/D,C:1-Delta*h/D}
def norm3(f):
    for v,a in ((x,A),(y,B),(z,C)):
        f=s.resultant(f,v*v-a,v)
    return f
Q=(A*B*C-A-B-C)**2+8*A*B*C-4*(A*B+B*C+C*A)
assert s.expand(norm3(x*y*z-x-y+z)-Q**2)==0
assert s.cancel(Q.subs(sub)-Delta**3*(Delta-4)/D**2)==0
P=norm3(x*y*z-x-y-z+2)
R=Delta*(Delta-4)**2+16*D*(3*Delta+4*(d+e+h)+4)
assert s.cancel(P.subs(sub)-Delta**5*R/D**4)==0
print('Both signed resultants verified identically.')
```

For example, on the det=4 field model t^3+t^2-2t-1=0, reduced mod43 with t=(8,15,19), the three actual g-conics have common projective sites (1,18,40),(1,19,23),(1,34,15). This was a motivating check, not the proof of the universal statement.

## 6. Repository crosswalk and boundary

- [Heron moment defect and Farey elliptic j-alias](https://github.com/eliottcassidy2000/abstract-structures/commit/7e3b37cebb7374cb7b442d2725ef8efa38466e51) uses the same factorization to convert equality into an actual additive triangle relation. Here each of three row equations becomes a choice of a signed linear relation, and simultaneous compatibility is a determinant.
- [Square-sum ownership exchange](https://github.com/eliottcassidy2000/abstract-structures/commit/e382ae7334dea20537f6146dd970584fcff476b6) retains the marked two-reflection factor; our offdiagonal square-root rescalings retain both cycle-sign classes rather than collapsing them.
- [Signed curl fibers and SCC rotation](https://github.com/eliottcassidy2000/abstract-structures/commit/dcc268ae3a6e9e9975927bde4f1b671bf42f45b2) separates gauge-equivalent patterns from an actual marked invariant. In the cofactor lift the product on the six-cycle is the sole offdiagonal sign invariant, but the remaining diagonal choices still matter.
- [Gauss's rank-two map](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811) and [Riemann's full-spark matching](https://github.com/eliottcassidy2000/each-problem/commit/ff91ae4cc1347a685486b7257b22d2adbe1fd26b) distinguish rank loss, factorization and local arithmetic. This result allows rank-two B but rules out geometric factorization in the balanced guarded branch. The unbalanced V gauge, non-full-spark B, bad places, singular residual genus-zero geometry, and global point-height bounds are distinct next targets. No general primitive-recursive cubic decision theorem is claimed.
