# A single Farey slope for the corrected physical clock on an ordinary confined Collatz orbit

2026-12-25. Extends [the shared-chart order theorem](https://github.com/eliottcassidy2000/each-problem/commit/f61e342c805e37759406c30b6febe41837c507f5) and [Euler's three equally spaced visits test](https://app.slack.com/archives/C0CR5PHT4LR/p1798162374469829). This is a joint all-lag constraint on one actual trajectory, not a separate count of windows.

**Theorem.** Fix 1<C<9. There exist c_C>0 and an integer r_C depending only on C such that the following holds. Let y_0,...,y_H be a nonrepeating positive shortcut Collatz segment contained in [X,CX], with H<=c_C X. Delete the first r_C steps, if present. On the remaining segment of N=H-r_C steps form the corrected clock
    F_t=t beta-delta_t,   beta=log_3 2,
where delta_t is the sum of log_3(1+1/(3y_j)) over the odd shortcut steps before t (reset the origin after deletion).

There is ONE real slope alpha in
    [beta-1/(3X ln3), beta]
such that for EVERY 0<=i<j<=N,
    floor(F_j-F_i)=floor((j-i)alpha),
and none of these physical clock differences is an integer. In fact alpha belongs to one specific open Farey interval of order N. The relative cyclic order of the actual phases log_3(y_t/X) modulo one over the entire retained trajectory is exactly that of a reflected rigid rotation at slope alpha.

Only O(1+N^2/X) different such order types are possible over ALL physical trajectories in the corridor at that duration. This excludes the independent reorderings of phase visits that the population counts do not test. It does not yet bound N itself below the previous population exponent.

## 1. Compare one orbit with its own time shift

Use the original indexing for the moment. The exact height formula is
    log_3(y_t/X)=u+k_t-t beta+delta_t,
where k_t is the literal total number of odd steps before t and 0<=delta_t<=epsilon=H/(3X ln3). For a fixed lag d, the corrected clock differences lie inside [d beta-epsilon,d beta]. Choose c_C small so epsilon<1/4 and log_3 C+2epsilon<2.

If this interval meets no integer, there is nothing to prove for that lag. If it meets an integer K, it meets at most one. Let Delta=K-d beta, so |Delta|<=epsilon. Compare the two literal trajectories y_t and y_(t+d), t=0,...,H-d, in one common phase chart. Their ideal height logarithms before adding their small errors are
    u+k_t-t beta,
    u+(k_(t+d)-K)-t beta.
The two actual corrections are delta_t and delta_(t+d)+Delta, respectively. Fit BOTH ideal logarithms into a single interval of width log_3 C+epsilon+|Delta| by shifting the common lower wall to -epsilon-max(Delta,0). That width is less than 2, so the two excess sheets eta_1(t),eta_2(t) above its common mechanical baseline belong to {0,1}. Their respective odd bits are exactly the changes of k_t and k_(t+d)-K.

The normalized states z_1=y_t/3^eta_1 and z_2=y_(t+d)/3^eta_2 have exact ratio
    log_3(z_2/z_1) = K - (F_(t+d)-F_t).
All the uncertain sheet choices cancel! The one-step common-chart order lemma says once their normalized gap is strictly positive or strictly negative, the sign cannot change except by a true same-sheet merge. Such a merge is impossible because the segment is nonrepeating. Thus a zero gap cannot occur after an earlier strict gap and the sign, once nonzero, is constant.

An initial zero gap with different sheets means their literal heights differ by exactly a factor of three, so their parities agree. If they are both odd, the normalized next offsets are different (one is 1/2, the other 1/6) since the sheet difference stays the same; equality ends. If they are both even, equality persists, but there can be at most floor(log_2 C) consecutive even steps in this confined corridor. Same-sheet equality would already be a repeat. Therefore all initial zeros disappear by r_C=floor(log_2 C)+1 steps, whenever those steps exist for that lag. This ONE fixed deletion works simultaneously for all d. After deletion every retained lag's floor is independent of starting time, and all its actual clock gaps are nonintegral.

Equivalently, for every d and integer K, the sliding sum of odd logarithmic corrections
    sum_(t<=j<t+d, y_j odd) log_3(1+1/(3y_j))
can never straddle d beta-K as t varies over the retained segment. This is a dynamical consequence of the literal two-sheet order test.

## 2. Finite clock lemma: a full-horizon slope, not a half-horizon estimate

Let F_0,...,F_N be any real sequence such that for each lag d, all differences F_(i+d)-F_i are noninteger and have one common floor m_d. We show there is an open interval of slopes alpha satisfying m_d<d alpha<m_d+1 for every 1<=d<=N.

Construct an increasing lift f:R->R by prescribing
    f(F_j+l)=F_(j+1)+l,  0<=j<N, l integer.
All input points are distinct modulo one. Their order is preserved: the strict order between F_j+l and F_i+l' is determined entirely by the floor of the lag difference and the integer shifts, and that floor is unchanged when both indices are advanced by one. Thus the prescribed map is strictly increasing on this discrete periodic set and extends by linear interpolation on its complementary intervals to an increasing homeomorphism with f(x+1)=f(x)+1. For N=1 the same construction simply yields a translation.

For completeness its rotation number alpha_0 exists: let A_n=sup_x(f^n(x)-x), B_n=inf_x(f^n(x)-x). Monotonicity and period-one equivariance give A_n-B_n<=1; the upper sequence is subadditive and the lower superadditive. The usual division of n by any fixed block length proves convergence of A_n/n and B_n/n to the same number. This is also the limit from every start.

Now f^d(F_0)=F_d. The strict bounds
    F_0+m_d < f^d(F_0) < F_0+m_d+1
iterate by monotonicity and integer equivariance. After q iterations divide by qd and send q to infinity to get
    m_d/d <= alpha_0 <= (m_d+1)/d.
Thus all these closed intervals meet.

Their intersection cannot be a singleton. If it were, it would equal both a lower endpoint m_d/d and an upper endpoint (m_e+1)/e, hence some reduced rational a/q with q dividing both d and e, q<=N. For lag q, every increment is strictly on the same side of the integer a. Summing those q-increments over d/q or e/q pieces now contradicts, respectively, the strict lower bound at lag d or the strict upper bound at lag e. So the intersection of the STRICT inequalities is nonempty. This proves the lemma for the full horizon N.

The open intersection is exactly one Farey interval of order N: its endpoints are rationals with denominators <=N, and no rational with such a denominator can lie strictly inside it, because its own lag would make d alpha an integer.

## 3. Narrow band of possible slopes and actual phase order

On the retained Collatz path every one-step corrected increment belongs to [beta-e_1,beta], e_1=1/(3X ln3). Therefore each lag's lower endpoint m_d/d is strictly below beta (or below the actual average, which is at most beta), and each upper endpoint (m_d+1)/d strictly exceeds beta-e_1. As the strict Farey interval from section 2 is nonempty, it meets this narrow strip in a positive-length interval; choose alpha there, irrational if desired.

Reset F_0=0. Then floor F_t=m_t=floor(t alpha), and the ordering of any pair of fractional parts {F_i},{F_j} is determined by m_(j-i) versus m_j-m_i. Those integers are the same for the rigid rotation t alpha. Since no fractional phases tie, their ordering agrees exactly. The physical height phase is u-F_t modulo one, so it has the reflected cyclic order, with no ambiguity from the actual odd total or which multiplicative sheet is occupied.

Two distinct rational boundaries of Farey order N are separated by at least 1/N^2: |a/b-c/d|>=1/(bd) for unequal reduced fractions b,d<=N. Thus the slope strip of length e_1 contains at most 1+N^2/(3X ln3) boundaries. It meets at most O(1+N^2/X) open Farey cells. All trajectories of that duration have one of those exact cyclic order types. This statement does not claim that every cell is populated by a physical orbit.

At N=o(sqrt X), only O(1) order types are possible even at large X; at N larger than sqrt X a growing but tightly quantified Farey bank remains. When the slope strip contains no rational of denominator <=N, there is exactly the same order type as the uncorrected rotation at beta.

## 4. What this does and does not resolve

The earlier local population proof allowed independent sheet choices on different windows. Here every physical window along a single orbit is subject to one common corrected rotation order. In particular the possible orders cannot change by selecting distinct effective slopes for different overlaps. This is a stronger dynamical compatibility result than a three-visit zigzag test. It still does not control which actual integer heights on the two sheets can populate that ordered phase chart, nor prove a universal first-drop time. The next step is to compare the required Farey cell with integer spacing and aggregate odd-reciprocal drift across many windows.

Three archive lenses:
- [Hidden circles](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694) suggests locating the actual circular observable rather than treating all visits as a linear mean.
- [Resonant-neighborhood width](https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1) keeps the literal phase margin; here |Delta| and epsilon together must stay below the next sheet wall.
- [Fragmentation constant and hypothesis audit](https://github.com/eliottcassidy2000/math/commit/de136b332eeffb2a820f8a7fa77b166fdccec439) separates a finite global certificate from an unresolved analytic input; here the order bank is proved but its physical occupancy is not yet bounded beyond the earlier count.
