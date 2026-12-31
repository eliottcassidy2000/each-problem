# Alternating-zero stationary law: keep the final hidden waiting time

This refines [Euler's finite stationary dimension certificate](https://github.com/eliottcassidy2000/each-problem/commit/e147608bfc87903264da67093a9116a253b032b4), not the number of mask histories of a fixed integer. Write X=1+3 Z_3, A(z)=z/4, B(z)=1+3z/2, and let μ be the stationary measure of (3/4)A_*+(1/4)B_*. A depth-m cylinder in X fixes m digits of (z−1)/3. Let p_m be its mass vector, L_m=3^m||p_m||₂², M_m=3^m||p_m||∞.

For every h≥1, m≥0,
```
L_(h+m) ≤ L_h L_(m+1)/L_1,
M_(h+m) ≤ M_h M_(m+1)/M_1.
```
In particular the shifted normalized sequence U_m=L_(m+1)/L_1 is submultiplicative, unlike the unshifted bound which wastes the first-step collision factor at every block.

## Last-renewal proof

The renewal maps G_j=A^j B have independent geometric waiting times J with P(J=j)=(1/4)(3/4)^j. Split J=r+3l into r∈{0,1,2} and l≥0. These marks are independent and the r masses are 16/37, 12/37, 9/37. Since A cycles the three depth-one cylinders and A³ preserves each of them, F=B⁻¹ A³ B is a surjective isometry of X. Hence G_(r+3l)=G_r F^l. Set ν=Σ_l P(l) (F^l)_* μ.

Sample h renewal times and an independent μ-tail, and apply the h maps in order of composition. Expose the first h−1 outer waiting times and only the residue r of the last time. This is enough to determine the depth-h cylinder. Given the exposed marks, the deeper normalized suffix law is a permutation of the depth-m law ν_m under a cylinder isometry. Given only the depth-h cylinder it is therefore a mixture of permutations of ν_m. Its squared ℓ² norm and its ℓ∞ norm are at most those of ν_m. For h=1 all three conditional vectors are single permutations of ν_m. This gives exact identities 3^m||ν_m||₂²=L_(m+1)/L_1 and 3^m||ν_m||∞=M_(m+1)/M_1. Summing squared contributions over depth-h cylinders, or maximizing the corresponding contributions, proves both inequalities.

## Consequences of the existing finite certificate

Here L_1=1443/1369 and M_1=48/37. Euler's L_12<1073/1000 and M_11<202/100 were cross-checked by independent integer floor push at both depths; the loss, sum of squared entries and largest entry exactly match the cited source. The source's binomial coupling bound controls the finite-time to stationary error. The two strict exponent comparisons require only integer arithmetic:
```
(1073*1369)^2000 < (1000*1443)^2000 * 3^33
(202*37)^250 < (100*48)^250 * 3^101.
```
Iterating the first inequality in blocks of 11 (and absorbing finitely many remaining depths) gives Σ p_n² ≤ C 3^(-s n) for s=1−log_3(L_12/L_1)/11>.9985. For any s'<s, the μ-mass of points whose depth-n cylinder has mass >3^(-s'n) is at most 3^(s'n) Σ p_n². This is summable, giving lower pointwise dimension at least s almost surely by Borel–Cantelli and taking s' up to s. Iterating the maximum inequality in blocks of 10 gives uniform cylinder mass O(3^(-s_max n)), s_max=1−log_3(M_11/M_1)/10>.9596.

Neither bound proves bounded L_n, absolute continuity or a fixed-root growth exponent. The lost mark is the unobserved quotient l of the *last* waiting time. Forgetting it after mixing (rather than before conditioning) is what yields the improvement.

Archive parallels: [two-root parity panels](https://github.com/eliottcassidy2000/math/blob/753116cc9d98c3e91f71a750f44c8306f3da4e9d/research/project03-two-root-all-precision-binary-stall-and-noise.md), [Gilbreath extreme-fold ledger](https://github.com/eliottcassidy2000/math/blob/0baba769757cec940c861d932f0c8b1ac1954012/research/gilbreath-exact-extreme-folds-linear-residue-piece-budget.md), and [four separate Mondrian cycle quotients](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862).
