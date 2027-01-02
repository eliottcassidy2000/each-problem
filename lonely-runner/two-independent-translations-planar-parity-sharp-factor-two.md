# Two independent translations: an odd-relation bound with a sharp factor of two

Write $\epsilon=1/2-\max_t\min_i\|v_i t\|_{\mathbb R/\mathbb Z}$. Let $R$ be the shortest $\ell^1$ length of an **integer** relation on the speeds with odd coefficient sum, or infinity if absent. Then $2R\epsilon\ge1$ for finite $R$: multiply the lifted errors at the half-integers by the coefficients and add.

For $v=(P+A)\cup(Q+B)$, with fixed finite nonnegative integer patterns each containing zero, at least one of positive diameter, and arbitrary positive integers $P,Q$, we prove:

* $\epsilon\to0$ iff $R\to\infty$. Along this limit with $R$ finite,
  $$1\le 2R\epsilon\le 2+O_{A,B}(1/R).$$
* There is an **exact planar minimum** for all sufficiently small deficits, even if the translations have no common affine parametrization. After one shortest lattice vector, at most two additional evaluations suffice for the value.
* In particular if $P\to\infty$ and $Q/P\to\alpha$ irrational, the deficit tends to zero. For $Q=\alpha P+O(1)$ with badly approximable $\alpha>0$ and both patterns $\{0,1\}$, it is $\Theta(P^{-1/2})$.
* For both patterns $\{0,1\}$ the upper bound $2R\epsilon\le2$ holds at **every** height. The factor two is best possible even along half-accumulating families.

