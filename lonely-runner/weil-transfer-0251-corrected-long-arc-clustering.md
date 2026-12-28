# Transfer 251/5415: correct the claimed all-k clustering law

Pinned index 4896 Klein July24 S422 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2815-from-klein-2026-07-24-klein-s422-the-three-tools-a.md). The archive combines single-band and measure peeling, but then incorrectly applies the one-speed final coverage condition to the immediately following speed regardless of how many remain. This is a genuine logical error, not a numerical one.

## Global counterexample to the unrestricted statement

Fix h=1/14, core {1}, and choose integer N≥3. Add the 13 strangers N,2N,...,13N. The whole primitive speed set has gap≤1/14: among 14 points 0,Nt,...,13Nt around the circle, two neighboring points have gap≤1/14, so some speed jN has ||jNt||≤1/14. The initial core has strict safe arc length 6/7; the first stranger N satisfies N·6/7≥2, contradicting the proposed every-step rule. The set has 14 speeds, not 13, so this does not contradict the intended 13-speed conjecture. It does disprove an unrestricted arbitrary-k clustering claim. Already the previous [supercritical local example](https://github.com/eliottcassidy2000/each-problem/commit/d9f83d0cc03c1214aa3d05e9412d567ff1b31547) shows why the local argument cannot force the next band to cover everything.

## Correct terminal-stage theorem

Suppose a core has a strict safe arc of length L and the next speed r has rL≥2−2h. This guarantees a full surviving safe gap of length (1−2h)/r (sharp full-gap threshold; the possible starts of a full gap occur once per period, and any arc of length one period plus one gap contains one). This is slightly stronger than the source's threshold rL≥2. Let m later distinct speeds be greater than r. If they cover that surviving gap, and 2mh<1, the sharp interval primitive bound yields

    (1−2mh)(1−2h)/r ≤ 2h(1−2h) Σ_(i=1..m) 1/w_i
                                  < 2hm(1−2h)/r.

Thus 1<4mh. If 2mh≥1 the same conclusion 1<4mh is immediate. So a long-arc step in a final covering configuration must have strictly more than 1/(4h) later speeds. For h=1/14 or 3/41 it must leave at least four. In particular **none of the final four additions can be a long-arc step**, independently of the total number of strangers.

A precise stronger cap is the harmonic necessary test on the inherited gap:
    1−2mh ≤ 2h r Σ_(j=1..m) 1/(r+j).
Its right-hand side approaches 2hm from below; the exact finite inequality can be used rather than a crude multiplicative decrement.

This saves the valid monotonicity tension only in the portion where a sufficient number of remaining bands is priced. It neither proves clustering at all stages nor excludes the genuine defect-six early-stage regime. See the [exact near-tight defect-five proof](https://github.com/eliottcassidy2000/each-problem/commit/f2ca77e5ab470178e9d128f0a54ec7066b54615d) for the appropriate finite recursion.
