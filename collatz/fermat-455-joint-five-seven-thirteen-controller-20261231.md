# A joint five–seven–thirteen Collatz phase controller

Unconditional theorem about **physical inverse subtrees**, not global Collatz or Chan–Pak. Extends Cauchy's [7-adic inverse density](https://github.com/eliottcassidy2000/each-problem/commit/a6d305aec4be46bb5651c84f3e555a455c68acc4). The new clock is 2^12−1 = 4095 = 3²·5·7·13.

**Theorem.** For every positive 3-unit y, every m,b,a,c,d≥0 and integer r, arbitrarily large positive x in the actual shortcut-Collatz inverse subtree of y satisfy
x ≡ r (mod 2^m 3^b 5^a 7^c 13^d).
The same holds with all paths free of multiples of 3 when the specified residue is a 3-unit (or no ternary constraint is specified, and a unit is selected). In the following proof it suffices to take a,c,d≥1, discarding excess digits as necessary.

## 1. Two named phases, not independent marginal walks

Use T(x)=x/2 for even x and (3x+1)/2 otherwise. Write F_j(z)=(2^j z−1)/3 whenever exact, a legal odd predecessor costing j shortcut iterations. On M=455=5·7·13, set f(z)=(4z−1)/3 and g(z)=(16z−1)/3. Both are bijections. Their two compositions have a shared slope 64/9 and constants differing by 4/3: f(g(z))=(64z−7)/9, g(f(z))=(64z−19)/9. Hence f g (g f)^−1 is translation by 4/3, a generator of the additive group modulo M. In a finite permutation group inverses are positive powers. The two-arrow directed graph on all 455 phases is therefore strongly connected. The exact BFS diameter is 12 (207,025 ordered pairs). This uses the *same two named choices simultaneously* at all three primes, not a product of separate path existences.

For comparison, 2 has order 4,3,12 modulo 5,7,13. The square connection set in F7 is {1,2,4}, a skew Paley tournament; in F5 it is {1,4}, a symmetric pentagon cycle, and in F13 it is also symmetric because −1 is square. Thus the five/seven distinction is literal in the multiplicative phase chart. Neither of the two-arrow affine controller graphs is being identified with a tournament, and the existence of a physical inverse path is not a Hamilton-count realization. The joint affine translation is the extra register the three separate multiplication charts omit.

## 2. Realize every controller path

A live family F_(j+12r)(z), r≥0, has fixed phase mod M and fixed residue mod3, while its three first members cover all lifts mod9 of that residue: because 2^12−1 has 3-valuation 2, the difference after division by 3 has valuation 1 (z is a 3-unit). From any original 3-unit y choose j in 1,…,6 with 2^j y ≡4 mod9; this is possible since 2 generates the units mod9. The initial family has residue 1 mod3. If the current family has residue 1 mod3, either j=2 or j=4 is legal. Choose a member of the family satisfying 2^j z ≡4 mod9 to ensure the output again has residue 1 mod3. Replacing j by j+12r defines the next adjustable family. Thus every word in the two named arrows is realized by legal integer inverse macrosteps; the point used at each step is adjustable, not an assumed abstract state. Choose paths using the joint M-graph. All intermediate integers are positive and 3-units.

## 3. Simultaneous fine digits

Let N=3^B 5^a 7^c 13^d, B,a,c,d≥1, and target t mod N. Choose 0≤h<12 so that u=2^−h t mod N has 1+3u nonzero at each of 5,7,13. If t is nonzero mod p the forbidden equation is 2^h≡−3t mod p, excluding at most 3,4,1 of the twelve h, respectively (at t=0 it excludes none). Since 3+4+1<12, a choice exists. This is important: otherwise the later principal-unit clock could be acting at a zero phase.

