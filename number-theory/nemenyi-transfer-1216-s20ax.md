# A two-sided accelerated Wallis enclosure from tournament neutral fractions

Source S20ax: 0e64888570b0421dcec5614925b5e88cc4bf46fc. Put f_k=binom(2k,k)/4^k, k≥0. The exact moment identity is f_k=B(k+1/2,1/2)/π, not the archived beta ratio with B(k+1,1). The neutral fraction is this coefficient with k=n−2.

Let t=k+1/4, U_k=1/(t f_k²) and L_k=1/((t+1/(32t))f_k²). Then for every k≥0,
L_k<π<U_k,
U_k decreases strictly and L_k increases strictly. Proof: f_(k+1)/f_k=(k+1/2)/(k+1). Thus U_(k+1)/U_k=1−1/[16(k+1/2)^2(k+5/4)], by canceling cubic terms. Also the ratio of the reciprocal L values is
(1/L_(k+1))/(1/L_k)=1−9/[(4t+3)^2(t+1)(32t²+1)],
by direct polynomial subtraction: numerator (4t+1)^2 t(32(t+1)^2+1), denominator (4t+3)^2(t+1)(32t²+1) differ by −9. In both cases the indicated ratios lie strictly between 0 and1. Stirling gives both limits π. This proves the enclosure without numerical extrapolation.

Summing logarithmic ratios from k through infinity gives U_k/π−1~1/(32k²), and 1−L_k/π~9/(2048k⁴). The latter uses ratio loss ~9/(512 k⁵) and Σ_{j≥k}j^−5~1/(4k⁴). Thus two simple rational transforms of the exact fiber fraction give a quadratic upper approximation and quartic lower approximation. At k=0 the bounds are L₀=8/3 and U₀=4. This is a rigorous pi approximation related to the central-binomial/Wallis identity, not a normality theorem for pi or a transcendence proof for a calibrated tournament angle.
