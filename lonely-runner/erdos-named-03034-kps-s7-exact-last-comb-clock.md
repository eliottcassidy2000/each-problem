# Named transfer 752 — kps S7: exact last-bad comb clock sharpens every peel rung

**Source receipt:** logical index 3034, kps:2026-07-05:S7, [1ce03ffa8295e31aa55e3e52f6d2c76e91cf8836](https://github.com/eliottcassidy2000/math/commit/1ce03ffa8295e31aa55e3e52f6d2c76e91cf8836). Read the actual LRCGapLadder.lean diff (263 lines), its gap_tower_step and gap_ladder_rung. The source theorem explicitly takes `cite : LRCUpTo13`, assumes a lower-bound witness for the retained family, and proves a conditional order-statistic compression at target 2/25. This is a mathematical strengthening of the fee, not a new Lean replay or a proof that the global gap is empty.

## Exact phase-uniform comb fee

Write rho in (0,1/2), b=2rho. For a positive speed v and closed interval J of length L>0 the open danger set is D_v={t:||vt||<rho}. In scaled time x=Lv=q+s, q=floor(x), 0<=s<1. The exact supremum over interval placements of the danger *length divided by L* is
```
F_b(x)/x,  F_b(x)=b floor(x)+min(b,{x}).
```
Indeed each of q complete periods contributes b; the remaining arc has length s and overlaps the tooth arc of length b in at most min(b,s). This maximum is attained by starting at a tooth boundary, whether the remaining arc lies inside the tooth or contains it. Open/closed endpoints have zero measure, but will matter for witness existence.

In particular the uniform additive discrepancy is b(1-b)/v, since F_b(x)-b x=maximally b(1-b) at s=b. The source uses the more generous 6rho/v. Merely replacing its discrepancy gives the constant 42*l*(13-l)/((2l-1)*(25-4l)) at rho=2/25, but the full remainder gives a further gain.

## Last bad clock

Given l>=1 with lb<1, the last x>0 for which l*F_b(x)>=x is exactly
```
Q=floor(b(l-1)/(1-lb)),  X=l b(Q+1).
```
On each integer strip [q,q+1], the fraction F_b(x)/x is nondecreasing through q+b and decreasing afterwards. At q=0 it starts at one and remains one through b. At the peak q+b its value meets 1/l precisely when l b(q+1)>=q+b, equivalently q<=b(l-1)/(1-lb). On the decreasing portion the last bad x is l b(q+1); it is less than q+1 because lb<1. Q is the final allowed strip. At X equality holds, and beyond X the actual scalar fee is strictly below 1/l. This exact last clock is sharp for a certificate that uses only the common lower speed bound and independent phase-uniform single-comb fees: one can have l identical scaled lengths with each worst phase attaining equality. It does not assert that l distinct runner speeds can realize those worst phases simultaneously.

## Closed-window and exact integer rung

For a family of n positive speeds split off l tops, let remaining speeds be <=B with B>0 and suppose they have a common margin beta>rho. By 1-Lipschitz distance to the nearest integer, the closed window of length L=2(beta-rho)/B centered at that witness remains safe for the retained speeds. Suppose all l top speeds obey w_j L>=X. Each open danger set restricted to this window has measure <=L/l.

Even equality in the sum cannot cover the closed window. For l>=2 every danger set has measure strictly less than L; if they covered the window, connectedness of the interval implies two nonempty members of this finite relative-open cover have nonempty intersection, hence overlap of positive length (an intersection at an endpoint is also relatively open). Thus union length would be strictly below the sum, contradicting coverage. For l=1, X=b, and the danger components are open intervals of length b/w; no one can contain a closed interval of length >=b/w, nor can a connected interval belong to multiple disjoint open components. Thus there is a witness already at the non-strict threshold, not only after a +1 bump.

Consequently any no-rho set must have some top w_j<C_l B, with
```
C_l = l*rho*(1+floor(2rho(l-1)/(1-2rho*l)))/(beta-rho).
```
With integer w_j,B the exact necessary integer bound is w_j<=ceil(C_l*B)-1. More generally retain each x_j=w_j L: if all x_j>=b and sum F_b(x_j)/x_j<=1, the same connected-cover argument forces a safe point (a single top cannot by itself cover the closed window because x_j>=b). This is a literal remainder-sensitive joint fee; it can succeed even if the common minimum top speed falls below the uniform rung. If one individual fraction is one at x_j=b and l>1, the other positive fractions force sum>1, so there is no hidden equality exception.

For the source n=12, rho=2/25, beta=1/(13-l) from its explicit retained-LRC premise, the exact constants are:

| l | Q | X | original source bound | exact last-bad bound |
|---:|---:|---:|---:|---:|
|1|0|4/25|24 (S6 sharper one-tooth)|24|
|2|0|8/25|1100/17|44/3|
|3|0|12/25|900/13|12|
|4|1|32/25|600/7|144/7|
|5|3|80/25|400/3|320/9|
|6|20|504/25|6300/11|1764/11|

The descending order statistics w_l satisfy strict w_l<C_l w_(l+1) for each l=1..6 under the stated no-2/25 and lower-card witness hypotheses. Their product is exactly 495,452,160, compared to the source's roughly 7e11. At l=7 the bulk fraction exceeds one, so this phase-uniform sum certificate has no final clock. No unrestricted LRC or unconditional gap theorem is inferred.

## Exact replay

The following 260,000 interval placements use units 1/100 of a period and the exact integer count of bad length; they confirm the formula and last bad clocks up to 26 full periods. The analytic argument above handles all real lengths and all larger clocks.

```python
from fractions import Fraction as F
from math import prod
D=100; b=16; limit=2600
P=[0]
for i in range(limit+D):
    P.append(P[-1]+int(i%D<b))
last=[0]*6
checks=0
for x in range(1,limit+1):
    f=max(P[s+x]-P[s] for s in range(D))
    checks+=D
    assert f==b*(x//D)+min(b,x%D)
    for l in range(1,7):
        if l*f>=x:last[l-1]=x
assert last==[16,32,48,128,320,2016] and checks==260000
C=[F(2*l*(13-l)*(1+4*(l-1)//(25-4*l)),2*l-1) for l in range(1,7)]
assert C==[F(24),F(44,3),F(12),F(144,7),F(320,9),F(1764,11)]
assert prod(C)==495452160
```

Three underused public archive roots:
1. [THM-1246 resonant needle corridor](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-1246-resonant-needle-bank-corridor.md). The reciprocal-width mechanism uses a particular shared phase rather than independent worst phases.
2. [THM-1176 seven-wall slow-gap harmonic crowding](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-1176-seven-wall-slow-gap-harmonic-crowding.md) isolates the reciprocal endpoint pressure after the bulk duty has been paid.
3. [Codex S34 one-hole AP window certificate](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/04-computation/lrc14_ap_window_single_hole_certificate_codex_s34.py) retains named signed left and right wall addresses instead of just total measure.

The independent strict-closure motif is the actual Hadwiger–Nelson proof's use of closed covers and preservation of endpoint witnesses, and the earlier exact finite rational window charts. The next test is to exploit common placement across the top combs to improve the last-bad scalar threshold, especially the l=6 phase where its q=20 peak saturates the discrepancy bound.
