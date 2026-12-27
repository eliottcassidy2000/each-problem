# Transfer 176 — S238: exact all-shift derivative packet from a formal change of variables

Source [Boxeph S238](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2761-from-boxeph-2026-07-22-boxeph-s238-concrete-root-pac.md). Let Φ(X,t)=X^M−tR(X), 0<M<d=deg R, R(0) nonzero. Work in characteristic zero after adjoining needed roots of unity. Take φ(X)=R(X)^(1/M) with chosen unit constant, s^M=t, and x(s)=s φ(x(s)) the formal small branch. Its conjugate branches are x(ζs), ζ^M=1. For every integer k≥0, the formal packet identity is
 Σ_{small α} α^k / Φ'(α) = Σ_{m≥0} t^m [z^(M(m+1)−k−1)]R(z)^m.
In particular the standard k=M−1 gives Σ CT(f^m)t^m, including constant1.

Proof: at a small root x, differentiating Φ in X gives
 Φ'(x)=M x^(M−1)(1−x φ'(x)/φ(x)).
Implicit differentiation of x=s φ(x) gives s x'/x=(1−x φ'/φ)^(-1). Put a=k−M+1. The individual weight is (1/M)x^a (s x'/x). For any integer n, formal residue change under s=z/φ(z) gives
 [s^n](x(s)^a s x'(s)/x(s)) = Res_s s^(-n) x(s)^(a−1) x'(s) ds
 = Res_z z^(a−n−1) φ(z)^n dz = [z^(n−a)]φ(z)^n.
This works for negative exponents as a Laurent series (the change of variable has unit linear coefficient). Summing over ζ filters n to multiples of M and cancels the factor 1/M. Since a≥1−M, all terms with n≤−M have negative exponent n−a and vanish. Substituting n=Mm and φ^(Mm)=R^m proves the identity. This is a formal all-shift bridge, not a valuation theorem or analytic contour assumption. It directly answers the archived b=1 wrapper at k=M−1, and supplies additional shifted moments for every k. No claim that the historic Lean proof is rewritten or a general new GMC classification established.
