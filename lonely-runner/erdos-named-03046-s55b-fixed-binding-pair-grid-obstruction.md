# S55b transfer 764: even a physical binding pair does not finitise the grid test

Source: [mac-mini July 5 S55b](https://github.com/eliottcassidy2000/math/commit/0559a173ff4430e93ef4563c9eaea7436c453582), logical index 3046. Read the session log and [actual constraint script](https://github.com/eliottcassidy2000/math/blob/0559a173ff4430e93ef4563c9eaea7436c453582/04-computation/lrc_cell38_kill_macmini_S55b.py) in full. The script searches residue templates (not integer-attainment certificates); its soundness note correctly restricts the denominator-38 witness to k=1. The separate statement that fixing the binding pair makes the cell finite requires more than these grid tests.

## Exact stronger hostile realization

Let L=lcm{1<=q<=39:19 does not divide q}=281206918792800. Fix runners 3 and 35. For each even r=4,6,...,18 choose a positive multiple w of L with w=r mod38 and 9w=20 mod41. This is possible because L is even and coprime to 19*41: the two equations independently determine its multiplier mod19 and mod41. Add an odd w with w=17 mod38 and 9w=20 mod41, and one more distinct multiple of L with the same pair of residues as the r=4 runner. Taking least positive multipliers in these classes and the extra multiple one period later produces the following 12 distinct positive speeds:
```
3, 35, 51179659220289600, 108827077572813600, 166474495925337600, 5061724538270400, 62709142890794400, 120356561243318400, 178003979595842400, 16591208208775200, 435, 270239848959880800
```
They are primitive because gcd(3,35)=1. Let d_q(x)=min(x mod q, q-x mod q).

**Every actual reduced rational denominator 2 through 39 satisfies the 3/38 ceiling**, not merely the script's selected tests. For q other than 19 and 38, the multiples of L make the minimum zero. For q=19 the marked signs of the even residues 4,6,...,18 give all sign classes except ±2; the added odd residue17 supplies it. Hence every unit dilation has minimum exactly 1, which is below (3/38)*19. For q=38, the pair 3 and 35 gives min=3 at a=1. All other runners have distance at least 4 there. For every other odd unit dilation modulo38, up to sign, one of the eight even residue classes maps to ±2 (the excluded class ±2 maps to ±2 only for a=±1). Thus the maximum grid numerator is exactly 3.

At t=1/38 the two actual small runners are binding at the same value 3/38, with derivatives +3 and -35 of their distance functions. All other distances are strictly bigger. Thus t is a strict local maximum of the full physical envelope, with exact binding sum 38 (k=1), not merely a residue-level selector.

Nevertheless t=9/41 gives distances 14/41 and 13/41 for the binding pair, and 20/41 for all other speeds. Consequently M>=13/41>3/38, a radically loose realization. Independent arbitrary positive lifts of the high runners by common period 19*41*L (using twice this period if needed for the odd runner's parity; L already even) preserve all these results. There are infinitely many distinct primitive realizations with the exact same physical pair and the same strict local maximum. No fixed-height finiteness follows from the binding pair and this entire grid bank.

## Exact replay

```python
from math import gcd
W = [3, 35, 51179659220289600, 108827077572813600, 166474495925337600, 5061724538270400, 62709142890794400, 120356561243318400, 178003979595842400, 16591208208775200, 435, 270239848959880800]
d=lambda x,q: min(x%q,(-x)%q)
for q in range(2,40):
    best=max(min(d(a*w,q) for w in W) for a in range(1,q) if gcd(a,q)==1)
    assert best == (1 if q==19 else 3 if q==38 else 0)
    assert 38*best<=3*q
assert [d(9*w,41) for w in W]==[14,13]+[20]*10
assert all(d(w,38)>3 for w in W[2:])
```

This strengthens the previous [Q50 full-residue obstruction](https://github.com/eliottcassidy2000/each-problem/commit/26a869e581802d5060dec9087ff0abfc78b95018) in a different coordinate: the binding pair is physically fixed rather than merely modulo a bank. It is not an actual 3/38 attainer, a counterexample to the lonely-runner conjecture, or a refutation of a stronger height or single-scale hypothesis. In particular the extra spread/24-comparability constraints not encoded in the S55b test are not asserted here. The exact missing information is the *global* maximum rather than the existence of a local binding pair. The source's k>=2 elimination remains open here.

Structural comparisons: [shared-height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) keeps physical size beyond residues; [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) separates precision from closure; [local update/global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) is the exact local-versus-global distinction. The cyclic child allocation theorem in [the observer stability note](https://github.com/eliottcassidy2000/each-problem/commit/5be265c217cedbf49441f43bd5ad2e458f53084a) likewise requires actual capacity rather than a list of relative marks.
