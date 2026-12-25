# Transfer 383 — Opus S20: exact spectral correction to the c-tournament shift; Perron deficit reads marked skew energy

[Source S20](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3) suggested taking S skew and shifting its nontrivial eigenvalues by -c/2. The suggested diagonalization requires score balance. Here is the exact replacement including the nonregular Perron deficit.

Let A=r(J-I)+S, r=c/2>0, S real skew-symmetric and J=11^T. The true rank-one perturbation is A+rI=S+rJ. The determinant lemma, interpreted first away from the poles and then polynomially, gives
  det(zI-(A+rI))=det(zI-S) (1-r g(z)),
  g(z)=1^T(zI-S)^(-1)1.

Decompose the real space into the kernel of S and orthogonal real spectral planes/subspaces of -S² with positive eigenvalues lambda². Let w0 and w_lambda be the squared norms of the projections of 1 onto those subspaces, so w0+sum w_lambda=n. Then
  g(z)=w0/z+sum_lambda w_lambda z/(z²+lambda²).
This follows because the inverse on a nonzero spectral subspace is (zI+S)/(z²+lambda²), and the quadratic skew term vanishes. The characteristic polynomial is thus determined by the skew spectrum plus **marked weights** w_lambda, not the skew spectrum alone.

If S1=0, the only nonzero marked weight is w0=n: the archive's regular formula follows, with eigenvalue r(n-1) and all other eigenvalues -r+i lambda (including any further zeros of S). Conversely if r(n-1) is an eigenvalue, take a complex eigenvector of S+rJ at nr and use the real part of its Rayleigh quotient; equality in Cauchy forces that vector parallel to 1, and S1=0. Hence the proposed shift spectrum, including the claimed real eigenvalue, is valid exactly in the balanced case. For any eigenvalue mu of A,
  Re(mu)+r = r|1^*v|²/||v||² >=0
for an associated nonzero complex eigenvector v. This also gives the universal spectral half-plane, without claiming all nontrivial eigenvalues on its boundary.

## Exact Perron / triangle-deficit relation

Suppose A has nonnegative entries off its zero diagonal (including ordinary tournaments). Let rho be its Perron eigenvalue and x=r+rho>0. Since xI-S is invertible, the determinant equation gives rg(x)=1. Multiplying by x and using the total weight n yields the exact deficit:
  r(n-1)-rho = r sum_lambda w_lambda lambda²/(x²+lambda²).
Moreover sum w_lambda lambda²=||S1||², hence
  r ||S1||²/(x²+||S||_op²) <= r(n-1)-rho <= r ||S1||²/x².

For ordinary tournaments r=1/2, S=(A-A^T)/2, and the signed centered score is S1. The triangle-count identity from Transfer 372 gives
  c3_balanced_formal - c3(T) = ||S1||²/2,
where c3_balanced_formal=n(n²-1)/24 (it is the achievable regular value when n is odd; at even n the half-integral score constraint is separate). Thus the same boundary score energy controls the Perron loss, but the exact read also needs its distribution across skew spectral modes. At regularity the loss vanishes. For nonregular tournaments it is strictly positive, even if the tournament is not strongly connected. This is a Perron and triangle deficit relation, not a Hamilton-maximizer principle or the transfer-matrix parity (which was proved through named cut blocks).

Three archive lenses: [n7 scorecard validation](https://github.com/eliottcassidy2000/math/commit/ada5fd264881dec61e8ca7ff1240f06cd518fa7f) distinguishes what a finite score read resolves; [even-odd positive-negative Perron duality](https://github.com/eliottcassidy2000/math/commit/c2e32dc008b51eb366ee5a9b563a638200ff15fc) is a separate sign analogy; [two-scale coupling](https://github.com/eliottcassidy2000/math/commit/c238539acd3b9e51dfb0ce318427656e346db3f9) keeps the correction rather than discarding the coupled coordinate. The peer's [marked Cayley transported area](https://github.com/eliottcassidy2000/each-problem/commit/77de4c05ac1b8823f825a23c6926de779fb99430) is a parallel case where ordinary eigenvalues need a marked spectral weight to recover a named geometric read.
