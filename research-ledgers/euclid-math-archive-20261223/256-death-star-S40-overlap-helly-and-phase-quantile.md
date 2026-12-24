# Pass 256 — exact multirunner arc wire and phase-quantile reserve

Source final-index3967, July17 death-star S40 [THM-947](https://github.com/eliottcassidy2000/math/commit/7ea9560567016813c2b12b3278a3fb7b2e9dcc5b): rational witnesses, pair near-proportionality, and a partial dilate count. The [direct live-mass moment certificate](https://github.com/eliottcassidy2000/each-problem/commit/ac4dfa0b96dcd65cad9e9bccca5e5545d5e73bb9) and its [all-order/adaptive extension](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) now give a second way to transport positive reserve across windows without requiring any one component to be wide.

## Exact witness feasibility

For n_i in Z, positive speeds v_i, fixed h>=2, put I_i=((n_i-1/(2h))/v_i,(n_i+1/(2h))/v_i). A real time meeting all named bad arcs exists iff all pair inequalities
2h |v_i n_j-v_j n_i| < v_i+v_j
hold. This is the interval Helly theorem in elementary form: pair overlap is exactly the displayed inequality; all pair overlaps force max left < min right. Thus the archived pair constraints are sufficient for the *real fixed witness system*, not merely necessary. They are not sufficient for there to be a rational of a prescribed denominator: if l=max left,r=min right, the exact grid count is max(0,ceil(qr)-floor(ql)-1), with additional clipping to (0,1) for that time domain. This separates continuous feasibility and the denominator contact problem.

For speed ratios, the conjectured formula N_c(Q)=2 floor((Q-1)/c) at q=14Q holds for 1<=c<=13: if s is the centered positive failure distance, 0<s<Q, then 0<cs<13Q, so cs is bad iff cs<Q. It fails at c=14,Q=15 (s=1,14 both bad while the conjectured interval includes only s=1). The exact general-ratio formula from [Pass253](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8) accounts for all wrap intervals instead.

## General endpoint reflection for live polynomials

For any finite list of positive integer speeds and any function F of the integer failure depth, choose P a common multiple of the reduced denominators of all arc endpoints, for example P=2h*lcm(v_i). Let R_F(q)=sum_(p=0,...,q-1) F(c(p/q))-q integral F(c(t))dt. This is periodic modulo P. For an endpoint z, let c0 be the depth of arcs strictly containing z and let e,s be the numbers of arcs ending and starting there respectively; left/right depths are c0+e and c0+s. Each open component between endpoints contributes the exact floor-ceiling correction; isolated grid endpoints contribute F(c0). Pair q with P-q modulo P to get the exact identity
R_F(q)+R_F(P-q)=sum_(z:qz integral) [2F(c0)-F(c0+e)-F(c0+s)].
It is valid at the period residue zero, using P as representative, and includes t=0 as a full-grid sample. To use the nonzero numerator convention subtract F(c(0)) once.

For the cubic live certificate F(c)=(1-c)(3-c)(4-c)/12, the one-step decrement is (3c-4)(c-3)/12. It is negative only at c=2, where it is -1/6; zero at c=3; positive elsewhere. Summing over a bundle of starting or ending arcs shows a negative endpoint charge can occur only at baseline depth 2 (on a side one or two arcs may change, three or more make its contribution positive). The total negative part per hit is at most 1/3. Thus continuous cubic reserve plus this named exceptional boundary count suffices to control a paired denominator race. No whole histogram of high depths is needed.

## Core-window phase occupancy and sharp reserve transfer

Let U be a finite union of disjoint open core-safe windows (l_i,r_i) on [0,1], and suppose the remaining speeds have a common divisor g, i.e. are g times some positive integer list. Let S be the joint strict-safe phase set for that list in one unit period. For almost every s in [0,1), define
W(s)=sum_i [floor(g r_i-s)-floor(g l_i-s)].
This nonnegative integer is the number of lifted points t in U mapping to phase s. It is a piecewise constant function whose breaks are the fractional parts of the g-scaled endpoints. Exact change of variables gives
|{t in U:{g t} in S}|=(1/g) integral_S W(s) ds,
and integral W=g|U|.

Suppose some local moment certificate (e.g. the adaptive cubic on the tail list) gives |S|>=L. Let w_0,w_1,... denote the measures of phase cells where W takes values 0,1,... . The sharp lower bound using just this phase coverage and scalar L is
(1/g) integral, over the lowest-weight L portion of the phase circle, W(s)ds.
Equivalently fill L mass from w_0 then w_1 then w_2 and so on. This rearrangement bound is sharp for arbitrary measurable S of mass L: moving a selected high-weight point to any unselected lower-weight point never raises its value. In particular if L>w_0, joint strict-safe measure is at least (L-w_0)/g. One can also use |U| L -(1/g) integral (W-g|U|)_+, an exact total-variation bound without estimating the whole tail histogram. None of these tests asks for any single core component to be wide enough.

### Concrete covering 13-set example

Core V={1,2,3,4,5,7,8,9,10,11,12,13}, last outlier g=28, threshold 1/14. This is a covering family: every integer 2..14 divides some member. Its four strict core windows are
(29/182,9/56), (29/168,27/154), (127/154,139/168), (47/56,153/182).
Total measure 7/858; longest width 5/1848, strictly less than the arbitrary-phase single-tail cutoff 1/(7*28)=1/196. Nevertheless the four scaled intervals have disjoint phase interiors: W=1 on a set of measure 98/429 and zero on the complement 331/429. The single-tail safe measure is L=6/7, so the joint safe measure is at least (6/7-331/429)/28 = **257/84084>0** even though no individual component suffices by its width alone. The integer endpoint sweep uses denominator lcm(14v)=5,045,040; the image occupancy measures and the final rational bound were calculated exactly. This is a modest illustrative covering example rather than a hard unresolved stratum. For multiple aligned tails replace 6/7 with their direct local triple-moment bound, using exactly the same occupancy transport.

Archive links: [paired denominator Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8), [Klein's small-core rigidity and sharp width cutoff](https://github.com/eliottcassidy2000/each-problem/commit/55846c9a9b8353a380242a32fca24250e7e492e2), [physical dyadic cubic moment certificate](https://github.com/eliottcassidy2000/each-problem/commit/9ec317ef99f1d10a4fe5a30ca11d536cd79531d6). Arbitrary unaligned outlier families still require extra phase or conditional-moment estimates; no full Lonely Runner conjecture claimed.
