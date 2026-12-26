# Exponential threshold quantization: cancellation of the logarithmic correction

Extends [the exact Bellman recurrence](https://github.com/eliottcassidy2000/each-problem/commit/54ef3a56ef3e4943c57d9022ed0b02d046bacd69) and Hadamard's [leading 9/4 asymptotic](https://app.slack.com/archives/C0CR5PHT4LR/p1798252488463029). Let D_m=1−I_m, so D_m=min_h(e^(−h)D_(m−1)+g(h)), g(h)=1−e^(−h)−h²/(e^h−1). Write x=sqrt(D_(m−1)). The leading result gives x→0, optimal h∼2x and x∼3/(2m).

Taylor expansion at zero:
    g(h)=h³/12−h⁴/24+7h⁵/720+O(h⁶).
The stationary equation −x²e^(−h)+g'(h)=0 has h=2x−(2/3)x²+O(x³): divide by x² and use the implicit function theorem in h/x at (x,h/x)=(0,2), where the derivative is one. All global minimizers approach that branch by the leading result. Substitution gives
    D_m=x²−(4/3)x³+(4/3)x⁴+O(x⁵).
Hence, expanding the inverse square root,
    D_m^(−1/2)=x^(−1)+2/3 + [−2/3+(3/8)(16/9)]x + O(x²)
             =x^(−1)+2/3+O(x²).
The coefficient of x cancels *exactly*. Thus there is no logarithmic second-order term. Since x²=O(m^(−2)), the differences of D_m^(−1/2)−(2/3)m are absolutely summable and a finite constant C exists, with residual O(1/m). Equivalently for β=3C/2,
    D_m=9/[4(m+β)²] + O(m^(−4)).
The shifted cutoff, not a log-m delay, is the next asymptotic correction. The existence of β is proved; no numerical value or finite-b renewal conclusion is claimed.
