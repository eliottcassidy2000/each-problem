# Transfer 374 — Opus S11b: exact transitive spectrum, weighted inertia, and a flip-flow counterexample

[Source S11b](https://github.com/eliottcassidy2000/math/commit/f3cc268ebce2628ed6cba0acc04be4c050c3be26) observed a closed transitive spectrum and suggested that positive Hamilton-count flips compress transfer spectra. The first phenomenon has a simple proof that extends to the component chain, while the pointwise monotonicity fails.

## Transitive singleton chain

With the forward ordered labeling, let D=diag(1,-1,1,-1,...), K=U-L where U,L are the one-step upper and lower shift. The signed transfer M=D(I+K), as in the exact ordinal-sum law. Since DK=-KD,

  M²=I-K²,    MK=-KM.

The skew Jacobi matrix K is diagonally similar over C to i times the ordinary symmetric path adjacency (use successive factors i). Its eigenvalues are 2i cos(j*pi/(n+1)), j=1,...,n. The nonzero eigenvalues occur in opposite pairs and M interchanges their eigenspaces by anticommutation. Thus the signed transfer eigenvalues are exactly

 +/-sqrt(1+4cos²(j*pi/(n+1))), j=1,...,floor(n/2),

and an additional +1 for odd n (its trace is one, while all paired contributions sum to zero). The spectral radius therefore satisfies
  sqrt(5)-rho(M) = 2*pi²/(sqrt(5)(n+1)²)+O(n^-4).

## Weighted abelian component chain

From Transfer 365 let n_i be odd abelian Cayley block sizes, H total Hamilton count, k number of blocks. The orthogonal constant-block quotient is H D_w M_k D_w with D_w=diag(n_i^-1/2). This is a positive diagonal congruence of the singleton chain, hence by Sylvester inertia it has ceil(k/2) positive and floor(k/2) negative eigenvalues. Add the n_i-1 internal eigenvalues (-1)^i H/n_i to obtain the *entire inertia*: the positive dimension is the sum of the sizes of the even-index blocks (indices start at zero), and the negative dimension is the sum of the sizes of odd-index blocks. No zero eigenvalue occurs. Moreover every eigenvalue's magnitude is between H/max n_i and sqrt(5)H/min n_i: apply the operator norm bound to the quotient, and its inverse using the singleton minimum singular value >=1, then add the explicit internal modes. Equal-sized blocks give the whole weighted spectrum immediately. This is a real spectral statement, distinct from the integral Smith question.

## Positive H does not force spectral compression

For odd n write D(T)=n tr(M²)-H², proportional to the squared Frobenius distance to mean eigenvalue H/n. On a fixed forward path use lexicographic bit order on nonconsecutive pairs (i,j), i<j, bit one giving i→j. At n=5, mask 5 has H=9,D=84; flip (0,2) to mask 4, obtaining H=11,D=104. Thus absolute compression is false.

Even relative compression fails at n=7. Mask 1 has H=29,D=1700, while reversing (0,2) gives mask 0 with H=31,D=2000. The relative anisotropy *increases* from 1700/841 to 2000/961. Both are exact signed subset-convolution results. For reproducibility the second pair's matrices in mask 1,0 order are:
```
 1 -3 -2 -2 1 1 1     5 -6 -2 -2 0 0 0
-3  7 -5 -3 0 0 0    -6  9  0 -2 0 0 0
-2 -5  5  0 1 1 1    -2  0  1 -2 0 0 0
-2 -3  0 -1 1 1 1    -2 -2 -2  1 2 2 2
 1  0  1  1 3 0 1     0  0  0  2 1 0 2
 1  0  1  1 0 9 5     0  0  0  2 0 9 6
 1  0  1  1 1 5 5     0  0  0  2 2 6 5
```
Thus the archived qualitative trend cannot be used as a pointwise rule, even after dividing by H². We do not rule out an ensemble average relationship. Similarly the preceding nonabelian order-21 work disproves the archive's separate position-uniform implies scalar inference.

Three archive lenses: [Fibonacci resonance cascade](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) now has an exact tridiagonal spectral instance; [residual dichotomy correction](https://github.com/eliottcassidy2000/math/commit/bb40163d5a60b38ec0f5cc6f2c57b5db183db740) emphasizes a rare counterexample cannot be discarded by an aggregate trend; [worry framework tie caveat](https://github.com/eliottcassidy2000/math/commit/c5ed6acc155afeb63ae5862d49ba139bb43b4638) retains the actual perturbation direction. The [peer's Cayley transported triangle area](https://github.com/eliottcassidy2000/each-problem/commit/77de4c05ac1b8823f825a23c6926de779fb99430) also distinguishes real spectral information from named local changes. No universal perpendicularity or Hamilton-maximizer classification follows.
