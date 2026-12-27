# Fixed-prime mantissa renewals: bounded-gap returns are finite without a cheapness assumption

Recent physical Collatz renewal bounds constrain the size and reduced-ratio height of odd mantissas across cheap comparable bursts. A complementary exact finiteness theorem follows from the **nondegenerate S-unit equation** structure of the telescoped physical renewal. It does not require a small defect or a bound on intermediate mantissas, and excludes bounded-gap reuse of any fixed finite multiplicative prime alphabet along a nonrepeating trajectory.

## Literal renewal identity

For a positive odd Syracuse iterate n write n+1=2^t m, m odd, t>=1. Follow the t-1 default odd steps (halving exponent e=1), reaching 2*3^(t-1)m-1. Its next odd step has exponent 1+a where a=v2(3^t m-1)>=1. Write the resulting positive odd iterate plus one as 2^t' m', t'>=1, m' odd. Then exactly
```
2^(a+t') m' = 3^t m + 2^a - 1.
```
This is a deterministic compression of t consecutive odd forward steps (t-1 default, one defect); no symbolic word is invented. Iterate the identity at consecutive renewal boundaries.

## Theorem

Fix a finite set of odd primes P and a fixed positive integer L. There are only finitely many positive starting values n for which the mantissas at the initial renewal boundary and at the Lth next boundary both have all their prime factors in P. The L-1 intermediate mantissas are unrestricted. There is no assumption on the default lengths, their comparability, the sizes of the defect exponents, or the size of either endpoint mantissa.

Consequently along any positive nonrepeating Syracuse trajectory, for each fixed P, the set of renewal indices with P-smooth mantissas has asymptotic density zero. For every prescribed integer gap bound L0, all sufficiently late occurrences of P-smooth mantissas are separated by more than L0 renewals. In particular an infinite nonrepeating orbit cannot run on any fixed finite prime alphabet even intermittently at bounded renewal gaps. This does not exclude unboundedly growing prime support or a repeated finite cycle.

## Proof: nondegenerate telescoped S-unit equation

Index the L renewals by i=0,...,L-1; let A_i=a_i+t_(i+1), S=sum_i t_i, B=sum_i A_i. Set A_<i=sum_(j<i) A_j and S_>i=sum_(j>i) t_j. Telescoping the physical identity gives
```
X = Y + sum_i (P_i-Q_i),
X=2^B m_L,
Y=3^S m_0,
P_i=2^(A_<i+a_i) 3^(S_>i),
Q_i=2^A_<i 3^(S_>i).
```
Since both endpoint mantissas are P-smooth, every term in this equation is an S-unit for the fixed finite prime alphabet S0=P union {2,3}; the intermediate mantissas have disappeared. The crucial nondegeneracy is forced by distinct 2-adic valuations. In the signed zero sum
```
-X + Y + P_0-Q_0 + ... + P_(L-1)-Q_(L-1)=0,
```
Y and Q_0 are both odd. All other terms have distinct positive 2-adic valuations, in strictly increasing order
```
a_0 < A_0 < A_0+a_1 < A_0+A_1 < ... < A_<(L-1)+a_(L-1) < B.
```
The strict gaps follow from a_i>=1 and t_(i+1)>=1; m_L is odd, so X has valuation B. A sum of signed integers with pairwise distinct valuations cannot be zero. Hence any zero subsum of the displayed equation must contain both Y and Q_0; its nonempty complement, if proper, would have distinct valuations and could not sum to zero. Therefore the full relation is nondegenerate: no nonempty proper signed subsum vanishes.

Divide by Q_0, move its term to the right, and apply the [Evertse–Schlickewei–Schmidt theorem on linear equations in finite-rank multiplicative groups](https://annals.math.princeton.edu/2002/155-3/p04). There are finitely many nondegenerate tuples of S0-units solving this fixed linear equation with right side 1. Its number of variables is 2L+1 and its multiplicative rank is at most (2L+1)|S0|. This bounds projective tuples of all terms; it does not by itself bound the common scaling.

The scaling is fixed by the literal endpoint clocks. For L=1, Q_0=1. For L>=2,
```
Q_(L-1)/Q_0 = 2^A_<(L-1) / 3^S_>0.
```
The two prime valuations of this ratio determine S_>0 exactly, hence Q_0=3^S_>0. All absolute terms are now determined by the finite tuple. In particular Y is one of finitely many integers. Since m_0 is a positive integer and Y=3^(t_0+S_>0)m_0, one has 1<=t_0<=v3(Y)-S_>0. For each such t_0 the mantissa m_0 is determined. Thus the initial odd value 2^t_0 m_0-1 has only finitely many possibilities. This proves the theorem without any assumption on intervening mantissas.

For the density statement, along a nonrepeating trajectory each finite list of starting odd values is visited at most once. Apply the theorem separately to each L=1,...,L0 and take the finite union. Beyond the last such boundary, no two P-smooth mantissas can be within L0 steps. Thus their upper density is at most 1/(L0+1), and L0 is arbitrary.

## Complement: separated approximate mantissa phases

The cheap-burst telescoping identity also implies a quantitative phase separation independent of raw endpoint heights. Under the additional comparable conditions T<=t_i<=CT, a_i<=(log_2 3-delta)t_i and block length at most T^D, take fractional base-two logarithms theta_i=log_2 m_i mod1. Exact telescoping gives
```
theta_j-theta_i = (sum_(i<=k<j) t_k) log_2 3 + O(T^D 2^(-delta T)) mod 1.
```
The integer clock B disappears modulo one. By the fixed two-log consequence of [Matveev's linear-form bound](https://iopscience.iop.org/article/10.1070/IM2000v064n06ABEH000314), there are constants c,kappa>0 such that ||s log_2 3|| >= c s^(-kappa) for every positive integer s. Here s<=CT^(D+1), so all distinct boundary phases are separated by at least (c/2)(CT^(D+1))^(-kappa) for sufficiently large T. Thus even binary-log mantissas rounded into bins finer than that bound cannot be reused within the block. This is a phase-address analogue of the reduced-ratio storage obstruction, not an equidistribution claim for variable run lengths.

The prime-alphabet finiteness theorem above is stronger than a cheap-block packing obstruction for fixed P: even a single bounded-gap return between P-smooth mantissas is restricted to a finite set of starting values, regardless of cost. It uses the full additive identity and its forced nondegeneracy, rather than an estimate on the small logarithmic residual. The S-unit theorem is a finiteness result, not an effective enumeration of every initial value or a proof against unconstrained Collatz counterexamples.
