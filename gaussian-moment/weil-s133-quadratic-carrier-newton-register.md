# S133 — Gaussian factorial boundary, exact quadratic carrier classification

Source: [historical S133](https://github.com/eliottcassidy2000/math/commit/34fba94ea067cc4ea7367f8a8e4350dbc969d31d), THM-1480. Definition and one-way global implication: [Derksen–van den Essen–Zhao](https://arxiv.org/abs/1506.05192). This is a checked restricted construction, not a solution of JC(2) or the general three-real-variable Gaussian moment question.

## 1. Exact carrier recognition
Let W be a standard complex Gaussian (E W^i conjugate(W)^j = delta_ij i!), independent of B, a complex random variable with all algebraic moments. Put P=(1+W)(conjugate(W)-B). Expansion yields
E[P^m]/m! = sum_{j=0}^m (-1)^j binom(m,j) E[B^j]/j!.
The binomial transform is triangular and invertible. Thus all positive moments of P vanish iff E[B^j]=j! for every j>=0. No positivity assumption on B.

For X a d-dimensional independent standard real Gaussian and B=X^T A X+b^T X+c, A complex symmetric (transpose, not adjoint), this has a complete algebraic answer:
* det(I-2tA)=(1-t)^2;
* c=0 and b^T A^k b=0 for k=0,...,d-1.

Proof: as formal series at zero, Gaussian completion of the square gives
M_B(t)=det(I-2tA)^(-1/2) exp(ct+(t^2/2)b^T(I-2tA)^(-1)b).
This is first established on a real positive-definite neighborhood and extended coefficientwise by polynomial identity to complex A,b. Write D=det(I-2tA), R=ct+(t^2/2)b^T(I-2tA)^(-1)b. We require M_B=1/(1-t), equivalent to -D'/2D+R'=1/(1-t). The derivative of a rational function has zero residues at every finite pole. Hence each root of D other than t=1 has multiplicity zero, and t=1 has multiplicity two. D(0)=1 fixes the factor. Now R'=0, R(0)=0, so R=0; constant and successive coefficients force the listed b conditions (Cayley–Hamilton finishes). Conversely these conditions give exactly the desired M_B.

Consequences: d>=2, even allowing arbitrary complex coefficients and nonsemisimple quadratic forms. Thus this entire independent quadratic-carrier ansatz cannot fit into three real Gaussians (W needs two); four suffice. This is much stronger than testing a real square. Real coefficients imply A has exactly two eigenvalues 1/2 and others zero, b=0. Complex coefficients exhibit genuinely continuous nilpotent deformations: for d=2 let v=(1,i)^T, A=I/2+alpha vv^T, b=beta v. Because v^T v=0 and (vv^T)^2=0, every alpha,beta in C works. In real coordinates the old exponential carrier has a whole affine complex two-parameter deformation; the archived single-lambda rigidity does not generalize. This also gives an explicit rank-preserving nonsemisimple family with the same moment data.

## 2. Exact first-failure and interpolation register
With any such carrier, for r>=1 and m>=1,
E[W^r P^m]/m! = sum_{k=r}^m (-1)^(m-k) binom(m,k-r)
= binom(m-1,r-1)
with zero when r>m. The partial alternating binomial identity proves the second equality. Also E[P^m]=0, hence for Q=q_0+sum_{r=1}^d q_r W^r, the normalized marked moments are the Newton polynomial sum q_r binom(m-1,r-1).
The first d normalized readings determine every nonconstant coefficient (unit lower triangular Pascal matrix); any assigned first d readings can be realized, and nonzero q_r cannot hide all d. In particular first failure at any prescribed L is attained by Q=W^L, and L is the *maximum* delay among nonconstant holomorphic marks of degree <=L. This is not a bound among arbitrary Q involving conjugates or B. Beyond the first d readings any marker follows its unique degree <=d-1 polynomial.

## 3. Three archive mechanisms and peer bridge
* S133's own factorial cancellation supplies the full binomial transform, not just one vanishing sum.
* The earlier [S130](https://github.com/eliottcassidy2000/each-problem/commit/6573484e59ea01e26ca8d50fb6537202fa7d9064) matched all principal spectra while retaining distinct tournament switching classes. Here determinant data likewise fail to recover a complex symmetric form, even when all algebraic moments match (nilpotent deformation above).
* The [historical S127](https://github.com/eliottcassidy2000/each-problem/commit/006dbd07de1005e1e933b0d7a3da1f6ba2d555fc) simple-root incidence chart distinguishes root multiplicity via a derivative. Here the logarithmic derivative isolates multiplicity via residue, even though the quadratic carrier's exponential factor is a rational derivative.
* Peer's [S149 A000568 normalized bit selector](https://github.com/eliottcassidy2000/each-problem/commit/f62b4eac25516ef4fd3cad481caad5764a9502e2) recovers a prime flag from a specific low-order orbit term. The analogous *exact* register here is different: successive marked Newton readings recover individual coefficients after earlier contributions are removed. In both constructions aggregate moments/low levels are insufficient. No implication from the Gaussian theorem to Mersenne primality.

Gilbreath transfer: the Newton recovery matrix is unimodular over every field, but its entries reduce to Lucas/Sierpinski parity stencils modulo 2. Sign-sensitive integer readings are therefore essential to identify arbitrary integer coefficients: parity alone recovers them only modulo 2. This is an identified linear obstruction, not an actual-prime constraint. The unsolved question is how to find an analogous invariant with a positivity or size constraint on actual consecutive-prime gap data.
