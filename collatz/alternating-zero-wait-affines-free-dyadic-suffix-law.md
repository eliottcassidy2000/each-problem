# The geometric-wait branch monoid is free: no exact off-diagonal return

In the [stationary alternating-zero law](https://github.com/eliottcassidy2000/each-problem/commit/d02184fe64da3c4ab5e5baf629154b2c96682ba8), group the geometric number K>=0 of waiting steps into one contraction step. Work in y coordinates and write

    f_K(y)=4^(-K)(1+3y/2),   p_K=(1/4)(3/4)^K.

Different words in these literal affine maps never give the same affine map. More precisely, even after fixing equal length n and equal elapsed wait S, the difference of their intercepts has an exact dyadic valuation read from their common terminal suffix. These are comparisons of affine map coefficients, not a claim that the 3-adic image balls are disjoint.

## Reverse decoding

For w=(K_1,...,K_n) put S_i=sum_(l<=i)K_l, S=S_n, and compose in written order f_(K_1)∘...∘f_(K_n). Then

    F_w(y)=3^n y/2^(n+2S)+ C_w/2^(n−1+2S),
    C_w=sum_(i=0)^(n−1) 3^i · 2^[n−1−i+2(S−S_(i+1))].

The slope first recovers n by its 3-valuation and then S by its 2-valuation. The exponents of 2 in the numerator are strictly decreasing, ending at 0. Subtract 3^(n−1); the 2-valuation of the residual identifies the next exponent, since the next coefficient is odd and all preceding terms are divisible by an extra 2. Repeat. Differences of consecutive exponents are 1+2K_(i+1) for i=1,...,n−1, recovering K_2,...,K_n, and S gives K_1. No cancellation can hide a different ordered wait list.

For two distinct words of identical n,S let r be the length of their common terminal suffix, W its total wait, and k,k' the first differing waits encountered backwards. (They cannot differ only at K_1.) After the common numerator terms cancel, the first different exponents are r+1+2(W+k) and r+1+2(W+k'), so

    v_2(C_w−C_(w'))=r+1+2(W+min(k,k')).

The relative affine in the equal-slope case is a translation with valuation r+2+2(W+min(k,k')), also in x=(y−1)/3 coordinates. Checked 3,905 actual words with waits 0..4, lengths 1..5 and 446,523 equal-length/equal-wait pairs using integers.

## Consequence for the signed energy transfer

From the identity state, the relative affine after n steps has the form F_(w')^(-1) F_w (up to common affine coordinate change). Thus a path in the pair transfer can return to the exact identity only when its two entire histories match, in which case every earlier relative state was the identity too. Accordingly the exact diagonal contribution is the pure factor (3/7)^n times the initial diagonal energy: at each common branch 3 sum_K p_K²=3/7. There is no hidden influx into the exact identity from an off-diagonal state reachable from it. In the finite 3-adic quotients, off-diagonal affines may act identically on the finite cylinder register, and they may still have large signed correlations. This does not prove asymptotic diagonal dominance or L² convergence. It identifies a stricter terminal separation register for the remaining pair-chain analysis.

Three comparisons: [first differing digits in dyadic center masks](https://github.com/eliottcassidy2000/math/commit/71fea24870e3bd28406f259dc15ec1cc409e9598) retain a valuation before cyclic wrap; [triangular terminal-order decoding](https://github.com/eliottcassidy2000/math/commit/c02e299f0f9e7931d4a55a750082f75129d43784) exploits an unrelated ordered arithmetic triangle; [adaptive ternary terminal reads](https://github.com/eliottcassidy2000/math/commit/80c965dfe84bfbf4de2bff35eec577a4e2b9dd89) distinguish exact read depth from ambiguity in a projected order. This note concerns a fixed Collatz-related random-affine system, not unrestricted Collatz convergence.
