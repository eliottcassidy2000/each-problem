# Golden mean, Gaussian fluctuations and exact parity bias of the unique-cycle cut-arc count

Recovered archive session 5199 (Opus Nov4 S74), [cut-arc law and generating function](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/uniquely_hamiltonian_one_arc_cut_shelor_20261104.md). Use its proved bivariate generating function for the uniform ordinary isomorphism-class distribution of uniquely Hamiltonian tournaments, not the uniform labelled distribution.

Let m=n-4 and C_m(z)=sum_k T(n,k) z^k. The archived generating function is

    sum_m C_m(z)x^m = z^2[x+(1-x)z]/[1-(2+z)x+zx^2].

## Two-state physical count register
The exact polynomial identity

    C_m(z)= z^2 (1,0) [[1+z,1],[1,1]]^m (z,1)^T

follows by checking C_0=z^3, C_1=z^2+z^3+z^4 and the characteristic recurrence. Its z term marks the first-state loop; the second state records the complementary event. This is a positive combinatorial register, not an assertion that grammar words have independent marks.

For real z>0 the dominant eigenvalue is lambda(z)=(2+z+sqrt(z^2+4))/2, and the subordinate lambda_- has strictly smaller modulus. Equivalently

    C_m(z)=A(z) lambda(z)^m+B(z) lambda_-(z)^m,
    A(z)=z^2(1-z+z lambda(z))/sqrt(z^2+4).

Near z=1, A is positive and analytic; the other eigenvalue is uniformly separated in a complex neighborhood. At z=1 the dominant eigenvalue is phi^2 and C_m(1)=F_(2m+2) (Garey).

## Limit law
If K_n is the number of cut arcs under the uniform-class model, its mean and variance satisfy

    E K_n = ((5-sqrt(5))/10) m + O(1),
    Var K_n = (3 sqrt(5)/25) m + O(1).

Indeed log E exp(tK_n)=m log(lambda(exp t)/lambda(1))+log(A(exp t)/A(1))+O(rho^m), locally analytically with rho<1. Differentiating at zero gives the constants above: lambda'(1)=(1+1/sqrt5)/2, lambda''(1)=2/(5 sqrt5). Substituting t=iu/sqrt(m) and centering, the quadratic Taylor term converges to -sigma^2 u^2/2; all higher terms vanish. By the characteristic-function continuity theorem the centered scaled K_n is asymptotically normal. Thus the typical fraction of cut arcs tends to 0.27639320225, not a uniform fraction or an independence assumption. The fluctuation coefficient is 0.26832815730.

## Exact parity and residue mixing
At z=-1 the matrix becomes [[0,1],[1,1]], whose entries follow the Fibonacci recurrence. C_0(-1)=-1, C_1(-1)=1, C_2(-1)=0, and for m>=2:

    C_m(-1)=F_(m-2).
    Pr(K_n even)-Pr(K_n odd)=F_(m-2)/F_(2m+2).

This positive parity bias decays as phi^(-m-4). At any fixed modulus q>=2 the residue distribution tends exponentially to uniform. For any nontrivial qth root z, |1+z|<2, and the other entries have modulus 1. The positive irreducible comparison matrix at z=1 strictly dominates one entry, forcing spectral radius of the modulus matrix strictly below phi^2 by Perron-Frobenius. Hence each nontrivial Fourier coefficient C_m(z)/C_m(1) decays exponentially (allow any rate strictly between the spectral ratio and one, to absorb a possible Jordan factor). Fourier inversion gives the assertion. No rate uniform in q claimed.

## Controls
Computed C_m exactly through m=100 using its integer polynomial recurrence. Every total agrees with F_(2m+2), and every parity signature with F_(m-2) for m>=2. At m=100: mean 30.3337474160, variance 27.2283574828. The asymptotic slopes do not imply individual H or path homology. This is a genuine golden-ratio link via the Perron root and residue clock, not a correlation with unrelated constants.