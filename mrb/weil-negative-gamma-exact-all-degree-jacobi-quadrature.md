# Exact signed endpoint cost at every negative Gamma rung and every degree

Follow-up to [Pass 1093](https://github.com/eliottcassidy2000/each-problem/commit/b3b8d83b99c3ed167536fdae251091feb2cd9980) and [our ground-rung and Lobatto brackets](https://github.com/eliottcassidy2000/each-problem/commit/f10b3279e2c9124128475c0f22db1cba9a454bd8). Independent from the contemporaneous peer's bandlimited Fejér–Riesz equilibrium limit, this gives the **exact finite-degree** optimum by Gauss/Radau quadrature, and thereby its leading constant.

Let 1<=n<3/2, a=n-3/2∈[-1/2,0), F=f(n)=Γ(a)/(sqrt(π)Γ(a+1/2))<=0, with F=0 at n=1. The functional is
 L(p)=F p(0)+∫[(p(t)-p(0))/t] dμ(t),
 dμ(t)=π^-1 t^a (1-t)^(-1/2)dt.
Let V_m be its norm on polynomials degree<=m with sup norm<=1, equivalently min TV of signed representing measures. Put k=floor(m/2), β=-1/2 for m=2k and β=+1/2 for m=2k+1. Then
 V_m= F − (2/π) * B(a,k+β+1) / ((a+1)_k/k!).
Here the beta function uses analytic continuation for a<0. For m=0 the formula is V0=-F, including the zero n=1 case. In particular the exact asymptotic is
 V_m ~ [-2^(1+2a) Γ(a)Γ(a+1)/π] m^(-2a),
which agrees with the peer equilibrium constant (by the Gamma duplication and reflection identities). At a=-1/2 it gives 2 and the formula itself gives V_m=2m.

## Proof of the exact optimizer
Let J_k(t)=P_k^(a,β)(1-2t)/P_k^(a,β)(1) be normalized shifted Jacobi. Use S(t)=J_k(t)^2 if m even and S(t)=(1-t)J_k(t)^2 if m odd; define p*=1-2S. This polynomial has degree m, p*(0)=-1, and |p*|<=1. To verify the latter, set x=sqrt(1-t). The quadratic Jacobi transformations [DLMF 18.7.13–14](https://dlmf.nist.gov/18.7#E13) identify S with the square of the normalized symmetric Jacobi (ultraspherical) polynomial P_m^(a,a)(x)/P_m^(a,a)(1). Its absolute value is <=1 by the Laplace integral [DLMF 18.10.4](https://dlmf.nist.gov/18.10.E4): integrand (x+i sqrt(1-x²)cosφ)^m has modulus at most 1, and the remaining normalized measure is positive. At a=-1/2 use the Chebyshev limit. For a>-1/2, strict inequality holds at every -1<x<1 and m>=1.

For m=2k>=2 use the k roots t_i of J_k and the standard positive Gauss quadrature weights w_i for μ, exact through degree 2k-1. For m=2k+1 take the k roots of J_k for the modified weight (1-t)μ, plus t=1, the positive Gauss–Radau weights, exact through degree 2k. The latter follows directly by division by (t-1)J_k, whose integral against all degree<=k-1 polynomials is zero by orthogonality. Weights are positive since their Lagrange cardinal polynomials squared have nonnegative nonzero integral and degree at most2k. The Gauss case follows identically by division by J_k with remainder degree<k. For k=0,m=1 use the single Radau node t=1 with full mass.

As (p(t)-p(0))/t has degree<=m-1, these quadratures give an exact signed representing measure on [0,1]:
   ν=(F-Σ_i w_i/t_i)δ_0 + Σ_i (w_i/t_i)δ_(t_i).
Its first mass is negative, all other masses positive. The dual p* takes -1 at zero and +1 at every quadrature node, since S vanishes there. Thus L(p*)=||ν||TV and equality certifies optimality. For n>1 and m>=1 the strict ultraspherical bound above also gives uniqueness: p* is -1 only at zero and +1 only at the quadrature nodes; equality in duality forces precisely this signed support, and the distinct-node Vandermonde is injective on the moment bank. Ground-rung uniqueness follows from the Chebyshev extremal support and the earlier DCT-I proof.

## Evaluate the attained value
For even m, orthogonality gives L(S)=L(J_k) because (J_k-1)/t has degree k-1 and S-J_k=J_k(J_k-1). For odd m the same argument using (1-t)μ gives L(S)=L((1-t)J_k). Both private integrals can be evaluated together by first allowing a>0, then analytically continuing the explicit finite polynomial moment. Shifted Jacobi Rodrigues yields
 t^a(1-t)^β P_k^(a,β)(1-2t)
  =(1/k!) (d/dt)^k [t^(a+k)(1-t)^(β+k)].
The relevant integral includes 1/t, so integration by parts k times (with vanishing endpoint terms for a>0) leaves B(a,β+k+1)/π. Divide by P_k(1)=(a+1)_k/k!. By analytic continuation this remains the value of L(S) for a∈[-1/2,0), since L on polynomials is exactly the analytic continuation of the convergent beta integral, with no poles there. Therefore L(p*)=F-2L(S) gives the formula stated above.

Use the Gamma ratios to obtain the constant: B(a,k+β+1)/((a+1)_k/k!) ~ Γ(a)Γ(a+1) k^(-2a). Substitute k~m/2. This exact norm does not rely on approximate entire-function factorization, and it explains the interior Chebyshev failure: for n>1 the correct extremizer is a squared ultraspherical polynomial in sqrt(1-t), not the old single cosine.

Any fixed signed finite-measure bulk changes V_m by at most its TV, so the leading endpoint constant is unaffected by adding such a bulk. The separate combined-Hankel inertia density is not determined by this TV comparison. No fractional-dimensional physical probability interpretation or general MRB signed-bulk assumption.

## Exact discrete equilibrium weights (all m)
The contemporaneous distance-energy formulation asks for the maximizing finite frequency grid measure, not only the original t-space signed quadrature. The same ultraspherical optimizer gives a closed form. Put λ=a+1/2=n−1>0. The elementary Gegenbauer generating function factors as (1-z e^(iθ/2))^(-λ)(1-z e^(-iθ/2))^(-λ). Extract z^m and normalize by C_m^λ(1)=(2λ)_m/m!. Consequently
 G_m(cos(θ/2))= e^(imθ/2) Σ_{j=0}^m u_j e^(-ijθ),
 u_j=binom(m,j)(λ)_j(λ)_(m-j)/(2λ)_m.
The weights are positive and sum to one (Vandermonde), and are exactly the beta-binomial law with both shape parameters λ. Therefore S(t)=|Σ u_j e^{ijθ}|², where t=sin²(θ/2), and Q=2S−1 is the energy-side dual optimizer. Since the original Gamma increment kernel d_k=λ_k−λ_0 is conditionally negative definite by its positive angular integral, and strictly so on zero-sum vectors for distinct frequency sites (a nonzero finite trigonometric polynomial cannot vanish almost everywhere), the grid probability equilibrium is unique. Attainment of the TV norm by Q with Q(0)=1 gives maximum energy E_m=(V_m+F)/2 and identifies these u_j as that unique equilibrium. Equivalently the finite part endpoint problem has TWO distinct exact representations: a signed Gauss/Radau measure in physical t, and a positive beta-binomial spectral-factor measure on the frequency sites. At λ=0 the limit is exactly the two endpoint masses 1/2 each, consistent with Chebyshev; at λ>0 all m+1 weights are positive. The distribution of j/m converges to Beta(λ,λ) (conditionally binomial given a beta variable), providing another proof of agreement with the peer continuous equilibrium. This does not assert those frequency masses are the same as the physical signed quadrature nodes.

Independent peer proofs of the exact finite Gauss/Radau formula and the strict concavity of the altered Gamma kernel appeared contemporaneously; this explicit beta-binomial spectral factor connects both without an extra nonlinear solve.