Compare the [single-shift ladder](https://github.com/eliottcassidy2000/each-problem/commit/d5005620f660459d9d403e1d1d2c489516c69c8f) and [two individual clock intervals](https://github.com/eliottcassidy2000/each-problem/commit/2605d3be68c71018448a320b32196a5e3d29e772). The point here is to keep a moving lattice, not a fixed finite bank of affine rates. No unrestricted lonely runner claim.

## A planar parity lemma

In a normed real plane with full lattice $L$ and nonzero class $c\bmod 2L$ in $L$, set
$$d=\min_{v\in c+2L}N(v),\qquad \lambda=\min_{\phi\in L^*,\ \phi(c)\ {\rm odd}}N^*(\phi).$$
Then $1\le d\lambda\le2$. The lower bound is evaluation. Take a shortest nonzero vector $a$, necessarily primitive, extend to a basis $(a,b)$ and put $s=N(a)$ and $h=\min_x N(b+xa)$. Nearest-integer rounding gives $s\le h+s/2$, so $h\ge s/2$. The functional $\psi$ reading the $b$ coefficient has norm $1/h$.

If $c=a\bmod 2L$, then $d=s$. Take a supporting functional with value 1 at $a$ and norm $1/s$, and round its value on $b$ to an integer by adding at most half a unit of $\psi$. The resulting dual norm is at most $1/s+1/(2h)\le2/s$.

Otherwise $\psi(c)$ is odd. Write $b+x_*a$ for a real minimizer. The nearest integer of the prescribed parity to $x_*$ is at distance at most one, giving a point of cost $\le h+s$. If $h<s$, the nearest unrestricted integer is at distance at least $1-h/s$ by shortestness of $a$. Hence even the farther of the two nearest opposite-parity roundings is at distance $\le h/s$. In either case $d\le2h$, proving the lemma. Any vector with absolute $b$ coefficient at least three costs $\ge3h$. Up to sign it therefore suffices to test $b+ka$ at the two prescribed-parity integers bracketing $x_*$ by convexity.

**Immediate other setting.** For an integer row bank whose real column span $W\subset\mathbb R^m$ has codimension two, optimize half-clearance on its whole torus. In $\mathbb R^m/W$ take the quotient sup norm, projected integer lattice and projected all-ones vector. The subspace is rational, so this is a plane lattice, its dual is the integer relation lattice with the ordinary $\ell^1$ norm, and $d=2\epsilon$. Thus every such torus with finite $R$ satisfies $1\le2R\epsilon\le2$ exactly, including four rows of rank two. Zero class means exact half-clearance.

## Physical lift for two clusters

Write $g=\gcd(A\cup B)>0$, $D=\max(A\cup B)$. Let $C$ be the sum of absolute coefficients in any Bézout expression for $g$ from the offsets. Assign $x_i=p$ throughout the first cluster and $x_i=q$ throughout the second. Use
$$L=\mathbb Z^2+\mathbb Z(P,Q)/g,\quad c=(1,1),\qquad
N(p,q)=\min_z\max_i|v_i z-x_i|
=\max_{i,j}\frac{|v_j x_i-v_i x_j|}{v_i+v_j}.$$
The formula follows by intersecting the intervals in $z$. Only the two endpoints per cluster matter, by convexity. This is a norm since some cluster has distinct speeds.

Always $2\epsilon\le d$: a vector in $c+2L$ has the form $(\text{odd},\text{odd})-2j(P,Q)/g$, and its minimizing $z$ gives time $j/g+z/2$. Conversely, at an optimal time, within-cluster differences give $\|gt\|\le 2C\epsilon$. Write $t=j/g+\delta$ with $|\delta|\le2C\epsilon/g$. If
$$2\epsilon(1+CD/g)<1,$$
the nearest half-integers within each cluster differ from that of the anchor by exactly the integer offset times $j/g$: after subtracting it the integer discrepancy is at most $2\epsilon+D|\delta|<1$. Taking $z=2\delta$ now gives $d=2\epsilon$.

The dual lattice has coordinates $(h,k)\in\mathbb Z^2$ with $g\mid Ph+Qk$. Its dual norm is the minimum real $\ell^1$ cost of coefficients with cluster sums $h,k$ and zero dot product against $v$. Indeed extend the functional on the cluster-constant plane modulo the speed line to the ambient quotient without increasing norm, or use finite linear programming duality. Thus $\lambda\le R$. Conversely round each non-anchor coefficient to an integer and enforce the two integral sums at the anchors. This costs $O_{A,B}(1)$ and the error in the dot product is a multiple of $g$ bounded solely by the offsets: both large translations cancel exactly. Correct with the fixed Bézout expression, compensating again at the anchors. Thus $R\le\lambda+O_{A,B}(1)$. If $c\in2L$ the half-phase is exact and no odd relation exists, and if not, dual parity and rounding supply an odd relation. These facts and the planar lemma give the claims about $R$. For irrational limiting ratio a bounded relation would give, along a subsequence, fixed integer cluster sums with $h+\alpha k=0$ and $h+k$ odd, impossible.

## Unit pairs and the sharp family

Let $A=B=\{0,1\}$, $H=2P+1,J=2Q+1$. Here $L=\mathbb Z^2$ and
$$d=\min_{p,q\ {\rm odd}}\frac{|p+q|+|Jp-Hq|}{H+J},\qquad
R=\lambda=\min_{h+k\ {\rm odd}}\max(|h|+|k|,|Hh+Jk|)$$
with integral $h,k$. For the first formula minimize $|z|/2+\max(|Hz/2-p|,|Jz/2-q|)$ at $z=2(p+q)/(H+J)$: on either side the maximum increases by at least $\min(H,J)|\Delta z|/2$. For the second, within-pair coefficient differences must sum to $-Hh-Jk$ with respective parities $h,k$. Each difference can range from minus the absolute sum to plus the absolute sum in steps of two at no extra cost. Outside their combined range the excess costs exactly its magnitude. This also realizes the real minimum. Hence $2R\epsilon\le2$ at all heights by the one-way lift.

If $Q=\alpha P+O(1)$ for badly approximable positive $\alpha$, the dual cost is $\gg\sqrt P$: for $k\ne0$ use $|Hh+Jk|\ge cH/|k|-O(|k|)$ and split at a small constant times $\sqrt P$. The $k=0$ case is immediate. Conversely take consecutive continued-fraction convergents to $\alpha$ on the scale $\sqrt P$. Bounded partial quotients give denominators comparable to $\sqrt P$ and errors $|h+\alpha k|=O(P^{-1/2})$. Their determinant is a unit, so at least one has odd sum. This gives $R=O(\sqrt P)$.

For even $m\ge4$ put $r=3m-1,\ P=mr/2,\ Q=2P+3m/2$. Now $H=mr+1,J=2H+r$. We have $R=r$: use $(-2,1)$, and if $u=h+2k>0$ then $|Hu+rk|<r$ forces $k\le-mu$ and therefore $|h|+|k|\ge 3m+1$. Reflect for $u<0$, while $u=0$ requires odd $k$.

Put $w=q-2p,\ l=p-mw$, independently odd. The primal numerator is
$$|(3m+1)w+3l|+|rl-w|\ge 3m|w|+(r-3)|l|.$$
For either absolute coordinate at least three this exceeds $2r$. Of the four remaining choices $(w,l)=(1,-1)$ and its negative give $2r$, the others $2r+4$. Thus $d=2r/(H+J)<1/2$, so localization applies ($C=D=g=1$). In particular
$$\epsilon=\frac{3m-1}{9m^2+2},\qquad 2R\epsilon=\frac{2(3m-1)^2}{9m^2+2}\longrightarrow 2.$$
The same fixed patterns attain the other endpoint in the limit: take $Q=P+2$. Four consecutive speeds give $\epsilon=3/[2(2P+3)]$ for large $P$ by the single-shift law. In the dual take $h+k=1$ and $k$ nearest $-P/3$, giving $R\le 2P/3+O(1)$. The opposite bound follows from $2R\epsilon\ge1$.

## Replay

Exact physical pair-sum scans for 2300 pairs and the first 20 sharp examples. Peaks lie on a pair-sum grid since the lower envelope at a positive maximum has opposite active slopes, including the cusp of a single tent if all speeds reach half together.

```python
from fractions import Fraction as F
from itertools import combinations
def check(P,Q):
    V=[P,P+1,Q,Q+1]
    best=F(1)
    for a,b in combinations(V,2):
        d=a+b
        for k in range(d//2+1):
            r=max(abs(2*(v*k%d)-d) for v in V)
            if r*best.denominator < d*best.numerator: best=F(r,d)
    H,J=2*P+1,2*Q+1
    # p=q=1 gives (2+J-H)/(H+J). Bound |p| by inverting the two forms.
    B=(2+J-H)*(1+H)//(H+J)+1
    # For p positive the minimum over q is next to Jp/H, since H>1.
    L=min(abs(p+q)+abs(J*p-H*q) for p in range(1,B+1,2)
          for q in (2*((J*p-H)//(2*H))+i for i in [1,3]))
    # For fixed k, nearest allowed h in either direction of -Jk/H.
    R=min(max(abs(h)+k,abs(H*h+J*k)) for k in range(H+1)
          for h in (2*((-J*k-H*(1-k))//(2*H))+1-k+i for i in [0,2]))
    assert 1<=R*best<=2
    assert best==F(L,H+J) or best>=F(1,2)
    return L,R
print(sum(1 for P in range(1,41) for Q in range(P+2,80) if check(P,Q)))
for m in range(4,44,2):
    P=m*(3*m-1)//2
    assert check(P,2*P+3*m//2)==(6*m-2,3*m-1)
print('sharp',20)
```
