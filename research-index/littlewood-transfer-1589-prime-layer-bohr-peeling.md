# Transfer 1589 — exact prime-layer Bohr-boundary peeling

Source: [Codex S361](https://github.com/eliottcassidy2000/math/commit/9986757ea20ca652656817fb7dbb16abf8eafc6f), particularly [HYP-1813](https://github.com/eliottcassidy2000/math/blob/9986757ea20ca652656817fb7dbb16abf8eafc6f/05-knowledge/hypotheses/HYP-1813-lrc-bohr-boundary-descent.md). It proposes strict quotient descent for hypothetical all-protected cores. The following proves a concrete sufficient descent and an order-independent core, not that the latter is always empty. It extends [the preceding CRT protection-block result](https://github.com/eliottcassidy2000/each-problem/commit/8db8daf81608e6aa9ac6175f67eab33d9d68d918) to noncoprime and overlapping periods.

## Prime-layer theorem

Let distinct positive integral speeds V have k≥3 members, n=k+1, largest a. Use signed anchor endpoints t=(nm+ε)/(na), ε=±1. For each other speed b, write g=gcd(a,b), A_b=a/g, B_b=b/g. Then b t=B_b(nm+ε)/(n A_b), and its strict forbidden indicator depends only on m mod A_b. All A_b≥2 divide a.

For an active blocker multiset E let M=lcm(A_b:b∈E). For any prime p|M put p^e||M and E_p={b∈E:p^e|A_b}, r_p=|E_p|. Define c_p=ceil(2p/n).

**Deletion rule:** if r_p c_p < p, delete the entire block E_p. More precisely, given any base class modulo M/p safe for all remaining blockers, at least p−r_p c_p of its p lifts modulo M are safe for every blocker in E.

Proof: Other periods divide M/p. For a blocker in E_p, shifting m by M/p changes b t by B_b(M/A_b)/p modulo one. Its numerator is a unit mod p, hence the p lifts read a complete equally spaced p-grid, with any translated origin. The open forbidden interval has length 2/n, so contains at most ceil(2p/n) grid points (strictness matters when 2p/n is an integer). A union bound over r_p blockers excludes at most r_p c_p lifts. This does not assume statistical independence. The remaining lcm divides M/p, so each of its safe residue classes repeats equally in the base.

Consequently if repeated deletion empties the blocker family, the fraction of anchor endpoints safe on each sign is at least the product of (1−r_p c_p/p) across the deletion steps. Each individual step is exact as a lower bound, and the result is a restricted unconditional LRC proof with safe time at a maximal-speed endpoint. No speed can be counted twice in a block. As n≥4, a singleton top layer always qualifies; larger p can delete several blockers simultaneously.

## Unique residual core

This descent is confluent with respect to the *remaining named blockers*. Call a family stable if for every prime of its lcm, the top multiplicity satisfies

r_p ≥ ceil(p/ceil(2p/n)).

Any union of stable subfamilies is stable: for a given prime, its highest exponent in the union is attained by at least one stable subfamily, whose full top block already attains the threshold. The empty family is stable by convention. Hence there is a unique largest stable subfamily K.

No allowed deletion can remove any element of a stable subfamily contained in the active family. If one intersects the deleted top block, it has the same highest p-power, and its top multiplicity is no larger than that of the active family, contradicting its own stability. Thus K survives every deletion. Every terminal family is stable and therefore contained in K. It follows that **every peeling order has exactly the same terminal core K**, even though the product lower bound can depend on the order. This is a literal top-exponent quotient filtration, not merely a conjectural graph peeling.

A hypothetical counterexample to LRC must have nonempty K at each anchor where the reduction is attempted. The converse fails as a proof: a nonempty core can have safe endpoints, and the rule does not show that all stable cores admit a further descent.

## Example and exact census

V={7,15,21,35,105}, n=6, largest a=105, periods 15,7,5,3. Singleton top-layer peeling only removes the period-seven blocker, then stalls on the connected core [15,5,3]. The prime-block rule removes p3's two top blockers (c3=1), then p5 and p7, giving density ≥(1/3)(3/5)(4/7)=4/35. Direct exact residue checking finds 20 safe plus endpoints out of 105, with first m=4, time 5/126. The guaranteed count is 12. Thus this criterion genuinely exceeds singleton/private-period elimination.

Exact exhaustive primitive increasing speed sets, each largest speed at most the indicated bound:

| k | max | sets | singleton empties | block empties | extra |
|---:|---:|---:|---:|---:|---:|
|3|28|2818|1418|1418|0|
|4|24|10061|1240|3086|1846|
|5|22|25851|64|3629|3565|
|6|18|18479|0|618|618|
|7|16|11432|0|0|0|

Total 68,641 sets. Greedy smallest-prime and largest-prime orders gave identical remaining named blockers in all sets. For the 8,751 certified sets both signed endpoint counts were independently computed by integer residues, testing the product density as an exact rational inequality: 17,502 checks, zero violations. No general LRC proof; the last row emphasizes that the rule may entirely stall.

Reproduce:
```python
from itertools import combinations
from math import gcd,lcm,ceil
from functools import reduce
from fractions import Fraction

def peel(A,n,reverse=False,single=False):
    E=list(A); density=Fraction(1)
    while E:
        M=lcm(*E); good=[]
        for p in range(2,M+1):
            if M%p or any(p%d==0 for d in range(2,int(p**.5)+1)): continue
            q=p
            while M%(q*p)==0:q*=p
            r=sum(a%q==0 for a in E); c=(2*p+n-1)//n
            if r*c<p and (not single or r==1):good.append((p,q,r,c))
        if not good:break
        p,q,r,c=good[-1 if reverse else 0]
        density*=Fraction(p-r*c,p)
        E=[a for a in E if a%q]
    return E,density

for k,B in [(3,28),(4,24),(5,22),(6,18),(7,16)]:
    n=k+1; total=single=block=0
    for V in combinations(range(1,B+1),k):
        if reduce(gcd,V)!=1:continue
        total+=1; a=V[-1]; A=[a//gcd(a,b) for b in V[:-1]]
        R,L=peel(A,n); assert R==peel(A,n,reverse=True)[0]
        single+=not peel(A,n,single=True)[0]
        if R:continue
        block+=1
        for eps in [-1,1]:
            count=sum(all(min((b*(n*m+eps))%(n*a),(-b*(n*m+eps))%(n*a))>=a
                          for b in V) for m in range(a))
            assert Fraction(count,a)>=L
    print(k,B,total,single,block,block-single)
```

## Archive lenses

S361’s [base-42 residue-cover grammar](https://github.com/eliottcassidy2000/math/blob/9986757ea20ca652656817fb7dbb16abf8eafc6f/07-reflections/base42-erdos-straus.md) motivates preserving the actual surviving residue set; its [general Diophantine reflection](https://github.com/eliottcassidy2000/math/blob/9986757ea20ca652656817fb7dbb16abf8eafc6f/07-reflections/diophantine-approximation-lonely-runner-s361.md) distinguishes anti-approximation from a good rational approximant. The earlier [pair freeze](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e) suggests that the threshold case should use exact common-lift overlaps, rather than the coarse union bound. This is also a new direction beyond the peer's [missing-unit margin](https://github.com/eliottcassidy2000/each-problem/commit/4c86ef84d02eb61358f7f895e8416542a39c1485): the certificates apply directly to higher p-adic layers, not just unit endpoints at 1/n.

Review: prime-lift argument and product estimate independently checked. No external submission.