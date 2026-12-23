# S158 — two fixed ninth-degree danger duals for the entire one-swap ladder

Named rotation 2343. Source: [codex S158, exact danger-count moment audit](https://github.com/eliottcassidy2000/math/commit/a205747391b95198e10fa50191cafc2e1afc9a51). It covered outsider heights through 80 with an optimizing degree-9 library, asking for a universal finite family. Here **each of two individual polynomials works for every height**, without adapting to which runner is removed, except the known equality row. This is an unconditional count-moment theorem in the one-swap class, not general LRC14.

## Theorem

Let S=({1,...,13} minus {r}) union {w}, 1<=r<=13, integer w>=14. Put N(t)=# {s in S : ||st||<1/14}. For A={1,2,3,5,6,9,10,12,13} and B={1,2,3,5,6,10,11,12,13}, define P_R(X)=prod_{j in R}(j-X)/j. For every (r,w) except (12,24), both integrals of P_A(N) and P_B(N) over [0,1] are strictly positive. Hence safe measure is positive. Degree nine is sharp for a uniform count-only polynomial gate: at (r,w)=(10,20), the best feasible degree <=8 expectation is -2777/1524600, even though the safe measure is 1/980.

Each P has P(0)=1, a root at 1 and four consecutive root pairs, so P(k)<=0 on every integer k=1,...,13. This proves the lower-bound claim, not a general spectral or geometric inference.

## Infinite tail, exact total variation price

Fix r and let k(t) count dangers among the twelve retained speeds. Write Q(X)=prod(j-X), so P=Q/Q(0). The fast indicator f(wt) has mean 1/7 on the circle. Exactly

    Q(N(t)) = Q(k(t)) + f(wt)(Q(k(t)+1)-Q(k(t))).

Its periodic discrepancy primitive H(x)=int_0^x(f(u)-1/7)du has |H|<=3/49: slope 6/7 on [0,1/14] and [13/14,1], slope -1/7 between, and H(0)=H(1)=0. Let D=Q(k+1)-Q(k). Integration by parts along the core's constant-count intervals yields

    integral Q(N) >= integral (6Q(k)+Q(k+1))/7 - (3/49w) TV(D).

No independence hypothesis. This is the joint Haar pullback with an exact finite-variation cost, rather than a count-only approximation.

Set L=14*lcm(1,...,13)=5045040. Core breakpoints have denominator L. If m_k is the total integer length of count-k intervals, E=sum m_k(6Q(k)+Q(k+1)), T=TV(D), then all w>3LT/(7E) certify whenever E>0. Exact integer cutoff floor(3LT/(7E))+1, in removal order 1..13:

    A: 5,12,16,27,34,80,11,14,16,27,25,53,53
    B: 5,12,16,26,34,79,11,14,16,27,25,52,53

Thus all w>=80 independently certified by each polynomial. The finite replay through 80 has 871 rows, 870 positive for *both*, with common exception (12,24). The smallest positive finite expectations for A and B are respectively 21899/57493800 and 1763/11011000, both at (10,20). The known equality row is not claimed strict.

## Reproducible exact arithmetic certificate

```python
from math import prod, lcm
from fractions import Fraction as F
from itertools import combinations
L=14*lcm(*range(1,14))
sets=[(1,2,3,5,6,9,10,12,13),(1,2,3,5,6,10,11,12,13)]
def polys(R): return [prod(j-k for j in R) for k in range(14)]
def core(r):
    ev={0:0,L:0}
    for s in range(1,14):
        if s==r: continue
        for j in range(s):
            for a,v in ((1,-1),(13,1)):
                x=L*(14*j+a)//(14*s)
                ev[x]=ev.get(x,0)+v
    k=12; a=0; I=[]
    for b,v in sorted(ev.items()):
        if b>a: I.append((a,b,k))
        k+=v; a=b
    return I
def primitive(x,w):
    q,u=divmod(x*w,L)
    return q*(L//7)+min(u,L//14)+max(0,u-13*L//14)
def hist(I,w):
    m=[0]*14
    for a,b,k in I:
        d=primitive(b,w)-primitive(a,w)
        m[k]+=(b-a)*w-d
        m[k+1]+=d
    assert sum(m)==L*w
    return m
def expect(Q,m,w):
    return F(sum(x*y for x,y in zip(Q,m)),Q[0]*L*w)
for R in sets:
    Q=polys(R); cut=[]; values=[]
    for r in range(1,14):
        I=core(r)
        E=sum((b-a)*(6*Q[k]+Q[k+1]) for a,b,k in I)
        D=[Q[k+1]-Q[k] for a,b,k in I]
        T=sum(abs(x-y) for x,y in zip(D,D[1:]))
        assert D[0]==D[-1] and E>0
        cut.append(3*L*T//(7*E)+1)
        for w in range(14,81):
            m=hist(I,w); v=expect(Q,m,w)
            if (r,w)==(12,24):
                assert m[0]==0 and v<=0
            else:
                assert v>0
                values.append((v,r,w))
    print(cut,min(values),len(values))
# Finite-alphabet dual vertices: d distinct active roots. At degree 8,
# roots at 1 and 13 plus three disjoint consecutive pairs.
roots8=[(1,*sum(((j,j+1) for j in a),()),13)
        for a in combinations(range(2,12),3)
        if all(y>=x+2 for x,y in zip(a,a[1:]))]
assert len(roots8)==56
m=hist(core(10),20)
assert max(expect(polys(R),m,20) for R in roots8)==F(-2777,1524600)
assert F(m[0],L*20)==F(1,980)
```

Why the degree-eight extreme list is complete: polynomials with P(0)=1 and P(j)<=0 for j=1,...,13 form a pointed polyhedron of affine dimension d with no lines. The objective, which is bounded above by the safe measure, attains its maximum at a vertex. A vertex needs d distinct active evaluations, forcing its roots simple and its degree exactly d. A root at 1 is necessary by the sign at 0; each subsequent positive-sign interval must fit between consecutive integers; for even d the final root must be 13. Thus all 56 degree-eight vertices above are exhaustive. Lower degrees are included as a subset of the degree-eight feasible set.

## Cross-archive transfer

* [S132 quartic P0 LP / cut-cycle degree](https://github.com/eliottcassidy2000/each-problem/commit/79b0e3a55fb83e490047bade1716cd406b2387bd): count-alphabet dual vertices, rather than extrapolating from low moments.
* [S146 sharp binary reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/abe84e209ec4343208257d9d306adf9247b08d94): exact rational endpoints retain location when the scalar count loses it; here the primitive directly charges the endpoint jumps.
* [S149 relative residue lifts / joint Haar](https://github.com/eliottcassidy2000/each-problem/commit/81bfd28a593188b0baf2f9ea80176c3b8fcec4b8): one marked physical core and shared fast phase; bounded primitive replaces a qualitative large-height limit.
* Cauchy's [S241 cheapest inherited fan bank and marked chart gluing](https://github.com/eliottcassidy2000/each-problem/commit/ff083d4c2ffd9905aa6a364bcb2820673ea8912e) gives the analogous design question: retain one fixed cheap generator bank instead of selecting a new realization per case. Here both fixed stencils are individually enough, not merely a portfolio. The connection is a proof-carrier design mechanism, not an equation between fan sizes and runner counts.

Next challenge: two deleted runners, two independent high phases or a rationally locked common fast phase; the same total variation lift works on a single periodic fast chart, but selecting a universal polynomial over **all** two-fast phase correlations is a new problem. No unrestricted conjecture is settled.
