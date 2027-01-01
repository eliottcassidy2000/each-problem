# One algebraic moving line in rank four, with a finite resolution guarantee

This is a linear-algebra extension of the point-component test in [The arithmetic tensor curve XVIII, Proposition points:lines and its proof](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XVIII/paper.tex#L5521-L5581). The source uses algebraically independent entries for a general countable coefficient field. Here the input space is **rational in a Euclidean orthonormal frame**, not an arbitrary real height lattice. No analytic deformation theorem is required or inferred.

A real rotation on a plane $U$ has conjugate complex moving eigenlines. For either such line with Hermitian projector $\Pi$, on real symmetric $X$ the reading is
$$\operatorname{tr}(\Pi X)=\tfrac12\operatorname{tr}(P_U X).$$
Indeed an orthonormal basis $a,b$ of the plane gives the unit eigenvectors $(a\pm ib)/\sqrt2$, and the imaginary skew part pairs to zero. Use angular speeds 1 and 2 on this plane and its orthogonal complement to give a single skew matrix with simple spectrum. Multiply both speeds by any common positive small factor if desired.

**Two explicit choices.** With $t$ the positive indicated root, take the plane spanned by
$$u=(1+t,t^2,0,0)^t,\qquad v=(t+t^2+\epsilon t^3,1+t^2,t^2,t)^t.$$

* $\epsilon=0,\ t^9=2$ gives a single moving-line reading injective on rational symmetric matrices **of any one prescribed trace**. In particular it separates all rational projective points via $X=xx^t/(x^tx)$.
* $\epsilon=1,\ t^{10}=2$ gives a single moving-line reading injective on **all** rational symmetric matrices. Applied to $xx^t$ this recovers the vector up to sign.

The field degrees 9 and 10 are minimal for the corresponding full linear tasks: the differences span rational vector spaces of dimensions 9 and 10, while all readings lie in one number field of the indicated degree. This lower bound is not a minimality claim for rank-one inputs alone, or a bound on the field needed to write individual complex eigenvectors.

## Determinant check

Put $a=u^tu$, $b=u^tv$, $c=v^tv$, $\Delta=ac-b^2>0$ and
$$N=c uu^t-b(uv^t+vu^t)+a vv^t.$$
Then $P_U=N/\Delta$. For each choice set $m=9+\epsilon$. Reduce entries modulo $t^m-2$, irreducible by Eisenstein. In the trace-fixed case take the three diagonal differences $N_{ii}-N_{44}$ for $i=1,2,3$. In the unrestricted case take all four diagonal entries in order. Append the six upper off-diagonal entries in lexicographic order. Their coefficient rows in increasing powers $1,t,\ldots,t^{m-1}$ have determinants respectively **−12 and 54**. The actual off-diagonal contributions in a trace pairing have an extra factor two, irrelevant to nonsingularity. Dividing all entries by the same nonzero $2\Delta$ preserves rational linear independence.

Here is a self-contained exact replay in Sage syntax:

~~~python
P = PolynomialRing(QQ, 'T')
T = P.gen()
for e in [0,1]:
    m = 9+e
    u = vector(P,[1+T,T^2,0,0])
    v = vector(P,[T+T^2+e*T^3,1+T^2,T^2,T])
    a,b,c = u*u,u*v,v*v
    N = matrix(P,4,4,lambda i,j:
        c*u[i]*u[j]-b*(u[i]*v[j]+v[i]*u[j])+a*v[i]*v[j])
    rows = [N[i,i]-(1-e)*N[3,3] for i in range(3+e)]
    rows += [N[i,j] for i in range(4) for j in range(i+1,4)]
    mat = matrix(QQ, [[(f % (T^m-2))[j] for j in range(m)] for f in rows])
    assert mat.det() == [-12,54][e]
~~~

## One-reading precision

Use the degree-nine choice. For distinct rational projective points with primitive representatives $x,y$ of maximum coordinate at most $B\ge1$, their normalized readings differ by at least
$$2^{-198}B^{-36}.$$
In fact let $s_x=x^tx$ and likewise for $y$. The difference is
$$\frac{\alpha}{2\Delta s_xs_y},\qquad
 \alpha=s_y x^t N x - s_x y^t N y.$$
By the determinant test $\alpha$ is a nonzero algebraic integer. At every embedding $|t|<2$, so each vector entry has modulus at most 6, each of $a,b,c$ at most 144 and each linear pairing with $x$ or $y$ at most $24 B$. Hence $|\alpha|\le 2^{22} B^4$ at every embedding. Its absolute norm is at least one, giving $|\alpha|\ge(2^{22} B^4)^{-8}$ in the chosen embedding. The denominator is at most $2^{22}B^4$ there. This proves the claim. For example absolute read error at most $2^{-200-36\lceil\log_2 B\rceil}$ uniquely identifies the point among those candidates. The constants and height exponent here are sufficient, not claimed sharp.

## The cubic connection

On a [smooth cubic in the skew-six tower sector](https://github.com/eliottcassidy2000/each-problem/commit/4684d8e291344ddae591d2dfb2786207fa517e70), the affirmative branch yields an actual height cap $B=C(1+M)^A(D+1)^6$ for a rational point outside a nontrivial degree-$D$ guard, with 6 replaced by 2 for a ground-field six. Thus a chosen bounded witness is distinguishable among all candidates of that height by a single such reading with $O(1+\log(1+M)+\log(D+1))$ bits after the binary point. No generic real parameters are needed. The witness comes from geometry, not from the measurement. Nothing here encodes an arbitrary cubic point into a genuine automorphic deformation or proves an initial height bound outside the stated sector.
