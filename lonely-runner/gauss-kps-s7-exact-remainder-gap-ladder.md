# KPS S7 transfer: exact periodic remainder fee and improved six-rung compression

Source: [KPS S7 actual LRCGapLadder.lean](https://github.com/eliottcassidy2000/math/commit/1ce03ffa8295e31aa55e3e52f6d2c76e91cf8836), uses a general tooth mass bound 2h L+6h/w and symmetric cited width. We replace its lossy endpoint fees with the exact periodic remainder, then consume the previous [S6 two-contact width](https://github.com/eliottcassidy2000/each-problem/commit/656f6821a5e51df8ca68f54e9140b851c9c72b29). The radius is h=2/25 unless specified otherwise.

## Sharp single-comb fee

For a closed window of length L>0, a runner w>0, and b=2h in (0,1), put x=wL, m=floor x, r=x-m. Its maximum possible fraction of strict bad time over all starting phases is
F_b(x)=(b m+min(r,b))/x.
Indeed split into m complete periods with bad measure b each and a remainder arc of length r. The latter can overlap a single circular bad arc by at most min(r,b), and a phase shift attains that bound. Endpoints do not affect measure. This also shows the uniformly sharp additive discrepancy bound
bad measure <= bL+b(1-b)/w
by subtracting b r from the remainder tariff (maximum at r=b), replacing the source's 3b/w by b(1-b)/w.

## Exact last-crossing threshold

Let l be a positive integer with bl<1. Define
m0=floor(b(l-1)/(1-bl)), X_l = bl(m0+1).
Then F_b(x)<=1/l for every x>=X_l, with strict inequality for x>X_l; X_l is the last x where F_b(x)=1/l (when l=1 the initial segment has equality). Proof: on each period [m,m+1] the fee ratio increases up to the peak at m+b, and decreases afterwards (for m=0 the rising part is constant). Peak is b(m+1)/(m+b), and peaks are decreasing in m. The largest period with peak >=1/l is m0 by solving that inequality. On its falling side equality occurs at x=bl(m0+1), which belongs to [m0+b,m0+1). Every later peak is strictly smaller. All the formulas handle the exact integer boundary of m0 without rounding slack.

If l runners all satisfy w_i L>=X_l, the closed window contains a jointly h-safe time, at all phase offsets. Their individual bad fractions are <=1/l. A cover would require equality of every bound and zero overlap of positive-measure sets. Relative-open bad sets covering a connected interval cannot partition it into l>=2 disjoint nonempty opens; a nonempty overlap has positive length on a positive-length interval. At l=1, the length is at least one open bad tooth, hence likewise cannot be covered. This resolves the exact threshold rather than paying an artificial strict inequality on every spectator. The threshold is optimal for this COMMON INDIVIDUAL-FEE criterion (an individual ratio crosses 1/l there); it is not claimed the globally sharp correlated covering threshold.

## Conditional compression with the smaller-runner citation

For a twelve-speed no-2/25 bank, remove any l-speed set S with 1<=l<=6. Use the same cited floor beta=1/(13-l) on the complement. With max complement B and second max C, let
D=min{(1-2h)/B,(beta-h)(1/B+1/C)}.
The S6 result yields a closed core-safe interval of at least D, so take any subinterval of exactly D. Necessarily
min_{i in S} w_i * D < X_l.
Even if the second contact is not known, D>=2(beta-h)/B. Thus min peeled speed < K_l B with the following strict, exact constants:
l=1: 24;
l=2: 44/3;
l=3: 12;
l=4: 144/7;
l=5: 320/9;
l=6: 1764/11.

Derivation: b=4/25, m0=floor(4(l-1)/(25-4l))=(0,0,0,1,3,20), X_l=(4/25,8/25,12/25,32/25,16/5,504/25). Since beta-h=(2l-1)/(25(13-l)), K_l=2l(m0+1)(13-l)/(2l-1). Compare S7's old 24,1100/17,900/13,600/7,400/3,6300/11. In particular even without imposing balance among the peeled speeds, the triple rung has the same constant 12 as the old restricted balanced-triple proposal. When second-largest C substantially below B, using D above strictly improves all these scalar constants; the bound is not a claim that all phase assignments are realizable by one physical time.

There is also an exact heterogeneous condition: if all l removed speeds block D, then sum_i F_b(w_i D)>=1 (strict for l>=2 when every individual upper bound is positive and <1 and equality of the upper bounds would imply another disconnected cover). Summing the sharp additive tariff gives the simple necessary reciprocal inequality sum_i 1/w_i >= (1-bl)D/(b(1-b)). These are alternatives to a weakest-speed cutoff.

Arithmetic replay: 180,000 exact comparisons for l=1..6, x=k/1000, k=1..30000, confirmed F_b(x)<=1/l at and above X_l and strict inequality above. The continuous proof is independent of the mesh.

## Cross-connections

- [Cauchy's skip-middle corridor](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e6ffa28de2ba0293bd80421509300bafb5bcd76) supplies exact physical window lengths that can be inserted in D rather than replacing them with a generic B.
- [Erdos folded multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/884ce8feaa1f69a02df1af3da3b12b3ecb9bd382): full periods contribute a constant and only a fractional endpoint term remains; our continuous fee applies the dual viewpoint to the time window.
- [Exact progression pieces](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012): remainder piece, not raw count of touched teeth, controls the correction.
- [Gap race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): last peak crossing rather than a bound such as 6h/w.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): two physical core contacts control D.

The scalar periodic fee cannot handle l>=7 at this h (bl>=1); joint correlations or a different core/peel are required. Conditional on the cited smaller-bank floors, not a global height bound or proof of LRC. No fresh Lean replay.
