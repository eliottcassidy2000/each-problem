# Transfer 1931 — exact high-clearance arithmetic progression law

Source https://github.com/eliottcassidy2000/math/commit/fd2e50eb655d054507b0d3df2656a615cd64cd2c (Oracle S560o / HYP-2067).

A restricted pair sumset of k distinct integers has at least 2k−3 elements (monotone chain a1+a2<...<a1+ak<a2+ak<...<a_(k−1)+ak), attained by AP. For k=4 equality is not unique: {1,2,4,5} also has five sums. More importantly even the joint extrema of minimal sumset and maximal coarse divisibility coverage do not imply tight LRC.

Theorem. Let V={a,a+d,...,a+(k−1)d}, positive integers, gcd(a,d)=1, k≥2. If d is even, M=1/2 (all speeds odd). If d is odd and 2a+(k−1)d>2(k−1), then
 M=1/2−(k−1)/(2(2a+(k−1)d)).
For odd d≥3 the condition is automatic; for d=1 it asks a>(k−1)/2.

Proof. Put L=2a+(k−1)d. For odd d choose j modulo d with aj≡(d−1)/2 mod d and set t=(j+1/L)/d. The lifted phases have center half-integer and extremal deviations (k−1)/(2L), giving the announced clearance >1/4. For an arbitrary maximizing time all phases lie within δ=1/2−M<1/4 of half-integers. Consecutive phases imply a choice of j with x=dt−j, |x|≤2δ. The lifted phases y_i=aj/d+(a/d+i)x cannot lie in different half-integer bands: the gaps between bands have length 1−2δ>|x|. Thus for one integer l,
 |l+1/2−aj/d−(L/(2d))x| +(k−1)|x|/2 ≤δ.
The first constant l+1/2−aj/d has absolute value at least 1/(2d) since d is odd. By the triangle inequality and |x|≤2δ/(k−1),
 1/(2d) ≤ δ + (a/d)|x| ≤ δ L/[d(k−1)].
This matches the achieved δ. For even d the parity argument is exact regardless of a. No statement about the residual small-a consecutive branch is needed.

Take d=1, k=n−1, a a sufficiently large multiple of n. Every q≤k divides one of the consecutive speeds and n itself divides a, so coarse coverage is maximal (all q≤n), while restricted sumset size is minimal. Nevertheless M=a/(2a+k−1) tends to 1/2 from below. Therefore the joint-cover/minimal-sumset statistic is not a monotone proxy for the hard family. It retains neither absolute translation nor the precise phases.

Exact replay: 2,518 primitive APs k=2,...,10, a=1,...,30, d=1,...,15 satisfying the stated cases; enumerate reflected pair-sum grids and test rational clearance, all agree. In particular the exact constrained progression formula is stronger than a sample correlation and remains valid at unbounded height.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/73865e68965f7ef3a39e2aa61f4297b4f925627f — mac-mini-2026-07-01-S84: HYP-3809 conjecture atlas + reflection + SESSION-LOG (parity = complement-mirror fixed-point count; structure=constraint under-determined; twin-pairing)
- https://github.com/eliottcassidy2000/math/commit/76e935f287a67aeee68fd55cf80df7bd07d89387 — oracle-2026-06-01-S531: n=4 parity law -- LRC(4) proved on odd-sum triples; even-sum core isolated (HYP-2011)
- https://github.com/eliottcassidy2000/math/commit/8a360020a27c087359965d54e681906d962ec6d9 — kind-pasteur-2026-03-06-S19: extensive web research, 16 new leads (INV-051-066), 7 tangents (T121-127)

The parity skeleton does not determine a structure; the n=4 Fourier odd-resonance test and earlier research atlas are different ways to preserve a named phase. This theorem exhibits the lost translation coordinate in the simplest extremal sumset family.
