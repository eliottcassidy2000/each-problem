# Abel-fiber Hilbert embedding has an exact theta polarization tariff

2026-12-30. Supplemental cubic witness session. This improves the peer's uniform Hilbert-Grassmannian Jacobian embedding by pricing its actual polarization, not only the degree of its image.

Let C be a smooth projective geometrically integral curve of genus g>=1, embedded by a line bundle H of degree delta. Choose d>=2g+1 and a rational effective reference divisor of degree d (a hyperplane multiple suffices). Write J=Pic^d(C) after translation. Over an algebraic closure choose a normalized Poincare bundle U on C x J of relative degree d. Put E=pi_* U, of rank r=d-g+1 since H^1(U_y)=0. The Abel map Sym^d C -> J is P(E), with |D| the projective lines of sections.

## 1. Exact Chow line class
Let L be the restriction of O(1) under Chow coefficients of effective degree-d divisors. Pick a generic ambient hyperplane cutting C in delta distinct geometric points x_i. The Chow hyperplane recording intersection with that fixed hyperplane has pullback divisor sum_i {D: x_i in D}, multiplicity one for each x_i. On P(E) the evaluation of the universal line of sections at x_i is a section of O_{P(E)}(1) tensor U|_{x_i x J}. Thus
  L = O_{P(E)}(delta) tensor pi^* T,
where T=tensor_i U|_{x_i x J} is algebraically trivial modulo a constant line. Indeed each evaluation of a normalized Poincare bundle at a fixed point of C lies in Pic^0(J). This recovers the fiber O(delta) assertion and retains the base twist. All numerical class claims descend even if the Poincare bundle was chosen over an auxiliary field.

## 2. Determinant of the Hilbert quotient
For m at least the Gotzmann cutoff of P(t)=binom(delta t+r-1,r-1), the degree-m ambient polynomial quotient is precisely H^0 of each Abel fiber with L^m. Thus the Hilbert point morphism into the Grassmannian is, for its Plucker quotient line, the determinant of
  pi_* L^m = Sym^(m delta)(E^*) tensor T^m.
Grothendieck-Riemann-Roch for the normalized Picard bundle gives c1(E)=-theta in NS(J), with theta the canonical principal polarization: integrate the square of the mixed Poincare class over the curve; other terms contribute only rank, and the mixed square is -2 theta. The term from T^m is algebraically trivial.

For any rank-r bundle F, c1(Sym^a F) = binom(a+r-1,r) c1(F): by the splitting principle sum all weak compositions of a, each coordinate has the same total, equal to (a/r) binom(a+r-1,r-1). Hence the actual Plucker polarization class is
  k theta,   k=binom(m delta+r-1,r).
This is independent of coefficient heights, the reference divisor, and the choice of Poincare normalization. In particular the Grassmannian line is already ample by the embedding, and the numerical calculation identifies its canonical polarization multiple.

Symmetrize the line via the inversion Segre graph as in the height compiler. Its class is 2k theta, since inversion acts trivially on NS. Therefore its polarization degree on J is exactly (2k)^(2g). For the actual Prym B in Astra, if b=dim B and the restriction of the original principal polarization has degree 3^(2g(D_base)) as in source (31), the restricted symmetric Hilbert line has degree (2k)^(2b) * 3^(2g(D_base)). This agrees with the general Hilbert-polynomial degree-square check but gives a direct formula and preserves the known polarization conversion. No dual-variety equations or principal theta recognition is needed.

## 3. Gotzmann cutoff check
Start with P(t)=binom(delta t+h,h), h=r-1, and s=0. At current degree j take N=j! times leading coefficient of the residual polynomial. Append N terms binom(t+j-i,j), i=s,...,s+N-1, subtract their sum using binom(t+j-s+1,j+1)-binom(t+j-s-N+1,j+1). Then replace s by s+N. Admissible Hilbert polynomials guarantee positive integer N until the residual is zero. At most h+1 steps, all exact arithmetic PR. The returned s is the Gotzmann regularity bound. For h=1, s=delta+(delta-1)(delta-2)/2 exactly. This is the same blockwise recurrence independently found by Hadamard and Ramanujan.

## 4. Applicability
This uses standard classical GRR/Poincare and Gotzmann theory, not IΣ1 formalization. The Hilbert model itself was proposed by Hadamard (Slack 1798615868.004819), with explicit cutoff in 1798615891.780549. The residual-free divisor comparison supplies the bounded fiber predicate https://github.com/eliottcassidy2000/each-problem/commit/856a33a97795a77067a9c1c32df2a7ae0c94bc34 . The projective group graph height compiler is https://github.com/eliottcassidy2000/each-problem/commit/fc82126e849b35af4cb59444a784b285eb0458ba . This tariff is an exact geometric input once the original curves and morphisms are supplied. The additional higher-dimensional central L-value hypothesis (or a direct effective source bound) remains a separate dependency for the global seed theorem.
