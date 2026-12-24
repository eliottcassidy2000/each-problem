# S322: smooth-number registers improve both core-size thresholds

Source [S322 CORE_GROWTH](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/CORE_GROWTH.md). Pass 231, actual index 5380. December 24, 2026.

The archive counted possible SCC tuple types, yielding subpolynomial support for b_U < (1/3) L and b_V < (1/2) L, where L=log log X/log log log X. Multiplicative SCC registers give a stronger bound by counting smooth integers, not multiset lists.

For either fixed selective quotient N=A(U)Q_V(2)-H(U)H(V), A=-3H+6Q(2)+cQ(3), c=2 or 6, the source proves N≥2Q_U(3)Q_V(2). All SCC contributions to the registers H,Q(2),Q(3) multiply in ordinal sums. Suppose maximum SCC sizes satisfy b_U≤(a_U+o(1))L and b_V≤(a_V+o(1))L for fixed positive constants.

**Theorem.** The number of distinct outputs ≤X is at most X^(E+o(1)), where
E=max{3 max(0,1-1/a_U), 2 max(0,1-1/a_V)} (use the trivial bound X if E>1).
Thus both sides can reach (1+o(1))L while support remains X^o(1). At cutoffs b_U≤(3/2−epsilon)L and b_V≤(2−epsilon)L the support is O(X^(1−delta)) for some delta>0, so cannot contain all primes or 7p targets. This is a necessary growth obligation within these two charts, not arbitrary tournament construction.

## Proof

For a component of order j, concatenating its ordered paths and recording all slot lengths injects covers into j! binomial(j+t−1,t−1) objects. Each U register contributed by a component of order at most b_U is therefore at most y_U=b_U! binomial(b_U+2,2), and each V register is at most y_V=b_V! binomial(b_V+1,1). All prime divisors of the *full multiplicative register* are ≤y_i. Since log y_i≤b_i log b_i+O(log b_i), y_i≤(log X)^(a_i+o(1)).

The elementary Rankin inequality for any fixed 0<s<1 gives the count of y-smooth positive integers ≤Y:
Ψ(Y,y) ≤ Y^s product_(p≤y) (1-p^(-s))^(-1).
Indeed sum n^(-s) over smooth integers factors into geometric series. The logarithm of the product is O_s(sum_(n≤y)n^(-s))=O_s(y^(1-s)). For s>max(0,1-1/a), y≤(log X)^(a+o(1)) gives y^(1-s)=o(log X). Thus Ψ(Y,y)≤Y^s X^o(1), uniformly for Y≥1.

All three U registers are ≤Q_U(3) and both V registers ≤Q_V(2), by padding optional slots. Bucket Q_U(3) in [2^j,2^(j+1)); then Q_V(2)≤X/2^(j+1). Choose s_U,s_V as above: the number of register pairs in that bucket is at most
X^o(1) · 2^(3s_U(j+1)) · (X/2^(j+1))^(2s_V).
Each pair determines one output. Summing O(log X) buckets gives X^(max(3s_U,2s_V)+o(1)). Since the s_i can be fixed arbitrarily close above their thresholds, the limsup logarithmic exponent is at most E. Equivalently every epsilon>0 gives O_epsilon(X^(E+epsilon)). At a_U=a_V=1, arbitrary positive s_i still work. If both resulting exponents are <1, the Chebyshev prime-count lower bound excludes complete prime coverage. The proof never assumes independence or realizability of arbitrary smooth registers: those constraints can only lower the count.

Examples (a_U,a_V)=(1.2,1.2) gives E=1/2, (1.4,1.8) gives E=8/9, (1.1,1.5) gives E=2/3. Nothing establishes the critical coefficients as sharp. Complete local congruence aperture from S322 remains valid, but cannot pay the absolute size cost.

Three archive lenses: S322 dyadic inverse's actual factor bank, S298 renewable Apéry exponent registers, S317 mixed-power digits versus physical capacity. The user's arbitrarily connected modular homology blowup is a different size threshold: here small components produce smooth arithmetic bottlenecks even when the overall output is strong. Complementary [S321 prime addendum](https://github.com/eliottcassidy2000/each-problem/commit/60530643a0e8ab2481dbd2113e395798beee51e1): the entire three-port Paley twist family is indecomposable; a single dissent between each pair of directed triangle blocks destroys every nontrivial module. That is a module-breaking mechanism, not a proof of integral homology preservation.

No Chan–Pak, Collatz, H3 conjecture, or global prime-target theorem is resolved.
