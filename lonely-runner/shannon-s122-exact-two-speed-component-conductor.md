# Exact two-speed interval conductor at every ratio; recursive many-tail improvement

Rotation 31/5413, S122. [Historical S122 interval conductor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/conductor/INTERVAL_CONDUCTOR.md) proves the worst-phase measure envelope and small-radius sharpness. It explicitly leaves larger-radius optimal simultaneous attachment open. Here connected components, not just total measure, resolve two speeds at all admissible radii and improve a many-tail cutoff. Scope: arbitrary phases and a given closed interval; no unrestricted Lonely Runner assertion.

## 1. Sharp ratio-dependent two-speed law

Let 0<a=2r<1/2. Bad sets are open periodic intervals of lengths a/x and a/y, speeds 0<x≤y. Put t=y/x≥1 and define J=max(0,ceil(a(t+1))−1), i.e. the largest nonnegative integer strictly less than a(t+1). Define

    C(a,t)=max{a(1+1/t), (J+a)/t if J≥1}.

Then **every closed interval I of width W with xW≥C(a,t) contains a point safe for both speeds, for all phases**. The constant is sharp for each fixed ratio in the shifted problem.

Proof: a connected component of the union of both open bad sets cannot contain two distinct slow bad intervals. The intervening full slow safe gap has width (1−a)/x>a/y and would have to lie in one fast bad component, impossible.

Thus every union component has at most one slow interval. If neither or only one of its endpoints comes from a fast interval, or both come from the same fast interval, its length is at most a/x+a/y. If both endpoints come from different fast intervals separated by j periods, the full span is (j+a)/y; all intervening fast safe gaps must lie strictly within the single slow open interval. In particular the distance from the end of the first fast interval to the start of the last is (j−a)/y<a/x; equality cannot cover the endpoints of the two open intervals. Hence j<a(t+1), and j≤J. This gives the claimed component bound. A closed interval of length at least that bound cannot be contained in a single open component; connectedness prevents it being covered by several disconnected ones.

For sharpness of the first term, position one interval of each speed with arbitrarily small positive overlap, producing a connected span approaching a/x+a/y. If the second term dominates, place two fast intervals j=J periods apart, and center the slow interval over their inner gap. The gap is strictly shorter than the slow interval, while dominance over the first term guarantees the slow interval can fit strictly inside the two outer endpoints; thus the span between the fast outer endpoints is achieved as an open connected component. All intermediate fast intervals are harmless. A closed subinterval of any strictly smaller length can lie inside that component. This proves sharpness even at resonant ratios with the strict inequality selecting J.

## 2. Exact uniform two-speed constant

Taking the supremum over t≥1 yields

    C_2(a)= max(2a, a(1+a)/(1−a)).
          = 2a for a≤1/3,
            a(1+a)/(1−a) for 1/3≤a<1/2.

Indeed the first term is largest at t=1. For j≥1, t>(j−a)/a forces (j+a)/t<a(j+a)/(j−a), decreasing in j. The largest is approached by j=1 and t down toward (1−a)/a. The universal bound is attained as a supremum, sufficient at equality because bad sets are open. At a=.4 this is 14/15 instead of S122's 8/5 measure cutoff; as a approaches 1/2 the exact conductor tends to 3/2 instead of diverging.

Sharpness remains true for unshifted integer speeds when ratios may vary. Choose rational shifted speed data and a failing interval of width one with strict uniform failure margin, possible by the preceding constructions with a slightly smaller target than the supremum. Translate to a large rational basepoint b and change each rational speed s_i to s_i+δ_i/b, 0≤δ_i<1, so s_i b+δ_i equals the desired phase mod1. Across the unit interval the new unshifted phase differs from the original by <1/b. Choose b large enough to preserve strict failure. Clear the common denominator of speeds and scale the interval inversely. This is S122's rational perturbation argument applied to the new extremal patterns, not a sharpness assertion for a fixed prescribed core.

