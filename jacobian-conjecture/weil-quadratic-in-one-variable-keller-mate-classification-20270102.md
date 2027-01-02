# Complete quadratic-in-one-variable Keller component classification
2027-01-02. Characteristic zero over C. This is a self-contained proof for the following restricted carrier, extending the earlier separated-polynomial charts. It is not a proof of the general planar Jacobian conjecture, nor a claim of novelty in the literature.

**Theorem.** Suppose F=A(x)y^2+B(x)y+C(x), A nonzero, and some polynomial G satisfies Jac(F,G)=1. Then A is a nonzero constant, and C-B^2/(4A) is a linear polynomial of x with nonzero slope. Conversely these conditions supply a polynomial mate and the map with any polynomial mate is invertible.

Proof (leading coefficient, differential, and actual pole).

1. Write G=g_m(x)y^m+lower terms. If m=0 the bracket -F_y G_x cannot equal 1. At highest y-degree m+1 the bracket coefficient is m A' g_m-2 A g_m'=0, hence g_m^2=c A^m with nonzero c. If m is even, subtract a constant multiple of F^(m/2) from G to kill its leading coefficient, leaving the bracket unchanged. Repeat finitely. A y-independent endpoint would be impossible, so reach an odd m. Then the multiplicity of every root of A is even; over C write A=a(x)^2, with nonzero polynomial a.

2. Work over C(x) and make the affine rational coordinate z=a y+B/(2a), psi=C-B^2/(4a^2). Then F=z^2+psi. Every polynomial G in x,y becomes a polynomial in z over C(x). Decompose uniquely into even and odd parts
   G=P(x,t)+z Q(x,t), t=F=z^2+psi,
with P,Q polynomials in t over C(x). Here Jac_(x,y)(F,G)=a Jac_(x,z)(F,G). Taking the derivative along a fixed fiber t yields
   dG/dx|_t=-1/(2a z).
Using z'=-psi'/(2z), comparison of even and odd powers gives
   P_x=0,
   2(t-psi) Q_x-psi' Q=-1/a.
One can also derive this directly by taking Jac in x,z and replacing z^2 by t-psi; no geometric smoothness or differential exactness theorem is needed. Thus P is a polynomial in t with constant coefficients.

3. Q is nonzero. Write Q=sum_{j=0}^r h_j(x)t^j, h_r nonzero. The t^(r+1) coefficient gives h_r'=0; therefore h_r is constant. The other positive-degree coefficients give
   h'_(j-1)=psi h'_j + (psi'/2) h_j.
If psi were constant this would force every h_j constant and the last equation 0=-1/a, impossible. For nonconstant psi, inductively h_j is a polynomial in psi of degree exactly r-j, with nonzero leading coefficient: if h_j=p(psi), its successor downward is an antiderivative in psi of u p'(u)+p(u)/2, plus a constant in C. This gives the factor (d+1/2)/(d+1) on the leading coefficient when p has degree d. In particular h_0=p_0(psi) with deg p_0=r and nonzero leading coefficient. The t^0 equation yields
   a psi' [2 psi p_0'(psi)+p_0(psi)]=1.                 (*)

4. The rational chart cannot hide poles. If psi has a finite pole at alpha, then B/(2a) has a pole there (since C polynomial), of order s>=1, and psi has pole order 2s. On y=0 the quantity t=C(x) is polynomial, while z=B/(2a) has pole order s. Q(x,C(x)) has pole order 2sr if r>0, coming uniquely from h_0(x): every other h_j has degree r-j in psi and is multiplied by a finite power of C(x). For r=0 Q is a nonzero constant. Therefore z Q(x,C(x)) has pole order s(2r+1)>0. But it equals G(x,0)-P(C(x)), a polynomial, contradiction. Hence psi has no finite poles, i.e. is polynomial (and B/(2a) is also polynomial). Equation (*) is now a polynomial product equal to 1. All factors are nonzero constants, so a is constant, psi is linear with nonzero slope and r=0 since psi nonconstant. This proves necessity even when A,B,C vary independently, without relying on a choice of line with F linear restriction.

5. Sufficiency: write psi=c x+d with c nonzero and a constant nonzero. Then G_0=z/(a c) gives Jac=1, and F and G_0 recover x=(F-(a c G_0)^2-d)/c and y=(a c G_0-B(x)/(2a))/a. Any other mate differs from G_0 by a polynomial of F: in coordinates (F,G_0) the bracket condition is partial derivative in G_0 =1. The preceding subtractions of powers of F likewise do not change invertibility.

Check example with A=1, B=2x^3, C=x^6+x: F=(y+x^3)^2+x, G=y+x^3, bracket=1, inverse x=F-G^2, y=G-x^3. Obstruction example with A=x^4, B=x, C=x: the rational completed square contains psi=x-1/(4x^2), and any candidate odd component from step 3 would force a literal pole on y=0. No appeal to merely counting projective infinity directions.

This proof keeps the coefficients along the rational completion of the square, their actual poles on a physical affine line, and the exact degree-lowering triangular recurrence. It addresses the question of independently varying coefficients for quadratic Y-degree; cubic and arbitrary Y-degree do not follow. The source of the related separated-carrier approach is the repo's heraclitus-keller-complete-separated-toric-mate-classification (math b502824f760126835aa447752ffeac91cdb79dcc).
