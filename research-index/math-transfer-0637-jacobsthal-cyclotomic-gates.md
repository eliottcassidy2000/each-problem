# S71i transfer: cyclotomic factors of all path independence polynomials

Source: [S71i session-close commit](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd); read its complete new broadcast and session-log entry. It refutes the Baer-tower extrapolation at 273 and notices I(P_4,2)=21 with the root -1/3. This note replaces the numerical period with an exact factor theorem.

For d>=3 define Q_d(x)=product over inverse-pairs of primitive dth roots zeta of [1+(2+zeta+zeta^(-1))x]. It has integer coefficients: stable under all Galois actions and algebraic integral. Each Q_d is irreducible over Q because the real cyclotomic conjugates are distinct and transitively permuted. For the path on n vertices,

I(P_n,x)=product_{d|n+2,d>=3} Q_d(x).

Proof. Write a,b for the roots of t^2=t+x, so a+b=1, ab=-x. The recurrence gives I(P_n,x)=(a^(n+2)-b^(n+2))/(a-b). Factor the numerator into homogeneous cyclotomic polynomials; d=1 cancels, d=2 gives a+b=1. Pair conjugate factors for d>=3:
(a-zeta b)(a-zeta^(-1)b)=1+(2+zeta+zeta^(-1))x.
This gives the displayed factorization and its polynomial extension even when a=b. Distinct d have distinct roots, since 2+zeta+zeta^(-1) determines the inverse pair.

At x=2 take (a,b)=(2,-1). Then Q_d(2)=Phi_d(-2)>0 (d>=3, even degree), and I(P_n,2)=(2^(n+2)-(-1)^n)/3. The archive's two factors at n=4 are Q_3=1+x, Q_6=1+3x. Thus the K_3 root -1/3 occurs exactly at n=4 mod 6. For every odd prime p!=3 let d=ord_p(-2). Then

v_p(I(P_n,2)) = 0 if d does not divide n+2;
v_p(I(P_n,2)) = v_p((-2)^d-1)+v_p((n+2)/d) otherwise.

This is LTE applied to the exact numerator; the denominator is a 3-unit. At p=3 it gives v_3(I(P_n,2))=v_3(n+2) because v_3(-2-1)=1. The root -1/3 is one member of a whole family of exact eigencyclotomic gates, and the n=4 mod 6 equivalence with divisibility by 7 is because ord_7(-2)=6 rather than a separate tournament parity phenomenon.

For the Baer tower q=2^(2^k), N=q^2+q+1=product_{j=0}^k Phi_(3*2^j)(2). At k>=1, n=3*2^k-2, I(P_n,2)=N*(q-1)/3, so only k=1 gives equality. In the negative-base cyclotomic factors the j=0,1 terms exchange (Phi_3(-2)=3, Phi_6(-2)=7), all j>=2 remain. This retains the Baer factor exactly but gives no obstruction on actual tournament realization. The archive's H=7,21 exclusions have independent proof mechanisms and must not be inferred from roots of an arbitrary graph independence polynomial.

Cross-links: [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Jacobsthal path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [finite values beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Compare the current affine-plane saddle rank theorem: in both cases the field/phase factor is exact, but the observer does not construct a physical witness.
