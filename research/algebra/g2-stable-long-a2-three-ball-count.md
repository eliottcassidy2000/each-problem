# Stable split G₂ positions with long A₂ reduction: a three-ball count

This extends the [stable-position endpoint tests](https://github.com/eliottcassidy2000/each-problem/commit/87c96002d37e3db57a439205cf719f9a104fb51f)
to a noncommuting residual subsystem. Work over a nonarchimedean local
field with integers $O$, residue size $q$, characteristic of the residue
field greater than three, uniformizer $\pi$ and normalized valuation $v$.
Use the split integral octonion model. The toral element on the standard
seven has eigenvalues $1,t_1,t_2,t_3,t_1^{-1},t_2^{-1},t_3^{-1}$, with
$\prod t_i=1$. Assume the $t_i$ are distinct units all reducing to the
same nonidentity cube root of unity. Thus the roots trivial in reduction
are exactly the long ones. Put
$$
 A=v(t_1-t_2),\quad B=v(t_2-t_3),\quad D=v(t_1-t_3).
$$

Count **positions** in the split integral orbit, not classes modulo the
centralizer. At every integer radius $b\ge0$ the number fixed by this
element is determined by just $(q,A,B,D)$. For $b\ge2(A+B+D)$ it is
a polynomial in $b$ of degree two with leading coefficient
$3q^{A+B+D}$. Here radius means inclusion between $\pi^b L_0$ and
$\pi^{-b}L_0$ in the seven, where $L_0$ is the standard lattice.

## Why no short-root coordinates remain

Use the [Zorn chart, Pollack–Wan–Zydor §9](https://mathweb.ucsd.edu/~apollack/Residue_method.pdf#page=28):
the trace-zero module is $Fh\oplus W\oplus W^*$, with $W=F^3$,
$h$ the difference of the diagonal idempotents. The integral norm pairs
$W$ perfectly with $W^*$ and has unit length on $h$ up to a unit
normalization. The alternating three-form on each three-space restricts
to its determinant up to a unit, directly from the cross products in
Zorn multiplication. The long-root $\mathrm{SL}_3$ acts by the standard
and contragredient actions, fixing $h$.

The characteristic factors on the three displayed summands are pairwise
coprime over $O$ (their reductions have disjoint roots). The integral
polynomial projectors therefore preserve every stable lattice. A lattice
in the standard orbit is self-dual and has integral three-form. Thus it
splits as $Oh\oplus M\oplus M^\vee$. The two determinant conditions
force both determinant valuations nonnegative; since opposite, both
are zero. Conversely any such $M$ of determinant ideal $O$ is obtained
by a determinant-one basis change on $W$ (rescale one column by a unit).
This gives exactly one standard-type lattice, and stability and radius
reduce to the corresponding conditions on $M$. For the identification
with cosets, the stabilizer of the standard lattice preserves the whole
integral octonion order since 2 is invertible and the identity is fixed.

## Literal count

Sum over $i+j+k=0$ with all three coordinates in $[-b,b]$. Write a
basis for $M$ as
$$
 \mathrm{diag}(\pi^i,\pi^j,\pi^k)
 \begin{pmatrix}1&x&z\\0&1&y\\0&0&1\end{pmatrix}.
$$
The diagonal is unique by the coordinate flag. Right multiplication
by integral upper unitriangular matrices first normalizes $x,y$ modulo
$O$, then $z$ modulo $O$; the first operations can change $z$, so the
order matters. Fix representatives including zero.

Let $R=b+i,\ S=b-k,\ P=b+j,\ M_-=b-j$.
For $x,y$ let their pole depths be $d,e$, taking zero for the zero
representative. The basis and its inverse have entries of valuation
at least $-b$ precisely when the diagonal bounds hold and
$$
 d\le\min(R,M_-),\quad e\le\min(P,S),\qquad
 z\in\pi^{-R}O,\quad z-xy\in\pi^{-S}O.
$$
Conjugating the diagonal operator into this basis further requires
$d\le A$, $e\le B$, and
$$
 (t_1-t_3)z-(t_2-t_3)xy\in O.
$$
This gives a third ball with center $(t_2-t_3)xy/(t_1-t_3)$ and
radius exponent $D$. All three balls are unions of $O$-cosets.
They intersect exactly when they meet pairwise, and if so the smallest
ball is the intersection. When $de>0$ the three distances, read as pole
exponents, are $d+e,d+e+D-B,d+e+D-A$. Hence the summand at $(i,j,k)$
is
$$
 q^{\min(R,S,D)}
 \sum_{\substack{0\le d\le\min(A,R,M_-)\\0\le e\le\min(B,P,S)}}
 w(d)w(e)\ \mathbf1\{de=0\ \text{or}\ d+e\le C\},
$$
$$
 C=\min\{\max(R,S),\ B+(R-D)_+,\ A+(S-D)_+\},
 \qquad w(0)=1,\quad w(t)=(q-1)q^{t-1}\quad(t>0).
$$
At $A=B=D=b=1$ over the central diagonal $(0,0,0)$ each of $d=e=1$
is possible separately but the pair is impossible. This is where
multiplying the simple-root counts fails.

## Exact eventual quadratic, not just a volume estimate

Set $T=A+B+D$. The summand depends only on $R,S,P,M_-$ clipped at $T$:
each of the three bound terms involving a clipped argument is already
nonbinding when that argument reaches $T$, or is compared against
$d+e\le A+B$. With all arguments saturated the summand is
$Q=q^{A+B+D}$. There are $3b^2+3b+1$ diagonals.

View the four arguments as distances to four named sides of the
hexagon. For $b\ge2T$ no three can be below $T$ at once: two of three
would impose two coordinates near the same signed endpoint, violating
the third coordinate bound, or both endpoints on the same coordinate.
At distance $r<T$ from a given side there are $b+r+1$ points. Two
sides with distinct coordinates at opposite signs and fixed distances
$r,s<T$ meet in one point, while the other simultaneous cases are
empty. Start at the uniform summand $Q$, add each single-side change
times $b+r+1$, and add the two-side mixed differences once per
admissible pair of distances. The changes depend only on the distances,
so this is exactly quadratic. In particular the second difference is
$6Q$ from this threshold onward.

## Direct arithmetic control

At residue size 7 the triples of valuations $(1,1,1)$ and $(1,1,2)$
give counts 547 versus 841 at radius one, 2899 versus 12601 at radius
two. The loops below check 3,970,020 literal triples of representatives
and permute the valuation labels for the polynomial test. For the
literal checks $a,b$ are successive differences: take diagonal entries
$2+a,2,2-b$ and rescale all by a common unit to determinant one. Their
product is 1 modulo 7, so the required cube root exists by Hensel;
this common rescaling does not affect the congruence.

This does not treat the fully degenerate residual G₂ subsystem, nonsplit
elements, or global reciprocity.

```python
from itertools import product,permutations
def cells(q,A,B,D,R,S,P,M):
    # c has valuation D; P=b+v, M=b-v
    s=0
    def w(k):return 1 if k==0 else (q-1)*q**(k-1)
    for k in range(min(A,R,M)+1):
        for l in range(min(B,P,S)+1):
            if k*l and k+l>min(max(R,S),B+max(R-D,0),A+max(S-D,0)):continue
            s+=w(k)*w(l)*q**min(D,R,S)
    return s
def total(q,A,B,D,h):
    return sum(cells(q,A,B,D,h+i,h+i+j,h+j,h-j) for i in range(-h,h+1) for j in range(-h,h+1) if abs(i+j)<=h)
def val(j,q):
    if not j: return 100
    z=0
    while j%q==0:z+=1;j//=q
    return z
def literal(q,a,b,h):
    count=tests=0
    for i,j in product(range(-h,h+1),repeat=2):
        if abs(i+j)>h:continue
        r,s=h+i,h+i+j
        X=q**min(r,h-j,val(a,q)); Y=q**min(s,h+j,val(b,q)); Z=q**r
        for x,y in product(range(X),range(Y)):
            cnt=0
            for z in range(Z):
                cnt+=int(((z*X*Y-x*y*Z)*q**s)%(Z*X*Y)==0 and ((a+b)*z*X*Y-b*x*y*Z)%(Z*X*Y)==0)
            count+=cnt;tests+=Z
    return count,tests
if __name__=='__main__':
    tests=0
    for a,b in [(7,7),(7,42),(49,7),(7,49)]:
        # all have unit lifts with prescribed differences up to common unit scaling
        A,B,D=[val(x,7) for x in (a,b,a+b)]
        for h in range(3):
            cnt,num=literal(7,a,b,h);tests+=num
            assert cnt==total(7,A,B,D,h)
            print((a,b,h),cnt,num)
    print("tests",tests)
    for q in (7,13):
        for s in (1,2,3):
            for t in (s,s+1):
                h=2*(s*2+t)
                vals=[]
                for d in set(permutations((s,s,t))):
                    v=[total(q,*d,h+i) for i in range(4)]
                    vals.append(tuple(v))
                    assert all(v[i+2]-2*v[i+1]+v[i]==6*q**(s*2+t) for i in (0,1))
                assert len(set(vals))==1
```
