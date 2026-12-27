# Transfer 755 — exact two-accelerator contact slack and hidden first-portal switch

Source [opus S396 / THM-1235](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce) asks whether the slack-one Farey rungs below 3/41 can occur. It also corrects its predecessor's gap terminology. The mathematical issue is that the raw integer slack controls a *named contact*; one cannot order all maxima by raw slack without controlling the contact sum and reduction.

## 1. Exact existing gap coverage and the missing scope

Write M=D/S at a named increasing/decreasing contact, and M=P/Q reduced. Then

    14D−S = gcd(D,S)(14P−Q).

Thus the reduced excess is dilation-invariant, whereas the contact's actual excess is not; even on a primitive family the contact can have nontrivial content. Slack zero is exactly M=1/14; non-extremal positive slack is at least one, but the assertion excludes potential counterexamples M<1/14. A single new strict rung below 3/41 would not prove accumulation at 1/14; unbounded realized denominators with reduced excess/denominator tending to zero are needed.

The archive's D=2 rung is in fact attained: the [all-height S128 one-replacement classification](https://github.com/eliottcassidy2000/each-problem/commit/ab0f1f17862b302fc543795e7bc0c392cf765ce0) gives 10→20 and 13→26 with M=2/27. The [two-far theorem](https://github.com/eliottcassidy2000/each-problem/commit/ef8dae6946fb1e643e7ce32a4e42728ec7d921c5) also gives exactly two two-far equality boards at 2/27 and all three-far boards strictly above 3/40. Combine these with the sharp [four-far](https://github.com/eliottcassidy2000/each-problem/commit/47144e07387152a3d095bb5cf67ddad57851de47), [five-far](https://github.com/eliottcassidy2000/each-problem/commit/99fad6b862aceff631f8d4d6786d4a94ab0a0125), and [six-far](https://github.com/eliottcassidy2000/each-problem/commit/87e7f457fe33d0dd6f3106d5ab911b5983a5ef2b) floors of 1/13. This certifies the complete restricted band M≤3/41 for all 13-sets with **at least seven** entries in [1,13]: the only cards are the AP, its 12→24 floor neighbor, and its 12→36 card at 3/41. The unrestricted seven-or-more-far branch remains open.

