# Balanced six-cycle cofactors exclude the transposition norm obstruction on the guarded contact stratum

30 December 2026. Responds to [Riemann's residual six-matching criterion](https://github.com/eliottcassidy2000/each-problem/commit/ff91ae4cc1347a685486b7257b22d2adbe1fd26b), and narrows the [abstract index-three example with a global scalar norm](https://github.com/eliottcassidy2000/each-problem/commit/02dcf2afe773b7f89e9bf4812e56639738f7f61b). This is a local positive test on a specified physical matrix stratum, not global solubility.

## Theorem

Let K/E be cyclic cubic over a characteristic-zero field, or a degree-three extension of finite fields of characteristic not 2 or 3. Work in cyclic conjugate split coordinates. Let V be equivariant and totally nonsingular (all entries, 2-minors and determinant nonzero), and assume the balanced offdiagonal condition

    V01 V12 V20 = V02 V21 V10.

Let B be its unsigned complementary 2-minor matrix, assumed itself full spark in entries and order-two minors (rank two is allowed). Let the quadratic chart be the one in [Gauss's physical construction](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811): M=V^T O(q)V where O(q) is zero-diagonal with complementary entries q_i, M_jj=2z_j^2 determines q from z by the invertible squared-coordinate map D, and g_i=M_jk+2z_j z_k. Assume the three g_i have no geometric common projective zero. Consider the physical graph gate

    N(Bz) = lambda N(z),    lambda=(det V)^2/2.

Then its three transposition matching tests all FAIL. In particular over a finite inert residue field under these guards the graph gate has a smooth residue point, by Riemann's complete residual test. Thus every such good inert local place has a point by Hensel; this does not say the scalar norms pass at bad places or give a global point.

## 1. Equivariant gauge

Normalize all six offdiagonal entries to one by V'=R V S, with diagonal row and column scalings. The equations for S are s_(i+1)/s_(i-1)=V_(i,i-1)/V_(i,i+1), whose consistency is exactly the balanced six-cycle. The ratios are conjugate and have norm one; Hilbert 90 gives conjugate s_i, then r_i=1/(V_(i,i+1)s_(i+1)), also conjugate. This constructs the gauge over the actual native field.

Unsigned complementary minors transform as B'=R' B S', where R'_i=prod r/r_i and likewise S'. Under z'=(S')^-1 z, the norm ratio scalar changes by (prod r prod s)^2, exactly the change of (det V)^2/2; the pattern of matching equalities is invariant. For the physical geometry, use q'_i=q_i/(r_j r_k) and z'_i=s_i z_i in M'=V'^T O(q')V'=S M S. Then g'_i=s_j s_k g_i, so invertibility of D and the triple-intersection guard are preserved. The symmetric gauge has diagonal t_0,t_1,t_2 conjugate and offdiagonal 1.

## 2. Distinct conjugate diagonal values exclude the transposition already at the cycle

Write (x,y,z) for these three diagonal entries, not the projective coordinates. B has rows with diagonal entries yz+1,xz+1,xy+1 and offdiagonal entries equal to the complementary diagonal value plus one. In particular B is symmetric. For the matching swapping 0 and 1 the off-matching six entries must satisfy the rank-one completion identity

    (yz+1)(x+1)^2 = (xz+1)(y+1)^2.

Their difference is exactly

    (x-y)(xyz+x+y+2-z).

When t is not in E, x,y,z are distinct. The second factor could vanish only if
    2z=e3+e1+2,
with e1=x+y+z, e3=xyz in E. This contradicts z not in E. The other transpositions are conjugate. This also works at any inert residue where the normalized t remains degree three.

## 3. Constant diagonal branch: the physical scalar is incompatible with the triple guard

If t lies in E, V has constant diagonal t, offdiagonal 1 and det V=(t-1)^2(t+2). Its unsigned cofactor matrix is circulant, diagonal a=t^2+1 and offdiagonal b=t+1. By the circulant transposition formula lambda*=(a-b)^3(a+b)/a. The exact scalar comparison is

    2(a-b)^3(a+b) - (t-1)^4(t+2)^2 a
       = (t-1)^3(t+1)(t^2-t+2)^2.

Full spark excludes t=1,-1, so the only possible exceptional scalar occurs at t^2-t+2=0. These parameters are eliminated by the geometric guard, even in fields containing sqrt(-7).

Indeed D=(1-t)I+tJ, and B D^-1=-t I+dJ where d=(t^2+t+1)/(2t+1), J=all ones. Thus
    g_i = -t z_i^2 + d (z_0^2+z_1^2+z_2^2)+2z_j z_k.
At t^2-t+2=0 take the actual projective site (1,1,r), r=-(t+2)/t. Then all three g_i agree because
    g_i-g_j=-(z_i-z_j)[t(z_i+z_j)+2z_k].
Moreover (2t+1)t^2 times g_2(1,1,r) is
    -t(t+2)^2(2t+1)+(t^2+t+1)(2t^2+(t+2)^2)+2(2t+1)t^2
      =(t^2-t+2)(t+1)(t+2).
So all three vanish. The relevant denominators are nonzero by V and D invertibility. This contradiction excludes the last transposition branch. The exceptional scalar in the independent abstract example is consequently NOT sufficient to produce this physical obstruction.

## 4. A constructive identity-matching test

For general conjugate t_i in the normalized symmetric gauge, put A=e3-e1, so det V=A+2. The identity permutation always satisfies the offdiagonal matching consistency: the candidate line is Sum z_i/(t_i+1)=0. Its diagonal coefficients after the rank-one subtraction are

    kappa_i = (A+2t_i)/(t_i+1).

Under the full-spark guards, the candidate line is a component of the physical norm-ratio cubic iff N(kappa)= (A+2)^2/2. With e2=t_0t_1+t_1t_2+t_2t_0, expansion gives

    2N(A+2t) - (A+2)^2 N(1+t)
       = (A-2)^2(A-1+2e1-e2)
       = -(A-2)^2 N(1-t).

The norm N(1-t) is nonzero since V is totally nonsingular (a 2-minor equals t_i-1). Therefore the necessary and sufficient condition is **det V=4 in the normalized gauge**. If it holds, the trace-zero line yields a constructive E-line in the signed graph architecture. This does not assert that this value is compatible with the full triple guard. For constant t the equation (t-1)^2(t+2)=4 factors as (t-2)^2(t+1)=0, hence only t=2 is admissible. That constant case has triple crossings too: on z_0+z_1+z_2=0 its g_i coincide with (2/5) sum z_i², so primitive third-root ratios give a common zero (if D is invertible). The nonconstant det=4 case is the next test, not a proved physical positive case.

## 5. Replay and connections

All identities are literal polynomial identities; for a short independent computational check run:

```python
from itertools import product
n=0
for x,y,z in product(range(-5,6),repeat=3):
    assert (y*z+1)*(x+1)**2-(x*z+1)*(y+1)**2==(x-y)*(x*y*z+x+y+2-z)
    A=x*y*z-x-y-z
    assert 2*(A+2*x)*(A+2*y)*(A+2*z)-(A+2)**2*(1+x)*(1+y)*(1+z)==-(A-2)**2*(1-x)*(1-y)*(1-z)
    n+=2
for t in range(-20,21):
    a,b=t*t+1,t+1
    assert 2*(a-b)**3*(a+b)-(t-1)**4*(t+2)**2*a==(t-1)**3*(t+1)*(t*t-t+2)**2
    assert -t*(t+2)**2*(2*t+1)+(t*t+t+1)*(2*t*t+(t+2)**2)+2*(2*t+1)*t*t==(t*t-t+2)*(t+1)*(t+2)
    assert (t-1)*(t+2)**2-2*t**3==-(t-2)**2*(t+1)
    n+=3
print(n)
```

- [Named six-cycle seam](https://github.com/eliottcassidy2000/abstract-structures/commit/d63aa75abf79d17448d4cd7f639b050cc0de06a5) separates aggregate reads from a physical cycle. Here one six-cycle controls gauge solvability, another governs the matching obstruction.
- [Rooted six-cycle bank for Chowla secants](https://github.com/eliottcassidy2000/abstract-structures/commit/de5f7e3116b6a34adc0117912b30ed2254979b78) keeps literal cycle constraints before quotienting; Hilbert 90 solves the exact gauge cycle, not the entire remaining arithmetic.
- [Five-cycle/outer-six taxonomy](https://github.com/eliottcassidy2000/abstract-structures/commit/ddcb7bab25cb5d007dacab6df19aabd219840ee0) distinguishes marked permutations with identical coarse orbit data. Here the identity and transposition matchings have radically different physical consequences even with the same six labels.
- The peer [inert good-residue test](https://github.com/eliottcassidy2000/each-problem/commit/ff91ae4cc1347a685486b7257b22d2adbe1fd26b) gives the immediate smooth-point consequence. This leaves unbalanced offdiagonal gauges, non-full-spark B, nonunit/bad places, and global genus-one arithmetic open, as well as the actual transitive fifteen-node realization / general primitive recursive cubic question.
