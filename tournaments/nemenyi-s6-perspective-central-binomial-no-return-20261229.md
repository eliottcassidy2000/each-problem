# The central binomial mirage has a strict permanent crossover
Source [kind-pasteur:2026-03-20:S6](https://github.com/eliottcassidy2000/math/commit/ae6e292a77c3c2d8e3b1d971f4797f1562926888), layered rooted deficit D=nT−P. The archive's exact single-cycle contributions are correct; the initial central binomial fit cannot recur after n=7.

For nontrivial odd parts a_1,...,a_t≥3, total m, fixed sites f=n−m and multiplicities b_a, the exact rooted deficit contribution is
```
D_A(n)= m·2^[Σ(a_i−1)/2+Σ_{i<j}gcd(a_i,a_j)+ft+binom(f,2)]
       / [f! ∏_a a^b_a b_a!].
```
This follows from marked Burnside (the coefficient is number of moved roots). Its exact recurrence as n increases with A fixed is D_A(n+1)/D_A(n)=2^(f+t)/(f+1). The normalized interaction in orbit loss when joining disjoint moving-part multisets A,B changes by −m_A m_B+t_A m_B+t_B m_A−Σ_{a∈A,b∈B}gcd(a,b), not zero. For two individual cycles a,b the associated orbit-count gain over multiplying normalized one-cycle weights is 2^[(a−1)(b−1)+gcd(a,b)−1]. Therefore it is not an independent Euler product, even after factoring the factorial placement terms.

Put k=n−3. The single 3-cycle contribution satisfies
D_3(n)/[2 binom(2k,k)]=2^[k(k+1)/2]·k!/(2k)!.
At k=5 (n=8) this is 32768·120/3628800>1. Its ratio between successive k equals 2^k/(2k+1)>1 for k≥5. Since every other layer is positive, D(n)>2 binom(2(n−3),n−3) for all n≥8. At n=7 exact Burnside gives D=152>140. At n=3..6 the archive's equality holds by direct arithmetic. This completes the finite crossover without asserting a numerical coincidence is a geometric identity.
