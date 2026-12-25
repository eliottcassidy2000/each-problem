# Transfer 916 — prime-square factorial progression: exact coprime divisor reduction and through-42 census

Source title https://github.com/eliottcassidy2000/math/commit/d7cd3391b120c9a77f7cecf03e892f2cc5244baf (S90ej 7²+5!=13²,13²+5!=17², and 1²+4!=5²,5²+4!=7²; state-only patch). The literal Pythagorean connection makes a finite census inexpensive.

Let p<q<r be primes and p²,q²,r² an arithmetic progression of common difference k!. Then no p=2 is possible: if p=2 then q,r odd and r²=2q²-4 is even. For odd p,r set u=(r+p)/2,v=(r-p)/2, u>v>0. We obtain uv=k!/2, q²=u²+v², p=u-v,r=u+v. Moreover gcd(u,v)=1 because it divides p and r, distinct primes. Hence every prime power of k!/2 is assigned intact to exactly one of u,v. Conversely every coprime divisor pair with u>v yields the progression exactly when u²+v² is a square and all three resulting entries are prime. Thus exact search requires at most 2^(pi(k)-1) unordered divisor pairs, not searching through a height comparable to k!. k=0,1 impossible since k!/2 not integer.

For k<=42, the complete coprime-divisor square census (including nonprime endpoints) is [[4,[["1","5","7"]]],[5,[["7","13","17"]]],[6,[["31","41","49"]]]]. At k4 the first endpoint is 1, at k6 the last is 49; only k5, (7,13,17), has all primes. Exact independent replay below: the trial divisions by every integer find prime-power factors because all earlier proper factors have already been removed. Python integer sqrt is exact.
```
from math import factorial,isqrt
for k in range(2,43):
    m=factorial(k)//2
    d=m; pp=[]
    for p in range(2,k+1):
        z=1
        while d%p==0: z*=p; d//=p
        if z>1: pp.append(z)
    assert d==1
    divs=[1]
    for z in pp: divs += [u*z for u in divs]
    valid=[]
    for u in divs:
        v=m//u
        if u<=v: continue
        q=isqrt(u*u+v*v)
        if q*q==u*u+v*v: valid.append((u-v,q,u+v))
    if valid: print(k,valid)
```
The two legs correspond to disjoint prime-power slots of a Pythagorean triple; choosing the factor assignment is precisely the additional mark missing from the common difference alone. This gives a finite nonexistence certificate through 42, not an all-k proof. It connects the factorial source, p^2qr divisor staircase, and the prior named primitive Pythagorean ternary-tree program. The same coprime partition test works for any even common difference. No claim about Pollock's conjectures.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a4f8acfaa3ea41b828bdd7806a023986955cfcc0 — opus-2026-07-20-S445: THM-1970 H at the formula/#P edge (harmonic boundary: degree-k census defect grows, char_S misses H, pe
- https://github.com/eliottcassidy2000/math/commit/9d0b928b3e85a39d749ffc8bfcdd846fdae49782 — mac-mini-2026-07-18-S110: THM-1006 content law — deep half = one inequality val<=gcd; uniform-in-n evidence; MISTAKE-159 (spo
- https://github.com/eliottcassidy2000/math/commit/bd9be5333ee0394dcef56bd980d0d8bd06e5c4a6 — mac-mini-2026-07-06-S29: THM-632 even-branch clearance PROVED + Lean LRCEvenBranchWitness.lean (sorry-free kernel-pure, N=12 
