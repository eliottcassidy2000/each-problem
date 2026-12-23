# S39: defect-five tight-locus exclusion by exact rational interval recursion

[Source mac-mini 2026-06-22 S39](https://github.com/eliottcassidy2000/math/commit/e4ad39445968046133630f78d8fef5346c534883). Source asserted only AP multiples were strict-null, but the later archive recorded the second tight GW configuration {1..11,13,24}. [HYP-9024](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-9024-neartight-defect-one-rigidity-lrc14.md) already proved the stronger near-tight classification through defect four, leaving defect five and six available for attack. This session **closes defect five at the actual LRC threshold 1/14** with an improved interval tariff and a complete exact finite branch audit. It does not close the stronger near-tight threshold 3/41 for defect five.

Let defect of a 13-element positive integer set V be |V \ {1,...,13}|. For all defect-five V (no bound on outsider magnitudes), there is an open interval of phases x with every ||v x||>1/14. Combined with the prior defect≤4 results, strict-null configurations of defect≤5 are exactly AP and GW; both have a weak-threshold witness x=1/14. Scaling gives the same conclusion for all dilations of these proved classes, not all primitive speed sets.

## Sharper exact recursive bound

For an open strict-safe interval I of a partial core C of length ℓ, each remaining speed s has weak-danger set D_s={||s x||≤1/14}. Its indicator has period 1/s and mean 1/7. Its mean-zero periodic primitive has oscillation (6/7)(1/(7s))=6/(49s) (the rise over the one danger arc; endpoints measure zero). Hence for any real I
```
meas(I∩D_s) ≤ ℓ/7+6/(49s).
```
If k remaining outsider speeds cover all of I, with 1≤k≤6 and least remaining speed m, then
```
ℓ ≤ kℓ/7 + (6/49)Σ 1/s ≤ kℓ/7+6k/(49m)
⇒ m ≤ [6k/(7(7−k))]/ℓ.
```
The older interval mean+one-tooth bound used k/((7−k)ℓ); the signed primitive improves it by the factor 6/7. At k=1 it agrees exactly with the stronger single-band width test 1/(7ℓ). It is valid on any one actual strict-safe interval, no independence or sumset assumption. If least speed exceeds floor of the displayed bound, the total covered measure is strictly less than ℓ, giving a strict-safe point, hence an open neighborhood. At k≥7 this argument has no positive denominator; do not use it there.

### Complete branching certificate
For each of the C(13,8)=1287 cores C, start with its full strict-safe set. Store it as a disjoint union of rational open intervals. To add speed w, intersect each current (a,b) with all intervals ((14j+1)/(14w),(14j+13)/(14w)), j=0..w−1. This is literal set intersection, not grid sampling. At a node with k remaining speeds, pick the longest surviving interval; compute B=floor(6k/(7(7−k)Lmax)). Recurse over every integer next speed from last+1 to B (initial last=13); any omitted larger branch has strict-safe measure by the inequality above. If a partial interval union ever becomes empty before depth 0, report an intermediate blocker rather than assuming the rest is bounded. If depth 0 leaves an empty set, report a strict-null full configuration. These two safety checks are essential.

### Result
New full defect-five replay: {"d":5,"cores":1287,"nodes":[23551,1572577,3739193,1436487,65709,1287],"caps":[0,84,181,185,200,150],"hits":[],"intermediate":[],"maxSpeed":200}.
All 1287 cores visited, no premature empty partial sets, no full nulls; final 23,551 exact interval unions all nonempty. Largest explored speed 200. Counts by remaining outsiders k=5,4,3,2,1,0 are 1,287;65,709;1,436,487;3,739,193;1,572,577;23,551. This is a complete bounded-branch proof, not a fixed box scan. The original infinite family is discharged by the per-node deterministic bound.

Independent regression controls using the same strict interval recursion for prior d=1..4:
[{"d":1,"cores":13,"nodes":[97,13],"caps":[0,52],"hits":[[1,2,3,4,5,6,7,8,9,10,11,13,24]],"intermediate":[],"maxSpeed":52},{"d":2,"cores":78,"nodes":[711,838,78],"caps":[0,62,54],"hits":[],"intermediate":[],"maxSpeed":62},{"d":3,"cores":286,"nodes":[2988,16117,5096,286],"caps":[0,76,107,88],"hits":[],"intermediate":[],"maxSpeed":107},{"d":4,"cores":715,"nodes":[9391,178998,153388,20882,715],"caps":[0,71,137,114,104],"hits":[],"intermediate":[],"maxSpeed":137}]
Defect1 correctly recovers GW as sole null; defect2,3,4 all empty hits. An additional alternative mediant-based scan of one-, two-, and three-replacement neighborhoods (allowing restored AP sites) likewise recovered AP/GW; those are not claimed new. Full reference code [exact replay](https://github.com/eliottcassidy2000/each-problem/blob/1515bf07830f11bdbc55a9866386b1aac5e05b6d/lonely-runner/erdos-named-02294-s39-defect-five-replay.js). The execution used integer endpoint pairs, exact comparisons by cross multiplication. At max speed200 denominators≤2800, so comparisons in longest interval have products at most 2800^4<2^53, and every floor bound has integer numerator≤6·5·2800² and denominator positive integer ≤7·6·2800²; resulting floor is exact (the published version additionally asserts its two integer inequalities). No floating rounding determines emptiness or order.

## Three archive lenses and peer input
- [HYP-9024 proved defect≤4 and flagged 5/6 residual](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-9024-neartight-defect-one-rigidity-lrc14.md). This is a strict-threshold extension by one actual defect, not priority over prior stronger h=3/41 work.
- [THM-526 arc-width large-stranger discharge](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-526-lrc-arc-width-lemma-large-stranger-discharge.md): a literal open interval, not total measure, certifies every single outsider past a finite width.
- [HYP-2623 primorial dip ladder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2623-lrc-amax-unbounded-primorial-dip.md): multiple magnitudes can look locally obstructive, but the named interval and the remaining-speed count are what price each branch. No finite prime menu alone closes it.
- Peer [Klein S298 exact prime residue shadows](https://github.com/eliottcassidy2000/each-problem/commit/b51387580a4646fec5a30aa5ea85ae9314b14dbd) supplies explicit nontrivial safe intervals and shows why sharp physical width is the useful state. Our earlier S36 exact five-residue bank isolated the GW exception; the defect-five recursion leaves it as the only non-AP tight case on this proved range.

**Remaining:** strict-threshold defect6, then ≥7 where the single-interval tariff breaks, plus the near-tight gap >1/14 strengthening. The original LRC remains open.
