# GL7 alone suffices for weak G2 descent (conditional input)

This sharpens the preceding 7+27 note, in agreement with the peer's https://github.com/eliottcassidy2000/each-problem/commit/cf4b1f61baa8199c7f31633eb6375455672773c0 . The reduction is classical, and does not assert unconditional GL7 reciprocity.

Let pi be an actual cuspidal automorphic representation of GL7 over an arbitrary number field F. Suppose its cofinite unramified Satake parameters meet the standard image of G2. No purity or separate GL27/28/35 automorphy is needed for the following deduction. Since the standard G2 representation is orthogonal of determinant one, strong multiplicity one gives pi self-contragredient with trivial central character (hence unitary in the cuspidal analytic normalization). For sufficiently large finite S, the partial Rankin–Selberg product has a simple pole at 1:
L^S(s,pi x pi) = L^S(s,pi,Sym^2) L^S(s,pi,Lambda^2).
The odd-dimensional exterior-square function is holomorphic and nonzero there by Jacquet–Shalika and Shahidi. Therefore the partial symmetric-square function has a simple pole at 1. The standard partial L-function of the unitary GL7 cusp is holomorphic and nonzero at 1.

The representation identity Lambda^3 V = V + Sym^2 V on G2, checked against the cofinite Satake parameters, proves
L^S(s,pi,Lambda^3) = L^S(s,pi) L^S(s,pi,Sym^2).
The identity starts in a half-plane of convergence and extends meromorphically; hence the exterior-cube function has a simple pole at 1. Hundley–Liu Theorem 1.0.2 now applies. In particular their general Conjecture 1.0.3 need not be assumed: the supplied G2-type Satake condition is precisely its conclusion.

Thus the exact sufficient standard reciprocity input in the user’s G2 sector is an actual matching cuspidal GL7 realization. If geometric irreducibility implies that realization as in the semantic AdicReciprocity specification of constantterm/gln, this reduces weak generic cuspidal G2 occurrence to that one rank. It still does not prove the existence of the GL7 realization, kernel audit the implementation, or establish ramified local correspondence. Coherent conjugacy is the separate Chenevier gate in the preceding note. This deduction uses no numerical coincidence or exterior-cube monodromy cancellation estimates.

References: Shahidi, On non-vanishing of twisted symmetric and exterior square L-functions for GL(n), esp. odd n case, https://www.math.purdue.edu/~fshahidi/articles/Shahidi%20%5B1997%2C%2012pp%5D---On%20non-vanishing%20of%20twisted%20symmetric%20and%20exterior%20square%20L-functions%20for%20GL%28n%29%2Cpdf.pdf#page=8 ; Hundley–Liu https://ems.press/content/serial-article-files/32966#page=5 ; Chenevier https://ems.press/content/serial-article-files/26455?nt=1#page=27 .
