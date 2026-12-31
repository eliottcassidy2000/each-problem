# Sharp block norm on deep ternary details for the alternating mask

The [one-shell Fourier multiplier](https://github.com/eliottcassidy2000/each-problem/commit/f4fb7573d749584b5bd3aa98967a8008ab713752) has maximum 273/259=39/37>1. Could taking several renewals together give a contraction on arbitrary high-frequency details? **No, even for blocks up to one thousandth of the starting resolution.** This is an operator-norm obstruction, not a claim that the stationary second moment diverges.

## Statement

Use the [alternating renewal law](https://github.com/eliottcassidy2000/each-problem/commit/334f6ebc6983117635ca0b8e1209b578a99af3ab) on X=1+3ℤ₃. Pass to u=(x−1)/3 in ℤ₃ with probability Haar. Let T be pushforward on densities under the random map

    F_h(u) = (3u+(5−2·4^h)/3)/(2·4^h),
    P(h) = (1/4)(3/4)^h, h≥0.

These are A^h B in the cited coordinates. Depth n specifies u mod 3^n, and V_n is the depth-n subspace orthogonal to depth n−1. Let L_m=3^m Σ_C p_C² where p_C is the stationary mass of the depth-m cell C. Then T^m sends V_n to V_(n+m), and

    ‖T^m‖²_(2→2) = L_m,
    ‖T^m | V_n‖² / L_m → 1                     whenever 1≤m=o(n).

For 1≤m≤n/1000 the same ratio has uniform liminf ≥0.98. In particular for all large n and all such m the norm on V_n is >1, since L_m≥L₁=39/37. The three first-cell probabilities are 16,12,9 divided by 37, from h mod 3.

## Exact upper bound

An m-word w maps onto one depth-m cell C, with all deeper digits permuted isometrically after removing those m digits. Thus the asserted detail transport holds. Write p_w for word probabilities. Summing the p_w for words with image C gives p_C, since any initial probability gives that cell distribution after m renewals, including the stationary law.

On C the transferred density is 3^m Σ_{w→C} p_w f∘F_w^(-1). Each pullback has norm ‖f‖₂ for normalized Haar on C. The triangle inequality and summation over C give the stated upper bound; equality holds for f=1. For a discarded subbank of total word probability δ the same reasoning gives norm ≤3^(m/2)δ.

## A simultaneous near-extremizer

Keep the words with H=Σ h_i≤D=10m+⌈√n⌉. Since E[(6/5)^h]=5/2, the discarded operator norm is at most

    (5√3/2)^m (5/6)^D = o(1)

uniformly, as (5√3/2)(5/6)^10<1. For two kept words a,b with the same image, their relative map has the form

    F_b^(-1)F_a(u) = 4^k u+d,    k=H_b−H_a, |k|≤D,
    4^D d is integral,          |d|_real ≤ 2^(m+2D+1).

Indeed F_w=(3^m u+b_w)/2^(m+2H_w) with integer b_w. The 3^m denominator in the relative shift cancels since the two centers agree modulo 3^m. For the real-size estimate each individual map has slope ≤3/2 and intercept of absolute value ≤1/2, so the two real centers have magnitude at most (3/2)^m. Multiply their difference by 2^(m+2H_b)/3^m.

Put W=⌊n/2⌋. Take the unit vector

    f_n(u) = W^(−1/2) Σ_{j=D}^{D+W−1} exp(2πi·4^j u /3^n).

The frequencies are primitive, distinct, and remain distinct modulo 3^n in the enlarged window 0≤j<2D+W, since 4^(2D+W)<3^n for large n in this range. Thus f_n∈V_n. Composing with the relative map shifts the frequency window by k; on its overlap every extra phase has absolute angle at most

    2π · 4^(D+W) · 2^(m+2D+1) / 3^n = o(1)

because 4^j d is an ordinary integer and 2W+4D+m+1 ≤ 1.041n+O(√n) < n log₂3. Hence on any retained cell the real pairwise inner products of normalized pullbacks are ≥1−D/W−o(1). This statement compares *all* words in that cell at once, not just a specially chosen pair.

Expanding the squared norm on each cell gives at least (1−D/W−o(1)) times the squared norm on the constant function for the kept operator. Restoring the discarded bank changes each norm by o(1); divide by √L_m≥1. This proves both assertions since D/W≤0.02+o(1), and tends to zero for m=o(n). The complex test also gives a real test by taking the better of the real and imaginary parts.

**Boundary of the result.** The obstruction uses specially phased details. Nothing shows these occur along the actual sequence of stationary differences. A norm proof that treats each incoming detail as arbitrary loses precisely the information needed to decide the L² question.
