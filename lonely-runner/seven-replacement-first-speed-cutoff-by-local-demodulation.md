# Seven replacements: a uniform first-speed cutoff by local demodulation

Let $A$ be **any six** distinct members of $\{1,\ldots,13\}$ and let $V$ be seven distinct integers greater than 13. Put $M=\max_{t\in[0,1]}\min_{v\in A\cup V}\|vt\|$ (distance to the nearest integer). Then
$$
\boxed{M\le 2/25\quad\Longrightarrow\quad \min V<40000.}
$$
This computer-assisted lemma requires neither covering conditions nor a bound on the speed ratios. In particular no ray on which **all seven** new speeds tend to infinity can stay in the low bank. The [six-replacement proof](https://github.com/eliottcassidy2000/each-problem/commit/83790ebfbcb30546d6efd110f920105f3edc7a6c) can now start its positive-denominator recursion after freezing a smallest speed. Empty intermediate windows must still be kept as whole families; the theorem is not a completed seven-replacement census.

The [critical-duty argument](https://github.com/eliottcassidy2000/each-problem/commit/61e1ce3a946dc7f832014bce3957f742ffcf34ca) uses the first residual frequency when duty sums to one. Here the sum is **1.12**. Instead of approximating all pair relations, isolate only the first frequency on a short physical interval. A separate, much shorter interval prevents any nearby clocks from having the wrong offset.

## Kernel bounds

Write $e(x)=\exp(2\pi i x)$ and $K_b$ for the distribution of the sum of four independent uniforms on $[-b/2,b/2]$. It is supported in $[-2b,2b]$ with multiplier $s(bx)^4$, $s(x)=\sin(\pi x)/(\pi x)$, $s(0)=1$. Use a translate at any indicated center. For $|x|\ge1$ we have $|s(x)|\le1/4$ by $|\sin\pi x|\le\pi(|x|-1)$ up to $4/3$ and $|\sin|\le1$ thereafter.

For an arbitrary arc of length $p\le .185$, observed at frequency $w$ with $wb\ge1$, its probability under this kernel differs from $p$ by less than
$$2(.185)\left(1/256+(1/16+1/24)/81\right)<.002.$$
Indeed bound its Fourier coefficients by $p$, the first multiplier by $1/256$, and sum $n^{-4}$ for $n\ge2$ by the first term and the integral from 2. This also works at real frequencies and arbitrary phases. All smoothed sums are absolutely convergent (or initially use Fejér means; endpoints have measure zero).

Suppose for contradiction that $u=\min V\ge40000$ and $M\le2/25$. On every open interval clearing $A$ strictly, the sum $F$ of the seven closed bad-arc indicators at speeds in $V$ is at least one. Each arc has length $\beta=4/25$.

## The small window forces an offset clique

Let $B$ be the open components clearing $A$ in $(0,1/2)$. Trim $H=1/20000$ at both ends, discarding intervals of length at most $2H$, to obtain closed intervals $C$. Every core has a trimmed interval longer than $1/55$ (replay below).

Consider a pair of speeds with difference $d\le500$. At any center $t$ in $C$ the kernel with $b=1/40000$ stays in the original good interval, up to null endpoints. Put $\delta=\|dt\|$. At displacement $z$ the two phases have real lifts differing by at most $\delta+dH$, after subtracting a fixed integer from one phase. Their midpoint has frequency the average of the two speeds. Thus either bad event forces that midpoint into **one** arc of length $\beta+\delta+dH$ (the midpoint carries a fixed phase shift). If $\delta+dH\le.025$, the union of all seven has probability at most
$$.185+5(.16)+6(.002)=.997<1,$$
a contradiction. For $55\le d\le500$, choose $t$ in the longest trimmed interval with $dt$ integral. For $1\le d\le54$, any $\delta<1/50$ would suffice. Consequently all differences $\le500$ must lie in
$$D=\{1\le d\le54:\ \|dt\|\ge1/50\ \text{throughout }C\}.$$
The replay gives $\max D\le30$. In particular $P=\{v-u:v\in V,\ v-u\le500\}$ contains zero and all its positive differences belong to $D$.

## The larger window detects the first harmonic

For every such $P$ of size at most seven there is a center $t$ in a component of $B$ with clearance from its endpoints at least $1/300$ and
$$\left|\sum_{d\in P} e(dt)\right|\ge1.$$
For the singleton this is immediate. For the rest the exact replay below tests three centers per sufficiently long interval using rational lower bounds for the squared modulus.

Now use $b=1/600$ at that center and denote expectation over the resulting time $T$ by $E$. The weakest carrier is $u$. Since $F-1\ge0$ almost surely,
$$|E[(F(T)-1)e(-uT)]|\le E[F(T)-1]\le .12+10^{-5}.$$
On the left, up to absolute error $10^{-5}$ the complex quantity inside the modulus is
$$\frac{\sin(\pi\beta)}{\pi}\sum_{v\in V}e((v-u)t)s((v-u)/600)^4.$$
For both error assertions $ub>60$. In the demodulated sum the retained index is $n=1$ on each speed. For $n\ge2$, $|nv-u|\ge(n-1)u$, and for $n\le-1$ it is at least $|n|u$. The constant terms, including the subtracted 1, and these tails cost at most $(1+7\beta+14\beta\sum_{j\ge1}j^{-4})/(60\pi)^4<10^{-5}$. The mean bound uses the same estimate without demodulation.

For $d\le30$, $1-s(d/600)^4\le(2/3)\pi^2(30/600)^2<1/60$. For $d>500$, $|s(d/600)|\le1/4$ (on $[5/6,1]$ use $(1-x)/x\le1/5$). At most six terms differ from the unweighted clique sum, each by at most $1/60$. Thus the displayed main term has modulus at least $.9\sin(\pi\beta)/\pi>.135$ by $\sin x\ge x-x^3/6$. Contradiction.

## Exact replay (Python 3, assertions enabled)

The clique search always appends a larger offset, keeping only compatible successors. The cosine lower bound uses $2\pi<44/7$, monotonicity on $[0,3.14]$, and the alternating series through degree ten, rounded down in millionths. Beyond that cutoff use $-1$. All tests are rational.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from functools import lru_cache

def windows(A):
 B=[(F(0),F(1,2))]
 for v in A:
  D=[]
  for l,r in B:
   for i in range(int(l*v),int(r*v)+1):
    a,b=max(l,F(25*i+2,25*v)),min(r,F(25*i+23,25*v))
    if a<b:D.append((a,b))
  B=D
 return B

@lru_cache(None)
def co(x):
 x=min(x,1-x)
 if F(44,7)*x>=F(314,100):return -1000000
 v=(F(44,7)*x)**2
 return (1-v/2+v**2/24-v**3/720+v**4/40320-v**5/3628800)*1000000//1

def visit(P,E):
 n[len(P)]+=1
 if len(P)>1:
  ds=[y-x for x,y in combinations(P,2)]
  assert any((len(P)-1)*1000000+2*sum(R[d] for d in ds)>0 for R in rows),(A,P)
 if len(P)<7:
  for i,x in enumerate(E):
   visit(P+[x],[y for y in E[i+1:] if y-x in D])

n=Counter()
for A in combinations(range(1,14),6):
 B=windows(A)
 H=F(1,20000)
 C=[(l+H,r-H) for l,r in B if r-l>2*H]
 assert max(r-l for l,r in C)>F(1,55)
 D={d for d in range(1,55) if all(d*l-int(d*l)>=F(1,50) and d*r-int(d*l)<=F(49,50) for l,r in C)}
 assert max(D)<=30
 h=F(1,300)
 rows=[{d:co((t*d)%1) for d in D} for l,r in B if r-l>2*h for t in [l+h,(l+r)/2,r-h]]
 visit([0],sorted(D))
print(n)
```

Counts by clique size 1 through 7: 1716, 14626, 41412, 56117, 45535, 25182, 10207. Total 194795, including all 1716 retained cores. No insertion trials up to the new cutoff are claimed.
