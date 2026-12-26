# Replacement ladders: a three-residue theorem and periodic double-multiple plateau

Transfer 548. [Klein S323b corrected census harvest](https://github.com/eliottcassidy2000/math/commit/123b6778cf91a1f0c6a5fecdd3ba924ad276955b) (also [close letter](https://github.com/eliottcassidy2000/math/commit/ae68034bec78371176cd6038a6aee5fc08aea7a1)) resolves the historical S322 MISTAKE-194 for the THM-1290/S321/S322 **bounded censuses**. The patched guard was used to rerun the affected computations: exact sum of the reported final chunk visit counts is 28,416,120,649 at gap B55, 221,951,507,331 at gap heights56–64, 23,557,756,865 at LRC-mode B55, 1,810,978,138 at bottom spectrum h<=45, total **275,736,362,983**. All gap/LRC cards clear and the bottom census produces the same eight families. This restores the archive's bounded conclusions as reported by the patched rerun; we have NOT independently replayed 275 billion nodes. The earlier mac-mini S54 n12 re-run remained an open flag in that source. The all-order fixed-5 extrapolation was a separate issue, corrected by our theorem at transfer546. Do not conflate bounded recertification with all-heights classification.

## 1. Generalized replacement and exact three-residue result

Let d>=3, k>=1, 0<=e<d, and consider
```
 V(d,k,e,m) = {1,...,d-1,kd+e,dm}.
```
Require the displayed speeds distinct; for e=0 this means k>=2 and m!=k. The following gives exact large-m formulas with explicit thresholds, not just limits. Denote M(V)=max_t min_v||v t||, R the least prime not dividing d.

* **e>=2:** if (e-1)m>=k, then M=m/(dm+1) exactly. In particular every proper replacement d+j with 2<=j<d (k=1) has this value for ALL m>=1. It has the K-ladder optimum rather than the special j=1 leg.
* **e=1:** if m>kR, then M=m/(dm+R) exactly. For k=1 the [previous all-order theorem](https://github.com/eliottcassidy2000/each-problem/commit/f067d5b5f29c2feed653ec98f471ea2eaadaab50) sharpens this to max(1/(d+2),m/(dm+R)) for all m. The active leg R is the same missing prime, not an arbitrary new cutoff.
* **e=0:** take k>=2 and m>=2k+2. Put q=dk+1, and r the centered residue of -m mod q (either sign at an exact tie). Put M0=k/q. Then
```
  if |r|>=k:   M=M0.
  if |r|<k:    M=M0 - (k+r)/(q(dm+1)).
              = (m - (m+r)/q)/(dm+1).
```
This exact periodic plateau-and-defect law retains the modular phase of the second multiple. In particular an infinite sequence of higher added speeds shares a literal maximum M0, rather than merely tending to it.

### Proof for e>=2

The subset {1,...,d-1,dm} is the K_d(m) ladder, whose global maximum m/(dm+1) was proved in [transfer545](https://github.com/eliottcassidy2000/each-problem/commit/c8cf4c3e91f717a00bae46bbb6cdcad11d7de78e). At its maximizing time t=m/(dm+1), the extra speed has fractional lift (em-k)/(dm+1). Under (e-1)m>=k this is >=t, and because e<=d-1 it is <=1-t. It is thus an actual witness to the subset upper bound.

### Proof for e=1

For the consecutive core, the unimodular Farey tent description from transfer545 says every strict point above 1/(d+1) belongs to a tent centered at a reduced a/d. Since m>kR>=R, the proposed M=m/(dm+R) exceeds 1/(d+1). On either side the Farey slope is a unit modulo d. If the slope is >1, it is >=R. A slope-1 side, at center 1/d toward the left or its reflection, has t=1/d-delta. Any hypothetical improvement has delta<R/[d(dm+R)]; the added speed kd+1 has fractional lift 1/d-(kd+1)delta, nonnegative because m>kR. Hence it repairs the slope 1 to kd+1 (>=R); all other sides already have slope >=R. Since dm is zero at the center, min(1/d-R delta,dm delta)<=m/(dm+R), contradiction to a strict improvement.

For equality choose aR=1 mod d, b=(aR-1)/d, and t=(am+b)/(dm+R) (offset -1/[d(dm+R)] from a/d). This realizes the core and dm equality. The lift for kd+1 is a/d-(kd+1)/[d(dm+R)]. It is >=M because (a-1)dm+aR>=kd+1 under the given bound, and <=(d-1)/d<=1-M. That proves the formula. At this clearance the only side slope equal to R is the inverse-R side and its reflection.

### Proof for e=0

The subset B={1,...,d-1,kd} has maximum M0=k/q (transfer545), with precisely t0=k/q and 1-t0 as maximizing times. Put M1=k/(dk+2), which is >=1/(d+1) when k>=2. All points above M1 for B lie on the slope-1 Farey sides of 1/d or its reflection: any other side at a center a/d has slope s>=2, and hence bound min(1/d-s delta,kd delta)<=M1. Any tent of larger denominator has core height at most 1/(d+1). On the selected slope-1 half near t0, the core gives B(t)<=M0-|t-t0| on the left; the speed kd gives B(t)<=M0-kd|t-t0| on the right (between t0 and 1/d its phase distance is kd(1/d-t)). The reflected half is equivalent.

Write w=dm for the new speed and e0=r/q for its centered phase at t0; indeed wt0=dm k/q=m-m/q. If |e0|>=M0, the old maximum survives. Otherwise within the two tent sides define loss candidates
```
 Lleft=(M0+e0)/(w+1),
 Lright=kd (M0-e0)/(w+kd).
```
The left shift is delta=Lleft; the right shift is delta=Lright/kd. These are the first crossings of the linear tent upper bound and the new runner's absolute signed phase, starting below the peak. Before each crossing the new absolute phase is bounded by the larger of its initial value |e0| and the crossing height; afterwards the tent upper bound is <= the crossing height. This argument does not assume the entire B tent is exact.

Now |r|<=k-1 and w>=d(2k+2)>2dk. Therefore
Lleft<1/q and Lleft<= (2k-1)/(q(w+1)), while Lright>=kd/[q(w+kd)]. The inequality Lleft<Lright follows from w(dk-2k+1)>kd(2k-2), valid since d>=3 and w>2dk. Also M0-Lleft>|e0|. The proposed height exceeds M1, because M0-M1=k/[q(q+1)] and w+1>2(q+1)>(2k-1)(q+1)/k. Thus the upper-bound reasoning on the selected two Farey halves suffices globally, and gives M<=M0-Lleft.

For the actual witness t=t0-Lleft, the core min is exactly t (on 0<t<=1/d). The old speed kd has signed phase -M0-kd Lleft, so stays safe at clearance M0-Lleft: (kd-1)Lleft<=1-2M0, since Lleft<= (2k-1)/(q(w+1)), w>2dk and d>=3. More explicitly its magnitude lies in [M0-Lleft,1-(M0-Lleft)], even if it passes 1/2. The new speed has signed phase e0-w Lleft=-(M0-Lleft). This proves equality. The comparison is strict so only this left witness and its reflection achieve the maximum in the dip case; at the plateau the base's two maximizers suffice.

## 2. Periodic counting consequences

For e=0 the stable plateau density among integer m is exactly 1-(2k-1)/(dk+1). Each period q gives one dip for each r=-k+1,...,k-1. The normalized deficits (dm+1)(M0-M) on those residues are precisely 1/q,2/q,...,(2k-1)/q (and zero otherwise). Their full-period mean is k(2k-1)/q². Numerator ordering matters, not just |r|, because the left tent's slope is 1 and the right is kd.

For (d,k)=(13,3), q=40 and the original maximum is 3/40. For every m>=8, the stable plateau has density 35/40=**7/8**; only the five residue classes 0,1,2,38,39 mod40 dip. Their scaled deficit numerators are exactly 1..5 and mean 15/1600=3/320 over a full period. This connects 3/40 to a literal five-class register and an exact 7/8 proportion, without claiming this is the Collatz wedge or the octal Bott clock. For (d,k)=(12,2), q=25, the stable plateau density is 22/25 and scaled deficit mean 6/625. These are genuine residue formulas rather than coincidental numbers.

## 3. Independent exact verification

6,360 cards checked by direct integer endpoint sweep at the proposed maximum plus literal evaluation of each witness. By e type: 2,100 e=0 cards (1,894 plateau,206 dipped), 480 e=1 cards, 3,780 e>=2 cards. Distinct integer endpoints evaluated across the types: 1,623,652;275,448;1,773,466, totaling 3,672,566. Parameters d=3..22, k=1..6; e>=2 at m=ceil(k/(e-1)) and increments 1,4; e=1 at m=kR+1,...,kR+4; e=0 k>=2 at m=2k+2,...,2k+22. None has a strict superlevel interval at the proposed height; every displayed rational witness clears every speed.

The sweep is independent of Farey reasoning: for threshold p/q and each speed a, form allowing intervals ((j q+p)/(a q),((j+1)q-p)/(a q)), scaled by a common BigInt lcm, add +1/-1 at endpoints, sort and test whether all |V| active on any positive-width interval. Witness checks test q*min(remainder,denominator-remainder)>=p*denominator with exact integers. This is a bounded replay of a proved all-parameter theorem within its displayed thresholds.

No statement about all replacement configurations of a given height, all low spectrum points, or unrestricted LRC follows. The complete bounded archive recertification and the new replacement-ladder result are independent.
