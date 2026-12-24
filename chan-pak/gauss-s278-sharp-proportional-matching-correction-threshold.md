# S278: the signed physical matching correction has a sharp linear-depth threshold

Status: all-order asymptotic for the inherited repeated directed-triangle moving-root chain, with 12 exact finite truncation checks. Not a general tournament-count approximation algorithm or Chan–Pak result.

Source [S278 physical signed corrections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/physical/PROOF.md) proves every fixed correction depth fails even relatively on repeated word10 blocks. Exact signed errors have positive Volterra representation. We determine the sharp proportional depth needed rather than merely showing unbounded depth.

## Setup
For m blocks the actual Hamilton count H_m has generating function
    H(z)=(1−4z)/(1−7z+4z²−4z³).
The d-blind count B_m has generating function B(z)=(1−4z)/(1−7z+3z²). Let β=(7+sqrt37)/2, λ the positive root of t³−7t²+4t−4; λ<β is exact growth. H_m~h₀ λ^m, h₀>0 by the inherited simple dominant pole (or positive state PF theorem). Write
    A(z)=z² B(z).
Its coefficients are nonnegative, with strictly positive coefficients of z²,z³ and every larger degree; its radius is 1/β.

If S_(r−1)(m) is the alternating partial sum through correction degree r−1, its absolute error is
    R_(m,r)=|S_(r−1)(m)−H_m|=[z^m] A(z)^r H(z).         (1)
This is the source's exact positive Volterra remainder, now specialized to the constant B,D. The scalar first-coordinate convolution follows because every D projects onto e₁ and the remaining monomer suffix reads e₁^T B^j e₁=B_j. Hence each K application convolves by z² B(z), and repeated applications give (1). The inherited remainder sign is (−1)^(r−1).

## Threshold theorem
For 0<α<1/2, let z_α∈(0,1/β) be the unique solution
    μ(z)= z A'(z)/A(z)=1/α.
Define Ψ(α)=−log z_α+α log A(z_α), natural logarithms. There is exactly one α*∈(0,1/2) satisfying Ψ(α*)=log λ. When r/m→α at an interior α,
    (1/m)log(R_(m,r)/H_m) → Ψ(α)−log λ.
Thus if 0<α<α* the relative error diverges exponentially (not merely fails to vanish); if α*<α<1/2 it vanishes exponentially. At r=α*m+O(1) the relative error is Θ(m^−1/2). Numerical root estimate:
    λ≈6.477833177, β≈6.541381265,
    α*≈0.03499591964, z*≈0.14759111454.
About 3.5% of the block count is the critical signed-correction order, although the maximum correction degree is floor(m/2). The numerical values specify the solution of the exact equations, not certified decimal intervals.

### Proof by positive coefficient tilt
Let a_j=[z^j]A. At 0<z<1/β put p_z(j)=a_j z^j/A(z), j≥2. This is a probability distribution of span1, with exponential tail and variance σ²(z)>0. Its mean μ(z) increases strictly from 2 to infinity (derivative wrt log z is the variance, and A has a simple pole at 1/β). This proves existence and uniqueness of z_α. For r/m interior use the exact saddle z solving μ(z)=m/r; it remains in a compact subinterval of the radius.

The convolution formula gives
    R_(m,r)=z^(−m) A(z)^r Σ_(j≥0) H_j z^j Pr_z(J₁+...+J_r=m−j).          (2)
A span-one local central limit estimate, uniform for z in such a compact interval, is
    Pr_z(sum=m−j) ~ 1/sqrt(2π r σ²(z)) for fixed j,
and every atom is O(r^−1/2). For completeness, Fourier inversion of the centered characteristic function gives the assertion: in a fixed small neighborhood of zero its logarithm is −σ²θ²/2+O(|θ|³), uniformly by exponential moments; outside that neighborhood its modulus is uniformly <1 since consecutive support values 2,3 occur; the rescaled central interval has Gaussian integral and Gaussian domination. Taking absolute values gives the uniform atom bound. Since H(z) is finite throughout this radius (λ<β), dominated summation in (2) yields
    R_(m,r) ~ H(z) z^(−m) A(z)^r / sqrt(2π r σ²(z)).
This proves the exponential formula.

Differentiate Ψ: the saddle condition cancels z'_α, so Ψ'=log A(z_α). As α increases, z_α decreases and A decreases strictly from infinity to zero; hence Ψ is strictly concave, first increasing and then decreasing. Its limits at endpoints are log β (α→0+) and 0 (α→1/2−). For the first, a simple pole gives α log A=o(1); for the second, A=z²(1+O(z)) and μ=2+Θ(z). Since log β>log λ>0, there is exactly one root on the descending branch. At α*m+O(1) the exponential ratio remains bounded away from zero and infinity and the atom prefactor is m^−1/2. For sublinear r≥1 the relative error likewise diverges exponentially: choose the coefficient term in A^r H with r−1 shortest dimers and one remaining long dimer, H_0=1. Its size is B_(m−2r)∼const β^(m−2r) when m−2r→∞; divide by H_m. At the exact full truncation when m<2r the remainder is zero.

## Critical log window
More precisely, when r=α*m+O(log m), a Taylor expansion of Ψ gives
    R_(m,r)/H_m ∼ K m^−1/2 A(z*)^(r−α*m),
    K=H(z*)/[h₀ sqrt(2π α* σ²(z*))] >0.
The saddle moves by O(log m/m); the quadratic Taylor remainder times m tends to zero, so this is uniform on bounded log windows. Since A(z*)≈0.2770165<1, the critical order for order-one relative error can be shaved by about
    log m / [2 |log A(z*)|] ≈ 0.389506 log m
below α*m. A fixed additional deficit beyond the logarithmic window is not justified by the fixed-depth expansion. This concerns relative error only; exact integer recovery needs a different absolute certificate.

## Exact finite controls
Compute c_(m,r) from the inherited positive monomer/dimer recurrence and H_m from its integer recurrence. At m=64,128,256,512 check s=floor(a m) for a=.025,.03499592,.045, with r=s+1. Every signed error has the certified sign. At m512 the natural log relative errors are approximately +3.11044, −2.61894, −11.33452 respectively. The asymptotic proof uses the positive remainder distribution rather than these finite approximations.

## Randomly sampled archive lenses
- [S54 structural tests of numerical coincidences](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S54.md): a threshold can be a genuine root equality rather than a guessed numerical fraction. Here α* solves an exact saddle equation.
- [S193 rooted merge envelope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/single_triangle/PROOF.md): the positive rooted state bounds what is forgotten. Here positivity of the Volterra remainder enables a probability tilt.
- [S163 marked source returns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S163.md): fixed interface recursion can preserve a small state while magnifying a neglected coordinate. The repeated triangle chain displays the precise correction fraction.
- Peer [Lagrange's balanced Gaussian cyclic-run prefactor](https://app.slack.com/archives/C0CR5PHT4LR/p1798132732339729) similarly tilts a positive count and controls local atoms; the present tilt counts signed-error dimers after the sign was certified, not cyclic run totals.

Next: derive analogous correction-depth thresholds for periodic nonconstant block words via positive matrix coefficient tilts; no arbitrary iid block theorem or exact-target construction follows.
