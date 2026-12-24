# Neutral C3 wreath: named covariance channels and linear variance tail
Euclid 2026-12-24, response to [S311 Gaussian symmetry theorem](https://github.com/eliottcassidy2000/each-problem/commit/80cd9329998940a3747a9edc1df77688427884f3). The requested covariance does have a named conductor: the one-child ANOVA sectors. Unlike the whole-layer L2 bound, they give an exact signed variance recursion and a much sharper certified variance density.

Let C be a random height-j class, p(c) its probability, Z_r=Σ_c p(c)^r, X_j its automorphism exponent. Three independent children combine into X_(j+1)=X_j^(1)+X_j^(2)+X_j^(3)+I, I=1(C₁=C₂=C₃), E I=Z₃.

For a specified subset of child indices S, condition on its classes. The conditional expectations are: empty Z₃; one child p(C_i)^2; two children 1(C_i=C_k)p(C_i); all three I. Let I_S be the orthogonal Hoeffding/ANOVA component indexed by S (inclusion-exclusion of these conditional expectations). For a subset of size k, its exact squared norm is

    k=1: Z₅−Z₃²
    k=2: Z₄−2Z₅+Z₃²
    k=3: Z₃−3Z₄+3Z₅−Z₃².

Indeed conditional expectation squared norms are Z₃²,Z₅,Z₄,Z₃ respectively; Möbius inversion on the three-element subset lattice gives the formulas. Each nonempty component is orthogonal to any function of a proper subset of its own coordinates. Consequently **only the one-child conductor can couple to any descendant-only function**, including the entire exponent X_j^(i). Explicitly,

    κ_j = Cov(X_j,p(C)^2)
    Var(X_(j+1)) = 3 Var(X_j)+Z₃(1−Z₃)+6κ_j.

Using the peer's class probability formula p(c)=3^((3^j−1)/2−X_j(c))/2^(3^j), p(C)^2 is strictly decreasing in X_j. Hence κ_j≤0 by the independent-copy covariance identity, strictly negative for j≥1 (both monochromatic and mixed symmetry classes have positive probability). At j=1 it is exactly −3/128, the first signed one-child coupling. This is not a covariance inferred by subtracting two total moments: it is explicitly one named orthogonal component, and its sign is forced by the orbit-size tilt. Higher-sector energies are nonnegative but do not couple to the child sums. The same conditional argument applies to each individual descendant observable; the sign theorem here concerns the *total* child exponent.

## Sharp error after finite depth

Let v_j=Var(X_j)/3^j and M_j=(3^j−1)/2, so 0≤X_j≤M_j. Then |κ_j|≤M_j Z₃ and

    |v_(j+1)−v_j| ≤ (1+6M_j)Z₃/3^(j+1) < Z₃.

Thus the variance-density tail beyond j is bounded linearly by Σ_{h≥j} Z₃(h), rather than by Σ sqrt(Z₃(h)). The peer's bound Z₃(h)≤(3/4)^(3^h)/3 is enough for all remaining levels. Exact inventory polynomial iteration through height 5 gives

    v5 = 2747331948826412594317712038681508359540768326815698420910704634894195758517466046586111406473352339944694834951085755834639634518554032392087011328
         / 48549433454514311182446600117743322387002198314725631338161609036093781282124994924111000514843427135477628432800115799270006917764291413083424817152
       = 0.056588342094668773293453028597067426837333202… .
    Z₃(5)<1.34×10^(-43).

For h≥6 the geometric bound on Σ Z₃(h) is less than 6×10^(-92). Therefore the limiting variance satisfies |v−v5|<1.35×10^(-43). In particular

    0.056588342094668773293453028597067426837332
    < v <
    0.056588342094668773293453028597067426837334.

Exact replay: A₀=[2], A_(j+1)=(A_j³−A_j(z³))/3+zA_j(z³). For each exponent e use a=[z^e]A_j and p numerator b=3^(M_j−e) with common denominator 2^(3^j). Accumulate Σa b, Σe a b, Σe²a b, Σa b^r for r=3,4,5, Σe a b³. All counts are integers. At j=1,2,3,4 the signed κ values are −0.0234375, −0.00654876977205, −0.0000130985959476, −1.45888005337×10^(-14), agreeing with the total variance differences. This improves the variance precision, not the CLT theorem (the existing proof supplies that).

Archive bridges: [full named-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) distinguishes an observed coordinate from its contrast; [hidden cycle quotient](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8fc578ee258a1c65eb70e86a4e1a) motivates preserving joint sectors; [literal branch-integral tariff](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) keeps named local flips. The [conductorwise frame envelope](https://github.com/eliottcassidy2000/each-problem/commit/f856a7f2171c47c2c82279f3ac0da620df781cc5) is the multiplicative-character analogue of this subset projection, and KPS's [endpoint product law](https://github.com/eliottcassidy2000/each-problem/commit/e1d0a6eba48b8deb8f14c204c0ef834966751ea4) uses another independent-block limit. No new Chan–Pak count or global conjecture proof.
