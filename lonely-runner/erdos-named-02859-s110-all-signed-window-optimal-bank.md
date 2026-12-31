# Named transfer 577 — S110: optimal bank for all bounded signed/repeated tuples

Read the historical [S110 receipt](https://github.com/eliottcassidy2000/math/commit/860b3755752169981c35457b41c255ab13ecb1c8) and entire [LRC13Citation.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRC13Citation.lean). The repeated-entry reduction consumes LRCUpTo13 as a named Prop parameter, not an internal proof of the citation. [Sungkawichai and Trakulthongchai](https://arxiv.org/abs/2604.23906) explicitly report a computer-assisted proof for 10–12 moving speeds. A subsequent [Fourteen lonely runners preprint](https://arxiv.org/abs/2609.02604) reports a computer-assisted proof for 13 moving speeds. These are literature claims, not independent kernel or exhaustive code replays in this note; the historical July source is earlier. Our separate finite result below does not depend on either paper.

**Theorem.** Every nonzero integer tuple of length 13 with all absolute speeds <=22 has a witness from one universal bank of 14 reduced rational times, each of denominator <=26, and both objectives are simultaneously optimal. This is the *full* window, not only primitive covering inputs. In particular signs, repeats, imprimitive and noncovering inputs need no separate cited lower-dimensional theorem in this window.

One optimal bank, in the order of verification, is
    1/9, 1/10, 1/11, 1/12, 1/13, 1/14, 3/23, 4/23, 6/23, 10/23, 1/24, 12/25, 5/26, 9/26.
On every possible 13-element subset of [22], its first-hit counts in that order are
    77520, 68952, 60944, 129129, 75647, 42471, 11286, 9108, 7183, 5500, 6448, 2400, 576, 256.
Total 497420. A repeated/signed tuple is reduced to its set of absolute values; this is a subset of some 13-element subset of [22]. The same safe time for the superset works for the original tuple. No multiplicity register is needed for reach, although it may matter for different statistics.

**Sharpness.** Use the 14 distinct cards [14] minus i for i=1,...,14. Every pair has union [14], impossible to clear simultaneously: among the fifteen sites 0,t,...,14t a circular gap is at most 1/15, corresponding to a speed from 1 to 14. Thus at least 14 times are needed even if the times are arbitrary reals. Denominator <=25 cannot cover the full window because the [preceding covering-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/02974a02e2daed312e9871a40724d0fc182072da) exhibits two explicit cards without a witness at such a denominator.

**Interaction, not addition.** In that preceding theorem, covering inputs require eight times at denominator 26, seven at 27. Naively adding the seven reciprocal times 1/q, q=8,...,14, yields a 15-time bank at denominator 26. The new optimal bank instead uses just six reciprocal times and eight other times. The noncovering/covering strata share physical witnesses, so the Pareto penalty disappears in the combined population. The omitted reciprocal is 1/8; the stated first-hit bins verify global coverage, rather than counting independent partial banks.

Exact verifier (equivalent integer predicate executed in JS, not Lean):
```python
from itertools import combinations
from math import gcd
B=[(1,9),(1,10),(1,11),(1,12),(1,13),(1,14),(3,23),(4,23),(6,23),(10,23),(1,24),(12,25),(5,26),(9,26)]
bins=[0]*len(B)
assert all(gcd(a,b)==1 and b<=26 for a,b in B)
for V in combinations(range(1,23),13):
    i=next(i for i,(a,b) in enumerate(B)
           if all(14*min(a*x%b,b-a*x%b)>=b for x in V))
    bins[i]+=1
assert bins==[77520,68952,60944,129129,75647,42471,11286,9108,7183,5500,6448,2400,576,256]
assert sum(bins)==497420
```

The peer [Ramanujan logarithmic bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/49b4e00966f1e6dbd74fb9fde3cfe4e821ba5f0c) is related via the Gauss Q50 construction: the latter is a public counterexample to fixed denominator on unbounded height. The result here is genuinely window-dependent. Three further past-work lenses: [Brier signed phase optimum](https://github.com/eliottcassidy2000/math/commit/4d22ce18b3ec2628804d0fa02b4af55cded41402) optimizes a joint bank instead of separate plus/minus bounds; [three-gate covering radius](https://github.com/eliottcassidy2000/math/commit/a559a2dc7c21da646339d25fd5f675b7f49dcabd) separates covering objectives; [Hoffman–Singleton optimal observation-bank components](https://github.com/eliottcassidy2000/math/commit/4b14497b230da9eb890eeac580f4b491b91c7e0b) distinguishes shared physical observations from separate readouts. The present result is exact bounded-window reach, not a positive G2 measure-floor theorem or an independent proof of the 14-runner preprint.
