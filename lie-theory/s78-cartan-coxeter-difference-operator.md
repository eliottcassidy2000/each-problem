# S78: distinguish the Coxeter difference Laplacian from the Cartan spectrum

Historical source https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b, exponent_cascade.py read in full. The source repeatedly calls 4sin²(πm/h) the Cartan eigenvalues. These are in fact the squared-singular values of the Coxeter difference operator in the invariant root metric. There is nevertheless a precise INTEGRAL comparison.

Let A be the simply-laced Cartan Gram matrix, L the root lattice in the simple-root basis, and s_i(v)=v−(Av)_i e_i. Use C=s_(r−1)…s_0, and let U have diagonal 1, strictly lower triangular entries equal to A, strictly upper zero. So A=U+U^T and U is integral unimodular. In calculating C v, the update at coordinate i uses already-updated coordinates j<i and old coordinates j>i. Thus U(Cv)=−U^T v. Therefore

 I−C = U^(-1) A.

The integral cokernel of I−C is isomorphic to the Cartan discriminant group, with precisely the same Smith factors (left multiplication by the unimodular U). This proves a genuine integral connection distinct from the cyclotomic component gluing defects established in S77. In the root Gram inner product C is orthogonal; hence D=(I−C)^*(I−C)=2I−C−C^(-1) has eigenvalues 4sin²(πm/h). Its determinant is det(A)^2. The simply-laced Cartan matrix itself has eigenvalues 2−2cos(πm/h), not the doubled-angle values in the source.

For A,D,E the rational Cartan eigenvalues can only be 1,2,3: the cosine of a rational multiple of π, if rational, is 0, ±1/2, ±1, and the endpoint cases 0 and4 do not occur. Consequently rational eigenvalues occur at exponent ratios m/h∈{1/3,1/2,2/3}. Exact classification:
- A_n: eigenvalue1 and3 once each iff 3|n+1; eigenvalue2 once iff 2|n+1.
- D_n: eigenvalue2 of multiplicity one if n odd and two if n even; neither1 nor3 (the ratios h/3,2h/3 yield even exponents when integral, and cannot be the extra n−1).
- E6: 1,3 once each; E7: 2 once; E8: none.

In contrast rational eigenvalues of the squared Coxeter difference operator D can be 1,2,3,4 at exponent fractions 1/6 or5/6, 1/4 or3/4, 1/3 or2/3, and 1/2, respectively; 4 is now possible, as on E7's −1 eigenline. E6's two primitive third-root modes both give3 for this operator, while exactly one of them contributes a 3-eigenvalue in the Cartan matrix. Equal determinants and integral cokernels do not identify the spectral observers.

Source corrections: the rank=φ(h) classification was completed in S77; F4, not only G2/E8, satisfies it. 2^k+3 hits the universal exponent list for the indicated two k, not an unlimited generation rule. Exponent palindromicity follows from Coxeter duality, not a general determinant-parity law. The prime-totative classification is the separate exact S78 arithmetic result. No tournament extremal or Sierpiński prime-witness conclusion follows.
