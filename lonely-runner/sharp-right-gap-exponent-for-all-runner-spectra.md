# The optimal right-gap power for physical runner spectra in every dimension

Let $M(v)=\max_{t\in\mathbb R/\mathbb Z}\min_i\|v_it\|$ for $k$ distinct positive integer speeds, where $\|\cdot\|$ is distance to the nearest integer. Write $S_k$ for the set of these maxima.

**Theorem.** For each fixed $k\ge2$ the least exponent $D$ admitting $c_k>0$ such that
$$y-x\ge c_k Q^{-D}\qquad (x=p/Q\text{ reduced},\ y\in S_k,\ x<y)$$
is exactly
$$\boxed{D=2^{k-1}.}$$
The exponent is unchanged if **both** endpoints must belong to $S_k$. In particular the exponent is 8 for four runners and 4096 for thirteen. The sharp examples accumulate at $1/2$, not near the conjectural lower edge. This is not an LRC proof.

The lower estimate in §3 is the short-relation argument with the relative rounding refinement. Compare the [powered-kernel estimate](https://github.com/eliottcassidy2000/each-problem/commit/027c132fa88ddc147ba84103e68abb1a3f0c4e92). The sharp construction in §§1–2 changes the entire geometry rather than appending to the [three-speed example](https://github.com/eliottcassidy2000/each-problem/commit/e6346a2f2501e63238397d7dbdf2971420e5018a) or iterating the [unit-slope tower](https://github.com/eliottcassidy2000/each-problem/commit/015e20eb112400596dbf34f72d3b14e25112bc82).

## 1. A system of nested relations with no choice of lifts left

Take arbitrarily large odd multiples $Q$ of 9. Set $m=(Q-1)/2$, $x=m/Q$, $c=Q/3$. The lower value belongs to $S_k$: use $1,2m$ and pad with speeds $1+jQ$, $1\le j\le k-2$. At $t=x$ all clear $x$; for $x<t\le1/2$, $2mt$ lies strictly above $m-x$ and at most $m$.

For $k=2$ the upper value $(m+1)/(2m+3)$ realized by $1,2m+2$ suffices. Assume $k\ge3$. Start with a positive integer row $u^{(k)}$ of sum $Q+2$, first coefficient 1 and the others comparable to $Q$ for fixed $k$. Require the last coefficient to equal 2 mod 3 and those in positions $3,\ldots,k-1$ to vanish mod 3. Explicitly take
$$T=3\lfloor Q/(3(k-1))\rfloor,\qquad
u^{(k)}=(1,Q-1-(k-2)T,\underbrace{T,\ldots,T}_{k-3},T+2).$$

For $r=k,k-1,\ldots,3$ compute
$$h_r=u^{(r)}_r,\qquad D_r=1+c h_r,\qquad
u^{(r-1)}_i=D_r u^{(r)}_i+h_r[i=r-1]\quad(1\le i<r).$$
Since $D_r\equiv1\bmod3$, the last coefficient 2 mod 3 propagates, so $h_r\equiv2\bmod3$ throughout. Form the **signed** speed row
$$v_k=1,\quad v_{r-1}=D_r v_r\quad(k\ge r\ge3),\quad v_1=-\sum_{i=2}^k u_i^{(k)} v_i.$$
Take absolute values for actual runners. They are distinct, since $|v_1|>v_2>v_3>\cdots>v_k=1$ for sufficiently large $Q$, and sign never changes distance. The signed phases $\alpha_i=\{v_i t\}$ satisfy
$$u^{(k)}\cdot\alpha\in\mathbb Z,\qquad
\alpha_{r-1}-D_r\alpha_r\in\mathbb Z.$$
Conversely these congruences suffice: take $t=\alpha_k$, recover phases down to index 2, then use the coefficient 1 at index 1. This rules out a hidden simultaneous-lift condition.

## 2. The exact height and the repeated squaring

Suppose all speeds clear $x$. Write $\alpha_i=x+d_i$, $0\le d_i\le1/Q$. The first integer lies between $m+1-1/Q$ and $m+2+1/Q$, so after reflecting time if necessary it is $m+1$. Hence
$$u^{(k)}\cdot d=1/Q.$$

Inductively assume $\sum_{i\le r}u^{(r)}_i d_i=1/Q$. Then $d_r\le1/(Qh_r)$. The neighboring congruence gives
$$d_{r-1}-D_rd_r\equiv (D_r-1)x=mh_r/3\equiv-1/3\bmod1,$$
since $m\equiv1\bmod3$. But the left side belongs to $[-1/3-1/(Qh_r),1/Q]$. The **only** possible lift is $-1/3$. Multiplying the current sum by $D_r$ and substituting gives the next sum exactly:
$$\sum_{i<r}u^{(r-1)}_i d_i=D_r/Q-h_r/3=1/Q.$$

Put $S=u^{(2)}_1+u^{(2)}_2$. At least one of $d_1,d_2$ is at most $\delta=1/(QS)$, so clearance is at most $x+\delta$. For equality take
$$d_1=d_2=\delta,\qquad d_r=(d_{r-1}+1/3)/D_r\quad(3\le r\le k).$$
All the sum equations hold in reverse. All entries are positive, and $\delta\le1/(Qh_r)$ because the next row already contains a coefficient at least $h_r$ and row sums increase on further elimination. Thus induction gives $d_r\ge\delta$. For the opposite endpoint, $d_r\le(1/Q+1/3)/(1+Q/3)\le1/Q$ using $h_r\ge1$; more precisely
$$d_r\le1/(Qh_r)\le1/(2Q)\quad(r\ge3)$$
by the restored sum and $h_r\ge2$. The same half-width bound holds for $\delta$. Therefore these phases indeed give clearance $x+\delta$, and the congruence converse realizes them at one actual time.

Every current coefficient other than the first has order $Q^{e_r}$, with $e_k=1$, $e_{r-1}=2e_r+1$ by the recurrence. The first stays no larger than the second. Thus $S\asymp_k Q^{2^{k-1}-1}$ and
$$M(|v|)-x=\frac1{QS}\asymp_k Q^{-2^{k-1}}.$$
In fact $S=|v_1|+v_2$: substituting the speed relations in the signed dot product gives $u^{(2)}_1 v_1+u^{(2)}_2v_2=0$ and $u^{(2)}_1=\prod D_r=v_2$. Also $S\equiv2\bmod Q$ since each row sum $s$ updates to $s+c h_r(s-h_r)$ and $s-h_r\equiv0\bmod3$. Thus $mS+1$ is divisible by $Q$ and the two physical values are Farey neighbors.

## 3. Universal lower estimate, without logarithms

Let $H$ be the speed circle and $L=\{a\in\mathbb Z^k:a\cdot v=0\}$ its saturated relation lattice, of rank $k-1$. Choose a basis $b_1,\ldots,b_{k-1}$ by taking a shortest nonzero vector in each successive orthogonal projection of $L$, lifting it and subtracting earlier basis vectors to put its Gram–Schmidt coefficients in $[-1/2,1/2]$. These projected groups are lattices: the previous span is rational, and the projections have rational matrices with a common denominator. A shortest vector is primitive there and extends to a basis, so induction gives a basis of $L$.

Write $g_j$ for the Gram–Schmidt lengths. In the preceding projection the next vector has an extra component of size at most $g_j/2$, so $g_{j+1}\ge(\sqrt3/2)g_j$. Size reduction gives $|b_j|_2\ll_k g_j$. Let $K_i$ satisfy the first $i$ integer phase equations, with $K_0$ the whole torus and $K_{k-1}=H$ (complete the saturated basis to a unimodular one). Set $M_i$ equal to maximum clearance there. Round equations $i+1,\ldots,k-1$ at a maximizing point, each by motion along that Gram–Schmidt direction of length at most $1/(2g_j)$ without disturbing previous equations. Lipschitz continuity gives
$$0\le M_i-y\le\sum_{j>i}(2g_j)^{-1}\ll_k 1/g_{i+1}\quad(i<k-1).$$

Put $B_i=\prod_{j\le i}|b_j|_2$, $B_0=1$. In the unit cube, fix the integers taken by the first $i$ equations at an optimizer. Maximize $t$ subject to these equations and $t\le\alpha_j\le1-t$, $t\ge0$. A vertex and the determinant row bound give $\operatorname{den}(M_i)\le C_k B_i$. Thus $M_i-x\ge1/(C_k Q B_i)$. Either $y-x$ is at least half this, or the rounding bound forces $g_{i+1}\ll_k Q B_i$ and $B_{i+1}\ll_k Q B_i^2$. Since $B_i\ll_k Q^{2^i-1}$ along the continuing steps and the final space is $H$, this proves the lower bound.

## 4. Replay and scope

At $k=4,Q=9$ the row is $(5173,2560,16,1)$, attaining $3437/7733$ at $3599/7733$, exactly $1/(9\cdot7733)$ above $4/9$. For $k=13,Q=261$ the active denominator has 22,321 binary digits. The following checks 121 parameter pairs by exact phases, plus three direct full tent scans. The small family requires positive initial entries, in particular $T>0$ if middle entries are present.

```python
from fractions import Fraction as F
def make(k,Q):
 m=(Q-1)//2
 x=F(m,Q)
 c=Q//3
 t=3*(Q//(3*(k-1)))
 u=[1,Q+1-(k-2)*t-2]+[t]*(k-3)+[t+2]
 assert min(u)>0 and sum(u)==Q+2
 v=[1]; rows=[u];D=[]
 while len(u)>2:
  h=u[-1];assert h%3==2
  d=1+c*h
  v=[d*v[0]]+v
  u=[j*d for j in u[:-1]]
  u[-1]+=h
  rows.append(u);D.append(d)
 v=[sum(a*b for a,b in zip(rows[0][1:],v))]+v
 assert v[0]+v[1]==sum(u)
 delta=F(1,Q*sum(u));g=[delta,delta]
 for d in D[::-1]:g.append((g[-1]+F(1,3))/d)
 t=x+g[-1]
 assert all(min(a*t%1,1-a*t%1)==x+b for a,b in zip(v,g)) and min(g)==delta
 return v,t,x+delta
for k in range(3,14):
 for j in range(1,12):
  Q=9*(2*(k+j)+1)
  v,t,y=make(k,Q)
  if k==13 and j==1: print(Q,(v[0]+v[1]).bit_length())
for k,Q in [(3,9),(3,27),(4,9),(4,27),(5,27)]:
 v,t,y=make(k,Q);print(v,t,y)
 if v[0]<150000:
  for h,i in enumerate(v):
   for j in v[h:]:
    d=i+j
    for r in range(d//2+1):
     assert min(min(a*r%d,d-a*r%d) for a in v)*y.denominator<=y.numerator*d
```

The result is global on the spectrum. It gives no sharpness statement on a subinterval bounded away from one half, nor does it force a lower bound on the least clearance.
