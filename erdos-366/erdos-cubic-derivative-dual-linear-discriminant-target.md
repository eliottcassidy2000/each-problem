# Supplied cubic trace-zero norm solver: derivative dual coordinates and one discriminant factor

This refines the [small-target marked trace lattice](https://github.com/eliottcassidy2000/each-problem/commit/098a30396c1de7180551cfdec7ccbb5f99c90686) and the supplied-polynomial trace-dual approach. It does not require maximal-order calculation, factorization of the discriminant, or cubing the denominator of the trace dual.

Let f(T)=T^3+a T^2+b T+c be monic irreducible in Z[T], alpha a root, L=Q(alpha), Delta=Disc(f) nonzero. For a nonzero integer M, the trace-zero integral norm-M condition in L can be tested by the binary cubic equation
 y^3-a x y^2+b x^2 y-c x^3 = -Delta M, x,y integers,
with one exact integrality filter. Recover theta=(x alpha+y)/f'(alpha). Every integral trace-zero norm-M element is recovered this way, with unique x,y. In the depressed case f=T^3-A T-B, the filter is simply
 Delta divides A^2 x^2-9Bxy+3Ay^2,
where Delta=4A^3-27B^2. No field-specific class-group search is necessary for this basic supplied-field test.

Proof: Lagrange interpolation at the three roots shows that Tr(alpha^k/f'(alpha))=0 for k=0,1, =1 for k=2, and =-a for k=3. Therefore the two derivative-dual basis vectors alpha/f',1/f' span the trace-zero plane over Q. For theta in that plane, theta=(x alpha+y)/f' uniquely, and x=Tr(theta alpha), y=Tr(theta alpha^2)+a x. For integral theta both coordinates are integers. The product of f' at all roots is -Delta, while Norm(x alpha+y) is the displayed cubic. This proves the exact norm equation, with just ONE factor of Delta. The cubic is irreducible (no rational projective zero in a field). Conversely if the equation holds, theta has trace zero and norm M; for any field of degree three, integrality of theta is equivalent to integrality of its characteristic polynomial. At trace zero the only remaining coefficient is -Tr(theta^2)/2. In the depressed case the Gram matrix of (1,alpha,alpha^2) is
[3,0,2A; 0,2A,3B; 2A,3B,2A^2].
Its inverse lower right block is (1/Delta)[2A^2,-9B;-9B,6A]. Since x,y are precisely those two dual coordinates, Tr(theta^2)/2=(A^2 x^2-9Bxy+3Ay^2)/Delta. This proves the exact divisibility filter. More general non-depressed f has the same norm-target reduction and an analogous two-coordinate quadratic form via the trace Gram.

For the canonical #366 f=T^3-3AP T-2A, with N=A P^3>1, set A'=3AP,B'=2A as the depressed coefficients. Then Delta=108 A^2(N-1). The derivative dual target for norm 2A is -216 A^3(N-1). The integrality filter reduces, after cancelling 9A, to
12 A(N-1) | A P^2 x^2-2xy+P y^2.
This is in the supplied canonical polynomial chart; it does not bound P or the varying fields, and the original local marks remain necessary. In the more useful fixed-field direction the coefficient height is only that of the original cubic, while the target grows linearly in its polynomial discriminant, not cubically. Standard effective binary Thue methods apply; the smaller target does not prove a uniform search across unbounded defining polynomials.

Independent exact algebraic check: for -5<=A<=8, -5<=B<=5 with Delta nonzero, and x,y in [-4,4], compute the numerator C=Delta theta in the order Q[T]/(T^3-A T-B):
C=(6ABx-4A^2y)+(2A^2x-9By)alpha+(-9Bx+6Ay)alpha^2.
Multiply in the polynomial quotient to compute Norm(C), Tr(C), Tr(C^2). All 12,231 combinations agree with Norm(C)=-Delta^2(y^3-Ax^2y+Bx^3), Tr(C)=0 and Tr(C^2)=2Delta(A^2x^2-9Bxy+3Ay^2). This is an algebraic identity check, not a classification of fields.

Archive links: [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd). The benefit is Lagrange evaluation on the two literal dual coordinates, not new Diophantine height control and not a complete #366 proof.
