# S141 transfer: exact real-depth interpolation and base-q pseudo-doubling
Source https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879 .
The log identity log(x²)=2log x is exact; it does not imply the archive's piecewise-linear k-nacci "dimension" D(x²)≈2D(x). In fact x²≥2 for every k-nacci root rho_k≥phi, so the proposed finite-depth square always leaves its domain. The correct coordinate is a normalized distance to the limiting base.

For real q≥2, define for 1<x<q
D_q(x)=log((q−1)/(q−x))/log x.
This is a strictly increasing bijection onto (1/(q−1),∞). The endpoint limits follow by L'Hôpital at1 and divergence at q. Its derivative numerator after multiplication by x(q−x)(log x)^2 is
x log x +(q−x) log((q−x)/(q−1)).
This vanishes at x=1 and has derivative log(x(q−1)/(q−x))>0 for x>1. Thus the inverse rho_{p,q} exists uniquely for every real p>1/(q−1).

The exact recurrence equation is
rho_{p,q}^p(q−rho_{p,q})=q−1.
For integer p≥2 this is the nontrivial positive root of x^p=(q−1)(x^(p−1)+…+1) (multiply by x−1), with q=2 the ordinary k-nacci ladder. For integer alphabet q, this precisely counts q-symbol strings avoiding p successive copies of a distinguished symbol: decompose into blocks of j−1 distinguished copies followed by one of q−1 other symbols, j=1,...,p. The entropy per symbol is log_q rho_{p,q}, so the exact coordinate describes a literal constrained-language capacity.

Put η_{p,q}=(q−rho_{p,q})/(q−1)=rho_{p,q}^(−p). Then as p→∞,
η_{p,q}=q^(−p)+(p(q−1)/q)q^(−2p)+O_q(p²q^(−3p)).
Proof: η=z(1−(q−1)η/q)^(-p) with z=q^−p. As rho_{p,q} increases to q, η decreases. For p large η=O(q^−p) by evaluating the right-side inverse equation at 2q^−p and monotonicity on the small branch; binomial expansion with pη→0 then gives the two displayed terms with the uniform fixed-q remainder. Thus doubling depth is not x↦x²; its exact expression is F_2(x)=rho_(2D_q(x),q), and one obtains a complete semigroup F_a∘F_b=F_(ab) wherever the intervening depths stay in domain. The normalized gap satisfies
η_(2p,q)<η_(p,q)²
because rho_(2p,q)>rho_(p,q). Moreover η_(2p,q)/η_(p,q)²=1−2p(q−1)q^(−p−1)+O_q(p²q^(−2p)).
Hence squaring the normalized gap is a quantitatively accurate *asymptotic* multiplicative doubling with known sign, not a statement that a real coordinate squares to twice a dimension. Likewise increasing p by one asymptotically divides the gap by q. This gives a unified genuine binary, ternary and quinary construction, with no claim of an intrinsic geometric dimension or theorem about tournament H.

The earlier inverse-series proof for q=2 is https://github.com/eliottcassidy2000/each-problem/commit/f3ec243ddaca7bac8d53e5a6a285b014dd189283 ; the distinct interior-root cubic clock is https://github.com/eliottcassidy2000/each-problem/commit/04a411a1591789cf6cc692e48ac254f42c17f3b1 .
Archive lenses: https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3 (Lucas resonance), https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac (separate base returns), https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 (fractional-base fibers). The peer's https://github.com/eliottcassidy2000/each-problem/commit/255ea5577b0a458a515a8841eb78b0c1e74c86b2 provides a more general visible/hidden route-capacity framework.
