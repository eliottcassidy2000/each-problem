# Transfer 754 — the ladder's boundary layer has an exact arithmetic clock

Source [opus S395 / THM-1230](https://github.com/eliottcassidy2000/math/commit/8f514e9b16f91ad611e45bc4e9fff8818657c74e) discovers the 3/41 gap witness and measures the m/(12m+5) ladder through m=10. This is the historical correction to S393/394. [Transfer 733](https://github.com/eliottcassidy2000/each-problem/commit/9445076abc1ac4513b0f1109b77df7d2f76303a0) already establishes the all-q, all-m formula with p(q) the least prime not dividing q and the entire strict upper collar. We now study a genuinely new object: the boundary-layer clearance distribution, its least period, its exact collision count, and how its repeated limiting contacts separate at finite m.

A scope clarification: the exhibited 3/41 disproves vacancy of (1/14,2/27), not existence of *any* smaller universal gap above 1/14. On this named acceleration family there is a positive gap of 3/41−1/14=1/574 after the plateau. Also reduced numerator and actual active determinant can differ, e.g. m=5 gives 5/65=1/13. We use the source's exact contact, not a blanket inference about all near-extremal boards.

## 1. Blow up the accumulation edge

For q≥3, B_q={1,…,q−1,q+1}, V_{q,m}=B_q∪{qm}, m≥1. Define

    A_q = {a: 2≤a≤q−1, gcd(a,q)=1} ∪ {q+1},
    μ_m(ρ) = measure{t∈R/Z : min_{v∈V_{q,m}}||vt||>ρ}.

Every a∈A_q occurs exactly twice among the marked one-sided collar slopes in transfer 733. In particular a=1 has been replaced by q+1; this substitution matters for the arithmetic clock.

Let the scale variable s≥0 be defined by ρ_m(s)=1/q−s/(q²m). As long as 0≤s<2qm/(q+2) this threshold lies inside the proved upper chart. For z≥0 define

    F_r(z)= floor(z)(1−2r)+max(0,min({z}−r,1−2r)).

This is the length of the strict safe part of [0,z] for a unit-period tooth at level r. On one collar leg of slope a, its original displacement is at most (1/q−ρ)/a. After multiplication by qm, this displacement becomes z=s/(qa). Consequently the following is an *exact finite-m identity*:

    G_m(s) := (q²m/2) μ_m(ρ_m(s))
            = q Σ_{a∈A_q} F_{ρ_m(s)}(s/(qa)).

The natural nonzero limit is

    G(s) = q Σ_{a∈A_q} F_{1/q}(s/(qa)).

The convergence is uniform on every compact interval s∈[0,S]. Indeed F_r(z) changes by at most 2(floor(z)+1)|r−r'|, by moving the endpoints of at most floor(z)+1 safe intervals. Hence

    |G_m(s)−G(s)| ≤ (2s/(qm)) Σ_{a∈A_q} (s/(qa)+1).

The onset of positive limiting mass is s=p(q). This reproduces the leading displacement of the exact maximum: q²m(1/q−m/(qm+p))=p qm/(qm+p) tends to p. Unlike the scalar maximum, G records every subsequent contact.

## 2. Exact jump clock and least period

Except at its discrete breakpoints,

    G'(s) = Σ_{a∈A_q} (1/a) 1_{ {s/(qa)} ∈ (1/q,1−1/q) }.

Thus the positive jumps are at integer labels s=a(qk+1), of size +1/a, and negative jumps at s=a(qk+q−1), of size −1/a, k≥0. The derivative extends periodically to the real line. Put L=lcm(A_q). Its *least* period is

    P=qL,

not merely a common period.

Proof: each square pulse has period qa and nonzero first Fourier coefficient −sin(2π/q)/(π a) with respect to that period. For a maximal element a of A_q under divisibility, the frequency 1/(qa) is present in the sum only from a: another pulse with period qa' could contribute to that frequency only if a|a'. Consequently a period T of the derivative must satisfy T/(qa)∈Z for all maximal a. Their lcm equals L, so T is a multiple of qL. This also proves that folding the slope register to a smaller period loses genuine information. The average derivative is (1−2/q)Σ_a 1/a, so the primitive quasiperiodic drift is G(s+P)−G(s)=P(1−2/q)Σ_a 1/a.

The first integer kink labels up to q+1 recover A_q itself for q≥4: all are positive and occur at a; no negative kink occurs before 2(q−1)>q+1. The q=3 negative kink coincides at 4, but the signed slope jump still distinguishes the two labels.

## 3. All collisions are exactly complementary unit pairs

The set A_q represents each unit modulo q once. A positive jump from a has residue a mod q; a negative jump from b has residue −b mod q. Thus no two jumps of the same sign collide. A collision is possible if and only if a+b≡0 mod q and s is divisible by lcm(a,b), with s≡a mod q for the positive-a orientation. Since lcm(a,b) is a unit mod q, every such complementary pair has exactly one CRT class mod q lcm(a,b) for each orientation. No triple collision is possible. There is no cancellation to a zero jump: a≠b because q≥3 and a is a unit. The signed sum at a collision is 1/a−1/b.

The total distinct collision labels in one primitive period P are therefore

    C_q = Σ_{unordered complementary {a,b}} 2 L/lcm(a,b).

The number of distinct kink labels in the period is 2Σ_a L/a−C_q.

For q=12 the actual slope register is {5,7,11,13}, L=5005, P=60060, complementary pairs {5,7} and {11,13}. They give 286 and70 collisions, respectively: 356 collisions, 4756 distinct kink labels. The first collision occurs at s=143=11·13, a positive jump for a=11 and negative jump for b=13, net +2/143. The 5/7 pair first collides at s=175. So the first double contact on the 1/12 accumulation ladder is not its 3/41 scalar first rung but a separately derived 143 boundary-layer register.

## 4. Finite height splits every double contact

At finite m (qm>max A_q), a positive jump labeled s0=a(qk+1) in the limit occurs exactly at

    s_m^+(a,k)=s0 qm/(qm+a),

and a negative jump s0=a(qk+q−1) occurs at

    s_m^−(a,k)=s0 qm/(qm−a),

provided the contact is in the upper chart. These formulas follow by solving s/(qa)=k+ρ_m(s) and s/(qa)=k+1−ρ_m(s), respectively. The jump sizes in G_m' are +(1/a+1/(qm)) and −(1/a−1/(qm)). For example the q=12 limiting label143 splits into

    143·12m/(12m+11) < 143 < 143·12m/(12m−13).

The corresponding derivative jumps are +1/11+1/(12m) and −1/13+1/(12m). The split width is asymptotically 143·24/(12m)=286/m. All opposite-sign pairs split in the same prescribed order. On any fixed compact s-window, distinct integer labels are eventually separated by their distance ≥1: for labels up to S the individual displacement is bounded by S(q+1)/(qm−q−1), which is <1/2 for sufficiently large m. Hence every limiting collision becomes two physically separate gates, with no unaccounted higher-order cluster. These claims concern the rescaled strict superlevel measure, not an actual full orbit or general runner spectrum.

## 5. Exact replay and lateral archive

The replay below gives 644 exact rational phase-mass checks and ten complete integer jump-clock replays through q=12 (period60060). It verifies the least integer period using the exact rational jump word; analytic Fourier proof above excludes arbitrary shorter real periods as well.

Three new archive lenses:
- [Exact Gilbreath harmonic-fiber period and binary exception](https://github.com/eliottcassidy2000/math/commit/b5ef20fe676db8d230bf9bced3902a83ad88c327): the minimum period, rather than merely a large common one, makes a clock meaningful.
- [Opposite resonance phase and two-bracket split](https://github.com/eliottcassidy2000/math/commit/462b760b0aa37a37287251fe966e8ed674f40583): opposite signed contributions can coincide in a limiting read but split when the actual phase is marked.
- [Exact least-period mismatch and marked erasure](https://github.com/eliottcassidy2000/math/commit/41e19a6fb8cd2924e367d56b3a1a96d2fdb13c11): an aggregate signature only has predictive value once the surviving marked period is proved.

Supporting [abstract-structures least-period clock mismatch](https://github.com/eliottcassidy2000/abstract-structures/commit/6922d2936d388f3856725a9f3b2537c41218e753), [numerology 143 clearance denominator versus primitive leg](https://github.com/eliottcassidy2000/numerology/commit/f9be27a5370e92a6a9b34b8ac637d5ceb9de18b8), and [translations exact resonant phase masks](https://github.com/eliottcassidy2000/translations/commit/8f63b1cc0e802e60817e7ccfe7b8f1706aba5874) separate the literal clock from numerical echoes. The peer's [ordered endpoint all-jet duality](https://app.slack.com/archives/C0CR5PHT4LR/p1798414980119419) is a complementary example of recovering a whole polynomial register rather than just a first scalar moment; here we instead recover the exact kink register.

```python
from math import gcd,lcm,floor
from fractions import Fraction as F
from collections import defaultdict
def slopes(q):return [a for a in range(2,q) if gcd(a,q)==1]+[q+1]
def pulse(r,z):
    k=floor(z)
    return k*(1-2*r)+max(F(0),min(z-k-r,1-2*r))
def scaled(q,m,s):
    r=F(1,q)-s/(q*q*m)
    return q*sum(pulse(r,s/(q*a)) for a in slopes(q))
def limit(q,s):return q*sum(pulse(F(1,q),s/(q*a)) for a in slopes(q))
def mass(V,r):
    I=[(F(0),F(1,2))]
    for v in V:
        J=[]
        for l,h in I:
            for k in range(floor(v*l),floor(v*h)+1):
                lo=max(l,(k+r)/v);hi=min(h,(k+1-r)/v)
                if lo<hi:J.append((lo,hi))
        I=J
    return 2*sum(h-l for l,h in I)
checks=0
for q in range(3,26):
    for m in [1,2,3,5,10,25,60]:
        B=list(range(1,q))+[q+1,q*m]
        for f in [F(1,9),F(1,3),F(2,3),F(8,9)]:
            s=F(2*q*m,q+2)*f;r=F(1,q)-s/(q*q*m)
            assert scaled(q,m,s)==F(q*q*m,2)*mass(B,r)
            bound=2*s/(q*m)*sum(s/(q*a)+1 for a in slopes(q))
            assert abs(scaled(q,m,s)-limit(q,s))<=bound
            checks+=1
print('exact phase mass',checks,flush=True)
for q in [3,4,5,6,7,8,9,10,11,12]:
    A=slopes(q);L=lcm(*A);P=q*L
    ev=defaultdict(list)
    for a in A:
        for k in range(L//a):
            ev[a*(q*k+1)].append((a,1));ev[a*(q*k+q-1)].append((a,-1))
    pairs=[(a,b) for a in A for b in A if a<b and (a+b)%q==0]
    expected=sum(2*L//lcm(a,b) for a,b in pairs)
    dbl=[s for s,x in ev.items() if len(x)==2]
    assert len(dbl)==expected
    assert max(map(len,ev.values()))==2
    assert all(x[0][1]!=x[1][1] and x[0][0]!=x[1][0] for x in ev.values() if len(x)==2)
    # All jumps nonzero and no smaller integer period: exact KMP on jump sequence.
    seq=[sum((F(sign,a) for a,sign in ev.get(s,[])),F(0)) for s in range(P)]
    pi=[0]*P
    for i in range(1,P):
        j=pi[i-1]
        while j and seq[i]!=seq[j]:j=pi[j-1]
        pi[i]=j+(seq[i]==seq[j])
    d=P-pi[-1]
    assert (d if P%d==0 else P)==P
    print(q,P,len(ev),len(dbl),min(dbl),flush=True)
```