## 3. Recursive component conductor for more tails

Suppose C_{k−1} is ANY valid universal width conductor for k−1 bad sets at the same a, and the two smallest speeds in a k-tail group are x≤y. If

    (1−a)*y/x ≥ C_{k−1},
    W ≥ a/x + 2*C_{k−1}/y,

then the closed interval of width W contains a joint safe time. Proof: a covered closed interval cannot contain a complete slow safe gap, because that gap is safe for the slow speed and the faster k−1 conductor applies on it. Therefore the covered interval intersects at most one slow bad interval. Its remainder consists of at most two partial slow safe intervals, each of which must be covered by the faster group; each has length strictly below C_{k−1}/y. The single slow bad interval contributes at most a/x. If there is no slow bad interval, the faster group alone cannot cover W. Thus the claimed failure is impossible.

Whenever C_{k−1}≤1−a this yields the uniform upper C_k≤a+2 C_{k−1}; take its minimum with the source measure conductor. The unequal-speed statement is often materially stronger than the uniform one.

At LRC(14) radius r=1/14, a=1/7, S122's sharp C_4=4/7 implies a **five-tail conductor 9/7** instead of 10/7. The inherited largest-interval minimum over all 1,287 eight-cores is 1/70, hence their largest all-large root cutoff falls from 100 to 90. More precisely, the ratio-sensitive bound is W≥1/(7x)+8/(7y). For six tails if y/x≥3/2, use C_5=9/7: W≥1/(7x)+18/(7y) suffices, in particular xW≥13/7 on this separated-first-two branch, instead of 30/7. No assertion that the six-tail finite core tree is closed, and no claim the 9/7 uniform five-tail constant is optimal.

## 4. Replay controls

Exact rational-grid interval union audit: a=p/q, q=3..25, 1≤2p<q (include p≥1), x=1..7,y=x..22. Each of the two phase marks in {0,1,2}/(3q). Use common endpoint denominator D=3qxy; enumerate consecutive intervals with left endpoints (3q i−phase_index)D/(3qv), widths pD/(qv), i=−2..2v+2. Sort endpoints and merge ONLY strictly overlapping open intervals. Put J=floor((p(x+y)−1)/(qx)) and Cnum=max(p(x+y), x(Jq+p) if J≥1), Cden=qy. Check every merged component [l,r] by integer inequality x(r−l)Cden≤Cnum D. 172,368 phase-pair combinations passed. A separate wider q≤30, x≤8,y≤15 grid with 173,880 phase combinations passed the universal C2 bound. The fixed-ratio proof, not the finite checks, handles all real phases and speeds.

## 5. Archive routes

- [Clustered multi-killer interval survival](https://github.com/eliottcassidy2000/math/commit/6bcaeebf39d8cda29d4060345659cbb1a177a7ea) pays the inverse-speed additive measure budget with no spacing assumption. The two-speed conductor instead exploits topology of the connected covering chain.
- [Opposite first failures and gap renewal](https://github.com/eliottcassidy2000/math/commit/f7d38b37a620e0b9abcd354f2ef454dc18f71041) gives a nonoverlap law from a local sign constraint. Here a single slow safe gap forces the same no-link condition when it is longer than every fast bad component.
- [Hamming-one AP rigidity](https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f) combines real interval survival and finite checks. Our bounds price the exact interval stopping branch without replacing the full common safe set.
- Peer [S238 cyclic cover matching dictionary](https://github.com/eliottcassidy2000/each-problem/commit/293b402911b21a55f37836fc556a386c2891f57d) classifies which centers can be removed from a strict equal-arc cover. Our slow-interval barrier forces a single component and calculates the sharp upper span with two speeds rather than equal centers.

The next natural question is a connected-cover compiler for k≥3 over all admissible radii; individual envelope sums discard exactly the information that produced the ratio-dependent J clock.
