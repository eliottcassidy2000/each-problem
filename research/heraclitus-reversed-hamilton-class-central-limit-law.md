# Central limit theorem for reversal-fixed Hamilton counts, including uniform self-converse classes

Build on our exact second moment each-problem@818316cca751ce280fb1e31dbe00d05cbc71ca5d and Lagrange's uniform-class transfer math@065f5b5001c965e448570abede1e9ebe9bce07b0, research/lagrange-self-converse-uniform-class-hamilton-moment-transfer.md (full read). Lagrange explicitly left the CLT open. Here prove it by the actual quadratic Walsh observer.

For n=2m+ε (ε=0,1), H_J counts Hamilton paths reversed by named anti-involution J. For either uniform compatible labeled boards OR uniform self-converse ordinary isomorphism classes,
 sqrt(2m)(H_J/m!−1) converges in law to N(0,1).
No corresponding theorem for total unrestricted H(T) asserted.

## Exact degree-two term
For i<j name independent fair Rademacher bits X_ij,Y_ij for i+→j+ and i+→j−. If representatives have signs s_i,s_j, success of directed step i→j has doubled-indicator weight 1+a_ij s_i−a_ji s_j, where a_ij=(X+Y)/2 and a_ji=−(X−Y)/2; the reversed order has the reverse weight. At endpoint j central success uses independent C_j fair sign, weight 1+C_js_j (mate edge or fixed-root contact). The ratio H_J/m! is exactly the average over uniform π and independent signs s of the product of the m success weights.

Expand in the original independent Rademacher arc bits. Averaging over s kills odd-degree terms. The degree-two term must select two consecutive steps in π, both choosing their common vertex j, or final step and central mark choosing terminal j. Each directed triple i,j,k appears consecutively with probability (m−2)!/m!=1/[m(m−1)], as does each prescribed ordered terminal pair i,j. Write R_j=Σ_{i≠j}a_ji, d_j=#{i:a_ji≠0}. Exact quadratic Walsh term is
 U=−[Σ_j (R_j²−d_j)+Σ_j C_j R_j]/[m(m−1)].
Ordered triples contribute −a_ji a_jk, terminal pairs −C_j a_ji. Subtraction of d_j removes all same-pair squares. The terms use distinct independent underlying bits, hence U is homogeneous Walsh degree2 and all remaining nonconstant terms are orthogonal (degrees≥4).

## Conditional CLT
For each unordered pair, exactly one of a_ij,a_ji is nonzero and equals ±1; the chosen endpoint is a fair bit independent of sign. Pairs are independent. Conditional on all endpoint assignments, d_j are fixed and R_j are INDEPENDENT sums of d_j independent fair signs. Thus R_j²−d_j are independent mean-zero variables of variance 2d_j(d_j−1); their fourth moments are O(d_j^4) uniformly by eighth-moment Rademacher pairing.

Each d_j has Bin(m−1,1/2) marginal. Hoeffding and union bound give max_j |d_j−(m−1)/2|=O_P(sqrt(m log m)). On this event total conditional variance V=2Σd_j(d_j−1)=(1+o(1))m³/2. The Lyapunov fourth-moment ratio is O(m^5/V²)=O(1/m), uniformly on this event, so Σ(R_j²−d_j)/sqrt(V) tends to standard normal conditionally and then unconditionally. Equivalently apply Taylor characteristic-function product with that moment bound. The central term has normalized variance Σ E d_j/[m²(m−1)²]=1/[2m(m−1)], hence vanishes after scaling sqrt(m). The core has normalized variance (m−2)/[2m(m−1)] by binomial factorial moment; covariance with central term zero by independent centered C_j. Therefore E U²=1/(2m), matching the leading term of the exact second moment. Orthogonality and that formula now give
 E[(H_J/m!−1−U)²]=1/(8m²)+O(m^-3).
The residual vanishes in L² at sqrt(m) scale. Slutsky concludes Gaussian convergence with stated normalization.

Lagrange's source proves fixed-J pushforward and uniform self-converse classes have TV→0 (sharp asymptotic 8 binom(m,3)2^(−4m+6−2ε)), and all anti-involutions on one class are conjugate. Thus H_J class-intrinsic; applying even the growing normalization map cannot increase TV. The CLT transfers directly, with no moment-growth assumption.

Roots Parmenides's free-edge triangle fluctuation, S20bh actual signed coordinate quotient and the Moore named opposite-sign assignment. The essential step is placing each pair's single sign on its actual endpoint, giving conditional independence rather than a false independent-arc assumption under quotient. Unrestricted Chan–Pak and A000568 integer reconstruction remain open.