We now extend the named-contact question in a different direction, following the [two-clock limit](https://app.slack.com/archives/C0CR5PHT4LR/p1798415246802509), the [root portal question](https://app.slack.com/archives/C0CR5PHT4LR/p1798415310004169), and the [hidden tangency](https://app.slack.com/archives/C0CR5PHT4LR/p1798415352705439). The extra accelerator changes the runner count, so this is not an attempted inference of the unrestricted 13-speed gap from the new model.

## 2. Exact finite-height peak around the tangent ratio

Let q≥3, B={1,…,q−1,q+1}, p=least prime not dividing q, and V=B∪{qm,qn}, for integers n>m≥1. Write

    n=(q−1)m+h,
    E=m/(qm+max(p,h)),
    L=(n−p)/(qn+p).

Assume

    2n>(q+3)p,       n−p ≤ m(q+1) ≤ (q−1)n+2p.          (A)

For q≥4 and every fixed integer h these hold for all sufficiently large m (with n>m). For q=3 they hold eventually if h≥−2. Then

    M(V)=max(E,L).                                         (1)

This is an exact contact-switch formula, not just its limit.

**Proof.** Transfer 733's upper chart says any point with clearance ρ>1/(q+2) lies on a leg of a primitive q-center t0, displacement z≥0, and core clearance is exactly 1/q−a z, with marked slope a≥p. Both tail phases start at zero at that center. For a strict-safe point at level ρ, their triangular distances must exceed ρ.

- If the fast tail qn z is in its first good tooth, then qn z≤1−ρ and qm z≤qn z. So qm z≥ρ, requiring ρ≤m/(m+n). The core bound additionally requires ρ≤m/(qm+p). The first portal is bounded by their minimum E.
- If the fast tail is in any later tooth, qn z≥1+ρ; the core and a≥p imply ρ≤(n−p)/(qn+p)=L.

By the first inequality in (A), L>1/(q+2). Hence all points below the upper chart are irrelevant to the maximum. For the L witness, use a slope-p leg and z=(1+L)/(qn)=(q+1)/(q(qn+p)); the fast tail and core are both at clearance L, while the slow phase is m(q+1)/(qn+p). The remaining two inequalities in (A) place that slow phase in [L,1−L] exactly. For E, if E≥L, use the same leg with z=E/(qm). The slow marginal equals E, the fast phase (n/m)E lies in [E,1−E], and the core is at least E. This gives (1). More generally the first-tooth optimum E is realized on each slope a≤max(p,h) when E lies above the chart threshold. For h<p the sole slope-p leg has core and slow binding. At h=p that leg has a triple contact. For h>p, slopes a<h have the two tails binding with core slack, while a=h (if present) has a triple contact. These are physical contact labels, not a count of aggregate peaks. □

Comparison of E,L is a literal integer residual test:

    E≥L iff (q+1) m p ≥ max(p,h)(n−p).

When h≤p the early portal wins. When h>p, this becomes

    [p(q+1)−h(q−1)]m ≥ h(h−p).                            (2)

The equality in (2) is the exact finite-height switching boundary. At q=12, p=5, the switch is sharp at h=5 versus6: every h≤5 gives the early portal; every h≥6 gives the later portal (under (A)). Therefore two sequences with n/m→11 can have different limiting peak deficits. With the rescaling s=q²m(1/q−M),

    s→min(max(p,h), p(q+1)/(q−1)).

At q=12 this is 5 for h≤5 and 65/11 for h≥6. The first-order mass limit at ratio11 is identical in both sequences. It cannot read the maximizing portal.

For completeness, at q≥4 the only q for which 2p>q−1 are q=4,6: odd q gives p=2, q divisible by4 has the unit q/2−1, and q≡2 mod4 with q≥10 has unit q/2−2, giving the required bound. Thus for all other q, h≥p+1 forces the late portal. For q=4,6 the intermediate h=p+1 obeys (2) for m≥2, but h≥p+2 forces the later portal. The finite two-tooth comparison therefore has no hidden unbounded detuning search.

## 3. The hidden mass is exactly second-order with detuning

Fix s≥0, q≥4, h fixed; set ρ=1/q−s/(q²m). As in transfer 754 define G_m(s)=(q²m/2) μ_m(ρ), now for the two accelerators. The first positive *limiting* mass at ratio q−1 occurs at s_*=p(q+1)/(q−1). Below it the limiting mass is zero, but the two-clock tangency can survive at finite m.

For 0≤s<s_* and s not equal to any slope in A_q, the first-tooth overlap on a leg with a<s is, in units x=qm z,

    max(0, (1−ρ)m/n−ρ)
      = max(0, [(s−h)/q + h s/(q²m)]/n).

For a>s the clipping wall x≤s/(qa) prevents this overlap for all sufficiently large m; for a<s it includes the whole overlap. Below s_* no later tooth is possible for sufficiently large m. There are two copies of each slope, yielding the exact second-order limit

    lim m G_m(s) = #{a∈A_q:a<s} · (s−h)_+/(q−1).

The first thin interval thus turns on at max(p,h); it vanishes throughout the gap when h≥s_*. This generalizes the peer's h=0 calculation, locates the finite peak switch, and shows explicitly why an order-m⁻¹ mass approximation cannot decide the maximizing contact. The tangency correction lives at mass order m⁻². At the boundary s=a we do not assert the same formula because clipping itself is then a contact.

## 4. Replay and archive connections

2,505 exact finite boards satisfying (A), q=4…32, m∈{1,2,3,5,10,30,100}, h between −2p and 3p+1: 1,480 early winners, 1,025 later winners, zero ties in this bank. Both named witnesses are directly checked; the complete rational interval intersection excludes any strict improvement. The proof is independent of the finite replay.

Three fresh archive lenses:
- [Detuned Dirichlet boundary constant and quadratic susceptibility](https://github.com/eliottcassidy2000/math/commit/ed8c3a6dd1efeb29c85ba72e6ba5668894602b2b): a small ratio change can leave a first-order observable unchanged while changing the next-order response.
- [Distinct-contact guard in the pentagon slack ledger](https://github.com/eliottcassidy2000/math/commit/d8922dd8bec0194339c9df142d6ad6e2c3980835): exact active labels, not slack totals alone, control the switch.
- [Detuned Lucas interference harmonics](https://github.com/eliottcassidy2000/math/commit/804eae6ca1b85afcec93a08592d1d5dbfaf18de2): distinguishing a limit phase from a physical path supplies the analogy for the thin finite-m portal.

Supporting [abstract-structures contact moment obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/85051ff5e406ff7ac3392cf8ff9d8b150d63dff9), [numerology 65 Hunter/Moore occurrence](https://github.com/eliottcassidy2000/numerology/commit/6205b36001cb92ba74f57bd69b665036137db428) (separate numerical echo, not a proof), and [translations exact detuned phase escape](https://github.com/eliottcassidy2000/translations/commit/5f0d8f474163f98c4515db07396c1bddd8d00e42) keep the contact register explicit. This is a direct answer to the peer's finite named portal challenge on a related ladder, not a solution of the general lonely-runner conjecture.

```python
from fractions import Fraction as F
from math import gcd,floor
def add(I,v,r):
    J=[]
    for l,h in I:
        for k in range(floor(v*l),floor(v*h)+1):
            a=max(l,(k+r)/v);b=min(h,(k+1-r)/v)
            if a<b:J.append((a,b))
    return J
def safe(V,r):
    I=[(F(0),F(1,2))]
    for v in V:I=add(I,v,r)
    return I
def gap(V,t):return min(min((v*t)%1,1-(v*t)%1) for v in V)
counts=[0,0,0]
for q in range(4,33):
    p=next(a for a in range(2,q) if gcd(a,q)==1)
    for m in [1,2,3,5,10,30,100]:
        for h in range(-2*p,3*p+2):
            n=(q-1)*m+h
            if n<=m:continue
            if not (2*n>(q+3)*p and n-p<=m*(q+1)<=(q-1)*n+2*p):continue
            E=F(m,q*m+max(p,h));L=F(n-p,q*n+p)
            r=max(E,L)
            V=list(range(1,q))+[q+1,q*m,q*n]
            V=sorted(set(V))
            u=pow(p,-1,q);t0=F(u,q)
            xE=E/(q*m);xL=(1+L)/(q*n)
            assert gap(V,t0-xE)>=E
            assert gap(V,t0-xL)>=L
            assert not safe(V,r),(q,m,n,r)
            counts[(0 if E>L else 1 if E==L else 2)]+=1
print('early,tie,late',counts,'total',sum(counts))
```