Steer a live family of 3-residue 1 to w ≡(1+3u)/4 mod M, which is a unit at all three primes. Choose a member z with 4z ≡ 1+3u mod9; the target u is allowed even when zero mod3. Then x_r=F_(2+12r)(z). To prescribe x_r≡u mod N it is exactly necessary that
4z·4096^r ≡1+3u mod 3N.
The base ratio is 1 mod9 at 3 and 1 mod p at p=5,7,13. LTE shows that 4096 generates the principal-unit subgroup at each prime at the required precision, of orders 3^(B−1),5^(a−1),7^(c−1),13^(d−1), respectively. The four orders are pairwise coprime. CRT gives one progression of r, so arbitrarily large r are possible. The final h doublings yield the desired t modulo N and preserve ancestry. This proves arbitrary odd-modulus targets. For a unit target at 3, the final macrostep and doublings stay live.

## 4. Exact dyadic prefix

As in Cauchy's compiler, prescribe the first m parities of r modulo 2^m and append an odd letter. The resulting word of length ell=m+1 gives T^ell(x)=(3^A x+C)/2^ell, with A≥1 and C a 3-unit. Choose the just-constructed actual tail z congruent to (3^A r+C)/2^ell modulo 3^(A+b)5^a7^c13^d. Set x=(2^ell z−C)/3^A. The divisibility by 3^A permits stepwise inverse division, starting at the last odd letter; parity is forced by the chosen branch and the numerator of each odd inverse is odd. The first m parities determine x modulo 2^m uniquely. Taking arbitrarily large tail z proves the theorem. Thus every fertile end cylinder has full joint diagonal arithmetic closure. This remains compatible with the inverse basin being a proper subset of the positive integers.

## 5. Which geometric side carries the next arithmetic digit?

The fifteen-vertex pentagon spine, odd-predecessor labels and ideal-heptagon realization have the same adjacency, while side number 3j mod7 is additional data. For a fixed predecessor z prime to 3M and fixed legal j, compare j+12r. Mod p² for p=3,5,7,13,
F_(j+12r)(z) − F_j(z) = r·2^j z·1365 (mod p²).
Here 1365=3·5·7·13 and each corresponding coefficient divided by p is a unit. (At p=3 use the binomial expansion modulo 27 before division.) Therefore the first higher p-digit is an affine bijection of r mod p. Specifically at p=7 the side 3(j+12r) mod7 is an affine bijection of that same digit, **not an independent choice**. At p=5 or 13 the analogous marker j+12r mod p likewise reads the next lift. Across distinct primes these digit choices are independent by CRT, but a geometric side label and its own arithmetic digit are fully coupled. A side-preserving step increments r by seven, loses the ability to vary that first 7-adic digit, and only lifts subsequent digits. This is why retaining the marked side matters and why a geometric contraction alone cannot certify arithmetic descent. No assertion about unverified properties of the original dissection is needed.

## Three archive connections

