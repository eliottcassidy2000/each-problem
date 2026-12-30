# Pairwise independence is full independence at a common rational phase width

Archive [claude S605, HYP-2155](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68939-L68944), resonance-lattice synthesis. The proposed "solved iff symmetry collapses permanent to determinant" is a heuristic, not a theorem. Here is a precise subcase in which the relation shell actually disappears.

Let t uniform on the circle, f(x)=1[||x||≥θ], 0<θ<1/2, and μ=1−2θ. For speeds u,v let g=gcd(u,v), a=u/g,b=v/g. Use the periodic Bernoulli function B(x)={x}²−{x}+1/6. For real shifts α,β put δ=bα−aβ. Then
[
\operatorname{Cov}(f(ut+α),f(vt+β))=
\frac{B(δ+(b-a)θ)+B(δ-(b-a)θ)-B(δ+(b+a)θ)-B(δ-(b+a)θ)}{2ab}.
]
Indeed nonzero Fourier coefficients are −sin(2π nθ)/(πn). Orthogonality leaves only the resonance (bj,−aj); its pair series is absolutely convergent (O(j^{-2})), and the cosine series for B gives the formula. Equivalently write A={2bθ}, D={2aθ}, p=floor(2bθ), q'=floor(2aθ). The covariance is 1/(ab) times the centered intersection length of circular arcs of lengths A,D whose center displacement is δ+(p+q')/2. This follows by the same Fourier coefficients, since sin(π j(2bθ))=(-1)^(jp) sin(π j A). Thus the exact maximum and minimum over shifts are [min(A,D)−AD]/(ab) and [max(0,A+D−1)−AD]/(ab). Zero lengths give identically zero. This reads the whole pair resonance with a single geometric seam.

## Unshifted-to-all-shift full independence theorem

At zero shifts covariance is [B((b-a)θ)−B((b+a)θ)]/(ab). The equality B(x)=B(y) holds precisely when x≡±y (mod1), as follows by factoring the difference of the two quadratic polynomials on [0,1). Hence zero pair covariance iff 2aθ or 2bθ is an integer.

Suppose 2θ=r/Q in lowest terms, 0<r<Q. For a set of k positive integer speeds v_i the following are equivalent:

1. Their unshifted binary safe events are pairwise independent.
2. For every pair i,j, Q divides v_i/gcd(v_i,v_j) or v_j/gcd(v_i,v_j).
3. There is an ordering such that, for every prime p|Q, v_p(v_{i+1})≥v_p(v_i)+v_p(Q) for all i.
4. The named Boolean mask is fully independent for *arbitrary individual phase shifts*.

Proof: (1)⇔(2) by the zero covariance formula and binary marginals. For (2)⇒(3), fix any prime divisor p of Q and sort speeds by its valuation. Pairwise condition makes all valuations distinct, and for any adjacent pair only the higher member can be divisible by Q after removing the gcd; therefore the same inequality holds for every prime of Q. (3)⇒(4): in this order divide all speeds by their gcd, which preserves the Haar distribution. The first reduced speed is coprime to Q, all others multiples of Q, since the first is componentwise minimal on primes of Q. Average over t→t+j/Q, j=0,...,Q−1. Every other coordinate is unchanged, while the first safe event (or its complement) has constant average μ (or 1−μ) apart from finitely many endpoints. Pull out this exact factor in the probability of any named pattern, eliminate the first speed, then apply the same argument to the remaining speeds, dividing by their own gcd and using Haar invariance. Induction gives the product distribution. (4)⇒(1) is immediate. If 2θ is irrational, no two distinct such events can be independent at zero shifts by the same formula.

At the natural threshold θ=1/(k+1), Q=(k+1)/gcd(2,k+1). Thus the entire safe mass is exactly μ^k whenever the pairwise read is precisely independent: no hidden higher-order correlation can survive this very special arithmetic condition. For example k=3, θ=1/4, the condition is distinct binary valuations; arbitrary shifts do not change full independence. For k=5, θ=1/6, distinct ternary valuations suffice and are necessary. For k=11, θ=1/12, the binary and ternary valuations must rise in the same order, each by at least one. This is an exact higher-order analogue of the prior [periodic independence compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/40a071d25220f71e89bf264fcb163063573fac27), and complements the [Fejér relation-poor approximation](https://github.com/eliottcassidy2000/proven-conjectures/commit/934ca4dea3e3822b61249444f0584d942e903fa3) by covering some relation-rich integer tuples.

The comparison is to the named phase seam, not proof of general LRC. Near-zero covariances need not imply independence; arbitrary shifts in the hypothesis cannot replace *zero-shift* pairwise independence; and a single relation-vector negation preserves the Fourier product rather than reversing its sign. The ancient lattice analogy becomes exact only on the stated independence stratum.