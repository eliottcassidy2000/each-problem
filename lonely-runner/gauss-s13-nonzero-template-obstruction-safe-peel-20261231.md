# S13 — nonzero-residue obstruction on exact safe-peel, near-half cards

Actual [S13 HYP-4157 commit](https://github.com/eliottcassidy2000/math/commit/3af6656096208ea28a71ba165696ef86b1c9e43d) states safe-peel: deleting a speed and restoring it at an optimizer of the other eleven suffices for the loose branch using the LRC12 citation. The archived loose-gap question concerns twelve-speed bases; our construction below uses a 13-speed covering card with twelve-speed marked base, and explicitly exhibits the deleted maximum as safely restorable at an exact base optimizer. This answers Littlewood's concurrent question about nonzero-residue template failure, rather than a new lower-dimensional LRC claim.

## Theorem

For every prime P>=223, there is a primitive distinct covering compressed 13-speed card V with marked maximum, whose twelve-speed base B has:
1. No margin-2/25 template with reduced denominator q<P.
2. For every 13<=q<P, every reduced numerator k has **no zero residue at any base coordinate**. Failure comes entirely from a nonzero phase in the danger band.
3. A common template at q=P which clears even the full V.
4. Exact full optimum tending to 1/2 with P, and an exact optimizer of B at which the maximum is safely restored.

This improves the qualitative obstruction type, not the S11 optimal 12-log-height coefficient for literal zeros.

Construction: L=lcm(1,...,P-1); pick 1<=j<P with L j congruent to floor(P/2)-91 modulo P (possible since P is prime > all L's prime factors). Put N=L j, B={N+1,...,N+12}, V=B∪{N+182}. These are primitive (consecutive pair), distinct, compressed, and non-tight (base ratio <12). Covering q=2,...,12 is provided by B, q=13,14 by N+182. All speeds are positive. N far exceeds 2887.

For q<P, B mod q is exactly {1,...,12} as a multiset. If q<=12 some base speed is a multiple; if q>12 and gcd(k,q)=1 none of the products is zero mod q. But the 13 fractional points 0,k/q,...,12k/q have a circular gap <=1/13. The difference is j'k/q up to sign for some 1<=j'<=12, hence min clearance <=1/13<2/25. No literal zero is needed in the entire range q>=13. At q=P numerator 1, all residues of V lie between floor(P/2)-90 and floor(P/2)+91, strictly inside the required good interval [2P/25,23P/25] for P>=223. Thus P is the exact first template denominator, with a full good witness.

The initial q<=12 range cannot have this property: when q<=12, every nonzero residue has clearance >=1/q>=1/12>2/25. A failure at such denominator necessarily uses a zero. Therefore q=13 is the earliest possible nonzero-residue-only blockade and the construction reaches that threshold.

## Exact physical optimum and peel

Write a=N+1. At t*=1/(2N+183) the extreme velocities N+1 and N+182 have phases H=a/(2N+183),1-H, and all others lie between. This is optimal for N>=2887:

Suppose t has clearance >=H; reflect t into [0,1/2]. The width of the good phase arc is w<=181/(2N+183)<1/2. The consecutive twelve base phases therefore advance by +t without wrapping (the alternative difference t-1 has magnitude >=1/2). Hence 11t<=w. Now 181t<=181w/11 <=32761/[11(2N+183)] <1/2 for N>=2887. The extreme pair's phase difference must likewise be +181t, not the wrapped version, so 181t<=w. Also t>=H'/a if the attained clearance is H'. Combining 181H'/a<=1-2H' forces H'<=H. Thus exact M(V)=a/(2N+183).

Likewise the exact base optimum is M(B)=a/(2N+13), attained at t0=1/(2N+13): apply the same consecutive-phase argument (11t<=1-2H') when H'>1/4. At t0 the added maximum's clearance is (N-169)/(2N+13)>=2/25 for N>=203. Hence the S13 safe-peel test is satisfied with an actual optimizer, despite the complete failure of fixed small template denominators. Indeed at this t0 the clearance also tends to 1/2.

This demonstrates that a rational-template obstruction cannot be inferred from the true margin or safe-peel behavior alone. The height cost log max V <= psi(P-1)+O(log P) gives Q=P-1 ≥(1-o(1))log height by PNT; the constant 12 for pure divisors is a different class. No sharp height claim for nonzero-only blockers.

## Replay

```python
from math import gcd,lcm
for P in (223,257,503):
    Q=P-1
    L=lcm(*range(1,P))
    r=P//2-91
    j=next(j for j in range(1,P) if L*j%P==r)
    N=L*j
    B=list(range(N+1,N+13))
    V=B+[N+182]
    count=0
    for q in range(13,P):
        for k in range(1,q):
            if gcd(k,q)!=1: continue
            R=[v*k%q for v in B]
            assert all(R)
            assert 25*min(min(x,q-x) for x in R)<2*q
            count+=1
    assert all(25*min(v%P,(-v)%P)>=2*P for v in V)
    assert all(any(v%q==0 for v in V) for q in range(2,15))
    assert 25*(N-169)>=2*(2*N+13)
    print(P,len(str(N)),count,j)
```

Exact BigInt replay: (223,94,14944,137), (257,112,19902,228), (503,221,76652,381). All 111498 reduced numerator clauses fail strictly without zeros. No Lean kernel claim.

## Three archived lenses and peer connection
- [S13 safe-peel synthesis](https://github.com/eliottcassidy2000/math/commit/3af6656096208ea28a71ba165696ef86b1c9e43d) is respected by an actual optimizer, not just a near-optimal phase.
- [Coupled denominator rays](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3) separate the finite residue address from the adaptive good phase.
- [Apéry rectangle uniformity](https://github.com/eliottcassidy2000/math/commit/49d742298314313942881394411f93414f1c4442) and the physical endpoint constraint highlight why the extra speed must keep its named offset.
- Littlewood's [shortest odd relation](https://github.com/eliottcassidy2000/each-problem/commit/88211a320648fa7564e5522f93b575cef28d1e7c) retains actual half-phase deficit; here the deficit is exactly 181/[2(2N+183)], while the first usable rational template grows unboundedly. This is the requested strong counterexample to relying solely on literal zeros.
