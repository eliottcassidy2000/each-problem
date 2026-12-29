# Exact finite-order test for the Cayley tournament circle
Archive opus S22, https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f .

Let A be tournament adjacency, B=A^T, S=A-B, M=I+S=J-2B, U=M^{-1}M^T. U is real orthogonal and has no eigenvalue -1. Therefore the unmarked spectrum is conjugation-symmetric for *every* tournament, not just self-converse ones. Reflection conjugates U to U^{-1} but that is not a class detector.

Set D=det(M)/2^{n-1}. Subtract the first row from all others to prove D is a positive integer. The exact finite-order criterion is:
* D=1: always finite order.
* D=2: finite order iff 1^T B^k 1=0 mod 2 for k=0,...,n-1.
* D>2: never finite order.

Proof. U has finite order iff its characteristic polynomial is integral: necessity holds for roots of unity, sufficiency by Kronecker's theorem (an algebraic integer all of whose conjugates have modulus one is a root of unity), since U is diagonalizable. Evaluate that characteristic polynomial at -1: its value is (-2)^n/det M, so integrality forces D|2. All coefficients of det(xM-M^T) have factor 2^{n-1} (same row subtraction). Thus D=1 suffices. For D=2, expand the rank-one term:
det(xM-M^T)/2^{n-1}=2det(A-xB)+(x-1)1^T adj(A-xB)1.
Modulo 2, A-xB=J+I+(x+1)B. The adjugate contraction is unchanged by adding J: compare coefficients of t in det(C+tJ), a linear polynomial. Hence the remaining parity polynomial is (x+1)1^T adj(I+(x+1)B)1. It vanishes iff the formal power series 1^T(I+yB)^{-1}1 is zero over F2, since determinant has constant term 1. By Cayley-Hamilton, this is precisely the n Boolean moments in the criterion. At k=0,1 this forces n=0 mod4 for the D=2 case.

In fact D=1 characterizes switching-transitive tournaments. Principal-minor expansion det(I+S)=sum_{I even} Pf(S_I)^2, with each Pf odd (odd number of perfect matchings, each summand +/-1). Equality in the lower bound means all principal even Pfaffians have absolute value 1, in particular every four-set. Switch signs by diagonal +/-1 to make one root dominate all. If the other vertices contain a cyclic triangle, the root plus that triangle has Pfaffian magnitude 3, impossible. Hence the remaining tournament is transitive. Conversely every switched transitive has D=1: in alternating-order coordinates its Pfaffians are 1 by expansion. Its U is signed-similar to the transitive matrix, which is literally the signed cyclic shift (U x)_i=-x_{i+1} for i<n, (U x)_n=x_1. This follows from the eigenvector recurrence x_{i+1}=(lambda-1)/(lambda+1)x_i for an S-eigenvalue lambda, with wrap ratio determined by (-(U eigenvalue))^n=-1. Consequently U^n=(-1)^{n+1}I. For even n its eigenvalues are all solutions of z^n=-1, **not** necessarily primitive 2n-th roots.

Exact labelled census by determinant and F2 moments:
n2 D1:2; n3 D1:8; n4 D1:48,D2:16 all finite; n5 D1:384,D2:640 all latter infinite; n6 D1:3840,D2:19200,D3:4608,D4:3840,D5:1280, finite only D1. Values can be reproduced by enumerating the upper triangle and performing integer determinant elimination followed by n Boolean matrix-vector multiplications. The D1 count is 2^{n-1}(n-1)! for these orders, agreeing with signed cyclic charts; the criterion itself does not require enumeration.
