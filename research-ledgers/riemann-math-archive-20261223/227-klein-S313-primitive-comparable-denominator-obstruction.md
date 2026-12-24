# Transfer 227 — primitive comparable families with arbitrarily late first rational certificate

Chronological source: Klein S313, 2026-07-14, [pinned commit](https://github.com/eliottcassidy2000/math/commit/7b91e9c9a20b479486bc00908cca3eeef522d3b5). Its two output files refute the sampled denominator-25 assertion; 999 in the sampled search is not a proved cutoff. We replace the inference with exact arithmetic, including a family with gcd 1 and ratios arbitrarily close to 1.

Write $M(V)=\max_t\min_{v\in V}\|vt\|$, $Q(V)=\min\{q\ge1:\exists a\ (a,q)=1,\ \min_v\|va/q\|\ge1/14\}$, infinity when no point exists. A covering row here blocks each denominator 8 through 14 by divisibility.

## 1. Pure dilation: exact denominator

For $V=c\{1,\dots,13\}$, the only base safe phases have the form (b/14) with ((b,14)=1). Indeed the fourteen circle sites $0,u,\dots,13u$ must all have pairwise distance at least (1/14); their fourteen circular gaps therefore all equal (1/14). Conversely a primitive fourteenth root works.

Consequently $q/\gcd(c,q)=14$ is necessary and sufficient for a reduced denominator (q). The least one is
\[
Q(c[1,13])=14\,2^{v_2(c)}7^{v_7(c)}.
\]
Other prime factors of c cost nothing. Thus c=16 gives 224 as in S313, whereas c=3 and c=5 give 14, not 42 and 70. The source's 999 cannot be interpreted as a maximum over all bounded families.

More generally, if a finite positive-speed row has any safe point at threshold 1/14 then one boundary of its closed nonempty safe set on [0,1] is of the form (14j±1)/(14v). Hence Q≤14 max V conditional on nonemptiness, including isolated points. This is a witness denominator bound, not a proof of existence.

## 2. A primitive, arbitrarily comparable, strictly lonely family

Let p be any prime for which there exists a unit b mod p with
\[
14\min(ib\bmod p,-ib\bmod p)\ge p\qquad(1\le i\le12).
\]
This includes p=13 and every prime p≥169: take b=ceil(p/14), then b/p lies in [1/14,13/168], and all first twelve multiples stay in [1/14,13/14].

Let $L=\operatorname{lcm}(1,\dots,p-1)$. Choose a nonzero a mod p so that $13b+a$ lies in the safe band; e.g. choose its residue to be floor(p/2), or one less if the first choice makes a=0. Choose any positive multiple c of L satisfying $ca\equiv b\pmod p$; it exists since L is a unit. For arbitrary positive h set (A=13ph), and
\[
V=\{c(A+1),\ldots,c(A+12),c(A+13)+1\}.
\]
Every q<p divides c, so all the first twelve speeds are zero at every reduced rational of denominator q. Yet at a/p these twelve phases are ib/p and the last is (13b+a)/p. Hence **Q(V)=p**, exactly. There can be no universal rational denominator bound on primitive rows, even in any fixed ratio band 1<max/min<1+epsilon. Indeed the first two speeds have gcd c, and the last is 1 modulo c, so gcd(V)=1; max/min=1+(12+1/c)/(A+1) tends to 1 as h grows. All seven old moduli are blocked when p>14 (p=13 also blocks 14 via L).

The family is not just a near-threshold obstruction. Take $t=(\lfloor c/2\rfloor+1/13)/c$. Here c is even, ct=integer+1/13, and A is divisible by 13. All first twelve phases are i/13, and the last phase is t modulo 1, safely between 1/13 and 12/13. Thus M(V)≥1/13, strictly above 1/14 by at least 1/182. This uses exact rational lifts, not a limiting approximation.

For primes below 169, membership in this *particular construction's* denominator menu is exactly the 12-speed unit test above. Direct enumeration gives
13,41,53,67,79,83,97,107,109,131,137,139,149,151,157,163,167.
No claim that the omitted primes cannot be the first denominator for other constructions.

The archive's [extended rational-point sieve](https://github.com/eliottcassidy2000/math/commit/73a1bad563cb7d751c05fc2fe8d01def4db7b331) explicitly left the primitive boundedness question unresolved. This family settles the uniform-bound version negatively, even with a fixed strictly positive margin and ratio arbitrarily close to 1. Absolute-diameter-bounded residuals are distinct: the diameter here grows with c. This is not a Lonely Runner counterexample.

## Connections and next tests

* [S71k Baer cyclotomic factorization](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada): factor support versus total conductor. In the pure dilation only the two primes of 14 survive in the least denominator. This is a literal order calculation, not a Baer-plane equivalence.
* [S128c105 coordinate-artifact audit](https://github.com/eliottcassidy2000/math/commit/b739430dec8ecd4a4cf042bdd88ff4d1c15169f0): distinguish an invariant from a choice of coordinates. Continuous M is dilation invariant but the minimum rational observer depth is not; adding a single +1 coordinate makes gcd-primitive without controlling the observer.
* [S110 gauge and difference-core](https://github.com/eliottcassidy2000/math/commit/36508111f623a2ac5b34cf803619ed8fd4d83952): normalized ratio compactness does not bound denominator. Here the near-diagonal limit retains a rapidly changing finite cyclic register.
* [Peer AP criterion](https://github.com/eliottcassidy2000/each-problem/commit/ad60a41cf8f75605a78c2bdd0716ee0ed96ca723) distinguishes sieve survival and geometric witness; our near-AP with one changed last term has every short observer fail while an explicit lift has strict clearance. [Peer mixed digit coupling](https://github.com/eliottcassidy2000/each-problem/commit/57b382de7d2efdf22f606c1fe94c17499b3ad29f) suggests replacing finite observer budgets by named coefficient registers and constructing the physical time.

Abstract-structures: quotient order vs physical observer; numerology: 14=2*7, the prime 13 provides the strict clearance above; translations: reversible mapping ct modulo 1 for the first twelve rows with one retained physical t on the last. No new unrestricted proof. Next question: how large can Q be as a function of absolute diameter under the primitive restriction, with a positive fixed margin?

## Exact replay (Python standard library)

```python
from math import gcd,lcm
from fractions import Fraction as F
from functools import reduce

def ok(V,a,q):
    return all(14*min((v*a)%q,(-v*a)%q)>=q for v in V)
def first(V,Q):
    return next(((q,a) for q in range(1,Q+1) for a in range(1,q) if gcd(a,q)==1 and ok(V,a,q)),None)
def prime(p):
    return p>1 and all(p%d for d in range(2,int(p**.5)+1))
checks=0
for p in [p for p in range(13,501) if prime(p)]:
    B=[b for b in range(1,p) if ok(range(1,13),b,p)]
    if not B: continue
    L=lcm(*range(1,p))
    b=B[0]
    a=((p-1)//2-13*b)%p or ((p-3)//2-13*b)%p
    c=L*((b*pow(a*L,-1,p))%p)
    for h in (1,10,100):
        A=13*p*h
        V=[c*(A+i) for i in range(1,13)]+[c*(A+13)+1]
        assert reduce(gcd,V)==1
        assert all(c%q==0 for q in range(1,p))
        assert ok(V,a,p)
        assert (max(V)/min(V))<1+1/h
        # A+13 is a multiple of 13; choose physical lift near 1/2
        t=F((c//2)*13+1,13*c)
        assert all(min((v*t)%1,(-v*t)%1)>=F(1,13) for v in V)
        checks+=p+len(V)+3
    if p in (13,173,179): print('p, b, a, digits(c):',p,b,a,len(str(c)))
print('prime-target controls',checks)
def smooth14(c):
    a=1
    for p in (2,7):
        while c%p==0:c//=p;a*=p
    return a
for c in range(1,121):
    V=[c*i for i in range(1,14)]
    q=14*smooth14(c)
    assert first(V,q)[0]==q
print('120 exact pure-AP minimum denominators')

```
