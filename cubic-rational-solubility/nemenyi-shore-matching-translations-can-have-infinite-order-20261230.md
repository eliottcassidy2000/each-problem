# Even matching maps can differ by infinite-order translation in the equal-root family

This is an exact obstruction to a possible strengthening of [quadratic Jacobian sign descent](https://github.com/eliottcassidy2000/each-problem/commit/3b0c467c04481d005106a37f1d40bfb810decc12). The two smooth shore curves share a Jacobian after the sign field, but translations between their matching isomorphisms need not be three-torsion. This holds even with the common Cayley coefficient root of the balanced height register.

## Read the translation from boundary marks

Use labels i,j in Z/3. On C_T denote by P_ij the intersection of y_j=0 and r_i=t+(Ty)_i=0. On C_Tt write Q_ab for the intersection of x_b=0 and s+(T^t x)_a=0. Assume distinct base marks on each coordinate line (guaranteed by the named rectangle contrasts). For a matching pi and a point P_ij with pi(i)!=j, the ratio alpha_i tends to zero, alpha_(pi^-1(j)) has a pole, and the remaining ratio is finite and nonzero. The projective target is therefore exactly
`Phi_pi(P_ij)=Q_(pi(i),pi^-1(j)).`
Indeed, at a projective normalized target, the pole forces x_(pi^-1(j))=0 and the zero forces (s+T^t x)_(pi(i))=0. Their intersection is unique.

For tau=(012), the maps Phi_tau and Phi_id have equal differential, so their difference on the target is a translation by a fixed Picard class. Evaluate at P_(0,2), unmatched for both. This gives the translation
`delta=Q_(1,1)-Q_(0,2).`
Thus the translation cocycle has a direct boundary read; it is not inferred from the finite order of the matching labels.

## A rational balanced-height counterexample

Take
```
T = [[57,33,-24],[12,15,39],[-3,18,51]],  k=-1458.
```
Every row and column sum is 66; all nine rectangle contrasts are nonzero. The mean s=22 and the six permutation factors q_pi=6s−sum_i t_i,pi(i) in even/odd order are respectively (9,63,126) and (18,36,144). Both triples sum to 198. Their products E=71442 and O=93312 satisfy sqrt(EO)=81648, so the **actual equal-root coefficient identity** is -E-O+2 sqrt(EO)=-1458. This is not an arbitrarily chosen plane coefficient.

The two ternary norm cubics are smooth: for the target at p=11 and p=13 the degree-four gradient Macaulay matrix has rank 15/15 (and the source is isomorphic by the transpose proof; a direct gradient check can also be made). Those reductions are good. The target has 16 points over F_11 and 20 over F_13. The translation delta has order 16 and 20 respectively. Rational torsion reduction is injective on prime-to-p torsion at good reduction; a hypothetical rational torsion delta would have incompatible 5-primary orders at the two primes. Hence delta has **infinite order over Q**. In particular the six matching isomorphisms cannot generally be organized into one three-torsion translation orbit merely from their common Cayley coefficient.

This is an exact rational balanced-height norm-plane example satisfying the equal-root scalar register; no claim that this particular matrix has been lifted to an actual fifteen-node parent with all contact guards.

## Small exact replay

The following checks the target smoothness and translation orders using integer residues and the chord operation only. It deliberately does not require a flex origin. If iota_P(Z) denotes the third point of line PZ (tangent when P=Z), then iota_P(iota_Q(Z)) translates by Q−P independently of origin.

```python
from itertools import product
import sympy as s
T=[[57,33,-24],[12,15,39],[-3,18,51]]
k=-1458
t,u,v=s.symbols('t u v')
x=(u,v,-u-v)
F=s.expand(s.prod(t+sum(T[j][i]*x[j] for j in range(3)) for i in range(3))-k*s.prod(x))
def mons(d):
    return [(i,j,d-i-j) for i in range(d+1) for j in range(d-i+1)]
for p,expected in ((11,16),(13,20)):
    def f(P):return int(F.subs(dict(zip((t,u,v),P))))%p
    def scale(a,c):return tuple(c*z%p for z in a)
    def add(a,b,c=1):return tuple((x+c*y)%p for x,y in zip(a,b))
    def norm(a):return scale(a,pow(next(z for z in a if z%p),-1,p))
    points=[(1,u,v) for u,v in product(range(p),repeat=2)]+[(0,1,v) for v in range(p)]+[(0,0,1)]
    on=[P for P in points if f(P)==0]
    rows=[]
    for var in (t,u,v):
        for m in mons(2):
            poly=s.Poly(s.diff(F,var)*s.prod(z**i for z,i in zip((t,u,v),m)),t,u,v)
            rows.append([int(poly.coeff_monomial(m))%p for m in mons(4)])
    r=0
    for j in range(15):
        q=next((i for i in range(r,len(rows)) if rows[i][j]),None)
        if q is None:continue
        rows[r],rows[q]=rows[q],rows[r]
        rows[r]=[a*pow(rows[r][j],-1,p)%p for a in rows[r]]
        for i in range(r+1,len(rows)):
            c=rows[i][j];rows[i]=[(a-c*b)%p for a,b in zip(rows[i],rows[r])]
        r+=1
    assert r==15
    half=pow(2,-1,p)
    def third(P,Q):
        if P!=Q:
            fp,fm=f(add(P,Q)),f(add(P,Q,-1))
            A=(fp-fm)*half%p; B=(fp+fm)*half%p
            return norm(add(scale(P,B),scale(Q,A),-1))
        R=next(R for R in points if R!=P and (f(add(P,R))-f(add(P,R,-1))-2*f(R))%p==0)
        B=(f(add(P,R))-f(R))%p; C=f(R)
        return norm(add(scale(P,C),scale(R,B),-1))
    def mark(i,j):
        x=[0,0,0]; x[(j+1)%3]=1; x[(j+2)%3]=-1
        return norm(tuple(z%p for z in (-sum(T[l][i]*x[l] for l in range(3)),x[0],x[1])))
    P,Q=mark(0,2),mark(1,1)
    O=Z=on[0]
    for order in range(1,len(on)+1):
        Z=third(P,third(Q,Z))
        if Z==O:break
    assert (len(on),order)==(expected,expected)
```

Historical crosswalk: [marked displacement bit](https://github.com/eliottcassidy2000/math/commit/a80efe60eb3c993e7a24a4815e2d81dcd915c702) separates the actual displacement from the sheet label; [translation-coprime characteristic polynomial orbit](https://github.com/eliottcassidy2000/math/commit/c2f8c70e4e9685a90a8fe6e29059f94038463c47) keeps actual marked orbit data distinct; [separate Lucas/Mersenne return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) illustrates why one finite clock does not specify every lift. The precise lesson here: a three-element matching-parity set does not make its pairwise translation differences order three. The actual torsor descent still needs an arithmetic argument.
