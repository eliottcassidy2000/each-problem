# Mac-mini S75e: exact prime-denominator visibility from the endpoint ledger

[Archived S75e](https://github.com/eliottcassidy2000/math/commit/15d81e0287592f9349b093a431810fc344e605f1) observes p=7 denominators in two difficult cap rows and suggests the real cyclotomic field is responsible. The cap is rational, hence belongs to every number field containing Q; denominator p² by itself does not identify the conductor of a field. We give the **exact endpoint mechanism**, holding for all bounded speed subsets and admitting a general high-valuation extension.

Let p be an odd prime, δ=1/(2p), and S⊆{1,...,2p−1} a nonempty set. Write cap(S)=meas{t:||st||≥δ for all s∈S}. Define
```
h(S) = #{s∈S:p<s<2p} + 1[S∩{1,...,p−1} nonempty].
```
**Exact theorem.** If p∉S the reduced denominator of cap has p-valuation at most one. If p∈S then in the localization at p
```
p² cap(S) ≡ h(S) (mod p).
```
Consequently its reduced denominator has p-valuation exactly two iff 0<h(S)<p. Among the 2^(2p−2) subsets containing p, exactly 2^(2p−2)−2^(p−1) have this p² denominator. At p=7 that is **4,032 of 4,096**; the extra denominator is generic in this bank, not special to the minimizing row.

**Proof.** Every endpoint has denominator dividing 2ps for some s; all except speed p have p-adic denominator exponent at most one. Its own bad-comb right endpoints are t_k=(2pk+1)/(2p²), k=0,...,p−1, with reflected left endpoints. For any other s, the numerator of s t_k modulo 2p² is 2p(sk mod p)+s because 1≤s<2p. It lies in an unsafe region iff:
- s<p and k=0, or
- s>p and sk≡−1 mod p.
There are no equality contacts from other speeds at these endpoints (the numerator is s mod p, nonzero). All smaller speeds block the same k=0, while larger speeds block distinct nonzero k by inversion. Thus exactly h(S) right endpoints are hidden, and 2(p−h(S)) endpoints survive as actual boundaries of the safe set. A surviving left endpoint ends a safe interval, contributing +(2pk−1)/(2p²); a surviving right endpoint starts one, contributing −(2pk+1)/(2p²). Multiplying by p², each contributes −1/2 mod p, independently of k. All lower denominator endpoints vanish mod p. This yields residue −(p−h)=h mod p. The count excludes the single case h=0 (S={p}) and the cases h=p (all p−1 larger speeds and any nonempty subset of lower speeds), giving the formula. QED.

For p=7, S={1,5,7,8,9} has h=3 and cap 2243/5880. The p² residue indeed equals 3 modulo7. The archived other binding row {1,11,12,13} has no p speed and hence denominator exponent at most one. The easy row with full palette has h=p and the extra denominator disappears. These are consequences of which exact endpoints remain visible, not of ramification in a cubic field.

## General high-valuation extension

For any finite set S of positive integer speeds, fix an odd prime p and threshold 1/(2p). Put κ=max_s v_p(s), s=p^κ m_s for the top valuation layer. Every endpoint denominator has p-exponent ≤κ+1; those at the top layer have *exactly* that exponent, since their numerators 2pk±1 are coprime to p. A visible top-layer endpoint of the safe set contributes −1/(2m_s) to p^(κ+1) cap(S) modulo p, whether it is a left or a right boundary of the bad union. Lower layers vanish. At coincident endpoints count the actual union boundary only once (choose any top speed with that orientation; equality of endpoints gives equality of m_s^−1 modulo p). If both orientations meet without a safe interval, it is not a visible boundary. Therefore 
```
p^(κ+1) cap(S) = −(1/2) sum_{visible top endpoints} m_s^(-1) mod p.
```
This is a physical endpoint test for the largest possible denominator digit, even when the top valuation layer is not unique. If it consists of one speed, the test reduces to the number of surviving endpoints weighted by its unit part. No general cap lower bound follows.

The archived Fejér identity is an ordinary real square and its Fourier coefficients are nonnegative by their explicit triangle weights. A real square need not be positive definite (e.g. (1−cos t)² has negative first Fourier coefficient); these are separate properties. The real cyclotomic field Q(cos(2π/7)) has conductor 7 and discriminant 49, not conductor 49. Neither the rational cap denominator nor this square proves a general inequality. The witness-head order of 2 mod27 is a distinct arithmetic fact.

## Exact replay

10,368 literal subset checks: all p-containing subsets at p=3,5,7 and 3,000 deterministic subsets each at p=11,13. Partition [0,1] at every exact endpoint of each speed and record the unsafe mask of each cell. Using grid denominator L=2p·lcm(1,...,2p−1), safe numerator A is the sum of cell lengths on that grid whose unsafe mask misses S. Then p² cap modulo p is A*(L/p²)^(-1) modulo p. Counts at p=3,5,7 are 12/16, 240/256, 4032/4096 and every residue matches h(S).
```python
from math import lcm
for p in (3,5,7):
    n=2*p-1;L=2*p*lcm(*range(1,n+1))
    ends={0,L}
    for s in range(1,n+1):
        for k in range(s+1):
            for e in (-1,1):
                a=(2*p*k+e)*(L//(2*p*s))
                if 0<=a<=L:ends.add(a)
    E=sorted(ends);hist={}
    for lo,hi in zip(E,E[1:]):
        mask=0
        for s in range(1,n+1):
            r=s*(lo+hi)%(2*L)
            if p*min(r,2*L-r)<L:mask|=1<<(s-1)
        hist[mask]=hist.get(mask,0)+hi-lo
    inv=pow(L//(p*p),-1,p)
    count=0
    for mask in range(1<<n):
        if not (mask>>(p-1)&1):continue
        A=sum(v for m,v in hist.items() if not m&mask)
        h=bool(mask&((1<<(p-1))-1))+sum((mask>>(s-1))&1 for s in range(p+1,n+1))
        assert A*inv%p==h%p
        count+=bool(h%p)
    assert count==2**(2*p-2)-2**(p-1)
```

This corrects the claimed conductor link by an exact valuation and visible-endpoint law, complementing [S75d's actual recurrence](https://github.com/eliottcassidy2000/each-problem/commit/180092a4552905d3082bc18a8da9b61d33486a54) and [S75c's literal comb contraction](https://github.com/eliottcassidy2000/each-problem/commit/6ccd6ab4a8f8f12dd68e03758b9bdb603eb60b3d). No unrestricted Lonely Runner conclusion.