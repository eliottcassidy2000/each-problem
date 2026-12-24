# Independent unit contexts: a sharp receiver obstruction and a two-sided escape

**Status:** exact all-size receiver transport from inherited physical fusion, not repair of the twelve consecutive Hamilton counts. S281's widening target remains open.

The [S281 renewable six and paid twelve](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/receiver/PROOF.md) and [S280 carry proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/escape/PROOF.md) exclude *common* sandwiches and independent neutral padding. Here we allow independent nonneutral contexts, keeping the actual integral receiver.

For a left pointed unit-deletion context L with deletion length j, its deletion tournament is transitive (H=1 iff transitive). Thus Q_L=2^j, and
 V(L*T)=2^j(V_T-h_T)+h_T V_L,
 1<=V_L<=2^j.
Every integer V_L in this range is realized uniquely as a root cut of the ordered deletion: V_L=1+sum of 2^i for incoming sites i. For j>=1 the signed receiver e_L is 1 minus the indicator of the first incoming site, since later ordinal factors have prior K=0. In particular all odd V_L have e_L=1; if e_T=h_T, these contexts keep e=h.

For right pointed unit-deletion R,
 V(T*R)=V_T+Q_T(V_R−1).
The signed coordinate is e(T*R)=e_T+k_T(e_R−1). Thus any nonnegative even u is available as V_R−1, via a sufficiently long transitive deletion, and preserves e_T=h_T.

## 1. Independent nonneutral left contexts cannot rearm the two carry halves

Suppose h is common and V_+>V_-, with V_+−V_->=h and 2(V_-−h)>V_+. Their possible left-context receiver intervals at length j are

 I_j(V)=[2^j(V−h)+h, 2^j V].

If lengths agree, the intervals are disjoint since the upper bound for the smaller is below the lower bound for the larger. If the smaller receives one or more extra vertices, its interval is above the larger because 2(V_-−h)>V_+. If the larger receives more, its interval is already strictly above. This applies to any independent sequence of left unit-deletion contexts by collapsing each sequence into one such context.

The S280/S281 carry satisfies these conditions. Write q=2^n for the carry word, V for the pre-carry receiver, V_+=q(V−h)+hV_L, V_-=V_+−hq/2. Then the gap is >=h and
 2(V_-−h)−V_+=V_+−hq−2h>=q(V−2h)−h>0.
Here the paid congruence and strict gate give V=h+2r+2th with t>=1, hence V>3h. Consequently **even allowing different nonneutral unit-left contexts on the two halves cannot align their receiver**. This is a stronger one-sided obstruction than neutral padding, independent of count offsets. It does not exclude nonunit or rerooted operations.

## 2. Independent right plus left contexts can match a corresponding pair

Let two actual pointed tournaments T1,T2 have common odd h, e1=e2=h, receivers V1,V2>h. Put Q=Q(T1), g=gcd(h,Q). Assume V1≡V2 mod g; in particular the paid carry pair meets this because its receiver difference is a multiple of h. Then there exist unit-deletion right R on T1 and unit-deletion left L on T2 such that their (h,V,e) agree exactly.

Choose j>=1 with 2^j≡1 mod g, 2^(j−1)>=Q/g and 2^j(V2−h)>V1 (arbitrarily large such j exist, since g odd). Seek an odd integer v in [1,2^j] satisfying

 h v ≡ V1−2^j(V2−h) (mod 2Q).

The right side is divisible by g by the chosen phase, and is odd since V1 has parity e1=h. Since gcd(h,2Q)=g, the congruence has one residue class mod 2Q/g, consisting of odd integers. The length bound ensures at least one permitted representative v. Set

 u=[2^j(V2−h)+hv−V1]/Q.

It is a positive even integer. Choose R with V_R=u+1 and e_R=1; choose L of deletion length j with V_L=v and e_L=1. The two outputs have common V by direct substitution, and their h,e both stay h. All contexts are physical transitive-deletion root cuts; no signed formal difference is used.

This proves an actual *receiver equality*, for an individual corresponding pair, not a common-context repair and not control of the Hamilton count difference. In a multiple-seed bank Q and other carrier coordinates may vary, so right contexts may disrupt the within-bank spacing. Renewable twelve still needs the actual scalar alignment and a uniform within-bank guarantee.

## 3. Concrete arithmetic instance and next obligation

For the R273 corresponding paid pair in S280, h=15, Q=64*768=49152, V1=28119,V2=27639. At j=16 take v=28089 and u=36840; both sides become V=1810787799, with e=h=15. Right deletion length16 suffices, left16 is literal. A second solution is v=60857,u=36850, V=1811279319. Recompute the integer congruence or use the above cut compiler to construct both outputs. No assertion is made about their Hamilton count gap.

## Three archived lenses and a peer bridge

- [S121](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S121.md): fixed-budget C5 composition eventually translates, but exact physical budgets differ from a common translation; here the two independent length windows are disjoint.
- [S132](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S132.md): executable FRACTRAN counter guards depend on actual divisibility, analogous to the exact 2Q receiver congruence.
- [S261](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S261.md): the two-port module kernel retains context types; here left multiplication and right translation are the two distinct resources.
- [Peer module-padding result](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b): equal-deck strong padding preserves a first gap through an exact operator. Our independent receiver correction does not automatically preserve a first scalar gap, which is precisely the remaining condition.
