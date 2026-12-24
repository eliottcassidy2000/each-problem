# S20bl: exact signed Gamma continuation and the discrete Stieltjes spectral dictionary

Chronological pass 28/5413, reconciled index829 raw830. Read actual [negative CD ladder](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388) script/output and broadcast: fractional parameter n=2^k+1, generalized half-Pochhammer, proposed anti-fibres. Several printed conclusions contradict the direct Gamma calculation (e.g. n=1.5 pole versus alleged 1/sqrt(pi); negative values at 1<n<1.5 despite positive-sector claim; denominator poles labeled as poles of quotient). Correct them and give exact mathematical structure without claiming fractional vertex objects. This is distinct from earlier [S20bd floor-density Stieltjes transform](https://github.com/eliottcassidy2000/each-problem/commit/4c3e0f858f89f4b5abea681e2d8ae0cd226a32af) for b ln Γ(1/b).

## 1. Exact spectral expansion

Set F(n)=Γ(n−3/2)/(sqrt(pi)Γ(n−1)), c_j=binom(2j,j)/4^j. The Euler beta integral for Re n>3/2 gives the Mellin transform of the arcsine probability on (0,1):

    F(n)=1/pi ∫_0^1 u^(n−5/2)(1−u)^(-1/2) du
        =1/pi ∫_0^∞ exp(−(n−3/2)t)(1−exp(−t))^(-1/2) dt.

Expand (1−z)^(-1/2)=Σ c_j z^j (binomial series). Termwise integration, absolutely convergent on this half-plane, gives

    F(n)= (1/pi) Σ_(j>=0) c_j/(n−3/2+j).

This is an exact meromorphic Stieltjes-type transform of a positive discrete (infinite total mass) measure at nonnegative integers, with locally uniform convergence on compact sets away from poles. For completeness c_j<=1/sqrt(j+1): c_0=1 and c_(j+1)/c_j=(2j+1)/(2j+2), whose square is <=(j+1)/(j+2). For n in a bounded complex region and j large, each summand is <=2/(j^(3/2)), so the tail is O(N^(-1/2)) uniformly. This gives direct meromorphic continuation, certified residue sum and a computable numerical enclosure. No Gamma evaluation at negative arguments is needed.

Every pole n=3/2−j has positive residue c_j/pi; every n=1−j is a simple zero because the denominator Gamma has a pole and numerator is finite nonzero. There are no nonreal zeros, since Im F(n)=−(Im n)/pi Σ c_j/|n−3/2+j|². Moreover for every real n not a pole,
    F'(n)=−(1/pi)Σ c_j/(n−3/2+j)^2<0.
Consequently on each gap between adjacent poles, F descends strictly from +infinity to −infinity, with exactly one zero at the intervening integer. In particular F<0 on (1,3/2), and F>1 only on (3/2,2) among the range 1<n<2. The pole at n=3/2 is real, not a finite fermionic value. The archived script's artificial infinity guard for n<3/2 suppresses the actual signed values.

## 2. Exact reflection and half-shift pairing

By Gamma reflection and its functional equation (or beta identity), meromorphically,

    F(n) = −tan(pi n) F(7/2−n),
    F(n) F(n+1/2) = 1/[pi(n−3/2)].

For integers n>=2 this pairs the rational central-binomial fraction with its half-shift Wallis value. For example F(2)=1, F(5/2)=2/pi; F(3)=1/2, F(7/2)=4/(3pi). The stated n=3/2 value is a pole. Expanding Gamma at n=1+δ:
    F(1+δ)=−2δ [1+(2−2 ln2)δ+O(δ²)].
Thus along the genuine analytic negative CD sequence k<=−2, δ=2^k, it approaches zero *from below*, with F(1+2^k)∼−2^(k+1), not an amplifying probability. The expansion follows since Γ(−1/2)=−2sqrt(pi), ψ(−1/2)=−γ−2ln2+2, and reciprocal Γ(δ)=δ+γδ²+O(δ³). The formal k=−1 level crosses the simple pole.

## 3. A real probabilistic continuation exists only before the moment-integrability boundary

At integer n>=2, F(n)=E U^(n−2) for U distributed Beta(1/2,1/2). These moments determine the probability law on [0,1] uniquely (polynomial approximation), so among positive mixtures of the same scalar exponential memory there is a unique continuous Mellin continuation where the integral is finite. It converges exactly for real n>3/2. At smaller n the positive moment diverges; in (1,3/2) the finite negative analytic continuation cannot be a probability, and no literal anti-fibre geometry follows. This complements our earlier finite-state memory obstruction for 0<α<1, not a new fractional tournament.

The spectral dictionary is constructive: take diagonal countable operator with eigenvalues j on coordinate vectors and the formal positive spectral measure c_j/pi. Although total mass diverges, resolvent matrix element is finite as above. It has exclusively real negative poles in the shifted variable n−3/2, and rigid alternating zero/pole interlacing. In finite truncations the strictly decreasing real transform has one zero between every consecutive poles; these zeros converge to the corresponding integer by local uniform convergence and strict derivative sign. This is a precise finite-to-infinite observation sequence instead of a claim that fractional comparisons exist.

Three archive bridges: earlier [S20bd Stieltjes floor-density](https://github.com/eliottcassidy2000/each-problem/commit/4c3e0f858f89f4b5abea681e2d8ae0cd226a32af), positive-residue meromorphy but different measure; [S20bb exact fibre/mixture corrections](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7) gives the actual probability interpretation; and Hadamard's [integer Pick inertia](https://github.com/eliottcassidy2000/each-problem/commit/5cf462c080a8c52ffdd744a77a5b7dd72daad3dc), where the sign of a literal resolvent is a property of a genuine spectral measure rather than analogy. Our positive Stieltjes transform has no nonreal zeros for a tractable reason, but does not transfer to ζ or prove any of the user's open conjectures.
