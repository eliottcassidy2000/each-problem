# S334 — exact projective coding optimum for ternary strand imbalance

Source [Three strands](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/strands/THREE_STRANDS.md) gives the Fourier support of a locked two-hub frame. Each free site independently chooses one of a nonempty subset A_j of {0,1,2}; a site has a marked charge column a_j in F3^D, total phase sum_j r_j a_j, plus a fixed anchor phase. The source proves that full uniformity requires the triple-eligible columns to span all of F3^D. We determine the exact residual spectral imbalance including the optimal charge-bank designs at three infinite sizes. All optimization is over chosen observer columns for a fixed frame, not over which physical frames actually exist.

Let V be the span of the triple columns. Their sum is uniform on V (surjective linear map of independent uniform F3 choices); all other uncertainty is on the quotient G=F3^D/V of dimension d. Singleton choices are deterministic. Write b for the number of binary-choice sites. Their independent contributions on the quotient are uniform on two distinct scalar multiples of their charge (or a constant if the projected charge is zero). Let w(xi)=# binary sites j for which xi dot a_j !=0 for a character xi of G. Normalizing by the number of legal assignments in this frame, the Fourier modulus on G is exactly

 |hat(mu)(xi)|=2^(-w(xi)).

This uses |1+zeta|=1, not a bound on phases: the two-term character sum has modulus 1/2 whenever the charge is nonzero to that character. Zero projected charge has no effect. Consequently, with uniform measure U on the full original phase space,

 chi²(mu||U)=sum_(xi in G*, xi!=0) 4^(-w(xi)),
  (1/2)2^(-min_(xi!=0)w(xi)) <= TV(mu,U) <= (1/2)sqrt(chi²(mu||U))

for d>0. The same values hold for quotient versus uniform quotient because the original distribution is uniform on each coset of V. The lower bound follows by testing the character witnessing the minimal w; the upper by Cauchy–Schwarz. Thus residual imbalance is a code weight enumerator, not the cardinality of the surviving support alone.

**Sharp optimal bank.** Assume d>=1 and b binary sites with freely selectable named charge directions on the d-dimensional quotient. An optimal choice never uses a zero column: replacing it by any nonzero direction improves at least one strictly positive Fourier contribution and worsens none. Each nonzero projective direction contributes 1 to exactly q=3^(d-1) of the L=(3^d-1)/2 nonzero projective characters. Since opposite characters have identical w,
  chi²=2 sum over L projective rows of 4^(-w); sum w=bq.
Write a=floor(bq/L), l=bq-aL. Discrete strict convexity gives the universal bound
 chi² >= 2[(L-l)4^(-a)+l 4^(-a-1)].
Indeed if two integer weights differ by >=2, balancing them by one in each direction strictly decreases the sum; their total stays fixed. Equality iff all weights are a or a+1. This is also an exact criterion for the integer optimization: any bank achieving those row weights is globally optimal.

For b=tL, equality occurs by taking every projective direction t times, and this optimal direction multiset is unique. For b=tL+1, equality occurs by adding any one direction to that uniform bank. For b=tL-1 with t>=1, remove one from any direction to attain equality. At the latter two sizes one need not claim uniqueness. For d=1 all nonzero directions are one projective class and the formula reduces to 2*4^(-b).

Proof of uniqueness at b=tL: A is the LxL physical dot-test incidence matrix on projective characters and projective charge directions, A_(xi,a)=1[xi dot a !=0]. For d>=2 each row has q ones, and two different rows have 2*3^(d-2) common ones by independence of the two linear forms. Thus
 A A^T=3^(d-2) I + 2*3^(d-2) J.
This is nonsingular over R, so equal row weights determine the unique constant direction multiplicity. At b=tL±1, the extra or removed column changes precisely q weights by one, so all row weights differ by at most one, attaining the convex lower bound. These are exact design optima in chi-square, not a claim of the same minimizer for total variation.

For interpretation the uniform all-direction bank has chi²=(3^d-1) 4^(-t3^(d-1)), exponentially small but never zero for finite b if d>0. One triple column is categorically different from even a large number of binary columns: it can kill entire Fourier sectors, rather than only damp them.

## Archive lenses
[S122](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S122.md): finite capacity generators and sharp periods, here each named direction has exact q-character capacity.
[S266](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S266.md): convex fiber radix growth; the discrete convex estimate respects the named Fourier row loads rather than just total mass.
[S281](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S281.md): congruence-complete sparse return bank, reminding us that observing all phases is not an absolute integer compiler.
Ramanujan's [prefix excess entropy](https://github.com/eliottcassidy2000/math/blob/5b96e7c1fd7944cf4e8091a75a8b76bef81087b5/research/ramanujan-collatz-prefix-excess-joint-entropy-sharp-carrier.md) uses a named budget at every causal cut; this bank has an exact resource row for every surviving character instead. The arrangement is a user-chosen phase read on a marked frame, not an arbitrary physical two-hub realization or a proof of Collatz/Chan–Pak.
