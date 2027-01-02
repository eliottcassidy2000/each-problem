# S152 — Reflection kills endpoint current, and even gap moments can decay at fixed mass

Actual [boundary-gap source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_boundary_gap_packet_bridge_codex_s152.py), log L47914–47937, S2963 bank-builder and its S148/S124 generators read. The source found all 1187 covering rows positive-open but all net endpoint currents zero. We explain the latter identically, recover the half-circle directed current and replay the entire 1187-row bank. A concrete infinite covering family has zero half-current and positive constant Haar mass even as every gap and every higher gap moment vanishes.

## 1. Exact reversal symmetry of every marked bridge current

For any finite positive integer speed set, its strict-safe open set at δ in (0,1/2) is reflection-invariant under t↦1−t. At a positive component (a,b), the left owners are v for which {va}=δ and the right owners are v for which {vb}=1−δ. Reflection maps the component to (1−b,1−a) with exactly the reversed owner packets, because fractional parts exchange δ and 1−δ. Length is unchanged. Thus the full ordered owner-transition multiset, including full owner speed identities and any width weight, is symmetric; not merely the first residue-current divergence. Every antisymmetric linear transition read vanishes identically on every row, not just the audited bank. For qdiv>14 at least one speed is even, so 1/2 lies in the interior of danger and no bridge crosses the reflection cut (0 and1 are dangerous too). The full current is exactly the half current plus its transpose.

This also clarifies a logical limit of the source: at zero strict mass there are *no positive components* for the bridge enumerator to label. There need not be any pinches: if M<δ the closed safe set is empty. To study such a potential counterexample, one needs a signed adjacent-overlap/coverage-depth extension, not a positive-gap-only graph.

## 2. Half-circle bank: 1178 nonzero currents, but nine genuine zeros

For each bridge entirely in (0,1/2) charge +1 to each left owner and −1 to each right owner. Keep either exact speeds or their mod14 residues; the gcd(v,14) in the archive's key is determined by the residue. The exact S152 default bank consists of named adversaries (shell aliases depth4 and lcm tails84,168,...,420), seven hand-built rows, all AP single replacements add≤180, all two swaps add≤36, deduplicated, primitive, and all q2..14 covered. Rebuilt 1187 rows. Their 12134 full positive bridges all occur in reflection pairs.

The full L1-current is zero for all, as proved. The half-circle L1 histogram is:

| L1 | exact speed owners | residues mod14 |
|---:|---:|---:|
|0|9|9|
|1|0|1|
|2|127|143|
|3|4|4|
|4|436|444|
|5|4|3|
|6|410|401|
|7|1|1|
|8|159|148|
|9|2|2|
|10|33|29|
|12|2|2|

The nine zero rows are precisely the following replacements of AP:
* drop1 add28m for m=1..6 (all bridge owners are the one new clock at both ends);
* drop1,4 add28,34: half transitions 28→34,34→28,34→8,8→34;
* drop1,12 add24,28: 28→24,24→28;
* drop1,13 add26,28: 26→28,28→26.

Thus keeping the half-circle orientation recovers nontrivial data in most cases, but even exact owner current is not a universal strictness certificate.

Exact replay: construct the above bank by applying the removal/addition lists to AP, rejecting non-distinct/nonprimitive and uncovered rows. For each v successively intersect I initially ((0,1/2),) with strips ((14j+1)/(14v),(14j+13)/(14v)), 0≤j<v/2, retaining only positive intervals. For an endpoint a/b, integer tests 14(va mod b)=b for left and =13b for right give all owners. Accumulate named and residue currents as in the source. The four shell alias base pairs are (12,24),(12,36),(10,20),(13,26) with added 27j, j=0..4; hand-built pairs are (12,26),(12,96),(12,84),(13,182),(13,200),(6,180),(6,210); other named pairs are (12,360) and the AP/GW/near/petal seeds plus the two splices (10,12)→(20,24)/(20,36). Deduplication yields exactly the source's 1187. All intervals and owners in the actual replay used exact rational/integer comparisons.

## 3. Exact infinite all-self-loop family and moment obstruction

For C={2,...,13} the strict-safe set on (0,1/2) at δ=1/14 is precisely (1/28,1/14), by the same exact 12-strip intersection. For V_k=C∪{28k}, k≥1, the new clock traverses exactly k periods across that interval: endpoints map to k and2k. Hence each safe period supplies one bridge of width (1−2δ)/(28k)=3/(98k), with both ends owned by the new clock. There are k such bridges in the half circle and 2k in total; all speeds are primitive and q=2..14 are covered.

Consequently
```
mu(V_k) = 3/49
max_bridge = 3/(98k)
sum_bridge width^s = 2(3/98)^s k^(1−s).
```
For every s>1 this tends to zero while strict-safe Haar mass stays constant and the half-owner current is zero. This is not a counterexample to any positive-gap lemma; it rules out a uniform positive raw second/higher gap moment without a count or scale factor. Indeed normalized second moment times the number of components is constant here, attaining the sharp Cauchy identity. A more robust second-moment observer must keep the length scale or component multiplicity.

For the *entire* one-hole covering family C∪{14m}, m≥1, m odd means the left endpoint 1/28 maps to a half-integer and the right endpoint maps to integer. The first half-circle bridge therefore starts at t=1/28 with unique core owner2 and ends at a new-clock start; every subsequent bridge is a new-clock self-loop. Its named half-current is exactly +1 at2 and −1 at14m, whereas m even gives zero. Thus the vanishing half-current here is precisely the 28-multiple branch.

Exact core identity can be audited directly:
```python
from fractions import Fraction as Q
I=[(Q(0),Q(1,2))]
for v in range(2,14):
  I=[(max(a,Q(14*j+1,14*v)),min(b,Q(14*j+13,14*v)))
     for a,b in I for j in range((v+1)//2)
     if max(a,Q(14*j+1,14*v))<min(b,Q(14*j+13,14*v))]
assert I==[(Q(1,28),Q(1,14))]
```
For reflection this accounts for every positive component, not for isolated weak threshold points. No unrestricted LRC14 claim, and no assertion that these simple gap moments are the archived gK8/L_y functional.
