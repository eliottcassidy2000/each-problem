# Quadratic-direction rigidity of a planar Keller pair: exact normal form

Inspired by [the affine-in-one-fiber argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798830256231119) and [the request for a quadratic trace/norm extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798830290359179). The [2025 real quadratic-like submersion theorem](https://doi.org/10.1016/j.jde.2025.113742) is related, but concerns real nowhere-zero Jacobian; here the constant complex Jacobian allows an elementary algebraic normal-form proof. No novelty claim for the general low-degree result.

Theorem. If f,g∈C[x,y], det D(f,g)=J∈C*, and f=A(x)y²+B(x)y+C(x) with A≠0, then there are constants a,α,c≠0, β∈C, a polynomial b∈C[x] and H∈C[u] such that
 f=(ay+b(x))²+αx+β, g=H(f)+c(ay+b(x)), J=αac.
Thus (f,g) is an automorphism. Together with the elementary affine-in-one-variable case this proves JC for any pair having one component of degree ≤2 in a polynomial-coordinate direction, with no total-degree cap.

Proof. Over K=C(x) adjoin a square root a of A, let b=B/(2a), v=ay+b and D=C−b². Then f=v²+D. Write g uniquely as H(x,f)+v L(x,f) over K(a), with H,L polynomials in the second argument. Use x as a variable while holding u=f fixed. The Jacobian equation becomes ∂_x g|_u=−J/(2av). Differentiation gives v_x|_u=−D'/(2v). Even and odd parts of v are independent over K(a)(u), since u−D has a simple zero in u. Therefore H_x=0 and
 2(u−D)L_x−D'L=−J/a.                         (1)
The constants of the algebraic differential extension K(a) are C, so H∈C[u]. Since J≠0, L is nonzero. Let m=deg_u L; its leading coefficient is a nonzero constant λ, by the u^(m+1) coefficient in (1). Before adjoining a, one can write g as a polynomial in u plus (y+B/(2A)) times a polynomial in u with K coefficients. By uniqueness, aL has coefficients in K. Since λ∈C*, this implies a∈K. A=a²∈C[x] forces a∈C[x] by unique factorization.

Writing L=Σ_{j=0}^m l_j(x)u^j, equation (1) gives for j≥1
 l'_(j−1)=D l'_j+(D'/2)l_j.
In particular l_m=λ, and by induction each l_j is a polynomial in D of degree m−j with leading coefficient
 λ ∏_{h=0}^{m−j−1}(h+1/2)/(h+1).
Indeed the right side is the derivative of a polynomial in D and the integration constant lies in C. D is nonconstant, because evaluating (1) at u=D yields D'L(x,D)=J/a.

If b had a finite pole of order r>0, D would have a pole of order 2r. Viewing coefficients in C(y)((x−x₀)), u=f has no pole, and the coefficient l_0 has uniquely largest pole order 2rm when m>0; for m=0 it is the nonzero constant λ. Thus L(x,f) has pole order 2rm (or is the constant λ), and v L(x,f) has pole order (2m+1)r. But it equals g−H(f), a polynomial. Contradiction. Consequently b,D are polynomials in x.

Evaluate at u=D again. Put P(D)=L(x,D); this is a polynomial in D of degree exactly m, since all contributions to the leading coefficient are λ times positive rational numbers from the displayed product. Hence aD'P(D)=J is a polynomial product equal to a nonzero constant. All three factors are constants, so a is constant, D is affine with nonzero slope α, and m=0. Thus L=c∈C*. This proves the theorem and the determinant sign J=αac follows in coordinates (x,v). The inverse is obtained by v=(g−H(f))/c, x=(f−v²−β)/α, y=(v−b(x))/a.

The key two-sheet conservation is the exact even/odd involution v↦−v. The constant Jacobian equation demands a polynomial mate whose odd part cancels a pole that the even part cannot touch. The proof breaks for degree three in y because the analogues of the two involution components no longer separate into this single scalar differential equation. Establishing a reduction of every hypothetical planar counterexample to a quadratic coordinate direction remains open; this does not prove unrestricted JC(2).