* [Paley/Collatz two sheets and Fano line](https://github.com/eliottcassidy2000/math/commit/2d1b063bfb14b17b564d7b421e28325329e2e6e6) distinguished the trivial cycle winding and its stabilizer from translations; here a two-map commutator produces an actual translating controller, rather than treating translation as a Collatz cycle.
* [THM-4522 multiplicative lonely-runner spectrum](https://github.com/eliottcassidy2000/math/commit/5eb65d3e3716ca6a7529093459a542300c2deb61) has 5,7,11,13 prime gates. Our shared period 12 selects 5,7,13 but not 11 (ord_11(2)=10); this is a precise compatibility condition, not a proof of the cycle exclusion.
* [Fermat split clock and 13-adic quarter-turn](https://github.com/eliottcassidy2000/math/commit/d482e07920e6fc5e948768d31ca122e08e67e459) separates the 13-adic lifted hexagons from F169 and reads u³ under halving; our 13-axis is instead the full integral lift, including zero. Their distinction avoids conflating an orbit label with the next p-adic digit.

## Replay

Python 3, exact integers. The physical witness check verifies inverse macrostep legality, the explicit prefix, and target congruence, rather than merely the finite reachability. Output: diameter 12 pairs 207025; physical witnesses 13750 max bits 397652; side checks 672.

```python
from collections import deque
from itertools import product
import random
M=455
P=4096
def f(z,j):
    n=(z<<j)-1
    assert n%3==0 and n>0
    return n//3
def adj(x):
    return [((2**j*x-1)*pow(3,-1,M))%M for j in (2,4)]
def paths(s):
    d={s:()};q=deque([s])
    while q:
        x=q.popleft()
        for j,z in zip((2,4),adj(x)):
            if z not in d:
                d[z]=d[x]+(j,);q.append(z)
    assert len(d)==M
    return d
DS=[paths(s) for s in range(M)]
print("diameter",max(len(w) for d in DS for w in d.values()),"pairs",M*M)
def fam(z,j,r):return f(z,j+12*r)
def init(y):
    for j in range(1,7):
        if (2**j*y-1)%9==3:return y,j
    raise AssertionError()
def step(F,j,sigma=1):
    for r in range(3):
        z=fam(*F,r)
        if (2**j*z-1)%9==3*sigma:return z,j
    raise AssertionError()
def crt(rs,ms):
    N=1
    for m in ms:N*=m
    return sum(r*(N//m)*pow(N//m,-1,m) for r,m in zip(rs,ms))%N
def tail(y, t, B,a,c,d):
    ms=[3**B,5**a,7**c,13**d]
    N=ms[0]*ms[1]*ms[2]*ms[3]
    for h in range(12):
        u=t*pow(2**h,-1,N)%N
        if all((1+3*u)%p for p in (5,7,13)):break
    else:raise AssertionError()
    w=(1+3*u)*pow(4,-1,M)%M
    F=init(y)
    W=DS[fam(*F,0)%M][w]
    for j in W:F=step(F,j)
    z,j=step(F,2,u%3)
    big=3*N
    D=3**(B-1)*5**(a-1)*7**(c-1)*13**(d-1)
    q=(2**j*z)%big; target=(1+3*u)%big
    for k in range(D):
        if q==target:break
        q=q*P%big
    else:raise AssertionError((y,t,B,a,c,d))
    x=f(z,j+12*(k+D))<<h
    assert x%N==t%N
    return x
def T(x):return (3*x+1)//2 if x%2 else x//2
def witness(y,t,m,b,a,c,d):
    v=t;w=[];A=C=0
    for i in range(m+1):
        e=int(v%2) if i<m else 1
        w.append(e)
        if e:A+=1;C=3*C+(1<<i)
        if i<m:v=T(v)
    B=A+b;L=1<<(m+1);N=3**B*5**a*7**c*13**d
    target=(3**A*t+C)*pow(L,-1,N)%N
    z=tail(y,target,B,a,c,d)
    x=(L*z-C)//3**A
    assert (L*z-C)%3**A==0 and x>0
    v=x
    for e in w:
        assert v%2==e;v=T(v)
    assert v==z and (x-t)%(2**m*3**b*5**a*7**c*13**d)==0
    return x
checks=0;maxbits=0
for y in (1,5,7,13,455):
    for t in range(2*3*455):
        z=witness(y,t,1,1,1,1,1)
        checks+=1;maxbits=max(maxbits,z.bit_length())
rng=random.Random(455)
for _ in range(100):
    y=rng.randrange(1,1000)
    if y%3==0:y+=1
    m,b=rng.randrange(1,5),rng.randrange(0,3)
    a,c,d=[rng.randrange(1,3) for _ in range(3)]
    if 5**(a-1)*7**(c-1)*13**(d-1)>100:a=1
    t=rng.randrange(2**m*3**b*5**a*7**c*13**d)
    z=witness(y,t,m,b,a,c,d)
    checks+=1;maxbits=max(maxbits,z.bit_length())
print("physical witnesses",checks,"max bits",maxbits)
# side effect on one actual edge (unit z at 3,5,7,13) and arbitrary prescribed phase p-adic lift
sidechecks=0
for z in (1,11,17,19,29,31,37,41):
    for j in range(1,7):
        if (2**j*z-1)%3:continue
        if __import__('math').gcd(z,3*M)!=1:continue
        x0=f(z,j)
        for p in (3,5,7,13):
            xs=[f(z,j+12*r) for r in range(p)]
            assert len({x%(p*p) for x in xs})==p
            assert all(x%p==x0%p for x in xs)
            sidechecks+=p
print("side checks",sidechecks)
```
