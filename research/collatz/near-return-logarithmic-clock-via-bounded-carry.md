# Polynomially close Collatz near-returns require a longer shortcut clock

Let T(x)=x/2 for even x and (3x+1)/2 for odd x. Fix epsilon>0 and C>0. Uniformly for positive integer x and l>=1 with

    |T^l(x)/x - 1| <= C x^(-epsilon),

one has

    l >= [log(3)/log(3/2)] log_2 x - O_(epsilon,C)(log log x).

The constant applies to the entire concatenated return, even for variable-length constituent macros. This is a necessary condition, not a construction or a general Collatz result.

## Sharp affine carry cap

For any formal word with k odd branches in l steps, write T^l(x)=f x+c, f=3^k/2^l, on the branch's physical cylinder. The carry obeys

    0 <= c <= (3/2)^k - 1.

Indeed an even step halves c; an odd step takes c to (3c+1)/2, whose k-fold iterate from zero is (3/2)^k-1. Equality holds for a word with all even steps before all odd steps. This concerns the affine carry, not where a near-return attaining it can occur. Exact integer recurrence c=A/2^l gives A_i=A_(i-1) on an even step and A_i=3A_(i-1)+2^(i-1) on an odd step. All 8,190 nonempty words through length 12 independently reproduce the sharp cap for each (l,k).

## Near-return arithmetic

Put R=T^l(x)/x. Positivity of c gives f<=R=1+O(x^(-epsilon)), so k <= (l log 2+O(x^(-epsilon)))/log 3. If l already exceeds B log x for any fixed B larger than the target leading coefficient in natural-log units, there is nothing to prove. Otherwise [Matveev's logarithmic-form bound](https://www.mathnet.ru/eng/im314), applied to log f=k log 3-l log 2, gives |f-1| >= c0 (log x)^(-D) for absolute c0,D (with B fixed). The linear form is nonzero by unique factorization; k=0 is immediate, and |f-1| comparable to |log f| is only needed when f is near 1. Since R-1 is polynomially small, c/x=R-f >= (c0/2)(log x)^(-D) for large x. In particular f<1 in this range. Combining with the carry cap yields k log(3/2) >= log x-D log log x-O(1). The asserted l bound follows.

## What this says about counter charts

For a nonconstant positive integer-valued polynomial chart P on the full cofinal counter grid, take any fixed compact box of positive counter ratios on which its top homogeneous form is bounded below by a positive number. For grid points u in the dilation of that box by N, P(u) is comparable to N^d, where d>=1 is the degree. For any fixed net counter increment v returning to that control state, P(u+v)/P(u)=1+O(1/N) by the top-part comparison. Thus any nonempty word implementing the whole control cycle there has

    l >= [d log(3)/log(3/2)] log_2 N - O(log log N).

This is pointwise on the box and allows arbitrary clocks on individual edges. It also applies to rational charts integral on the whole cofinal grid: in one variable, divide numerator by denominator and use the bounded denominator of the polynomial part and the vanishing proper fraction to force zero remainder; specializing each variable in turn proves the multivariate assertion. Either chart need not be injective for this timing lemma. A sparse encoding with large relative motion, simulations with free clocks, and general halting encodings are not ruled out. This argument makes no assumption of Collatz convergence.

Three cross-archive reads: [lifted near-AP tooth and its whole orbit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19321-L19326) distinguishes an exact return from a phase proximity; [normalization followed by a consumer theorem](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30319-L30323) suggests separating chart regularity from the argument on actual integer seeds; [finite wide-band error above the limiting model](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52687-L52691) parallels keeping the affine carry before invoking the slope separation. Atlas A09 (arithmetic carry).
