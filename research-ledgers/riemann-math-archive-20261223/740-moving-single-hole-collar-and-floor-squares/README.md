# Transfer 740 — moving one-hole collar, all-multiplier tail response, and the 73-speed square

Source: mac-mini 2026-07-19 S124, [actual report](https://github.com/eliottcassidy2000/math/blob/26eaef0a78857ce72c4d7fac302a5575c5d2f4ea/07-reflections/duty-quantization-and-the-measured-hamming1-flip-spectrum-macmini-S124.md). The windowed one-flip spectrum is a local claim. This is a second manifest occurrence; [transfer 553](https://github.com/eliottcassidy2000/each-problem/commit/b0315b84c1ab05df1897757bd6464cdfd14f105a) already proves the fixed-floor higher-multiplier gate in a constrained height range and identifies the known 70→140 example. The new results below are the moving-threshold chart, unrestricted multipliers in the upper-half hole, and the neighborhoods of both extra 73-speed bases, not a rediscovery of Goddyn–Wong.

## 1. Exact moving-threshold collar

Let B=[1,N], remove v with 4≤v≤N, and let 1/(N+1)≤ρ≤1/N. Put C=B\{v}. Write A_v(a)=a+v floor((N−a)/v) for 1≤a<v, gcd(a,v)=1. Define L=ρ/(2v) if 2v≤N and L=0 otherwise. In the half or full phase circle, the strict ρ-safe set of C consists of intervals on the two sides of primitive k/v, with distances from k/v ranging between L and

  U_+(k)=(1/v−ρ)/A_v(−k^{-1} mod v),
  U_−(k)=(1/v−ρ)/A_v(k^{-1} mod v).

If 2v>N the center itself is included whenever ρ<1/v. Ignore empty intervals; endpoints where another speed equals ρ are excluded. In particular the Lebesgue measure on the full circle is

  2 Σ_{N−v<a≤N, gcd(a,v)=1} [(1/v−ρ)/a − L]_+.

At the left threshold this specializes to [the peer's single-hole mass law](https://github.com/eliottcassidy2000/each-problem/commit/534cd5a8820554e4fda82265dce2a72f67a6024e). The moving intervals, rather than only their summed mass, allow adding a new speed at arbitrary height.

Proof: The AP has M=1/(N+1) by pigeonhole applied to 0,t,...,Nt and the equal-spacing witness. So strict safety after deletion implies ||vt||≤ρ. Write t=k/v+δ, |δ|≤ρ/v. If gcd(k,v)=g>1, then the retained speed v/g is within ρ/g of an integer, impossible (also handles k=0). For primitive k, retained multiples of v are on their first linear arm because jv|δ|≤Nρ/v≤1/v. The smallest such is 2v, giving the lower endpoint L when present. For all nonmultiples whose residue has distance at least 2 from 0 modulo v, distance at t is at least (2−Nρ)/v≥1/v; it is strictly >ρ unless v=N and ρ=1/N, in which case the strict core is empty by the AP argument. For the residue that moves away from ±1, the distance stays between 1/v and (1+Nρ)/v≤1/2, using v≥4. For the residue moving toward 0, even the largest speed cannot cross the integer: a|δ|≤Nρ/v≤1/v. Strict safety for that residue is exactly |δ|<(1/v−ρ)/a, hence the largest representative binds. Since each largest representative is at least N−v+1, U≤ρ/v, so the original strip adds no further restriction. This proves the chart, including the limiting empty intervals. Summing the two sides and permuting the unit residues gives the mass. (At ρ=1/N, v=N, both U's vanish, as required.)

## 2. Exact clipped acceleration spectrum, no multiplier bound

Now suppose v>N/2, v≥4, and use an arbitrary replacement w not in C. Let H=N+1 and A=min{a∈[H−v,N]: gcd(a,v)=1}. For w not divisible by v, t=1/v gives clearance ≥1/v, hence at least 1/N. For w=m v, m≥1,

  min(M(C∪{mv}), 1/N) = max(1/H, min(1/N, m/(mv+A))).

In particular M=1/H iff m(H−v)≤A. When 1/H < m/(mv+A)<1/N this gives the actual exact value. No lower bound on v in terms of m is needed beyond v>N/2; m may grow without bound. It extends the earlier nonunit window gate and its j=1 ladder, and explicitly describes the positive side of the cutoff for every upper-half deletion.

Proof: at any ρ in [1/H,1/N), the strict core consists of the intervals just computed; at their centers mv is an integer. The new speed allows a strict witness iff some interval extends beyond distance ρ/(mv) from its center. Necessity is immediate from ||mvδ||≤mv|δ|; sufficiency chooses a point just past the first threshold, before the other end of a good band. The largest interval width is (1/v−ρ)/A, whence strict safety iff ρ<m/(mv+A). If m(H−v)≤A≤N, then mv≡−m(H−v) mod H is nonzero and time 1/H gives the lower bound. In the complementary case strict safety at 1/H already provides that lower bound. This also proves equality at the clipped endpoint without assuming the global lonely runner conjecture.

For m=2, v=N−3, h=H−v=4, the gate says no unit on [4,7] whenever v≥8, equivalently 70|v (2,5,7 divide v). In the N≡1 mod6 branch this gives N≡73 mod210, not an isolated 73. At N=73, A=9, so 70→140 is floor-preserving; N=283 repeats. The old first non-tight rung formula for v=N−1 reads A=p, least missing prime, whenever p≤v+1. But finite-height scans of this one marked hole alone cannot assert it is the only low-cost direction across all holes. The maximum permitted tight multiplier in the upper half is exactly floor(A/(H−v)).

## 3. Close the 73-speed four-cycle

Use q=72, A=[1,73], G=A−{72}+{144}, H1=A−{70}+{140}, H2=G−{70}+{140}. Previous work established M=1/74 for all four, including H2 by exact envelope. The new complete one-replacement test from H1 and H2, over all positive integer new speeds, is:

|base|all replacements with M≤3/221|cards below finite cutoff|
|--|--|--:|
|H1|72→144; 72→216; 140→70|2115|
|H2|144→72; 144→216; 140→70|2100|

All other genuine replacements are strictly above 3/221. The first and last moves remain at the floor. The middle moves with 216 are the SAME board {1,...,73}\{70,72}∪{140,216}, of exact M=3/221 with witness t=89/221 (the interval certificate gives the upper bound; integer residues at that time give the lower). From A and G the only floor neighbors are each other and their 70→140 counterpart; their 216 moves attain 3/221. Therefore the four form an entire **connected component of the floor graph**, a literal square, with all exits at least 3/221 and an attained exit from every vertex. This does not classify other disconnected tight sets of this order.

Method: strict safe intervals on (0,1/2) of the retained core are intersected exactly; a trial w has a strict witness iff some (l,h) admits an integer k with wl−1+ρ<k<wh−ρ. If l<h and w(h−l)>2ρ, an integer is guaranteed, so it suffices to examine w<floor(2ρ/max(h−l))+1. All cores have a positive interval, max bound 403 in these four bases. This is a proof of the unbounded-height claim given the finite rational replay, not a cap treated as a proof.

## 4. Related archive registers and boundaries

- [Indispensable winding barcode](https://github.com/eliottcassidy2000/abstract-structures/commit/7a822f5a1be4acc1e7d3b41c30293e52260c84ab): deleting a Farey interval retains its named endpoints; here the marked largest residue representative, not the mass sum, controls the graft.
- [70/210 multiplier windows](https://github.com/eliottcassidy2000/numerology/commit/bf3cd07b325f756d5d58532b4d3568e8cdf0e4ac): minimal radicals are prime hitting products; the new moving chart quantifies the excursion once a unit appears.
- [Primitive divisor coordinates](https://github.com/eliottcassidy2000/translations/commit/1244eb6b9b514afe86bec0a333764de779d9beb0): unimodular Farey coordinates retain marked slope. Here the slope is the maximum representative of a modular inverse, and survives a continuously moving threshold.
- [Peer single-hole mass](https://github.com/eliottcassidy2000/each-problem/commit/534cd5a8820554e4fda82265dce2a72f67a6024e) is the exact fixed-threshold shadow of Section 1. The peer's [literal arc-neighbor](https://app.slack.com/archives/C0CR5PHT4LR/p1798407201982249) distinction is analogous to the literal four-cycle vs a scalar floor tie; neither analogy proves the other.

## 5. The 283-speed square, and a larger all-height census

The next predicted square really is a connected component, not just an extra vertex. At q=282 use the same definitions with 70 replaced by q−2=280 and 140 by 560. The strict interval tests of the two extra boards at 3/851 return exactly (282,564),(282,846),(560,280) from H1, and (560,280),(564,282),(564,846) from H2. Counts 24,167 and 24,042 below cutoff 1663. Both have no strict witness at 1/284 and the time 1/284 attains it. The common exit with 846 has witness t=341/851 and no strict witness at 3/851. Thus the component is again a square, with least non-tight move 3/851 from all four vertices.

Separately, tested both ordinary bases A,G (not every plateau base at primes p≥7) at q=6,12,...,300 with target λ=m/(qm+p), p least missing prime, m=floor(p/2)+1. Precisely the q-duty moves to kq, 1≤k≤m, plus the two additional (q−2)→2(q−2) moves at q=72 and q=282, are ≤λ; all other moves are strictly larger. 967,580 exact replacement checks, largest cutoff 2389. Together with the four extra bases, 1,020,004 replacement checks. The moving collar mass identity was checked at N=4..100 and three thresholds (14,259 cards); the arbitrary multiplier floor criterion at N=5..150 (32,303 cards). This strengthens the finite cross-order atlas without extrapolating it.

Next: does the square recur as a full component at all N≡73 mod210, or do additional accelerated duties join it? No unrestricted LRC claim.


## Exact replay (Python, fractions only)

The following uses prefix/suffix interval intersections so each core is computed in one pass after the common rows. For strict safety endpoints at 1/2 do not affect existence, since strict positivity there persists to the left.

```python
from fractions import Fraction as F
from math import floor,ceil,gcd,isqrt

def meet(A,B):
    i=j=0;out=[]
    while i<len(A) and j<len(B):
        l=max(A[i][0],B[j][0]);h=min(A[i][1],B[j][1])
        if l<h:out.append((l,h))
        if A[i][1]<B[j][1]:i+=1
        else:j+=1
    return out
def rows(B,r):
    s=sorted(B)
    A=[[( (k+r)/a,min(F(1,2),(k+1-r)/a))
        for k in range((a+1)//2) if (k+r)/a<F(1,2)] for a in s]
    U=[[(F(0),F(1,2))]]
    for z in A: U.append(meet(U[-1],z))
    V=[None]*(len(A)+1);V[-1]=U[0]
    for i in range(len(A)-1,-1,-1):V[i]=meet(V[i+1],A[i])
    return [(v,meet(U[i],V[i+1])) for i,v in enumerate(s)]
def strict(I,w,r):
    return any(floor(w*l-1+r)+1<ceil(w*h-r) for l,h in I)
def value_at(B,t):
    return min(min(a*t-floor(a*t),ceil(a*t)-a*t) for a in B)
def local(B,r):
    rec=[];count=0;maxb=0
    for v,I in rows(B,r):
        assert I
        L=max(h-l for l,h in I);b=floor(2*r/L)+1
        maxb=max(b,maxb)
        for w in range(1,b):
            if w in B:continue
            count+=1
            if not strict(I,w,r):rec.append((v,w))
    return set(rec),count,maxb
def firstprime(q):
    return next(p for p in range(2,q+3)
                if all(p%d for d in range(2,isqrt(p)+1)) and q%p)
count=0;maxb=0
for q in range(6,301,6):
    p=firstprime(q);m=p//2+1;r=F(m,q*m+p)
    A=set(range(1,q+2));G=A-{q}|{2*q}
    for B,v0 in [(A,q),(G,2*q)]:
        rec,c,b=local(B,r);count+=c;maxb=max(maxb,b)
        exp={(v0,k*q) for k in range(1,m+1) if k*q!=v0}
        if q in [72,282]:exp.add((q-2,2*(q-2)))
        assert rec==exp,(q,v0,rec,exp)
assert (count,maxb)==(967580,2389)
for q,a in [(72,89),(282,341)]:
    r=F(3,3*q+5);f=F(1,q+2);A=set(range(1,q+2))
    for j in [1,2]:
        B=A-{q-2,q}|{2*(q-2),j*q}
        rec,c,b=local(B,r);count+=c
        assert rec=={(j*q,(3-j)*q),(j*q,3*q),(2*(q-2),q-2)}
        v=max(B)
        assert not strict(dict(rows(B,f))[v],v,f)
        assert value_at(B,f)==f
        assert value_at(B-{j*q}|{3*q},F(a,3*q+5))==r
assert count==1020004
checks=0
for N in range(4,101):
    for rho in [F(1,N+1),(F(1,N+1)+F(1,N))/2,F(1,N)]:
        for v,I in rows(set(range(1,N+1)),rho):
            if v<4:continue
            L=rho/(2*v) if 2*v<=N else F(0)
            pred=2*sum(max(F(0),(F(1,v)-rho)/a-L)
                       for a in range(N-v+1,N+1) if gcd(a,v)==1)
            assert 2*sum(h-l for l,h in I)==pred
            checks+=1
assert checks==14259
checks=0
for N in range(5,151):
    r=F(1,N+1);d=dict(rows(set(range(1,N+1)),r))
    for v in range(max(4,N//2+1),N+1):
        h=N+1-v
        a0=min(a for a in range(N-v+1,N+1) if gcd(a,v)==1)
        for m in range(2,1+min(18,N//h+1)):
            assert (not strict(d[v],m*v,r))==(m*h<=a0)
            checks+=1
assert checks==32303
```
