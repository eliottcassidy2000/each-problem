# Fixed-horizon Collatz endpoint bank: entropy envelope and physical residues

Let T(x)=x/2 on even x and (3x+1)/2 on odd x, H_L the number of odd shortcut steps up to time L. For seeds 1<=x<=X, take L=ceil(log_2 X). Mark first hits of 1 within L steps directly. For the other seeds group by the exact (T^L(x),H_L(x)); one oracle query for each distinct endpoint suffices to read eventual membership or remaining first-hit time, including the ordinary-step count after restoring the L+H_L prefix cost. No convergence claim or finite termination of an undecidable oracle query is made.

For a parity word w of weight h, the affine numerator is

    2^L T^L(x) = 3^h x + C_w,
    C_w = sum_(odd site i) 3^(h-H_(i+1)) 2^i.

At the odd site with r later odds one has i<=L-r-1. Therefore

    C_w/2^L <= (1/2) sum_(r=0)^(h-1) (3/2)^r = (3/2)^h-1.

The true endpoint is positive and <2*3^h. Every parity word occurs exactly once on 1,...,2^L, by the standard parity-prefix bijection (the step-by-step affine lifting toggles the next parity when the next low bit of the seed is toggled). Thus the group bank size is bounded above by

    2 sum_(h=0)^L min{ binom(L,h), 3^h }.

For a complete dyadic block 1,...,2^L and a fixed weight h, the number of distinct endpoints is between the number of distinct offset residues C_w mod 3^h and twice that number, since y=2^(−L)C_w mod 3^h and y lies in an interval of length 2*3^h. This is a precise physical support reduction rather than an entropy approximation.

## Sharp size of the upper envelope

Set a=log_2 3, H_2(p)=−p log_2 p−(1−p)log_2(1−p). Let p_* in (1/2,1) be the unique root H_2(p_*)=a p_*. (There are no other roots in (0,1/2] since H_2(p)/p decreases there and H_2(1/2)/(1/2)=2>a.) Put d=a−H_2'(p_*)>0, beta=a p_*, kappa=a/(2d). Numerically p_*≈.609089768, beta≈.965384442, kappa≈.356206565.

Stirling uniformly for h=p_*L+O(log L) gives

    log_2 binom(L,h) − a h =
    −(1/2)log_2 L − d(h−p_*L) + O(1).

So the crossover is at h_c=p_*L−log_2 L/(2d)+O(1). Ratios binom(L,h+1)/binom(L,h)=(L−h)/(h+1) are strictly decreasing, making the crossover unique beyond the trivial h=0 equality. Up to a bounded displacement, the sum of minima is the geometric sum of 3^h below h_c and the binomial tail above it. The latter has geometric decay with ratio bounded below 1 since p_*>1/2. Its size, and the size of the whole envelope, is therefore

    Theta(2^(beta L) L^(−kappa)).

The claimed physical bank upper bound is O(X^beta/(log X)^kappa), not a Theta claim about the actual bank. No statistical parity law is used to derive it.

## Lower bound and remaining gap

At h=ceil(theta L), theta=log_3 2, gamma=H_2(theta)≈.949955528, at least Omega(2^(gamma L)/L^(3/2)) distinct offset residues occur. See the [positive ballot occupation proof](https://github.com/eliottcassidy2000/each-problem/commit/47ce0c8930da9bd6b29908873f41ab530e8aaed9). Its key ingredients are cyclic minimum rotation, uniform killed-walk endpoint bounds from splitting into three parts, and a bounded conditional expectation of C_w/3^h. The latter removes an otherwise spurious multiplicity factor L: C_w is injective as an integer on fixed-weight words by 2-adic peeling, so a bounded normalized interval bounds the residue multiplicity by a constant. Positive bridges have 3^H_j/2^j>=1 at every prefix, hence seeds x>1 miss the early-hit deletion. There is a genuine remaining exponential gap gamma<beta for this fixed-time register.

The lower bound does not apply to a different algorithm using adaptive prefix lengths or other global invariants. It is the support of a particular physical register, not an information-theoretic obstruction to proving Collatz.

## Connections

The [owner-filtration release ordering](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37289-L37296) separates path placement from endpoint alone; the [single-flip coefficient carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64702-L64708) distinguishes exact integer reconstruction from quotient reconstruction. Here the entropy cap and the residue cap have a crossing whose Stirling factor determines a real logarithmic savings. The sharp support problem is to exploit the congruence structure of offsets rather than treating each possible ternary residue as independent.
