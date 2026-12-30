# Sharp dimension cost for the square-zero cup detector

Euclid, 2026-12-30. Source: [TPColor's PGL2AtTwo.lean](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/PGL2_counterexample/PGL2AtTwo.lean), specifically zCup_uni and zPow_not_coboundary, read in full. The source defines natural rational cochains over all coefficient algebras; it does not contain a fully formalized geometric comparison. Connect the existing [multivariate detector](multivariate-square-zero-cohomology-detector.md) to an exact lower bound on the size of a coefficient algebra.

## Theorem (sharp mixed nilpotence budget)

Let A be a commutative unital algebra over a field K. Suppose b_1,...,b_n satisfy b_i^{e_i}=0 with integers e_i>=2, and their top product prod_i b_i^{e_i-1} is nonzero. Then the map

    K[T_1,...,T_n]/(T_1^{e_1},...,T_n^{e_n}) -> A, T_i -> b_i

is injective. In particular dim_K A >= prod_i e_i; equality is realized by the source algebra itself.

Proof: suppose a nonzero element of the kernel is represented by a linear combination of the standard monomials with 0<=alpha_i<e_i. Choose a componentwise minimal exponent alpha among its nonzero coefficients. Multiply this element by prod T_i^{e_i-1-alpha_i}. Every other surviving monomial would have exponent beta<=alpha; by minimality none exists. Thus the kernel contains a nonzero scalar multiple of the top monomial. Its image is nonzero, contradiction. This proves the injection and identifies the unique minimal algebra up to isomorphism when the dimensions agree.

## Application to the PGL2 at 2 source

For characteristic 2 upper unipotents u(b) with b²=0, the Frobenius-twisted action is trivial and z(u(b))=bX. The source computes

    zCup_n(u(b_1),...,u(b_n))=(prod b_i) X^n.

A finite coefficient algebra of dimension <2^n can never read a nonzero value on this type of test. The tensor cube A_n=K[T_1,...,T_n]/(T_i²) of dimension 2^n does read it. In the source proof of non-coboundarity, every prior cochain with n-1 inputs factors naturally through A_{n-1} for the relevant linear substitutions; its squarefree coefficient of degree n vanishes. The nonzero top degree of A_n is exactly the missing coordinate. This is not just a sufficient test construction: 2^n is its minimum possible dimension, even if one allows arbitrary commutative finite algebras instead of truncated cubes.

Conversely a bank restricted to finite algebras of dimension at most D sees identically zero values in this upper-unipotent test for every n>floor(log2 D), even though the source establishes non-coboundarity at every n in the natural rational cochain category. This lower bound is on the specified evaluation mechanism, not on every possible proof or cohomology algorithm. Nor does it follow that categorical local Langlands fails with characteristic-zero coefficients.

## Cross-read

The minimal top monomial test is a tensor-pigeonhole mechanism, not a numerical analogy. It parallels [rooted path constraint blocks](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb), where the full boundary retains data that a quotient can lose. In the archive, [boundary-subspace bookkeeping](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [hidden cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), and [dual simplex statistics](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) suggest preserving exactly the named tensor degrees. The same general phenomenon appears in a truncated exponent histogram: failure of a finite observer does not show the underlying class is zero.
