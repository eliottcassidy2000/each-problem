# Raw stopping-time lower floor via finite inverse pressure

Source: [S64 fast-set floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_three_pillars_mazur_external_20261027.md), which proves an elementary almost-all floor 3.307 ln n in its own note. The following is an independent strengthened bound by the present explicit inverse-count method, not a literature-optimality claim. Use raw Collatz C(n)=n/2 for even n, 3n+1 for odd n. Let tau(n) be its first hitting time of 1 (infinite if absent).

**Theorem.** For every fixed C<1/ln(1000/791)=4.26516..., # {1<=n<=X: tau(n)<=C ln n}=O(X^(C ln(1000/791))). In particular the fast set has natural density zero. The same inverse count applies to hitting any fixed positive target. No assumption about Mazur's density results or eventual convergence.

Proof. Shortcut inverse from y first takes g inverse doublings then an inverse odd y'=(2^(g+1)y−1)/3. This costs g+2 RAW steps (the odd shortcut combines odd update and mandatory even). All nonfinal inverse odds must land in units mod3, since an endpoint divisible by3 cannot ever reach another inverse odd by doublings. Let x=791/1000. On unit states modulo D=3^9 choose a positive weight w. For each lift y mod 3D, weighted row sum K_x w(y)=sum_{g>=0, y' integral unit} x^g w(y' mod D). The exact finite certificate below constructs w with K_x w(y)<=lambda w(y mod D), lambda=1596273/1000000. Then x² lambda<1 by rational arithmetic. All lifts, not their average, are constrained. The terminal odd (if it lands in a multiple of3) and final doublings contribute bounded geometric factors, as does an all-even path. Since w is bounded above and below on its finite unit set, the total sum over arbitrary inverse words of x^(raw length) from a fixed positive endpoint is finite, by the geometric block bound (x² lambda)^j. Positive/legal extra restrictions can only remove words. Hence number of inverse words of raw length <=t, and therefore of their distinct positive sources, is O(x^(-t)). Take t=C ln X. This counts literal raw words and includes cycles as overcount, rather than extrapolating a finite seed simulation.

Exact replay: 2 generates the units modulo 3D, period 2D. For y_i=2^i mod 3D let a_i=w[((2y_i−1) mod 3D)/3] when numerator divisible by3 but not9, otherwise zero. Row sums are C_i=a_i+x C_(i+1) cyclically. Since all rows <=max(w)/(1−x), a two-lap backward sweep from the ceiling of this bound with outward integer rounding bounds every row; normalize only between passes. The final unnormalized pass is the certificate.
```python
from fractions import Fraction as F
A,B=791,1000
D=3**9; m=3*D; L=2*D; S=10**8
y=1; rows=[]
for _ in range(L):
    d=(2*y-1)%m
    rows.append((y%D,d//3 if d%3==0 and d%9!=0 else -1))
    y=2*y%m
assert y==1
w=[S if j%3 else 0 for j in range(D)]
def apply(w):
    v=[0]*D
    z=(B*max(w)+B-A-1)//(B-A)
    for i in range(2*L-1,-1,-1):
        s,t=rows[i%L]
        z=(w[t] if t>=0 else 0)+(A*z+B-1)//B
        if i<L and z>v[s]: v[s]=z
    return v
for _ in range(95):
    v=apply(w); mx=max(v)
    w=[max(1,S*v[i]//mx) if i%3 else 0 for i in range(D)]
v=apply(w)
assert all(1000000*v[i]<=1596273*w[i] for i in range(1,D) if i%3)
assert F(A*A,B*B)*F(1596273,1000000)<1
```
The maximum certified ratio is 14999761/9396741 <1.596273. The logical step is strict subcritical *raw* weight, rather than shortcut endpoint pressure near 4/3. The new lower floor is a counting result, not any individual orbit's behavior.


For a general even raw target, the reverse path may begin with one direct inverse odd without a preceding inverse doubling. There is at most one such initial choice in addition to the ordinary blocks, and it lands at an odd integer. This modifies only the target-dependent constant. At target 1 the extra case does not occur.
