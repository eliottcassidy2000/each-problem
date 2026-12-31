# Transfer 581: S107b, logarithmic Hamilton variance ALSO decays

Source https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302 (actual script and output diff read). Its small-n log-variance grows from 0.226 at n=3 to 0.644 at n=5 then slips at n=6; the extrapolation of growing Var(log H) is false. The source's claimed exact E2/Var=(n−2)/n is also contradicted by its own table, and an extreme maximum cannot disprove bulk CLT. We prove the actual asymptotics, with rare lower-tail control rather than an unjustified logarithm Taylor expansion.

Uniform labeled tournament, Y=H/EH, U=Y−1. From the corrected even-forest coefficient law (transfer 579 ab0432596ce9c731bcc373a32e7756f74bbf3a9a),
Var(U)=sum_{k>=1} e_k, e_k=[z^k]((1+z)/(1−z))^(n−2k)/(n)_(2k).
e_1=2(n−2)/(n(n−1))=2/n+O(n^−2). We first establish a uniform fixed-order tail estimate: for every fixed K≥1, sum_{k>=K}e_k=O_K(n^−K). For k<=n/4 use the nonnegative coefficient bound at z=k/(2n)≤1/8; log((1+z)/(1−z))≤3z. Thus numerator≤(2n/k)^k exp(3k/2) and denominator≥(n/2)^(2k), giving e_k≤(8 exp(3/2)/(kn))^k. For k>n/4 use z=1/2, numerator≤2^k 3^(n−2k)≤6^n and denominator≥(n/2)^floor(n/2), hence superpolynomially small. Summing proves the tail estimate and Var(U)=2/n+O(n^−2).

Write U=L+R where L consists of even Walsh levels 2 through 2K−2, R the rest. For any fixed q≥2, the classical Bonami hypercontractive inequality on the uniform sign cube gives ||L||_q≤(q−1)^(K−1)||L||_2=O_(K,q)(n^−1/2), whereas E R²=O_K(n^−K). Markov at threshold 1/4 for each term gives, for every fixed M, Pr(|U|>1/2)=O_M(n^−M) by choosing K,q sufficiently large. This is an unconditional superpolynomial fixed-deviation bound in the uniform tournament model. It does NOT give a sharp exponential large-deviation law nor control the deterministic maximum.

Now log Y is well-defined since H≥1. Also H≤n!, so |log Y|≤O(n log n) on every board. For bad event B={|U|>1/2}, the previous probability bound therefore gives E[(log Y)^2;B]=o(n^−m) for any fixed m (take M sufficiently large). The same holds for E[U²;B]: use U²≤2L²+2R², bound E[L²;B] by (E L^4)^1/2 Pr(B)^1/2, and choose K large to control E R². Note that this last step is essential, because the elementary upper bound Y≤2^(n−1) is exponential.

On G=B^c, |log(1+U)−U|≤C U² and |log(1+U)−U+U²/2|≤C|U|³. For s=3,4 one has E[|U|^s;G]=O(n^−s/2): split on |L|≤1 and its complement. On |L|≤1, |R|≤3/2 on G, so |U|^s≤2^(s−1)(|L|^s+C_s R²), and use the fixed K≥3 estimates. On |L|>1 the integrand is bounded, and high moments of L give arbitrarily small probability. Thus
E[(log Y−U)²]=O(n^−2),
E log Y=−(1/2) E U²+O(n^−3/2)=−1/n+O(n^−3/2),
Var(log H)=Var(log Y)=2/n+O(n^−3/2).
The variance follows from the L² comparison and Cauchy–Schwarz. The already established bulk CLT for sqrt(n/2)U (9f0a68ce37f30c084df1978ad75c44dbb35dec38) transfers by Slutsky to sqrt(n/2)(log H−log EH), and to centering at E log H. This answers the source's missing quantity; it is a uniform, not regular-class or extremal statement.

Further correction: E2/Var→1 is valid, but the first leakage is 1/n rather than 2/n, since degree 4 is 2/n²+O(n^−3) and higher levels O(n^−3). The maximum/mean does not diagnose Gaussian bulk shape; extrema and fluctuations have different scales, and the archived unrestricted e assertion has been superseded. The source's entropy-rate intuition does not follow from concentration alone. No deterministic high-degree bound, Chan–Pak, or Collatz conclusion follows.

Archive lenses: degree-sensitive moment detection 0c76311af1051674bd37327f0042f53b247db033; tail shape completion c7c3b7a98a64a50256411364fa45c077b61baf0a; reverse-Markov max-gap read 0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0.
