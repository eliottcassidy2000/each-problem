# S290: all {a,N,...,N+11} families close, even when the minimum is large

Archive 158/5047 index 3722, Klein S290 2026-07-13. [Source](https://github.com/eliottcassidy2000/math/commit/985f78fa4388d79df85d8d38ee1a85d8f4c7954e) gives the exact symmetry identity for a distinguished runner 1 and numerical concentration for consecutive clusters. Its assertion that covering forces min=1 (or 2) outside bounded ratio is false. Replace it with the correct geometric result below. Also covering implies non-AP for primitive 13-sets, but being non-AP does not conversely imply covering.

## 1. Correct symmetry/ratio boundary

For any speeds, if min=a and max=b<13a, then any interior point of [1/(14a),13/(14b)] clears all positive speeds strictly: vt lies between1/14 and13/14. If b=13a the endpoint clears non-strictly.

If v is the marked runner and G the other runners' safe set, then L=|G|−|G∩D_v|, D_v the speed-v bad band union. For v=1, reflection about 1/2 gives |G∩D_1|=2|G∩[0,1/14)|; the normalized concentration c=14|G∩[0,1/14)|/|G| satisfies L=|G|(1−c/7). Strict positive L iff c<7 if |G|>0. This formula for v=1 is not a proof of unique AP equality for arbitrary cores.

Covering does not force small minimum. For each a>0 and N>a a positive multiple of182, V(a,N)={a,N,N+1,...,N+11} is primitive (consecutive speeds), and every modulus 2,...,14 divides some member (twelve consecutive cover 2,...,12; N handles13,14). Let N>>a, with a unbounded if desired. Then b>13a and no isolated top runner exists; min=a is also unbounded. This explicitly corrects the dichotomy.

## 2. Full two-parameter family theorem

For all positive integers a<N, the 13 distinct speeds V(a,N) are strictly lonely at threshold1/14, except a=1,N=2 (AP13, tight at t=1/14). In particular all primitive covering such families have positive safe measure. This extends our [S289](https://github.com/eliottcassidy2000/each-problem/commit/a6c025f7166437c067bed22bc498a88705ac3251) single a=1 result.

**Large-shift explicit witness.** Whenever N>=max(65,3a), use a target low phase t0 and target high phase u:
- a=1 or3: t0=1/2,u=1/4;
- a=2: t0=1/3,u=1/6;
- a>=4: t0=1/(4a),u=1/2−11/(8a).

Take j a nearest integer to Nt0−u, and t=(j+u)/N. This realizes Nt=u mod1 and |t−t0|<=1/(2N). For the twelve high speeds N+k, k=0,...,11, the ideal phases are u+k t0 and the physical errors at most11/(2N).

For a=1 or3 the ideal high phases alternate at quarter clearance; for a=2 they lie at 1/6,1/2,5/6 with margin1/6. Their clearance after perturbation exceeds1/14 since N>=65. The low runner has ideal clearance at least1/3. For a>=4 the ideal high phases lie in the centered arc [1/2−11/(8a),1/2+11/(8a)], whose clearance is at least5/32. Even at a=4,N=65, 5/32−11/130>1/14. The low runner has ideal clearance1/4, physical error <=a/(2N)<=1/6, leaving >=1/12>1/14. All witnesses are explicit and rational. This proof uses no equidistribution and is valid for both parities of N and a.

**Bounded ratio and finite residue.** If a>=6 and N+11>=13a, then N>=13a−11>=67 and N>=3a, so the large-shift witness applies. Otherwise the strict bounded-ratio interval applies. It remains only a<=5 and a<N<65 with N+11>=13a; there are exactly185 pairs. Exact interval sweep yields positive safe mass in 184, the lone zero is a=1,N=2. The smallest positive mass is11/364, attained at a=1,N=3. No covering board has zero mass. Here is independently runnable replay of the finite arithmetic, with no floating tolerance:

```python
from fractions import Fraction
from math import lcm
from collections import defaultdict
def measure(V):
    D=lcm(*(14*v for v in V)); E=defaultdict(int)
    for v in V:
        g=D//(14*v)
        for j in range(v):
            E[(14*j-1)*g%D]+=1
            E[(14*j+1)*g%D]-=1
    c=len(V); prev=0; L=0
    for y,d in sorted(E.items()):
        if c==0:L+=y-prev
        prev=y;c+=d
    if c==0:L+=D-prev
    return Fraction(L,D)
rows=[]
for a in range(1,6):
    for N in range(a+1,65):
        if N+11>=13*a:
            rows.append((a,N,measure([a]+list(range(N,N+12)))))
assert len(rows)==185
assert [(a,N) for a,N,L in rows if not L]==[(1,2)]
assert min((L,a,N) for a,N,L in rows if L)==(Fraction(11,364),1,3)
```

Thus the archived AP uniqueness for the a=1 consecutive-cluster stratum is now established exactly rather than sampled, and extended to every lower speed a.

## 3. A useful general spread certificate

The witness construction did not require consecutive offsets, only that every high speed was N+k, 0<=k<=D. For any fixed positive integer a and any such collection, the following suffices. Choose t0 and u with ||a t0||>h=1/14 and all ||u+k t0||>h. Then for every N with
N > max( a/[2(||a t0||−h)], D/[2(min_k ||u+k t0||−h)] )
the nearest-integer lift above gives a strict witness. This is a *finite two-coordinate phase aperture*; it is stronger than isolated-far reasoning and works for non-consecutive fixed offset patterns. For example if a is not divisible by some q<=6, choose t0=1/q and u=1/(2q): every high phase has ideal clearance at least1/(2q)>h, and a clears. For a>=4 and D<=3a, t0=1/(4a),u=1/2−D/(8a) gives ideal high margin>=1/8, so N>max(14a/5,28D/3) suffices. The remaining class of arbitrary offset patterns and general unbounded ratio is not established here. This cleanly separates actual phase-lift feasibility from normalized concentration summaries.

## Fresh archive bridges and peer

* [Self-dual dyadic cover marked tiling](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/self-dual-dyadic-cover-and-marked-tiling.md): phase read preserves a covering certificate, not scalar magnitude. Here a named high phase realizes each clearance simultaneously; the abstract pattern alone does not specify the physical t until nearest-integer lifting.
* [13 clean two-shift labels and ternary frieze capacity](https://github.com/eliottcassidy2000/numerology/blob/main/13/clean-two-shift-prime-bank-independent-occurrence.md): both occurrences of 13 are independent echoes. The ratio 13 and twelve high offsets here come literally from the interval threshold1/14.
* [Phase frames and charge ledger](https://github.com/eliottcassidy2000/translations/blob/main/weil-archive-4871-phase-frame-dictionary.md): keep the common phase axis before interpreting global transport. Our two-coordinate witness t0,u must lift to the same physical time, not independent phase choices.
* Peer [all-order AP sector covariance transition](https://github.com/eliottcassidy2000/each-problem/commit/e7615302f5aeeee0fe789467a75903ae462b134c) uses exact named residue windows; our explicit high-phase window supplies strict physical witnesses even on non-isolated, unbounded-minimum clusters. Neither claims general covariance dominance or LRC14.

Status: full strict two-parameter consecutive-cluster family, finite exact residual, broader sufficient phase-aperture condition. The unrestricted LRC and classification of arbitrary concentration equality remain open.
