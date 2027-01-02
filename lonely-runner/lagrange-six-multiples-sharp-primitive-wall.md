# Six multiples of seven: a sharp primitive-wall test

For thirteen distinct positive integer speeds suppose exactly six are multiples of seven. Write these as $7a_i$, let $A=\max a_i$, and let $V$ be the largest of the seven other speeds. Then
$$
11V>36A\quad\Longrightarrow\quad
\exists t\ \forall v:\ \|vt\|>1/14.
$$
In the original units this is $77V>36\max_i(7a_i)$. There is no same-residue or small-gap requirement on the seven outsiders. The constant is optimal for the **primitive-wall sublemma** below, not necessarily for this runner theorem. This is a computer-assisted sufficient condition, not the full conjecture.

## One change ruins a permutation

Use the [seven-shift mechanism](https://github.com/eliottcassidy2000/each-problem/commit/74d7f561df0f30d8140a9cb2258af1ea2e59b32e) with $t=(u+j)/7$, $j$ modulo seven. The core asks for $\|a_i u\|>1/14$. Off the half-integer walls each outsider $v$ forbids exactly the one $j$ with
$$v j\equiv-\lfloor vu+1/2\rfloor\pmod7.$$
If neither side of a wall succeeds while the core stays strict, both lists of forbidden labels must be permutations. This is impossible if just **one** label changes.

At $u=h/(2V)$ with $(h,2V)=1$, precisely the outsiders that are odd multiples of $V$ change. There is just one. The label changes by a nonzero residue, and a sufficiently small displacement to one side therefore works whenever the core is strict there. In fact the argument works for each outsider maximal in the odd-multiple order.

More generally at a primitive wall of denominator $2v$, the changing labels are a common translate of $\{(2w)^{-1}\}$ on one side and of $\{-(2w)^{-1}\}$ on the other, for $w$ the odd multiples of $v$ present. Indeed their common center is $-h/(2v)$ in the field of seven elements. Both full lists can be permutations only if these changing residues are distinct and stable under negation. This is stronger than testing zero sum.

## A sharp unit-grid sublemma

If $7\nmid D$ and $0<a_i/D<11/72$ for six positive integers $a_i$, there is a unit $h$ modulo $D$ with $\|h a_i/D\|>1/14$ for all six. Take $D=2V$ to conclude the theorem.

At equality $D=72$, $a_i=1,3,4,7,10,11$ block every unit. For the twelve units up to sign
$$1,5,7,11,13,17,19,23,25,29,31,35$$
respective blockers are $1,1,10,7,11,4,4,3,3,10,7,4$. This is not a counterexample to the runner theorem: it only blocks this particular choice of walls.

### Finite reduction without a denominator cutoff assumption

Write each fraction as $a/f$ in lowest terms. Its forbidden set on units is
$$B(f,a)=\{h:\|ah/f\|\le1/14\},\qquad
\delta(f)=\frac{2}{\varphi(f)}\#\{j:1\le j\le f/14,(j,f)=1\}.$$
Here $f>1$, $7\nmid f$. The formula is the unconditional forbidden fraction since $a$ permutes units. We can freely enlarge to a common multiple of the denominators: the projection on units has constant fiber size by CRT.

After selecting some blockers, let $s$ be their lcm of denominators and $H$ the surviving units modulo $s$. If $r$ more blockers cover $H$, some one has conditional mass at least $1/r$. For $g=(s,f)$ the conditional mass of the next blocker is exactly
$$
\frac{\varphi(g)}{|H|\varphi(f)}
\sum_{h\in H}\#\{j:0<|j|\le f/14,\ (j,f)=1,\ j\equiv ah\bmod g\}.
$$
For a fixed $h$, the inner count differs from $\varphi(f)/(7\varphi(g))$ by at most $2\cdot2^{\omega(f)-\omega(g)}$. Indeed in the two signed intervals, sieve only primes of $f$ not dividing $g$. Each inclusion-exclusion term counts one progression with discrepancy at most one per interval. Therefore writing $P(x)=\varphi(x)/2^{\omega(x)}$,
$$
\text{mass}\ge 1/r\quad\Longrightarrow\quad
P(f)\le \frac{14r}{7-r}P(g).
$$
At the root $P(f)\le84$. Below, the code asserts the bound with $\max_{g\mid s}P(g)$ is at most 400 at **every reached node** (or uses the stronger root bound for the all-equal case). The list with $P(f)\le400$ is generated exhaustively: each prime power contributes $(p-1)p^{e-1}/2$, only 2 can give a factor below one, and thus no prime exceeds 1601. Append prime factors in increasing order.

### Branching and equalities

First choose a blocker of maximum unconditional mass, at least $1/6$. No later mass before conditioning can be larger. If the maximum is exactly $1/6$, all six unconditional masses must equal it, and we can choose first a blocker hitting $h=1$. In a later node either:

1. some remaining mask covers strictly more than $1/r$ of the survivors, in which case branch on every such choice; or
2. all $r$ must have mass exactly $1/r$ and be pairwise disjoint on the survivors. The include/exclude test below rules out any such selection by CRT. Specifically a survivor and two blocked classes meet iff they agree pairwise modulo their pairwise gcds. Simultaneous sign reversal preserves the survivors, so only one of the two relative signs needs to vary.

A candidate of mass at least $1/r$ must have unconditional mass at least $|H|/(r\varphi(s))$. For $g=1,2$ the conditional mass equals the unconditional one. These extra shortcuts only remove impossible pivots. A repeated mask can never contribute twice. The code permits arbitrary denominators coprime to 7 even if their lcm is not yet known; any actual cover is included in the branching.

### Exact Python replay (run with assertions enabled)

There are 6,754 denominators greater than one in the price list, largest 125,580. The proof visits 110, 121, 187 and 85 nodes after one through four strict-search selections respectively (503 total, including equal first choices). No fifth-level branch is needed.

```python
from math import gcd, isqrt
from functools import lru_cache
from fractions import Fraction
P=[p for p in range(2,1602) if all(p%j for j in range(2,isqrt(p)+1))]
orders={}; phi={};omega={}
def walk(i,d,F0,w):
    phi[d]=F0;omega[d]=w
    if d>1:
        num=2*sum(gcd(j,d)==1 for j in range(1,d//14+1))
        orders[d]=Fraction(num,F0)
    for l in range(i,len(P)):
        p=P[l]
        if F0*(p-1)>400*2**(w+1):break
        D=d*p; F=F0*(p-1)
        while F<=400*2**(w+1):
            walk(l+1,D,F,w+1)
            D*=p; F*=p
walk(0,1,1,0)
print(len(orders),max(orders))

@lru_cache(None)
def bad(d):
    return [h for h in range(1,d//14+1) if gcd(h,d)==1]
from collections import Counter
from math import lcm
def price(x):return Fraction(phi[x],2**omega[x])
U,W=11,72
@lru_cache(None)
def pool(s,r,ub):
    return [f for f in (ties if ub==Fraction(1,6) else orders)
        if f%7 and f>14 and orders[f]<=ub
        and (7-r)*price(f)<=14*r*price(gcd(f,s))
        and (gcd(s,f)>2 or r*orders[f]>=1)]
def nextmasks(s,H,r,ub):
    C=[]
    Xs={}
    for f in pool(s,r,ub):
        if orders[f]<Fraction(len(H),r*phi[s]):continue
        g=gcd(f,s)
        if g not in Xs:Xs[g]=Counter(h%g for h in H)
        X=Xs[g]
        for a in range(1,(f*U-1)//W+1):
            if gcd(a,f)>1:continue
            inv=pow(a,-1,g)
            w=sum(X[sgn*h*inv%g] for h in bad(f) for sgn in [-1,1])
            u=Fraction(w*phi[g],len(H)*phi[f])
            if r*u>=1:C.append((f,a,u))
    return C

def run(A):
    s=lcm(*(d for d,a in A))
    H=[h for h in range(s) if gcd(h,s)==1 and all(14*min(a*h%d,-a*h%d)>d for d,a in A)]
    r=6-len(A)
    assert H and r>0,A
    assert s in phi
    B=Fraction(14*r,7-r)*max(price(d) for d in range(1,s+1) if s%d==0)
    if orders[A[0][0]]==Fraction(1,6): B=84
    assert B<=400,(A,B)
    nodes[len(A)]+=1
    C=nextmasks(s,H,r,orders[A[0][0]])
    eq=[(f,b) for f,b,m in C if r*m==1]
    def joint(z,z2):
        d,a=z;e,b=z2
        p=gcd(s,d); q=gcd(s,e); t=gcd(d,e)
        Y={((i*pow(a,-1,d))%p,(i*pow(a,-1,d))%t) for i in bad(d)}
        Z={((j*pow(b,-1,e))%q,(j*pow(b,-1,e))%t) for j in bad(e)}
        C={(h%p,h%q) for h in H}
        return any((u,sg*v%q) in C and j==sg*k%t for u,j in Y for v,k in Z for sg in [1,-1])
    def test(E,n,chosen=()):
        if len(E)<n:return
        assert n>0,(A,chosen)
        z=E[0]
        test([x for x in E[1:] if not joint(x,z)],n-1,chosen+(z,))
        test(E[1:],n,chosen)
    test(eq,r)
    for f,b,m in C:
        if r*m>1:run(A+[(f,b)])
nodes=Counter()
ties=[f for f in orders if orders[f]==Fraction(1,6)]
for d in orders:
    if d%7!=0 and 6*orders[d]>=1:
        for a in range(1,(d*U-1)//W+1):
            if gcd(a,d)==1 and (6*orders[d]>1 or a*14<=d):run([(d,a)])
print(nodes)
D=72
A=[1,3,4,7,10,11]
print([(h,[a for a in A if min(a*h%D,-a*h%D)*14<=D]) for h in range(1,37) if gcd(h,D)==1])
assert all(any(min(a*h%D,-a*h%D)*14<=D for a in A)
           for h in range(1,D) if gcd(h,D)==1)
```
