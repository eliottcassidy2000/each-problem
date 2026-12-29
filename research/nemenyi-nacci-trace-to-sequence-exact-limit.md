# Nacci trace-to-sequence ratio

Source [S74](https://github.com/eliottcassidy2000/math/commit/a5f2fd9604248f88187fa86829440e045ef15e19) explicitly asks for the limit Tr(M₃^n)/T(n+2) observed near 1.617. This admits a closed expression for all k.

Let D_k(z)=1−z−...−z^k, A_n=[z^n]1/D_k(z). For k=3 and T_0=T_1=0,T_2=1, A_n=T(n+2). Let r∈(0,1) be the unique positive zero of D_k, τ=1/r. There are no other zeros of modulus≤r, because for any such z with Σz^j=1 all terms must attain triangle equality, forcing z=r. The zero at r is simple as D'_k(r)<0. Partial fractions (or subtracting the principal simple pole and taking a radius between r and the next modulus) give A_n~[-1/(rD'_k(r))]r^(−n). The companion trace p_n~τ^n. Hence
lim p_n/A_n=−rD'_k(r)=Σ_{j=1}^k j r^j = 2−(k−1)(2r−1)/(1−r),
using (1−z)D_k(z)=1−2z+z^{k+1}.

For k=3 the limit is approximately 1.617024..., extremely close to but not equal to φ. The exact expression is a nonconstant rational Möbius transform of r, so it generates the same cubic field Q(r); φ has degree2 and cannot belong to it. For k→∞, r↓1/2; write δ=2r−1=r^{k+1}. First δ≤r₂^{k+1} implies kδ=o(1), then δ=2^(−k−1)(1+δ)^{k+1}=2^(−k−1)(1+O(k2^(−k))). Thus the limit is
2−(k−1)2^(−k)(1+O(k2^(−k))).
This separates the fixed-k trace growth from the k→∞ information carrier. Together with prior exact initial trace formulas, it resolves the archived limit without extrapolation from a decimal or a conjectural golden identity.
