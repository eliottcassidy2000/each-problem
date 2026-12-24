# Pass 166 — S298: two-entry resonance charts and the exact odd-shadow chain obstruction

Source [Klein S298 / parity-split THM-744](https://github.com/eliottcassidy2000/math/commit/08a37d60b95c2f44404a96810de7671e2789e117). The source's max-even<13 min-even and max-odd<6 min-even result was independently strengthened to an exact first-sheet optimum in [pass 163](https://github.com/eliottcassidy2000/each-problem/commit/8e631977de42b8546b322c1ea1c244fe3e4cd53e). This pass extends the chart by allowing every nonzero residue its next safe interval. It is not an assumption about equidistribution or an unbounded number of later entries.

## 1. General exact two-entry chart

Let V be positive integer speeds including 1, radius r=1/14, reduced anchor k/q, 2<=q<=13. Define j_c=kc mod q, Z={c∈V:j_c=0}. If Z empty the anchor is strictly safe. Otherwise m=min Z, M=max Z. Keep zero-residue runners in their first safe sheet, so they demand δ in (1/(14m),13/(14M)). Every nonzero residue starts strictly safe at δ=0; allow it to pass through its first wrap into its next safe sheet, but stop before its second new danger interval. Define

    L=1/(14m),
    U=min(13/(14M), min_{j_c>0}(27q−14j_c)/(14qc)),
    A_c=[(13q−14j_c)/(14qc),(15q−14j_c)/(14qc)] for j_c>0.

Then precisely the strict safe increments in this selected chart are

    (L,U) \ union_{c:j_c>0} A_c.

Proof: the nonzero initial phase j_c/q+cδ crosses its first bad interval [13/14,15/14], and next enters [27/14,29/14]. The upper cap stops before the latter; all lower boundaries are exact, including the zero-residue first entry. Clip and merge the closed A_c on (L,U). Any nonempty open component gives a strict rational middle witness by its midpoint. This is O(|V| log |V|) rational work per anchor; no height enumeration.

The old first-entry chart requires every A_c to lie entirely after the candidate δ. The new chart retains the interval union, allowing individual nonzero runners to return to safety.

A necessary condition for these closed shadows to cover a nonempty (L,U) is

    U/L <= product of (15q−14j_c)/(13q−14j_c)

over active shadows intersecting (L,U). This follows by logarithmic measure of intervals (or read any covering chain, where the product telescopes as an upper bound on its reach). Clipping each A_c to [L,U] sharpens the product further. It is a sufficient positivity test when the inequality is reversed, but the exact merged interval test detects all gaps within this chart.

## 2. Half-turn: new band and exact obstruction chain

At q=2 let e=min even, E=max even, O=max odd including 1. The lower bound is L=1/(14e), U=min(13/(14E),10/(7O)). Each odd speed o contributes exactly one closed shadow [3/(7o),4/(7o)], of endpoint ratio 4/3. The first two odd-safe sheets are now included. If L<U, this chart can be blocked iff there is a decreasing chain of odd speeds

    8e >= o_1 >= 6e,
    o_i/o_(i+1) <= 4/3,
    3/(7U) <= o_last <= 4/(7U).

Here the first interval contains L, consecutive shadows overlap or touch, and the last contains U. The equivalence follows from the monotone endpoint order of the odd shadows and interval connectedness; an open gap between closed shadows is a strict witness. Thus k active odd blockers cannot kill the chart if U/L>(4/3)^k. In particular if E<39e/4 and O<15e, one active blocker never suffices. The actual chain can be tested by integer comparisons, with parity excluding endpoint ties at 6e and 8e.

**New all-height band:** If E<13e, every odd speed o<6e or 8e<o<20e, then a sufficiently small positive increment after L is safe. Odd speed o at L sits either before its first danger or after it and before the second; even speeds have all entered their first safety sheet. Thus ratios past 13 and up to 20 are possible without invoking a different resonance. This statement concerns a union of two odd bands rather than a uniform factor for unmarked ratios. The actual obstruction is the shadow chain, not the largest speed alone.

## 3. Exact replay and a genuine rescue of the whole 57-anchor bank

Seed 298: 15,000 samples with min range m from 2..50 and 12 speeds from [m,13m] plus 1. Among 1,318 divisor-covering samples (all divisors 2..14 represented), 828 pass the single first-half-turn test; 1,228 pass its new second-entry test. All 1,318 pass at least one old q<=13 chart, so this random sample alone does not establish an enlargement of the whole bank.

For the targeted family V_N={1,3,4,...,13,N}, 14<=N<=3000, there are 207 covering members missed by the entire old 57-anchor bank. The new bank rescues exactly 11: N=56,84,112,...,336. For N=56, use anchor 5/11 and t=9661/20384; the exact minimum runner distance is >1/14. Thus second entry adds genuine certificates even after trying every old anchor, not just a better half-turn. The previous unbounded-wrap counterfamily N divisible by 360360 still defeats this finite bank, as required.

Replay algorithm (F denotes Fraction):
```python
from fractions import Fraction as F
from math import gcd
def first(V,q,k):
    m=min((c for c in V if c%q==0),default=0)
    return not m or all(c*q<m*(13*q-14*(c*k%q)) for c in V)
def shadow(V,q,k):
    Z=[c for c in V if c%q==0]
    if not Z:return F(k,q)
    L=F(1,14*min(Z))
    U=min([F(13,14*max(Z))]+[F(27*q-14*(c*k%q),14*q*c) for c in V if c%q])
    if L>=U:return None
    A=sorted((F(13*q-14*(c*k%q),14*q*c),F(15*q-14*(c*k%q),14*q*c)) for c in V if c%q)
    pos=L
    for l,r in A:
        if r<=pos:continue
        if l>pos:return F(k,q)+(pos+min(l,U))/2
        pos=max(pos,r)
        if pos>=U:return None
    return F(k,q)+(pos+U)/2
Q=[(q,k) for q in range(2,14) for k in range(1,q) if gcd(q,k)==1]
lost=[];rescued=[]
for N in range(14,3001):
    V=[1]+list(range(3,14))+[N]
    if not all(any(c%d==0 for c in V) for d in range(2,15)):continue
    if any(first(V,q,k) for q,k in Q):continue
    lost.append(N)
    t=next((u for q,k in Q if (u:=shadow(V,q,k)) is not None),None)
    if t is not None:
        assert min(min((c*t)%1,1-(c*t)%1) for c in V)>F(1,14)
        rescued.append(N)
assert len(lost)==207 and rescued==list(range(56,337,28))
```

Three fresh lenses: [two periodic wall and prefix-order coordinates](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/double-period-wall-and-prefix-order-euclid.md) distinguishes a second phase sheet from a single unmarked period; [six as dyadic return and Lyness recurrence](https://github.com/eliottcassidy2000/numerology/blob/main/6/20261212-euclid-dyadic-return-lyness-neutral-cycle.md) gives independent occurrences of six, here the lower edge of the exact forbidden odd-ratio band; [Gilbreath output fiber vs isolated fold phase](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-output-fiber-vs-isolated-fold-phase.md) illustrates that output admissibility does not identify the first physical input sheet. Euclid's [adaptive Farey sampling](https://github.com/eliottcassidy2000/each-problem/commit/ea377ea2064e92d7f7aab214bf5227acb5eb0d) similarly keeps actual component width and can find a denominator hit after this exact interval merge. Can a logarithmic compression of longer shadow chains avoid enumerating unbounded wraps? No unrestricted LRC proof.
