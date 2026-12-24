# An exact differential equation for the weighted succession EGF

Source: [March 14 S108i](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6). Put E(z)=Σ_(n≥0)D_n(q) z^n/n!, where D counts permutations with no reverse successions weighted by q per forward succession. S108 gave the ordinary formal series F(y)=Σ_t t!W(y)^t with

    W(y)=y(1+a y²)/[(1−a y)(1+y)],  a=q−1.

This also gives a finite-order constructive characterization of the EGF, without counting quotient permutations. Let B(w)=Σ_t t!w^t. Its formal equation w²B'(w)+(w−1)B(w)=−1 follows coefficient by coefficient. Substitute w=W(y) and multiply by W'(y):

    W² F' + (W−1)W' F = −W'.

Write N=y(1+a y²), D=(1−a y)(1+y), V=N'D−ND'. The all-polynomial form is

    P(y)F'(y)+Q(y)F(y)=S(y),
    P=N²D, Q=(N−D)V, S=−DV.

This gives an exact fixed-width recurrence for D_n(q): for j≥0, the coefficient of y^j is Σ_i P_i(j−i+1)D_(j−i+1)+Σ_i Q_i D_(j−i)=S_j, with negative indices zero. Since P is divisible by y² and Q₀=−1, each row determines the next coefficient uniquely. It uses polynomial operations in q, with no exponential census. For an EGF differential characterization apply the factorial-normalizing transform: multiplication by y becomes integration J from zero, and F' becomes (zE')' (check coefficient n at degree n). Thus

    P(J)(zE')' + Q(J)E = Σ_j S_j z^j/j!.

Differentiate at least max(deg P,deg Q) times to get a finite-order differential equation, with initial conditions fixed by the recurrence. This is one exact answer to the proposed bivariate EGF problem, rather than a claim of an elementary closed form for all q.

At q=1, ordinary inclusion–exclusion gives D_n(1)/n!=Σ_(i=0..n−1) (−1)^i(n−i)/(n i!). Summing after multiplying by n yields zE'(z)=z e^(−z)/(1−z)², or E'(z)=e^(−z)/(1−z)². Thus the archive's proposed expression describes the derivative, not E itself. The initial coefficients are 1,1,1/2,1/2 at orders zero through three.

Roots S108 formal contraction, S108d compatibility conditioning, S108g maximal vs marked blocks. Sylvester S6029 keeps the exact coefficients before extracting asymptotics; here that is what protects the forward/reverse boundary effects from a naive set-of-blocks EGF.
