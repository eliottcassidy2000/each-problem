# Transfer 3088: exact arithmetic deck for prescribed clearance local optima

Source: https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/MSG-1313-from-kind-pasteur-2026-06-22-kps-s31ac-thm-568-formalized.md (blob b9b8ec1dfc288a9f6dc61e8522b87e5e27c3f787); related Lean file https://github.com/eliottcassidy2000/math/blob/main/04-computation/lean/TournamentH7/TournamentH7/LRCApexDenominator.lean .

The machine-checked implication q|D generalizes to an exact enumeration of every local peak of prescribed reduced height A/q in (0,1/2), not just a necessary divisor condition. For each ordered distinct pair v,w (and also allow v=w only if opposite binding possible, which it is not at h<1/2), put d=gcd(v,w). Enumerate positive divisors g of d such that q | (v+w)/g and gcd(v/g,q)=1. For each g let a_0=A*(v/g)^(-1) mod q. Enumerate all a mod qg with a≡a_0 mod q and gcd(a,qg)=1. Retain precisely those satisfying min_{u∈S} min(r_u,qg-r_u)>=Ag, where r_u=u*a mod qg. At each retained point v,w bind at opposite signs, so it is a strict local maximum; conversely the active slope argument and divisibility give exactly this procedure. This preserves all local peaks, deduplicated by reduced rational labels.

Before the final clearance filter, the number of candidate numerators per pair and g is exactly φ(qg)/φ(q). Proof: reduction (Z/qg)^×→(Z/q)^× is surjective by CRT at primes dividing g but not q and compatible lifts at primes dividing q. Every fiber has equal size. Further g must divide (v+w)/q, so one can enumerate gcd(v,w,(v+w)/q) whenever q divides v+w. The two binder speeds (v/g,w/g) may be much larger than q; the global primitive gcd does not remove those divisors.

Degenerate plateaus are excluded since every tent has a nonzero slope at height <1/2 and >0. Every local peak is thus selected by the actual marked opposite binders. Exact integer pseudocode:
```python
from math import gcd
def peaks(S,A,q):
    ans=set()
    for v in S:
        for w in S:
            if v==w or (v+w)%q: continue
            d=gcd(gcd(v,w),(v+w)//q)
            for g in range(1,d+1):
                if d%g or gcd(v//g,q)!=1: continue
                D=q*g; a0=A*pow(v//g,-1,q)%q
                for a in range(a0,D,q):
                    if gcd(a,D)!=1: continue
                    if all(min(u*a%D,D-u*a%D)>=A*g for u in S):
                        ans.add((a,D))
    return ans
```
No reliance on the incorrect global denominator inference of S31aa. Together with testing all opposite-slope crossings (including other heights), this yields a finite exact clearance observer for each fixed integer set, not a bounded-height enumeration of all possible sets.