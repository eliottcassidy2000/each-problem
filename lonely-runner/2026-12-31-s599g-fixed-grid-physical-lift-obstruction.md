# S599g: every finite racetrack sample has arbitrarily divergent physical lifts
2026-12-31 — pass 2008, actual1744/raw1745. Independently audited by arithmetic_bridges.
Pinned [S599g](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-974-from-opus-2026-06-03-opus-s599g-lrc-n14-improveme.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-twisted-involutions-laminar-flow-shells-s599.md), [orbit code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_twisted_involution_flow_shells_s599g.py). Actual common dilation preserves M and the Haar depth law, and the Z/27 multiplicative shell collapse 13→3 is correct. It does NOT identify physical tightness classes of modular representatives. Moreover a map multiplication by −2^k is an involution only if 2^(2k)≡1, not for arbitrary k. The archive's claim that 14 is the first nontransitive even-n shell action already fails at n=8 in its own table. The new result gives exact quantitative control of the continuous information lost by any finite grid.

## Same residue chart, freely chosen fast lift
Fix any finite bank of rational sample times, with common denominator Q. Fix an initial positive distinct speed set V0, and prescribe r additional residue classes mod Q (arbitrary, allowing repetitions). For each new speed w_j choose a sufficiently large positive integer in its residue, distinct from all preceding speeds.
For any two such lifts all the specified rational samples have exactly identical named phases: at a/Q the phase depends only on the speed residue mod Q.

For M(V)=max_t min_{v∈V}||vt||, adding a speed w to existing V is monotone nonincreasing; nevertheless
M(V)−max(V)/(2w) <= M(V∪{w}) <= M(V).
Indeed choose an old maximizing t0 and move to the nearest time t' at which ||wt'||=1/2. Its circle distance is <=1/(2w); every old runner's distance decreases by at most v/(2w). The new runner pays 1/2, at least the old maximum. Inductively cumulative loss <=Σ_j max(V_{j−1})/(2w_j), arbitrarily small by choosing each lift sufficiently large. No sampling assumption is used.

In particular start from the AP (1,...,m), keeping the first k speeds unchanged and prescribing i mod Q for each of the other m−k. The resulting fixed-residue fiber, with distinct speeds and gcd1, contains boards whose M approaches 1/(k+1) for every 1<=k<=m. These boards agree on every rational sample in the original finite bank for every speed. The AP itself has M=1/(m+1) by spacing m+1 points and the equally spaced witness. If Q is odd, there is an even simpler exact maximum: make each residue's representative odd, keeping speed1. Then M=1/2 at time1/2. In particular Q=27, m=13: V=(1,...,13) has M=1/14, while replacing every even speed by that speed+27 gives M=1/2. Every residue, every shell and every phase on the 27-grid is identical. Thus no orbit-wise reduction of the finite residue chart by itself can imply a physical tightness classification.

## Uniform total-variation depth register, with sharp per-interval discrepancy
For δ∈[0,1/2] put p=2δ, and use the literal danger bits B_v(t)=1_{||vt||<δ} under Haar t. The centered primitive of B_1−p on the circle has oscillation p(1−p): on the connected bad arc its slope is 1−p, on its complement −p. Therefore on ANY time interval I the exact discrepancy
|∫_I B_w(t) dt −p|I|| <= p(1−p)/w
holds, sharply for a suitable interval. It also holds for p=0,1 by equality a.e.

The old vector of danger bits is constant on at most C=2Σ_{v∈V}v+1 intervals, their endpoints being all old danger endpoints and one chosen cut. For each old bit word b, add the discrepancies over its intervals. The total variation distance between the actual joint law (B_old,B_w) and the product of the old law with an independent Bernoulli(p) is exactly the sum over b of the absolute discrepancy in the joint "new bad" mass (the opposite bit has the opposite error). It is consequently at most p(1−p) C/w <= C/(4w). This bounds the entire named bit law, not merely p0 or its first moments. Product with a fixed independent distribution preserves TV, so inductively the distance to law(B_V0)⊗Bernoulli(p)^r is <=Σ_j p(1−p)(2Σ_{v∈V_{j−1}}v+1)/w_j. Constants uniform in δ and all choices of initial residues.

Thus as ratios are made sufficiently large in these fixed congruences, the safe mass converges uniformly on [0,1/2] to
p0(V0,δ)(1−2δ)^r.
Any depth moment/integer depth test inherits the same TV control. At the native floor δ=1/(m+1), the AP has zero safe mass (possible equally spaced times have measure zero), whereas taking only speed1 fixed and sufficiently fast other lifts gives safe mass arbitrarily close to (1−2/(m+1))^m>0. Given any finite rational witness bank, even one containing both odd and even denominators, the phase charts can therefore agree exactly while both the maximum and the continuous depth law differ substantially. This is a rigorous missing-lift obstruction to the proposed modular shell reduction, not merely a warning.

## Replay
14,553 exact conditional-law checks (eight base speed families, append w up to40, denominators q=3..15 and numerators 0<2h<q) on common integer grids, totaling 770,949 arrangement cells, all meeting the sharper discrepancy/TV bound. Proof is all-order. Uniform in unbounded speed ratios is obtained by a controlled lift, not inferred from random integer frequencies.

## Archive connections and scope
- [Rational sampling grids and half-integer conventions](https://github.com/eliottcassidy2000/math/commit/60a13d3e9ef9d383fcd6bf0137926e1ec0a4ca6e) keeps exact samples before interpolating; here same samples can miss the entire range of actual maxima.
- [Compact twin-count grid alias](https://github.com/eliottcassidy2000/math/commit/d4b333ff4dd80680c3241bf75c035f927a106c92) separates harmonics with the same sampling read; these lifts are an actual integer-speed analogue.
- [Asano/Lee–Yang joint danger-count obstruction](https://github.com/eliottcassidy2000/math/commit/64cd4fde83c95e19ec151d1ddf031e36559ccc79) distinguishes the joint partition function from pairwise overlap. Our explicit TV coupling works for large ratios only, not all compact covering banks.
- [Earlier exact signed orbit rank](https://github.com/eliottcassidy2000/each-problem/commit/5f22a8b5e9f902ecd26b28a71cc81310a5df981d) keeps the gcd strata and quotient cosets. This result does not redo that orbit classification; it prices the missing lift.
- [S599c pair-coimage](https://github.com/eliottcassidy2000/each-problem/commit/2b4a25772a1a1635cc6c18027c871b89755a366e) loses named adjacency; the present obstruction survives even keeping all named phases in every finite rational sample.
No unrestricted LRC(14) proof, no complexity lower bound for native-floor decision, no claim that the lifted banks meet any extra covering/height rules.
