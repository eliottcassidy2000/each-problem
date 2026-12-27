# Transfer 742 — crossing the seven-tail Bonferroni wall with a prime-23 witness

Source: mac-mini July 19 S126, [gap-level multi-peel and first all-height closures](https://github.com/eliottcassidy2000/math/blob/af57618a65b1b4223fb701de6d30aa32f871c19c/07-reflections/the-gap-level-multipeel-strata-ladder-and-the-first-allheights-closures-macmini-S126.md). Its direct one-train union bound at the gap endpoint 3/41 stops exactly at seven additional speeds, because 7·6/41>1. The k≤6 restricted-shape real problem has since been closed, including [six-far sharp 1/13](https://github.com/eliottcassidy2000/each-problem/commit/87e7f457fe33d0dd6f3106d5ab911b5983a5ef2b). Our earlier [seven-tail rank-one confinement at 1/12](https://github.com/eliottcassidy2000/each-problem/commit/2c53bdafbc65b0b5c534774d9c30373d99e586e2) was existential and could not exclude all slow charts. The following is an effective new all-big result at the actual gap endpoint. It does **not** close the mixed-height seven-far region or unrestricted LRC.

**Theorem.** For every six-element subset S of [1,13], and any seven integer speeds v_1,...,v_7 each at least 10^23, there is a time at which *all thirteen* distances exceed 3/41. Distinctness of the seven larger speeds is not required. Consequently any member of the seven-far stratum with M≤3/41 must have its smallest far speed below 10^23. The constant is intentionally conservative; proof does not scan up to it.

## 1. A marked prime grid supplies the core window

Put ρ=3/41 and β=2ρ=6/41. Each s∈S is a unit modulo 23 and forbids just two nonzero numerators j for which ||sj/23||<2/23. Of the 22 choices for j at least ten therefore give core distance ≥2/23. Fix t0=j/23. Margin 2/23−ρ=13/943. On I centered at t0 of length L=1/943, every core speed still strictly clears ρ by its Lipschitz bound 13L/2. Thus it suffices to find one point on I where all seven tails are good.

Let H=10^23, K=16384, R=10^6/L=943000000. Call a physical pair *short* if there are nonzero integers k,l with |k|,|l|≤K and |kv_i+lv_j|≤R. All nonzero linear combinations with only one coefficient nonzero exceed R since v_i≥H. Signs in a short relation must oppose.

## 2. Two uncorrelated pair edges already refund the seventh train

For any finite forest E on the seven owners, a pointwise inequality gives

    measure(∪ D_i ∩ I) ≤ Σ measure(D_i∩I) − Σ_{ij∈E} measure(D_i∩D_j∩I),

where D_i={||v_i t||≤ρ}. Indeed the induced forest on k present owners has at most k−1 edges. The single-train periodic error gives normalized total bad mass at most 7β+7β(1−β)/(HL).

If a pair is not short its actual overlap fraction on I is >1/70, as follows. On the phase circle convolve the indicator of the centered arc of length β−2h, h=1/100, with normalized uniform mass on [−h,h]. This continuous trapezoid f is between 0 and the bad indicator, mean β−2h, and |fhat(k)|≤1/(2π²h k²)≤1/(18h k²) for k≠0. Absolute coefficient sum <23, and truncation at K has uniform error at most T=1/(9h K)=25/36864. Thus the pair product differs from the truncated product by at most (2+T)T. For every nonconstant retained Fourier term frequency magnitude >R; its mean integral over I has absolute value ≤1/(π R L)≤1/(3·10^6). The normalized overlap is therefore at least

    (β−2h)^2 − (2+T)T − 23²/(3·10^6)
    = 515026945071863/35693789184000000 > 1/70.

Any two different nonshort edges form a forest. Subtracting their lower overlaps from 7β leaves a strict deficit, even after the stated periodic error. Consequently in a hypothetical bad board at most one of the 21 pairs is nonshort.

## 3. Short pair rates glue; exact shifted overlap bounds the rate register

Choose an anchor i0 not incident with the possible nonshort pair. Write all seven relations to this anchor as

    v_i = u_i v_0 + δ_i, u_i=n_i/m_i>0, gcd(n_i,m_i)=1,
    1≤n_i,m_i≤K, |δ_i|≤R

with u_0=1,δ_0=0. For any other short relation m v_j−n v_i=d with reduced m,n≤K, |d|≤R,

    |m u_j−n u_i| v_0 ≤(2K+1)R.

If the rational coefficient is nonzero its magnitude is ≥1/K². But (2K+1) R K²<H. Hence the coefficient vanishes. All short physical ratios agree with the common positive rates; no claim that the physical speeds themselves are rationally proportional is made.

The exact common-phase overlap minimum for reduced positive coprime rates a,c, with arbitrary shifts of both bad arcs, is

    P(a,c) = β² + [max(0,r+s−1)−rs]/(ac),
    r={aβ}, s={cβ}.

To prove it, stretch common phase by ac. The a and c tooth centers have differences sampling every residue modulo ac once by coprimality. Summing pair intersections is precisely the periodized overlap of two intervals of lengths aβ and cβ divided by ac. Write each length as its integer floor plus fractional residue. Projection to the unit circle is a constant count plus one residual arc. The minimum common residual intersection is max(0,r+s−1), attained with appropriately opposite-centered residuals, proving the formula including overlong intervals. In particular P(a,c)≥β²−1/(4ac). If ac≥28, P≥ℓ=2351/188272 and 2ℓ−(7β−1)=55/94136>0.

For a short physical pair, let v_i=aω, v_j=cω+e with reduced a,c≤K and |e|≤R (by consistency with its directly selected relation). On a full period of ω in I, freeze e t at the left endpoint. The second bad indicator can change only within |e|/ω of its two endpoints, a common-phase measure at most 4|e|/ω. The two partial periods cost at most 2/ω of physical length. Thus normalized actual overlap ≥P(a,c)−E, where

    E=(K/H)(4R+2/L)<6.181·10^−10.

For nonshort pairs the previous >1/70 bound also exceeds ℓ. Therefore two edges having reduced product ac≥28 contradict coverage by the forest inequality, since 2(ℓ−E)>(7β−1)+7β(1−β)/(HL). **At most one rate pair has reduced product ≥28.**

Take the primitive integer rate profile (scale rationals u_i to primitive integers). If any rate is divisible by 23 then, since primitive, some other rate is not. Every cross pair from these two groups has reduced numerator or denominator divisible by 23. If its reduced product is <28 the pair must be (1,23), and the exact formula gives P(1,23)=18/943>ℓ. Otherwise the product bound applies. There are at least six cross edges, so taking two yields the same contradiction. Therefore **all seven primitive rates are units modulo 23**.

For context, a separate ideal common-phase atlas (not used in the physical proof) gives 617 primitive sorted seven-rate profiles whose maximum spanning-tree weight under exact shifted overlap P is ≤1/41. This is an upper bank, not a classification of realizable covers. Reduced products≥28 occur at most once, so choose an anchor avoiding that edge, and its other ratios come from the 75 fractions a/c with ac<28. Exact tree pruning enumerates the bank; largest rate30, largest lcm60, no seven-distinct profile, no rate divisible23. Its counts by number of distinct rates 1..7 are [1,48,231,260,75,2,0]. The prime exclusion proof above does not depend on this finite enumeration.

## 4. The prime-23 grid now gives the physical time

Choose a new anchor avoiding the endpoints of both the possible nonshort edge and possible reduced-product-≥28 edge. At most four vertices are forbidden, so one exists. All its direct short relations are consistent reduced n_i/m_i with n_i m_i<28, coefficients ≤27 and residual integer |d_i|≤R. Let A_0=lcm(m_1,...,m_6)≤27^6 and A_i=A_0 n_i/m_i≤27^7. This is the same primitive profile (the lcm construction is primitive), hence 23∤A_i.

Write v_0=N A_0+r_0, 0≤r_0<A_0. Then

    v_i=A_i N+B_i, B_i=(n_i r_0+d_i)/m_i∈Z,
    |B_i|≤27^7+R.

Here N≥H/27^6−1. At the slow time t0=j/23, choose the fast phase u=k/23. Each unit A_i forbids exactly three k mod23 for which ||A_i k/23+B_i t0||<2/23. Seven owners forbid at most 21 of 23, leaving at least two k. Pick one. There is a time t satisfying {N t}=k/23 at distance ≤1/(2N) from t0 (round N t0−k/23 to the nearest integer). At this time every tail's norm differs from the good grid norm by at most (27^7+R)/(2N)<13/943. The core displacement is ≤13/(2N)<13/943, and t lies in I. Thus all thirteen norms strictly exceed ρ, contradicting the hypothetical cover.

All constants are explicit. This crosses the k=7 large-tail obstruction via the two-pair refund, a unit rate signal, and one shared **physical** phase witness. It avoids the erroneous inference that the finite q≤41 sweep extends to unbounded height. The remaining mixed-size branch includes any seven-tail profile with min below H, and is not settled here.

## 5. Archive connections

- [Rank-one boundary energy and dipoles](https://github.com/eliottcassidy2000/abstract-structures/commit/c158bd22cb916acb2dc22ce4cb3db1353c9ee66d) retains boundary residuals instead of merging them into a scalar mode. Here the actual relation d_i is the residue that makes B_i an integer; without that named mark the prime-grid line does not exist.
- [23 and prime blocks](https://github.com/eliottcassidy2000/numerology/commit/811775398e2d2d38b7c2f9cddf6e57ced30c844) is a useful exact numeral echo: in our construction 7·3=21<23 because each unit tail bans three named values, independently of how the Petersen/prime block count was derived.
- [Quarter-phase comb translation](https://github.com/eliottcassidy2000/translations/commit/016211e3b1deb007316d77733c56533032f2cbed) makes phase shifts literal coordinates. The present overlap formula is on that register, and the final integer chart converts it back to an actual rational time rather than asserting equidistribution.
- [Peer derivative-residue isolation](https://github.com/eliottcassidy2000/each-problem/commit/2aa8a6cc6f4f077d8e103f91c628841177552189) distinguishes named ghost bits from Boolean aggregate masks. Our mark is the unit status of each named rate, so it preserves exact forbidden residue counts; scalar asymptotic rank alone would not suffice. Next: use a smaller harmonic bank and shorter coherent pair relation bound for a radically smaller H, and attack the mixed branch by retaining the prime-23 grid in the six-remaining peeling recursion.

## Replay — exact rational constants and shifted pair formula

```python
from fractions import Fraction as F
from math import gcd,ceil,floor,lcm
from itertools import combinations
import random
beta=F(6,41);rho=beta/2;K=16384;L=F(1,943);R=943000000;H=10**23
h=F(1,100);T=F(1,9)/h/K
p=(beta-2*h)**2-(2+T)*T-F(23**2,3*10**6)
ell=beta*beta-F(1,112)
E=F(K,H)*(4*R+2/L)
bad=7*beta*(1-beta)/(H*L)
nmin=H//27**6-1
assert p>F(1,70)>ell
assert (2*K+1)*R*K*K<H
assert 2*F(1,70)-(7*beta-1)>bad
assert 2*(ell-E)-(7*beta-1)>bad
assert F(738,38663)>ell
assert F(27**7+R,2*nmin)<F(13,943)
assert F(13,2*nmin)<F(13,943) and 2*nmin>1/L

def bands(v,phase):
    out=[]
    for k in range(floor(phase-rho),ceil(v+phase+rho)+1):
        l=max(F(0),(k-rho-phase)/v);r=min(F(1),(k+rho-phase)/v)
        if l<r:out.append((l,r))
    return out
def overlap(a,c,phase):
    A=bands(a,F(0));B=bands(c,phase);i=j=0;res=F(0)
    while i<len(A) and j<len(B):
        l=max(A[i][0],B[j][0]);r=min(A[i][1],B[j][1])
        if r>l:res+=r-l
        if A[i][1]<B[j][1]:i+=1
        else:j+=1
    return res
def weight(x,y):
    z=x/y;a,c=z.numerator,z.denominator
    r=6*a%41;s=6*c%41
    return F(36*a*c-r*s+41*max(0,r+s-41),1681*a*c)
count=0
for a in range(1,41):
    for c in range(a,41):
        if gcd(a,c)>1:continue
        exact=weight(F(a),F(c))
        assert min(overlap(a,c,F(0)),overlap(a,c,F(1,2*a)))==exact
        for j in [1,4,7,11,19]:
            assert overlap(a,c,F(j,23*a))>=exact
            count+=1
assert count==2450

# Independent ideal-rate-profile bank (not needed by the physical proof).
D=F(1,41);scale=10**8
R0=sorted({F(a,c) for a in range(1,28) for c in range(1,28) if a*c<28})
assert len(R0)==75
W=[[weight(x,y) for y in R0] for x in R0]
W0=[[int(scale*w) for w in a] for a in W]
def mst(p,W):
    best=[W[p[0]][x] for x in p];best[0]=-1;s=0
    for _ in range(len(p)-1):
        k=max(range(len(p)),key=lambda j:best[j])
        s+=best[k];best[k]=-1
        for j in range(len(p)):
            if best[j]>=0:best[j]=max(best[j],W[p[k]][p[j]])
    return s
seen=set();vis=[0]*8;passing=[0]*8
def rec(p,lo):
    d=len(p);vis[d]+=1
    if mst(p,W0)>scale*D:return # rounded down, hence safe
    passing[d]+=1
    if d==7:
        if mst(p,W)>D:return
        u=[R0[x] for x in p];l=lcm(*(x.denominator for x in u))
        v=sorted(int(x*l) for x in u);g=gcd(*v)
        seen.add(tuple(x//g for x in v));return
    for k in range(lo,len(R0)):rec(p+[k],k)
rec([R0.index(F(1))],0)
assert vis==[0,1,75,2850,8130,16817,29184,46087]
assert len(seen)==617 and max(max(p) for p in seen)==30
assert max(lcm(*p) for p in seen)==60
assert [sum(len(set(p))==k for p in seen) for k in range(1,8)]==[1,48,231,260,75,2,0]
assert all(all(v%23 for v in p) for p in seen)

P=sorted(seen);rng=random.Random(742);checks=0
for S in combinations(range(1,14),6):
    J=[j for j in range(1,23) if all(min(v*j%23,-v*j%23)>=2 for v in S)]
    assert len(J)>=10
    for _ in range(5):
        A=P[rng.randrange(len(P))]
        B=[rng.randint(-10000,10000) for _ in A]
        j=J[rng.randrange(len(J))]
        KK=[k for k in range(23) if all(min((a*k+b*j)%23,(-a*k-b*j)%23)>=2 for a,b in zip(A,B))]
        assert len(KK)>=2
        checks+=1
assert checks==8580
```
