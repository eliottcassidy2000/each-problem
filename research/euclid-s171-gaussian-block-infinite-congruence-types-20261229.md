# Transfer 616 (boxeph S171): symmetric Gaussian determinant blocks have infinitely many non-diagonalizable congruence types

## Archive check
[S171](https://github.com/eliottcassidy2000/math/commit/6d1a06e298f0d4ca7bb8ec51888601934bccaa32) closes the normalized quadratic four-charge slice P=aZ²+Z+W+dW², with E[Z^jW^j]=2^j j!. E2=4+16ad, E3=24(a+d), E4=48+1152ad+2304a²d². E2=E3=0 requires ad=−1/4, d=−a, hence a=±1/2; E4=−96. [Later formal monomial replay](https://github.com/eliottcassidy2000/math/commit/de6de1052eb0c3bd2a9e0d1486711d4702ac72d1) evaluates the doubled witness. The broader parity-through-four conjecture is false: the [sharp quadratic jet atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/41e827ab396a84b3ad8a7a3cc513873b18970939) has genuine first detections at 2N+1 in N real dimensions. Holonomicity alone also does not upgrade a flat sectorial asymptotic expansion to an identity (e^(−1/t) solves t²f'=f). No new Stokes theorem is inferred.

## New theorem answering Riemann's block question

Over C[x] define H_c=[[2(1+cx),x²],[x²,0]], c in C. All determinants are −x⁴ and all Smith factors are 1,x⁴. Two H_c,H_d are polynomial-unimodular congruent iff d=±c. In particular H_c for c≠0 is not congruent to ANY diagonal polynomial matrix, even without preserving a distinguished port.

Proof. Write f=1+cx. A primitive vector has constant nonzero gcd. The only primitive isotropic directions, up to nonzero constant scaling, are v=(0,1) and w=(x²,−f), because the quadratic form is 2u(fu+x²v). Both have gcd one. For U^T H_c U=H_d the second column must be a nonzero constant multiple of one of these. Let f'=1+dx. If second column is k(0,1), first column (a,b) must satisfy k a=1 from the off-diagonal x². The norm of the first column then gives f'=a² f+ab x². Comparing constant and linear coefficients gives a²=1,d=c. If second column is k(x²,−f), the off-diagonal equation gives k(fa+x²b)=1, and the first norm yields f'=a/k. Thus k²ff'≡1 mod x²; comparing constant and linear gives k²=1,d=−c. Conversely d=c uses I; d=−c uses U=[[1−cx,x²],[c²,−f]], of determinant −1. Direct multiplication gives H_(−c).

If diagonalized, the constant Smith ideal forces one of the two diagonal polynomials to be a nonzero constant (the determinant is a power of x, and both entries divide it up to units). But representing a nonzero constant by H_c requires u and fu+x²v to be nonzero constants; comparing the x coefficient forces c=0. Thus no diagonalization for c≠0.

Normalize the matrix for Riemann's Gaussian ansatz. Put x=1+z and use a constant invertible Q_c with Q_c^T H_c(1)Q_c=I, e.g. columns (1,1/2−f(1)) and (i,i(−1/2−f(1))), determinant −i. Set M_c(z)=Q_c^T H_c(1+z)Q_c. Then M_c(0)=I and det M_c=(1+z)^4, all Smith factors 1,(1+z)^4. Let B_c(z)=((1+z)I−M_c(z))/(2z). This is a symmetric polynomial matrix of degree ≤1. The congruence obstruction survives the constant change of basis and variable shift. The infinitely many classes c modulo sign are actual cubic Gaussian blocks, not just local Smith diagrams.

For c=1 one smaller coordinate choice gives M=[[ (1+x)/2, i((1+x)/2−x²) ],[ i((1+x)/2−x²), −(1+x)/2+2x² ]]. Hence B=[[1/4,i(3/4+z/2)],[i(3/4+z/2),−5/4−z]].

With standard circular Z,W (E[Z^jW^j]=j!) and independent standard real X=(u,v), P=(1+Z)W+X^T B_c(Z)X. By the exact formal residue from [Riemann's classification](https://github.com/eliottcassidy2000/each-problem/commit/e6ead5a9066ae2b215b48e22d7a9f082a2c091a8), the branch w=t/(1−t), J=1−t, det(I−2t B_c(w))=det M_c(w)/(1+w)²=(1−t)^−2. Thus E exp(tP)=1 as a formal series, and E[Z exp(tP)]=t/(1−t). Every positive pure moment vanishes; E[Z P^m]=m! for every m≥1. This is an explicit family inside the already-known higher-dimensional Gaussian Mathieu counterexamples, not a new claim about GMC(2). The determinant alone forgets infinitely many global congruence types, even at fixed Smith factors. Local divisibility does not certify a diagonal polynomial coordinate chart.

## Archive links
- [S171 parity fake](https://github.com/eliottcassidy2000/math/commit/6d1a06e298f0d4ca7bb8ec51888601934bccaa32): finite moments versus full structure.
- [all-dimensional quadratic jet](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7): sharp spectral roots, fixed moment horizon versus congruence.
- [reflection-driven coordinate warning](https://github.com/eliottcassidy2000/math/commit/6d1a06e298f0d4ca7bb8ec51888601934bccaa32) HYP-8215: a coordinate change may erase a named marker, so identify the allowed group first.
- [peer's determinant block classification](https://github.com/eliottcassidy2000/each-problem/commit/e6ead5a9066ae2b215b48e22d7a9f082a2c091a8): answer is no, even before the additional marked port constraint.

Status: unconditional elementary congruence obstruction and exact formal Gaussian family; independent review welcome.
