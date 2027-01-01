# S67: exact two-far coupling tariff after single-marginal refresh

Source [S67](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52621-L52643), [two-far live-depth kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_twofar_live_depth_kernel_codex_s67.py), [live-depth ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_survival_live_depth_ladder_codex_s67.py). We isolate a sharp coupling bound in terms of conditional one-runner uniformity only, not conditional independence. This is a finite transportation model, not a statement that physical far phases have such marginals.

Fix a named missed subset R of t inner sectors, and let U,V take values in seven sectors. Put A=1[U∈R], B=1[V∈R], J=1[U=V∈R], Z=AB. Then number of distinct missed sectors hit h satisfies 1[h>=1]=A+B−Z, 1[h>=2]=Z−J. With currency C(0)=C(5)=0, C(1..4)=1, C(6)=−4, the exact resulting currency is:

|t|C(t−h)|
|---|---|
|0|0|
|1|1−A−B+Z|
|2|1−Z+J|
|3,4|1|
|5|A+B−Z|
|6|−4+4(A+B)−3Z−J|

Thus the extra debt at t=6 uses both a joint hit and an equal-sector collision, with tariffs 3 and 1 respectively; preserving both one-runner marginal counts need not preserve the survival criterion.

Suppose now U and V are each uniform on seven labels conditional on the named R, but arbitrarily coupled. Let c=E Z, j=E J. Then max(0,(2t−7)/7)≤c≤t/7 and 0≤j≤c. At t=1, j=c. These yield exact extrema:

|t|iid boundary|minimum|maximum|worst iid minus actual|
|---|---|---|---|---|
|1|36/49|5/7|6/7|1/49|
|2|47/49|5/7|1|12/49|
|5|45/49|5/7|1|10/49|
|6|26/49|−4/7|5/7|54/49|

Every bound is attainable with a permutation coupling V=pi(U). For t=1, shift the missed label to a different label or fix it. For t=2, swap the two missed labels or fix them. For t=5, preserve R or match the two complement labels to two distinct missed labels in each direction. For t=6, fix all labels to attain the minimum; for maximum, swap the unique outside label with one missed label, derange the other five missed labels. This also verifies j=0 at minimum feasible joint c. Conditional permutation choices can be made separately for each R, so the optimum for an arbitrary distribution of named missed sets is the weighted sum.

Therefore the exact sharp distribution-only lower bound in this model is
```
C_actual >= C_iid − (p1 + 12 p2 + 10 p5 + 54 p6)/49.
```
It exposes precisely how much physical joint information must be added even if the uniform single-marginal refresh can be certified. The bound is not assumed valid for physical phase laws without that hypothesis. No general LRC proof follows.

Replay enumerating all 7! permutation couplings for all four live depths (20,160 exact evaluations):
```python
from itertools import permutations
from fractions import Fraction as F
C=lambda t: 1 if 1<=t<=4 else -4 if t==6 else 0
expected={1:(F(5,7),F(6,7),F(36,49)),2:(F(5,7),F(1),F(47,49)),
          5:(F(5,7),F(1),F(45,49)),6:(F(-4,7),F(5,7),F(26,49))}
for t in expected:
    R=set(range(t))
    v=lambda a,b:C(t-len({a,b}&R))
    vals=[F(sum(v(a,b) for a,b in enumerate(p)),7) for p in permutations(range(7))]
    iid=F(sum(v(a,b) for a in range(7) for b in range(7)),49)
    assert (min(vals),max(vals),iid)==expected[t]
```
Atlas: [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md), the [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) and [S66 sharp three-class projector](https://github.com/eliottcassidy2000/each-problem/commit/eef6987513d442c72792def1cc90818922030513). This is the exact cost of a lost joint mark, after an idealized one-marginal repair.