# The scalar clock spectrum sees an endpoint and a clipped weighted tail

This is a consequence and sharpening of the [Plasma endpoint profile formulas](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex#L1408-L1468). It concerns a summary of those profiles, not the full profile. Work with any probability law μ of U in [a,1], a=27/40. Let e=E U, b=ess inf U and Q=2^P ≥3/2. As there, f_P(z)=(ln Q)2^{[z]_P}/(Q−1) and Ω(z)=E f_P(z+log₂ U). Define

    D(Q) = (1/(2P)) ∫₀^P |Ω−f_P| dz,
    H(x) = E[U 1_{U<1/x}],   1≤x≤1/a,      r=(1−e)/(Q−1).

Equal means make D the normalized integral of the negative part of Ω−f_P. Unwrapping and substituting x=2^z gives exactly

    D(Q) = (Q−1/a)r + ∫₁^{1/a} (r−H(x))₊ dx.                 (1)

For x≥1/a the weighted tail vanishes, giving the first term. In particular 1−e−D(Q)=∫₁^{1/a} min(r,H(x)) dx. Thus as Q→∞ along **any** unbounded clock list,

    e = 1−lim D(Q),
    1/b = 1 + lim (Q−1)(1−e−D(Q))/(1−e)      if e<1.

Indeed min(r,H)/r tends boundedly to the indicator of x<1/b. When e=1 the law is concentrated at 1. So even a sequence of scalar deviations at diverging clocks reads the left endpoint by its first correction.

**Exactly what the continuum loses.** With the whole real curve Q≥3/2 available, the second term of (1) is known for 0<r≤2(1−e). Its left derivative is the length of {H<r}. Since H is decreasing this recovers min(H,2(1−e)) up to null sets. Conversely that clipped function and e determine the whole curve. The continuum here is an analytic extension; no claim that an arbitrary physical clock menu realizes all these real Q.

Two distinct atomless inputs illustrate the loss. Give each input half its probability uniformly on [0.675,0.676]. Give the other half uniformly on [0.988,0.992] in the first and [0.986,0.994] in the second. Both have e=0.83275. Through x=1/0.676 the common low component contributes 0.33775, already greater than 2(1−e)=0.3345. Beyond it the two H functions agree. Every D(Q) therefore agrees although the laws and uncompressed profiles differ. These are analytic measures, not asserted physical Collatz laws.

**Sharp envelope at fixed e.** For the same abstract class,

    (Q−1/a)(1−e)/(Q−1) ≤ D(Q) ≤ (Q−1/e)(1−e)/(Q−1).

The bottom follows from (1) and is attained by the mixture of a and 1 of mean e: its constant H on the interior is a(1−e)/(1−a) ≥ 2(1−e). The top follows by convexity of the absolute deviation under mixtures and the point-mass formula g(u)=(Q+1−Qu−1/u)/(Q−1), strictly concave, with equality for a point mass at e. More precisely the upper gap is at least E[(U−e)²/U]/[e²(Q−1)] by exact subtraction of the tangent line. This gives a variance diagnostic without promoting a mean criterion to pointwise descent.
