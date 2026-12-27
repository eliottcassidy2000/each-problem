# Transfer 647 — exact folded multiplicity histogram and accounting inside the wedge

Source [Klein S330](https://github.com/eliottcassidy2000/math/commit/7fa945966ba392439662f53a709a20f5792a9e8b) retracts a witness-versus-accounting dichotomy, replacing it by a scale-extremity hypothesis: no sharpening of the two methods reaches the intermediate wedge. In particular its discrepancy envelope fails at the binding body C={1,...,11,13}, exterior 84. We give an exact folded discrepancy law that certifies this case by accounting alone, even at clearance 1/13 and against every added common phase. We also give the entire no-wrap histogram and worst-phase mass, for every q. The source's Cauchy-Schwarz bound gives a sufficient condition, not an equivalence, between small discrepancy and positive live mass.

## 1. Literal core arcs

Fix q>=3, clearance 1/(q+2)<=h<1/q, C_q={1,...,q-1,q+1}, eta=1/q-h. Write G for its strict good set. Up to null endpoints it is a disjoint union, one interval centered asymmetrically at each reduced p/q:

  G_p=(p/q-eta/b_p, p/q+eta/d_p).

Here b_p is the reciprocal of p mod q in [1,q-1], d_p=q-b_p, except replace b_1=1 by q+1 and d_(q-1)=1 by q+1. Hence the multisets of left and right denominators are both B={b:2<=b<q,gcd(b,q)=1} union {q+1}. Set r=|B|, s=min B; order b_1<...<b_r (these indices here refer to the sorted multiset). In particular mu=|G|=2eta sum_i 1/b_i.

Proof: use the unimodular AP Farey roof of [Transfer 646](https://github.com/eliottcassidy2000/each-problem/commit/f693433d843b5c06aa8d58dbec6dc494a110c5c0). Roofs of denominator sum >=q+2 have clearance <=1/(q+2); those of sum q+1 have clearance <=1/(q+2) after adding q+1 (which vanishes at their peaks). Only sum q contributes positive intervals. On the left branch of p=1, t<=1/(q+1) gives joint clearance <=1/(q+2) from runners 1 and q+1; above that time the added runner gives (q+1)t-1, so truncates the left branch to slope q+1. Reflect for p=q-1. All other branches have slope b>=2. On a left branch with p>=2, the added runner's phase is p/q-(q+1)tau, 0<=tau<=eta/b. It is >=h because (p-1)/q>=((q+1)/b-1)eta, using eta<=2/[q(q+2)] and b>=2; it is <=1-h because p<=q-1. Right branches follow by reflection. This establishes the exact positive intervals, including at the bottom threshold (isolated peaks there are null).

## 2. All-moment grid law and sharp arbitrary-phase measure

Let v be a positive multiple of q. Let N_v(x)=sum_{j=0}^{v-1} 1_G((x+j)/v), x in [0,1). Its mean is v mu. Since every p/q maps to an integer under multiplication by v, the left and right widths of the projections are v eta/b_i. Suppose v eta/s<=1/2. Each arc remains on its own half of the projected circle; for almost all x, the count equals

  N_v(x)=sum_i 1[||x||<w_i],  w_i=v eta/b_i.

This is the literal nested-ring law, not an independence assumption. It gives exactly
  P(N=0)=1-2w_1,
  P(N=j)=2(w_j-w_(j+1)) for 1<=j<=r (w_(r+1)=0).
For every integer k>=1, E[N^k]=2 v eta sum_i (i^k-(i-1)^k)/b_i.

For a runner with arbitrary additive phase theta, its live mass is
  L(theta)=(1/v) int N_v(x) 1[||x+theta||>h] dx.
The bad arc has length 2h. Its intersection with each of the r concentric projected layers is at most min(2h,2w_i), and the centered arc (theta=0) attains all of those maxima simultaneously. Thus

  min_theta L(theta) = L(0) = (2/v) sum_i (v eta/b_i-h)_+.

There is a strict survivor for every phase iff v eta/s>h. This last equivalence actually holds at *all heights* v divisible by q: if v eta/s>1/2, two reflected half-arcs with this largest width together cover the entire projected circle, so N_v>=1 almost everywhere and L(theta)>=(1-2h)/v>0 regardless of phase. If zero under the no-wrap formula, theta=0 kills the strict good set (the continuous clearance function precludes isolated strict witnesses of zero measure). The formula for the exact minimum live mass is asserted only in the no-wrap range.

This also strengthens transfer 646: when 2v>qs, the minimum over arbitrary added phases of the full maximal clearance is exactly U=v/[q(v+s)], the unshifted maximum. For h approaching U from below in the admitted band, v eta/s>h, so a strict witness exists for every theta. The unshifted phase attains U by transfer 646. No claim at the boundary 2v=qs below the admitted band is needed.

## 3. A pure discrepancy certificate that reaches the source's wedge

Define A=2 eta sum_i (2i-1)/b_i. Then E N_v^2=vA and Var(N_v)=vA-v^2 mu^2 under the no-wrap hypothesis. The Cauchy-Schwarz accounting inequality for any shift is

  L(theta) >= (1-2h)mu - sqrt(2h(1-2h)Var(N_v))/v.

Indeed L subtracts the bad-arc integral; the mean of its indicator is 2h, so its covariance with N_v is bounded by the stated standard deviations. Consequently the actual folded discrepancy certifies L>0 iff its Cauchy lower bound is positive, exactly when v > 2h A / mu^2. This is a sufficient live-set bound and does not assert necessity for L>0. It needs no individual witness point.

At q=12, B=(5,7,11,13), v=84, h=1/13:
  mu=426/65065, A=4058/195195,
  v_crit=10155145/136107=74.611482... <84.
  Histogram (0,1,2,3,4)=(51/65,4/65,8/143,28/1859,14/169).
  Var(N)=124743896/86397025.
  min_theta L(theta)=1/1365 >0.
At h=1/14, v_crit=10155145/272214=37.305741... (versus the source's envelope threshold ~104.7); the exact minimum live mass is 563/105105. This is a literal pure-accounting improvement well inside the intermediate scale wedge, and in fact stronger than the earlier unshifted strict witness result. It refutes the source's universal negative about sharpening discrepancy tools, not its existence of a difficult unrestricted residue.

For an arbitrary finite union of r positive intervals with lengths L_i, a related placement-free bound is available: N_v is a constant sum of floor(vL_i) plus a sum of circular arc indicators of lengths alpha_i={vL_i}. Cov(I_i,I_j)<=min(alpha_i,alpha_j)-alpha_i alpha_j, which bounds Var(N_v) by the sum of those terms over all ordered pairs. This is sharp for nested residual arcs; the centered law above is a sharper signed half-arc realization preserving the actual geometry.

## 4. Replay and three archive links

Run fold.py. Independent rational interval endpoints verify 708 full multiplicity histograms and 2,124 shifted mass inequalities (q=3..30, two thresholds, named multiples), including the exact q12 ledger. The analytic proof, not the finite tests, gives the all-height phase-survival criterion.

- [Klein S377: Sym^3 moduli versus affine chart](https://github.com/eliottcassidy2000/math/commit/083b1eaafc07bb97efc03337ee3e4ec86b47ba2a): not relying on the archived JC attribution or claims; the methodological parallel is that a chart may hide the origin of a degeneracy. Our folded projection reveals the common center that the scalar variance envelope discards.
- [Opus S39: per-level rather than uniform ladder margin](https://github.com/eliottcassidy2000/math/commit/0927f8fa07c336aa260dc1086f66ff361cdac74c): the sharp local margin varies with named layer; here precisely the four denominators determine every depth moment.
- [Opus S90dj: flip-matrix rational denominator search](https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04): the claimed general denominator remains a conjecture in that source. Our fold histogram gives exact denominators through named Farey slopes, and all moments can be summed without estimating a spectrum.
- [Gauss's four-endpoint phase criterion](https://github.com/eliottcassidy2000/each-problem/commit/83899181d8a568af901a470a7a31abfee967f5b7) handles arbitrary phase survival with two intervals for each fixed outsider. Here the common-center mark gives the *full* histogram and exact worst-phase mass on an explicit family. The [shortest clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/7a13114df569be8747dc57b9c7bb5955e2c1d899) similarly distinguishes locating one witness from the full profile.

Index 4211; transfer 647/5047; source klein:2026-07-18:S330. Next: when the removed runner is an interior AP site, identify which projected intervals retain a common-center mark; without that mark, neither the nested histogram nor the sharp arbitrary-phase minimum is automatic.
