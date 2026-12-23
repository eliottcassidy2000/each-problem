# S5951 — Finite factor-budget classification of the 20p return rail through five factors

Source: [archived exact-return search](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_20p_exact_return_search_20261209/README.md). Its classification through Ω(u)=4 is inherited. Here the terminal two-factor search replaces the large last-prime interval with a finite divisor seam and extends the classification to Ω(u)=5.

For a return of 20p with p prime other than 2,5, the archive derives m=4u, 11σ(u)=12u−60, p=(2u−21)/11, u odd, every prime factor of u at least 13, and gcd(u,σ(u))=1. We search the stronger equation with the latter necessary conditions, whether or not p is prime. All partial blocks must have gcd(A,B)=1 where B=σ(A).

## Exact two-sided and terminal bounds

Write u=Av, gcd(A,v)=1, and D=12A−11B, C=11B. D>0. If k prime factors remain with multiplicity and the least is t, then

    t > C/D,   12A t^k−60 ≤ C(t+1)^k.

The first follows from σ(v)/v≥1+1/t and σ(u)/u<12/11; the second from v≥t^k and σ(v)/v≤(1+1/t)^k. The normalized second inequality is monotone in t and supplies a finite upper endpoint. Strictly increasing prime blocks A t^e, B(1+t+...+t^e) preserve the gcd condition and D>0. At k=1 the next prime is forced to be (C+60)/D.

At k=2 **do not scan the upper interval**. For the repeated prime t² the exact equation is D t²−Ct−(C+60)=0; solve using the square discriminant C²+4D(C+60). For distinct primes t<w,

    (Dt−C)(Dw−C)=C²+D(C+60)=12(11AB+5D).

Both factors are positive by the lower bound. Enumerate every positive divisor x of N=C²+D(C+60) with x<N/x. Require x≡N/x≡−C mod D; t=(x+C)/D and w=(N/x+C)/D must be primes greater than the preceding block prime. Check the actual equation and gcd at the leaf. This is a reversible seam, not a heuristic product-size cutoff. The two terminal directions are exactly a repeated-prime square and a distinct-prime pair.

## Replayed results

| Ω | recursive visits | ordinary candidate positions | one-factor terminals | two-factor terminals | divisor positions | solutions u |
|---:|---:|---:|---:|---:|---:|---|
| 1 | 1 | 0 | 1 | 0 | 0 | 71 |
| 2 | 1 | 0 | 0 | 1 | 14 | 731,1391 |
| 3 | 19 | 11 | 6 | 6 | 290 | none |
| 4 | 260 | 210 | 84 | 87 | 5942 | none |
| 5 | 10525 | 13195 | 3519 | 3694 | 537680 | none |

Ordinary positions count odd integers in the bounded interval before prime filtering; divisor positions count all positive divisors before ordered-pair filtering. Largest terminal N at budget five: 12961621519122960, largest ordinary upper endpoint 9240. Exact integer arithmetic, factor recursion with primality checks using the deterministic 64-bit Miller–Rabin bases 2,325,9375,28178,450775,9780504,1795265022; all tested candidates were below 2^64 (the replay rejects otherwise). Below is a simpler independently reproducible reference using unrestricted exact integer factorization in Sage. The result is the **three-pair list 220↔284, 2620↔2924, 5020↔5564 through Ω=5**, not unrestricted classification. Budget six is a new finite target, not claimed checked.

```python
# SageMath
from sage.all import ZZ, gcd, divisors
def search(k0):
    found = []
    def rec(A,B,k,prev):
        D=12*A-11*B; C=11*B
        if D<=0 or gcd(A,B)!=1: return
        def finish(U,S):
            if 12*U-11*S==60 and gcd(U,S)==1: found.append(U)
        def good(t): return t>prev and t>=13 and ZZ(t).is_prime()
        if k==0: finish(A,B); return
        if k==1:
            if (C+60)%D==0 and good((C+60)//D):
                t=(C+60)//D; finish(A*t,B*(t+1))
            return
        if k==2:
            disc=C*C+4*D*(C+60)
            z=disc.isqrt()
            if z*z==disc and (C+z)%(2*D)==0:
                t=(C+z)//(2*D)
                if good(t): finish(A*t*t,B*(1+t+t*t))
            N=C*C+D*(C+60)
            for x in divisors(N):
                y=N//x
                if x>=y or (x+C)%D or (y+C)%D: continue
                t,w=(x+C)//D,(y+C)//D
                if good(t) and good(w): finish(A*t*w,B*(t+1)*(w+1))
            return
        L=max(ZZ(13),prev+1,C//D+1)
        ok=lambda t: 12*A*t**k-60<=C*(t+1)**k
        if not ok(L): return
        lo,hi=L,2*L
        while ok(hi): hi*=2
        while hi-lo>1:
            mid=(hi+lo)//2
            if ok(mid): lo=mid
            else: hi=mid
        for t in range(int(L)+(int(L)%2==0),int(lo)+1,2):
            t=ZZ(t)
            if B%t==0 or not t.is_prime(): continue
            q,s=ZZ(1),ZZ(1)
            for e in range(1,k+1):
                q*=t; s+=q
                if 12*A*q<=11*B*s: break
                if gcd(A*q,B*s)==1: rec(A*q,B*s,k-e,t)
    rec(ZZ(1),ZZ(1),k0,ZZ(11))
    return sorted(found)
for k in range(1,6): print(k,search(k))
```

## Structural dictionary

* The prior p²qr F=U+S board distinguishes repeated and distinct slots; terminal discriminant versus divisor pair does the same in an exact valuation-sensitive search.
* The old 20,41,42 seam distinguishes equal σ from equal actual return: the constant 60 remains present in both terminal quadratics, rather than discarded as a normalized shape.
* Ferrers divisor indexing becomes a two-coordinate hyperbola whose two positive factors must carry the same residue −C mod D. This preserves the named prime-factor interface. Compare the peer's [oriented actual-vs-slot deletion obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798066747901279): merely matching scalar totals does not match the marked faces. Here the divisibility and congruence are both necessary and sufficient for the two-factor equation, with primality and gcd separately checked.
