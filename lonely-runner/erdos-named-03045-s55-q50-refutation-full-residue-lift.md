# Transfer 763 — Q50 is false, even in the full-residue lift stratum

Named source mac-mini:2026-07-05:S55, logical 3045, [receipt a30ff22](https://github.com/eliottcassidy2000/math/commit/a30ff22e73ebd638ea749b3566ce99f40c30aa25). Read the [actual high-scale Q50 sampler](https://github.com/eliottcassidy2000/math/blob/a30ff22e73ebd638ea749b3566ce99f40c30aa25/04-computation/lrc_q50_highscale_macmini_S55.py), [pole-necessity script](https://github.com/eliottcassidy2000/math/blob/a30ff22e73ebd638ea749b3566ce99f40c30aa25/04-computation/lrc_pole_necessity_macmini_S55.py), and [Q50 reflection](https://github.com/eliottcassidy2000/math/blob/a30ff22e73ebd638ea749b3566ce99f40c30aa25/07-reflections/the-q50-conjecture-and-the-periodicity-reduction-macmini-S55.md). Their explicitly stated conjecture is that every primitive 12-family passing the formal gap-violator profile has a margin-2/25 witness at reduced denominator <=50. The sampling evidence does not establish this, and the inherited S54 census also omitted the future-zero branch (transfer 761).

## Exact counterexample, no 13-multiple
Let Q=50 and L=lcm of all integers 1<=d<=Q not divisible by13, equal to 238388038788153592800. It is coprime to 13. For i=2,...,12 let e_i be the unique number in 0..12 with L e_i=i mod13. Put

    w_1=1, w_i=L(13i+e_i), i=2,...,12.

This is strictly increasing, primitive, and is an actual full-residue-system lift of 1..12: w_i=i mod13, with nonnegative integral lift heights. It has no multiples of13. Every 2<=d<=12 divides all the high speeds. Every q<=25 except13 divides all the high speeds, so the zero option holds; at q=13 all 12 nonzero residues appear. Spread, pair-38 and 24-compression hold, as do the logged top-seven order-statistic compression ratios (in fact all adjacent ratios between high speeds are <2). Thus the family satisfies the actual sampler's profile and those additional ladder constraints.

Yet at ANY reduced a/q with 1<=q<=50:
- if 13 does not divide q, all the high clocks have distance zero;
- if q=13u, then u divides L. Pick i in {2,...,12} such that ai/u ≡ ±1 mod13 (interpret u^{-1} modulo13). A reduced a is a unit mod13, and the sign pair of the required residue has two members, at most one missing from 2..12. Since w_i/u ≡ i/u mod13, the distance ||a w_i/q|| is exactly 1/13 for that high speed. Thus the minimum is <=1/13 < 2/25.
At a/13 the actual margin is exactly 1/13, so the best bounded-denominator witness is precisely 1/13. This construction works verbatim for every 13<=Q<169 with the corresponding L. For arbitrary finite Q without the no-13-multiple requirement, take L=lcm(1,...,Q) and W={1} union {L,2L,...,11L} (take Q>=25 to retain the profile); every q<=Q has an actual zero, and all top-seven ratios remain <2. Hence no fixed denominator bank can clear the unrestricted formal profile. These are counterexamples to Q50 and to template-uniform bounded-denominator claims, NOT counterexamples to the spectral gap or LRC itself.

Exact replay (using integers only):
```python
from math import lcm,gcd
from fractions import Fraction as F
Q=50
L=lcm(*(d for d in range(1,Q+1) if d%13))
W=[1]+[L*(13*i+next(e for e in range(13) if L*e%13==i)) for i in range(2,13)]
assert L==238388038788153592800
assert all(any(w%d==0 for w in W) for d in range(2,13))
assert all(any(w%q==0 for w in W) or all(any(w%q in (b,q-b) for w in W) for b in range(1,q//2+1) if gcd(b,q)==1) for q in range(2,26))
assert gcd(*W)==1 and len(set(w%13 for w in W))==12 and all(w%13 for w in W)
assert 2*W[-1]>23*W[0] and W[-1]<=24*W[-2] and W[-1]+W[-2]>=38
assert all(W[i]<2*W[i-1] for i in range(2,12))
def dist(x,q): x%=q;return min(x,q-x)
assert max(F(min(dist(a*w,q) for w in W),q) for q in range(2,51) for a in range(1,q//2+1) if gcd(a,q)==1)==F(1,13)
```
The CRT-ray high-scale sampler starts only from a small low-height seed bank and explores only eight designated lift heights; it does not generate this bank of large named multiples. More generally no increase in the absolute height of a finite list of samples will prove this false conjecture.

Three archived lenses: [exact pair-rank compression](https://github.com/eliottcassidy2000/math/commit/14f7f1f9c355edbea023ecb2adf77d42d43306e3), [fixed phase collision](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), and [CRT clock versus physical width](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). The result is a literal counterpart to the peers' residue-complete Chan–Pak tail construction but sparse absolute-height word count: satisfying an arbitrarily large finite arithmetic bank cannot replace a physical height or metric constraint. A scale-local theorem after actual cluster descent is a distinct candidate, not refuted by the two-scale shape here. No new Lean replay or general LRC conclusion.
