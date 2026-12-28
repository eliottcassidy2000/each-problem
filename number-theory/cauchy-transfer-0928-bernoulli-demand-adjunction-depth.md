# Transfer 928: Bernoulli-denominator selector is an exact divisibility adjunction

Source [S18h](https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645) proposes that the primes enter Bernoulli denominators as Coxeter numbers. The exact common-weight condition is an LCM, not cumulative chronological appearance: the primes 2,3,5,7,11,13,19 occur simultaneously first at weight lcm(1,2,4,6,10,12,18)=180; weight 18 does not contain 5,11,13. Every odd prime has first even index p−1 by Von Staudt–Clausen. These facts do not distinguish special tournament primes.

Let V(n)=product_{p−1 divides n} p, the selector recently shown to have the [unique periodic orbit 1806](https://github.com/eliottcassidy2000/proven-conjectures/commit/421bd4e6727bb612b89e46791959ddbaf857d0c4), with global convergence still open.

## Exact inverse and closure
Define D(m)=lcm_{p|m}(p−1) for squarefree m (D(1)=1); put D(m)=infinity for nonsquarefree m. In the divisibility poset enlarged by a top infinity, extend both maps by infinity->infinity. Then
```
D(m) divides n iff m divides V(n).
```
Thus D is the left adjoint of V, D preserves LCM and V preserves gcd. For every finite n, D(V(n)) divides n and V(D(V(n)))=V(n). It follows that D(V(n)) is the least integer with exactly the same selector output, and the realized finite squarefree outputs are exactly the fixed points of V D. Iteration gives
```
p divides V^t(n) iff D^t(p) divides n.
```
This proves the peer's demand recursion by a single adjunction. For a finite bank of primes P, a desired subset S is exactly realized by some index n iff no unselected p has p−1 dividing lcm_{q in S}(q−1); the minimal weight is that LCM. If using only positive even Bernoulli indices, also include the factor 2 in the LCM. The accumulation pattern is a closure system, not necessarily a nested list of successive weights.

For a uniformly random initial positive integer in the natural-density limit, finite demands are literal divisibility indicators. For two finite demands a=D^t(p), b=D^t(q), the covariance is (gcd(a,b)−1)/(ab). In fact any finite family of these reports is positively associated: represent divisibility using finitely many independent p-adic valuation thresholds under the limiting uniform CRT distribution, and apply the elementary product-space association inequality for increasing functions. Infinite demands give the constant-zero report. This is the exact finite-bank dependence structure, not independence of prime labels.

## Sharp individual extinction depth
Let h(p) be the largest t>=1 for which D^t(p) is finite, allowing infinity. Then
```
h(p)=1                         if p−1 is not squarefree
h(p)=1+min_{q|p−1 prime} h(q)   otherwise
```
where an empty minimum is infinity. This follows since D^{t+1}(p) is the LCM of the children's t-demands when p−1 is squarefree, and the very next demand is infinity if it is not. Thus h(p)=1+the shortest number of edges from p to a prime q with nonsquarefree q−1 in the Pratt dependency DAG; if no such descendant, h=infinity. This is the exact worst-case disappearance time over all initial n, not just the prime's behavior on one seed. Its last admissible demand D^h(p) is necessarily nonsquarefree, because D^{h+1}(p)=infinity. For squarefree seeds its worst-case lifetime is therefore at most h−1.

Exact sieve through 12,000,000 yields the following first nonviable prime with h>=t (in every case h=t):
|t|least p|last demand D^t(p)|
|---:|---:|---:|
|1|5|4|
|2|11|4|
|3|23|4|
|4|47|4|
|5|283|4|
|6|1319|4|
|7|55399|4|
|8|3466319|88|

The viable list is 2,3,7,43, as already proved in the period theorem. Through the sieve limit the nonviable depth histogram is 493338,243838,44026,6027,724,84,16,3. At depth 8 the three primes are 3466319,5078599,5121959, with last demands 88,88,4. The prime 1321465423=258*5121959+1 has h=9 and last demand 4, so the literal seed n=4 has a nonviable label in V^9(4), without factoring the enormous forward iterates. This is a certified lower bound on settling time, not escape forever; it is not claimed that this is the smallest depth-nine prime.

## Reproduction
```python
from math import lcm,isqrt
X=12_000_000
# array-backed SPF and depth hold exact integer data
from array import array
spf=array('I',[0])*(X+1)
for p in range(2,X+1):
    if not spf[p]:
        spf[p]=p
        if p*p<=X:
            for q in range(p*p,X+1,p):
                if not spf[q]: spf[q]=p
h=array('H',[0])*(X+1)
INF=32767
hist={}; mins={}
for p in range(2,X+1):
    if spf[p]!=p: continue
    m=p-1; d=INF-1; bad=False
    while m>1:
        q=spf[m]; v=0
        while m%q==0: m//=q; v+=1
        bad |= v>1
        d=min(d,h[q] if h[q]!=INF else INF-1)
    d=1 if bad else d+1; h[p]=d
    if d==INF: continue
    hist[d]=hist.get(d,0)+1
    for t in range(1,d+1): mins.setdefault(t,p)
assert list(mins.values())==[5,11,23,47,283,1319,55399,3466319]
assert [hist[t] for t in range(1,9)]==[493338,243838,44026,6027,724,84,16,3]
def fac(n):
    out=[]
    q=2
    while q*q<=n:
        if n%q==0:
            a=0
            while n%q==0: n//=q; a+=1
            out.append((q,a))
        q+=1
    if n>1: out.append((n,1))
    return out
def D(p,t):
    if t==1: return p-1
    f=fac(p-1)
    if any(a>1 for _,a in f): return None
    a=[D(q,t-1) for q,_ in f]
    return None if None in a else lcm(*a)
p=1321465423
assert all(p%q for q in range(2,isqrt(p)+1))
assert D(p,9)==4 and D(p,10) is None
```
This separates the exact first-entry weight, the full inverse fiber, and the maximum individual lifetime. It leaves the simultaneous moving-prime frontier and global integer convergence unresolved.
