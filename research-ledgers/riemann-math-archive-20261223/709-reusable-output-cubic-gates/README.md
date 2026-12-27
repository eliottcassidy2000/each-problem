# Transfer 709 — reusable-output factor gates: an integral 14-dimensional degree-three model

Source: [death-star S59p / THM-1325](https://github.com/eliottcassidy2000/math/commit/d57e38ae4d42571e78690f9426842f135acf7842). Its one-variable bare substitution produces a zero cofactor field. That rules out the ten tested substitutions, not composition-based stabilization. This note improves [Transfer 708's 39-coordinate construction](https://github.com/eliottcassidy2000/each-problem/commit/145d6c4861e9052df7ce62fcc6c32e5f24ba3773). No claim of dimension minimality or of homogeneous pure cubes.

## Shared and reused gate lemma

Let F have rows F_i, with a term qAB in a chosen row, q an integer. Add identity coordinates Y,Z if needed and precompose with the triangular translations of the new inputs Y -> Y+A, Z -> Z+B. If the old map already contains an unchanged row Y+A, that row can serve instead: **do not add or retranslate Y**. Ditto Z+B. Postcompose by the elementary output shear subtracting q times the product of those two output rows from row i. The resulting i-th row is

    F_i - qAB - qYB - qZA - qYZ.

The other original rows do not change; the post-shear is tame because the two carrier rows are not among the changed rows. Multiple rows may share either carrier; simultaneous corrections commute when the carriers are unchanged. The fresh coordinate translations are tame because A,B do not use the fresh coordinates. Hence this works over Z, preserves the constant determinant off the graph, and is stably equivalent via integral automorphisms. If A,B are homogeneous for a split torus, give each fresh coordinate the corresponding weight. All operations then commute with the torus.

This is a different operation from substituting a free variable for xy in a single row: the terms YB, ZA, YZ are essential. Reuse of an existing output must check the *whole row*, not just a matching term.

## Six-stage certificate

Use numbered variables 0=x,1=y,2=z. Set t=xy, u=1+t, P=u^2 z+y^2(4+3t). Start with

    F = (2x-3x^2 y-x^3 z, y+3xP, uP).

Direct symbolic differentiation gives det JF=2. The inputs (0,0,-1/4), (1,-3/2,13/2), (-1,3/2,13/2) share output (0,0,-1/4). The weights are (1,-1,-2).

In the table a monomial such as 023 denotes x0*x2*x3; the digits separated by commas in brackets are coordinate labels (10 and 11 are single labels). At each stage retain every old row except those explicitly changed. A star means introduce a fresh coordinate; an unstarred carrier means its current row is already exactly that variable plus the indicated expression.

|stage|A, Y|changed row i, coefficient q, B, Z|
|---|---|---|
|1|01, 3*|1, 3, 0012+3·011+2·02, 4*; 2, 1, 00112+3·0111+3·012+7·11, 5*|
|2|01, 3|1, -3, 023+3·13, 6*; 2, -1, 0123+3·113+3·23, 7*; 4, 1, 02, 8*; 5, 1, 012+3·11, 9*|
|3|33, 10*|1, 3, 02, 8; 2, 1, 012+3·11, 9|
|4|13, 11*|5, -1, 02, 8; 7, 1, 02, 8|
|5|[1,10], 12*|2, -1, 02, 8|
|6|02, 8|0, -1, 00, 13*|

At stage 1 the corrections remove all high-degree monomials of rows 1 and 2 divisible by xy; at stage 2 the same gate is reused, not duplicated. At stages 3–6 the carriers 8 and 9 are used repeatedly, with all corrections made by genuine target shears. Expanding the final rows gives only 14 linear, 25 quadratic and 32 cubic monomials. The full weight vector is

    1,-1,-2,0,-1,-2,-1,-2,-1,-2,0,-1,-1,2.

The fixed locus has just two coordinates 3,10. Their map is (x3,x10+x3²), an elementary shear; all nonzero weight rows vanish there. The collision is not hidden in this locus. The equivariant pure-power obstruction from Transfer 708 consequently remains, even though general cubic degree reduction works integrally in 14 dimensions.

For each fresh coordinate set its input equal to minus its defining A or B, in order. By construction this gives the original output plus 11 zero coordinates, for every original input. In particular the three rational collision lifts are:

    (0,0,-1/4,0,0,0,0,0,0,0,0,0,0,0)
    (1,-3/2,13/2,3/2,-10,9,-3,-99/4,-13/2,3,-9/4,9/4,-27/8,-1)
    (-1,3/2,13/2,3/2,10,9,3,-99/4,13/2,3,-9/4,-9/4,27/8,-1)

The determinant proof uses the shear composition, not substitution onto this special graph. Exact replay: 1,000 integer lifts and 600 arbitrary off-graph evaluations of the 14x14 Jacobian mod 2,3,5,7,11,101. All match; symbolic det of original F equals 2.

## Archive connections (three separate mechanisms)

* [S128c115 Pfaffian parity](https://github.com/eliottcassidy2000/math/commit/db01969c8ef7eda376f1e765aeb98c9dcd244c65): the parity-pure skew characteristic polynomial follows from principal minors, not individual eigenvectors. Analogously the determinant here follows from elementary shear factors while the row register is strictly richer than constant determinant.
* [S32b rate-V resonant neighborhood](https://github.com/eliottcassidy2000/math/commit/591d9f8637d436fae573f3077476e210176769fa): counting two boundary motions separately lost a factor of two; sharing the literal relative-speed gap corrected it. Here repeated A is a literal same output, not an independent degree reduction charge.
* [S116l5 Lucas doubling entry points](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41): recurrence carries one previous pair of coordinates under repeated doubling. Gate reuse likewise retains the exact named intermediate, rather than expanding independent copies at each stage. No arithmetic equivalence claimed.

Peer link: [Euler's constant-period apex classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798391203276419) separates what one reusable state can encode from genuine extra ports. These gate carriers are actual reusable outputs, whereas the periodic contact grammar has a fixed linear/intercept restriction; both invite a minimum-port classification, not a claim that those restrictions coincide.

Supporting searches in abstract-structures (factorization), numerology (weight), and translations (Jacobian) returned no indexed match. The three pinned source commits above were read directly. Next: optimize the shared carrier bank using factored polynomials and weighted linear combinations of existing output rows; 14 is an upper bound, not a lower bound.

## Standalone exact replay

```python
rows = [{(0, 0, 1): -3, (0,): 2, (0, 0, 8): 1, (0, 2, 13): 1, (8, 13): 1}, {(0, 1, 1): 12, (0, 2): 3, (1,): 1, (0, 2, 3): -6, (0, 1, 4): -3, (3, 4): -3, (1, 3, 3): 9, (0, 1, 6): 3, (3, 6): 3, (0, 2, 10): -3, (3, 3, 8): -3, (8, 10): -3}, {(0, 1, 2): 3, (1, 1): 4, (2,): 1, (1, 1, 3): -7, (0, 1, 5): -1, (3, 5): -1, (2, 3, 3): 3, (0, 1, 7): 1, (3, 7): 1, (1, 1, 10): -3, (3, 3, 9): -1, (9, 10): -1, (0, 2, 12): 1, (1, 8, 10): 1, (8, 12): 1}, {(3,): 1, (0, 1): 1}, {(4,): 1, (0, 1, 1): 3, (0, 2): 2, (0, 2, 3): -1, (0, 1, 8): -1, (3, 8): -1}, {(5,): 1, (0, 1, 2): 3, (1, 1): 7, (1, 1, 3): -3, (0, 1, 9): -1, (3, 9): -1, (0, 2, 11): 1, (1, 3, 8): 1, (8, 11): 1}, {(6,): 1, (0, 2, 3): 1, (1, 3): 3}, {(7,): 1, (1, 1, 3): 3, (2, 3): 3, (0, 2, 11): -1, (1, 3, 8): -1, (8, 11): -1}, {(8,): 1, (0, 2): 1}, {(9,): 1, (0, 1, 2): 1, (1, 1): 3}, {(10,): 1, (3, 3): 1}, {(11,): 1, (1, 3): 1}, {(12,): 1, (1, 10): 1}, {(13,): 1, (0, 0): 1}]
weights = [1, -1, -2, 0, -1, -2, -1, -2, -1, -2, 0, -1, -1, 2]
h = [((0, 1), 3, True, [(1, 4, 3, True, {(0, 0, 1, 2): 1, (0, 1, 1): 3, (0, 2): 2}), (2, 5, 1, True, {(0, 0, 1, 1, 2): 1, (0, 1, 1, 1): 3, (0, 1, 2): 3, (1, 1): 7})]), ((0, 1), 3, False, [(1, 6, -3, True, {(0, 2, 3): 1, (1, 3): 3}), (2, 7, -1, True, {(0, 1, 2, 3): 1, (1, 1, 3): 3, (2, 3): 3}), (4, 8, 1, True, {(0, 2): 1}), (5, 9, 1, True, {(0, 1, 2): 1, (1, 1): 3})]), ((3, 3), 10, True, [(1, 8, 3, False, {(0, 2): 1}), (2, 9, 1, False, {(0, 1, 2): 1, (1, 1): 3})]), ((1, 3), 11, True, [(5, 8, -1, False, {(0, 2): 1}), (7, 8, 1, False, {(0, 2): 1})]), ((1, 10), 12, True, [(2, 8, -1, False, {(0, 2): 1})]), ((0, 2), 8, False, [(0, 13, -1, True, {(0, 0): 1})])]
import pickle,random
from fractions import Fraction as Q
w=weights
def val(f,v):
    from math import prod
    return sum(c*prod(v[i] for i in m) for m,c in f.items())
def lift(v):
    v=list(v)
    for a,Y,fresh,rec in h:
        if fresh:
            assert Y==len(v);v.append(-val({a:1},v))
        for i,Z,q,new,B in rec:
            if new:
                assert Z==len(v);v.append(-val(B,v))
    return v
def F(x,y,z):
    t=x*y;P=(1+t)**2*z+y*y*(4+3*t)
    return (2*x-3*x*x*y-x**3*z,y+3*x*P,(1+t)*P)
assert all(sum(w[j] for j in m)==w[i] and len(m)<=3 for i,f in enumerate(rows) for m in f)
for v in [(Q(0),Q(0),Q(-1,4)),(Q(1),Q(-3,2),Q(13,2)),(Q(-1),Q(3,2),Q(13,2))]:
    u=lift(v);assert tuple(val(f,u) for f in rows)==F(*v)+(0,)*11
    print('collision',u)
assert all(F(*v)==(0,0,Q(-1,4)) for v in [(0,0,Q(-1,4)),(1,Q(-3,2),Q(13,2)),(-1,Q(3,2),Q(13,2))])
rr=random.Random(709)
for _ in range(1000):
    v=[rr.randrange(-9,10) for _ in range(3)]
    u=lift(v);assert tuple(val(f,u) for f in rows)==F(*v)+(0,)*11
def grad(f,j):
    d={}
    for m,c in f.items():
        if j in m:
            b=list(m);b.remove(j);d[tuple(b)]=c*m.count(j)
    return d
def det_mod(M,p):
    d=1
    for j in range(len(M)):
        i=next((i for i in range(j,len(M)) if M[i][j]%p),None)
        if i is None:return 0
        if i!=j:M[j],M[i]=M[i],M[j];d=-d
        k=M[j][j]%p;d=d*k%p
        for i in range(j+1,len(M)):
            c=M[i][j]*pow(k,-1,p)%p
            M[i]=[(a-c*b)%p for a,b in zip(M[i],M[j])]
    return d%p
J=[[grad(f,j) for j in range(len(rows))] for f in rows]
for p in [2,3,5,7,11,101]:
    for _ in range(100):
        v=[rr.randrange(p) for _ in rows]
        assert det_mod([[val(f,v)%p for f in r] for r in J],p)==2%p
print('1000 lifted identities, 600 off-graph modular det checks; weights',w)
print('monomials', {d:sum(len(m)==d for f in rows for m in f) for d in (1,2,3)})

```
