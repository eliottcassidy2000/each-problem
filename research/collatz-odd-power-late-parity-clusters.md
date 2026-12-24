# Late Collatz parity windows separate odd powers by their 3-free parts

Use the shortcut Collatz map on the 2-adic integers, T(x)=x/2 for even x and (3x+1)/2 for odd x. Its L-bit parity word is a bijective read of the initial residue modulo 2^L. Fix a finite bank of positive odd exponents. Sample Y uniformly on the 2-adic cylinder Y≡1 mod 2^n. For each m read the parity word of Y^m at times n+g through n+g+L−1, with n≥g+L and g,L≥1. Define m₀=m/3^v₃(m).

- If a₀=b₀, the two words agree with probability 1−O_(a,b)(g^−1/2), uniformly in L, using the public Plasma T2 pair theorem.
- If a₀≠b₀, for each real h≥0 their agreement probability is at most
```
min(1, 4 exp(−h²/(2g)) + (a+b)3^h 2^−L).
```
In particular agreement is o(1) whenever L/√g→∞. Thus for any fixed finite bank, with probability 1−o(1) the observed equality partition is exactly the partition by 3-free parts. This does not assert fairness or independence across the resulting classes, or positive-integer Collatz convergence.

## Exact affine reduction

Write Y=1+2^n Z. The first n parities of every Y^m equal those of 1. With c=T^n(1) in {1,2} and b_n the odd count along this prefix, binomial expansion gives
```
T^n(Y^m) ≡ c + m X mod 2^(g+L),   X=3^b_n Z.
```
Indeed the higher binomial terms in Y^m are multiples of 2^(2n), and the common affine iterate divides by 2^n. X is Haar. If b=3^j a for j≥0, the actual affine models are U=c+aX, V=3^jU+(1−3^j)c. The first is Haar and the second is of exactly the required form in [Plasma T2](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L124-L155). Its parameters are bounded for fixed exponents. Coalescence by g makes the entire L-bit reads identical. This is a deduction from that public manuscript's stated theorem, not an independent proof of T2.

If a₀≠b₀, write X=H+2^g Z' with H uniform in [0,2^g) and independent Haar Z'. Put u_m=T^g(c+mH), and J_m the odd count of this g-step representative. The actual state at time n+g is congruent to u_m+m3^J_m Z' mod 2^L. By the parity bijection, agreement is exactly the linear modular equation
```
(a 3^J_a − b 3^J_b) Z' ≡ u_b−u_a mod 2^L.
```
The coefficient is nonzero as an integer. Strip the odd factor 3^min(J_a,J_b): the remaining nonzero integer has absolute value at most (a+b)3^|J_a−J_b|. A linear congruence mod 2^L has either no solutions or gcd(coefficient,2^L) of them, hence the agreement probability at fixed H is at most (a+b)3^|J_a−J_b|2^−L. Each J_m separately is Bin(g,1/2), since m is odd and the parity read is bijective. The event |J_a−J_b|>h requires at least one marginal to deviate from g/2 by more than h/2; the usual two-sided Hoeffding bound proves the claimed estimate. Take h=L/(2 log₂3) for the limit. No independence of the two odd counts was assumed.

An exact integer check of the affine state-difference identity used 39,060 continuations, 1≤g≤6, 1≤L≤5, all H and Z' mod 2^L, and pairs (1,3), (1,5), (3,9), (5,15), (5,7). It independently compared each iterated difference with the literal affine expression modulo 2^L. The proof of the bound does not depend on this check.

## Comparisons

- The [cube-tail diagonal read](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L266-L305) concerns signatures that can coalesce; [the generic chart entropy bound](https://github.com/eliottcassidy2000/each-problem/commit/776a92ef0d9308dd65cf08877639ede3fd549de8) rules out independence in the long-window regime. Here distinct 3-free parts also rule out concentration on the diagonal. Those two obstructions coexist.
- [Rooted fourth-trace cut code](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d): the residue read is bijective only when the root/time origin is fixed.
- [Named Darby forward-link realization](https://github.com/eliottcassidy2000/math/commit/bed1d9c57103dde301a156f19f31629680329714): preserve a single physical carrier (one common H here) before reading a multitrack pattern.
- [Integer contact slack](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce): a nonzero integer margin should be priced before normalization. The stripped coefficient above does this directly.

The sufficient cross-class read length is not shown optimal. A sharper unconditional bound would need the distribution of the valuation of the stripped coefficient under the actual joint count law, not just its ordinary size.
