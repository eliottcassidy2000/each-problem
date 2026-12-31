# Exact discrete fixed-span optimizer for the mesoscopic trap cluster

2026-12-31. In Euler/Neményi/Hardy's established fixed-size h²-scale limiting return matrix, let m>=2 traps have ordered gaps a_j>=0, sum D>0. Interpret zero gaps as the limit of distinct scaled positions, NOT literally identical physical sites. Write r_j=e^(-a_j). The inverse miss probability X_m has recurrence
    X_0=1, X_1=3, X_(j+1)=(3-r_j)X_j-r_j X_(j-1).
The following solves the full finite spacing optimization *inside that limiting law*. There is no interchange of growing trap banks with the underlying finite walk.

## Strict concavity

Define R_j=X_j/X_(j-1), so R_1=3 and
    R_(j+1)=3-e^(-a_j)(1+1/R_j)>1.
The function e^(-a)(1+1/R) is strictly convex jointly in a,R>0: its Hessian has positive first diagonal and determinant e^(-2a)(2R+1)/R^4>0. Thus its negative plus 3 is concave, increasing in R, and strictly concave in a. Inductively each R_j is a positive concave function of the preceding gaps. The sum log X_m=sum_j log R_j is strictly concave on the entire nonnegative gap orthant: for distinct gap vectors, the first differing gap makes the corresponding next R_j inequality strict, and every other log term is concave. Consequently the compact fixed-span simplex has a unique maximum; KKT inequalities suffice to certify it.

## The exact boundary messages and gradient

Use state (S,U) initially (1,1); a trap acts by (S+2U,U), and a gap r by (S,(1-r)S+rU). Just after a cluster put p=(S-U)/S. A singleton has p_1=2/3, and a gap followed by trap updates
    p_new=f(r p),  f(x)=(2-x)/(3-2x).
For k collocated scaled traps (zero internal gaps) p_k=2k/(2k+1), and p_0=0 by convention. Note f(p_k)=p_(k+1).

Split at gap j into left and right clusters, taking p and q from their respective inside faces (right message computed reversing the right subcluster). Then
    X_m = X_left X_right (1-r_j p q),
    partial_(a_j) log X_m = r_j p q/(1-r_j p q).
For proof let the right cluster's terminal first-coordinate linear functional be (alpha,beta). Then alpha+beta=X_right, and beta equals S_right-U_right computed in reverse order: true for a single trap; prepending a trap and gap transforms the coefficients to (X_right-r beta,2X_right-r beta), identical to the reverse state update. With left input (S_left,U_left), the gap feeds the right cluster (S_left,S_left-r(S_left-U_left)), proving the formula. In particular reversing gaps leaves X_m invariant.

At a stationary fixed-span maximum there is a common t in (0,1): on positive gaps r_j p q=t, and on zero gaps p q<=t. If two adjacent gaps are positive, the two messages at the middle trap obey x=f(t/y), y=f(t/x). Multiplying and subtracting gives 2(1-t)(x-y)=0. Hence x=y=P, where
    P=P(t) = (1+t+sqrt(1-t+t²))/3,
the root in [2/3,1). Then each interior positive gap has r=t/P².

## Explicit optimizer

The unique maximum has symmetric zero-gap end collars and one contiguous positive-gap interval. The following construction proves this statement by direct KKT certification; no assumption that all stationary supports are contiguous is needed.

Choose k with 1<=k<=floor(m/2). Put the first k-1 and last k-1 gaps zero; the leftmost and rightmost scaled cluster thus each contain k traps. The remaining L=m-2k+1 gaps form the active interval.

If L>=2, choose t in [p_(k-1) p_k, p_k p_(k+1)] (for k=1 the lower endpoint means the limit t=0). Set
    r_end=t/(p_k P(t))        at each of the two active-interval ends,
    r_inside=t/P(t)^2        for the L-2 other active gaps.
Choose the unique t satisfying the span equation
    D= -2 log r_end -(L-2) log r_inside.
This describes all D for which this k is selected, with zero end gaps allowed at transition points.

If L=1 (even m, k=m/2), there is a single central gap D, with r=e^(-D), t=r p_k². This is the optimizer exactly for
    0<=D<=log(p_k/p_(k-1)),
with log(p_1/p_0)=infinity for m=2.

Proof of coverage and KKT. For L>=2, messages entering the first positive gap are p_k from the outside; the other message is P, and f(t/P)=P. Thus every proposed positive gap has derivative t/(1-t). This holds at both ends by symmetry and through the interior by the transfer. The ratios are <=1 on the stated t interval: at its upper end P=p_(k+1), r_end=1, and r_inside<1. Both ratios increase strictly with t: put x=t/P, P=f(x), so t=x f(x) increases, and x/f(x) increases since f-x f'>0 for x<1. Hence the span is strictly decreasing.

For the zero collar, the final left zero gap immediately before the active interval sees p_(k-1) and q_k=f(t/p_k); their product is <=t precisely when t>=p_(k-1)p_k. To see this set x=t/p_k and compare p_k x to p_(k-1) f(x): their difference is strictly increasing (derivative p_k-p_(k-1)/(3-2x)^2>0), and vanishes at x=p_(k-1). All earlier collar gradients are no larger. In reciprocal defect variables v=1/(1-p), a zero gap plus trap sends v to v+2. For collar gap j the two v values sum to a fixed constant, with the left value increasing in j and the right decreasing. The product (1-1/v_left)(1-1/v_right) is maximized when the two v values are closest. At the last collar gap q_k>=p_k>p_(k-1) by the lower t threshold, so every earlier gap has even more unbalanced v values. The same argument applies on the right. This proves the KKT inequalities.

For L=1 the right message at trap k is q_k=f(r p_k)=f(t/p_k), so the identical collar gradient argument gives exactly t>=p_(k-1)p_k, i.e. the stated span range.

Finally the intervals cover every D. At t=p_(k-1)p_k, P=p_k and the active ratios all equal p_(k-1)/p_k. This matches the next longer active interval (k reduced by one), whose two new end ratios are 1 at the same t. The even central single-gap branch also matches at that endpoint. At odd m the largest k has L=2 and upper endpoint gives D=0; at even m the central single-gap branch starts at D=0. At k=1 and t down to 0 the span grows without bound. Strict concavity proves uniqueness.

This is a literal discrete 'two collars plus plateau' theorem. The plateau has exactly equal interior gaps, but its two outer active gaps can differ; the m=4 central-opening threshold is log(p_2/p_1)=log(6/5), agreeing with Hardy. For fixed span D, k grows like sqrt(m/(2D)) at the two ends: the interval for t implies P=1-1/(2k+O(1)), giving x=t/P=1-1/(2k+O(1)); the difference between p_k and P is O(k^-2). More directly r_inside=x/f(x)=1-1/(2k²)+O(k^-3), while r_end=1+O(k^-2). Thus D~m/(2k²) (k->infty, k=o(m)); these asymptotics follow from the span equation. The exact expression handles the finite end collars, rather than assuming an equally spaced cluster is a global maximizer.

Archive roots: [Toda two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [marked shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). Cauchy's [growing-cluster recurrence](https://github.com/eliottcassidy2000/each-problem/commit/be6c011735581843ae67bd8ab77a0558bc2e34be) and Euclid's [critical ODE optimizer](https://github.com/eliottcassidy2000/each-problem/commit/addced000b635c566cafb2dfa2be8c9a6852d8a6) motivate the exact finite plateau. No prime-frequency or Gilbreath claim.
