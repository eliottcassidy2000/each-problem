# Directed local clearance, exact earliest witness, and first unwrapped window (S556o)

Transfer 1857, [Oracle S556o](https://github.com/eliottcassidy2000/math/commit/ddb2b7415bd351facb3f7c9933efddd6c9df09d8). The archive's symmetric minimum-margin inequality gives a sufficient local perturbation test, but is not necessary: a movement may increase a small far margin rather than spend it. We give the exact directional test and a complete earliest-witness menu.

Fix n≥3, δ=1/n, positive integer speeds V. A runner v is safe iff t lies in the union of closed intervals [(k+δ)/v,(k+1−δ)/v], integer k. At t0, for each far runner v let k_v=floor(vt0) and retain its unique safe component containing t0. Define
L=max_far (k_v+δ)/v, U=min_far (k_v+1−δ)/v,
and I=[L,U]; if no far runners take I=R. This is precisely the range of perturbations that stay in each original far component (allowing endpoints), and L≤t0≤U.

For the one near runner w, put k=floor(wt0), f=wt0−k. Its nearest safe endpoints to the left/right are respectively
((k−δ)/w,(k+δ)/w) if f<δ,
((k+1−δ)/w,(k+1+δ)/w) if f>1−δ.
These include integer phases in the first case. A repair keeping every original far component exists exactly when the left endpoint is ≥L or the right endpoint is ≤U; direction means the other bound is automatic. Neither simple symmetric Lipschitz slack nor an arbitrary outward sign is required. If several runners are near, intersect their periodic safe intervals with I by a finite endpoint sweep (one period suffices when I is unbounded). This is exact for the specified retained components, not a global proof that a repair always exists. If far margins vanish, a compatible one-sided move can still succeed.

**Strict non-AP example where symmetric slack incorrectly rejects a valid repair.** n=4, V={1,2,4}, t0=61/240. Speeds1 and2 are strictly far; their retained intersection is [1/4,3/8]. Speed4 has phase1/60, deficit divided by speed equal7/120. The symmetric far minimum margin divided by speed is1/240, smaller than the required move. Nonetheless the nearest right endpoint5/16 belongs to the retained interval (and an interval immediately to its right also clears). Thus the archive's iff is false even off the AP wall; it is only sufficient.

## Exact earliest witness

If a closed safe time exists at all, let t*=min{t∈[0,1]: all runners safe}. This minimum exists by compactness, t*>0 and <1 because t=0=1 fails. At least one runner must be at its *entry* boundary (k+δ)/v. Otherwise every runner's safe component containing t* extends strictly to its left, so an earlier point also clears. Therefore the finite set of exactly Σv entry-time candidates before merging duplicates (k=0,...,v−1 per named speed) contains the earliest close-safe witness whenever any exists. In particular its reduced denominator is ≤n max V. This is an exact per-bank existence menu that needs neither pair sums nor the continuous maximum; singleton safe times are included. The opposite-exit boundaries from the prior isolated-witness theorem tell whether the first witness is isolated.

## First unwrapped window

Before any speed wraps, t∈[0,1/v_max], all phases are v t. All runners safe exactly on
[δ/v_min,(1−δ)/v_max],
nonempty iff v_max≤(n−1)v_min. The first time is δ/v_min in this branch, and there is positive measure iff the inequality is strict. This supplies an all-order sufficient speed-ratio condition.

The more general claim that every non-AP bank has a strict witness in (0,1/n) is false whenever speed1 is present: it blocks the entire interval. E.g. {1,2,6} at n4 has exact max clearance2/7 (from the AP-prefix formula) but none before1/4. The correct distinction is global earliest closed entry versus the first unwrapped chamber, not “AP is the unique local LP degeneracy.”

This exact directional component computation parallels the archive's Gilbreath first-hit distinction, Ferrers boundary and prime-fibre phase marks; unlike the symmetric safety radius it retains the physical direction of each constraint. It does not settle unrestricted Lonely Runner.
