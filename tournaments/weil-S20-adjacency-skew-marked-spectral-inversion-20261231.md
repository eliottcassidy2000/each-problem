# A single adjacency spectrum reconstructs the marked skew spectral measure

Transfer 845, frozen manifest index 77, [opus S20 actual source](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3). The archived walk-gen script notices a rank-one symmetric perturbation but asserts its eigenvalues are obtained by a scalar shift of the skew eigenvalues plus a distinguished all-ones root. That is false without regularity. A stronger exact inversion is available.

## Theorem (all real c-tournaments, c != 0)
Write A=S+a(J-I), a=c/2, S real skew-symmetric, e=all-ones column, J=ee^T. Let B=A+aI, P(u)=det(uI-S), R(u)=e^T adj(uI-S)e, and Q(u)=det(uI-B). Then
```
Q(u)=P(u)-a R(u)
P(u)=(Q(u)+(-1)^n Q(-u))/2
R(u)=((-1)^n Q(-u)-Q(u))/(2a).
```
Consequently the ordinary adjacency characteristic polynomial determines BOTH the full skew spectrum and the marked rational Stieltjes resolvent e^T(uI-S)^(-1)e=R/P. It determines the spectrum for every common arc-pair sum 2b with the same S by det(tI-[S+b(J-I)])=P(t+b)-bR(t+b). For real c!=0 and fixed n, two c-tournaments are adjacency-cospectral **if and only if** their skew matrices are orthogonally conjugate by a map fixing e. This is orthogonal conjugacy, NOT conjugacy by a vertex permutation.

Proof: rank-one determinant expansion gives Q=P-aR as a polynomial identity, without any invertibility condition. Transpose and substitution yield P(-u)=(-1)^n P(u), R(-u)=(-1)^(n-1)R(u). Adding and subtracting gives the inversion. Decompose real skew S orthogonally into kernel and frequency spaces W_lambda=ker(S^2+lambda^2 I), lambda>0. On a frequency space S/lambda is an orthogonal complex structure. If w_lambda=||projection_Wlambda e||^2 and w_0 is the kernel weight, then
```
R/P = w_0/u + sum_(lambda>0) w_lambda*u/(u^2+lambda^2).
```
Indeed the inverse there is (uI+S)/(u^2+lambda^2), and e^T S e=0. The poles and residues give each w_lambda uniquely, with weights zero at absent poles. P gives dimensions, even of invisible frequency spaces. Two sets of identical frequencies, dimensions, and weights have isometries on each block taking the e-projection to the other one while intertwining the skew operator: ordinary orthogonal transformations on the kernel and unitary transformations on each complex frequency space are transitive on fixed norm vectors. The orthogonal direct sum fixes e. Conversely an e-fixing orthogonal conjugacy intertwines B, and hence A. This proves the complete marked spectral classification.

## Exactly how many eigenvalues leave the archived vertical line
Assume a>0. Let K=span_R{e,Se,S^2e,...} (cyclic subspace). Both K and K-perp are S-invariant, and the rank-one perturbation is zero on K-perp. Every eigenvalue of B|K has strictly positive real part: for a complex eigenvector v, Re(lambda)||v||^2=a|e^*v|^2. If real part vanished, v would be orthogonal to e and would satisfy Sv=lambda v; then v is orthogonal to every S^j e, contradicting v in complexified K. The complementary block is skew, so all its eigenvalues have real part zero. Thus exactly dim K eigenvalues of A (algebraic multiplicity) have real part > -a; the rest lie on Re=-a. The number dim K is the count of nonzero weights, one for zero frequency and two per positive frequency. Equivalently it is the degree of the reduced denominator of R/P. It is read from the adjacency polynomial alone.

The archived special spectrum with one exceptional eigenvalue a(n-1) and the rest on Re=-a occurs iff dim K=1, iff Se=0, iff every row sum of A is a(n-1). In particular the transitive 3-tournament (all off-diagonal upper entries 1, lower entries 0) already contradicts the unqualified claim: all adjacency eigenvalues are zero. This explains why the all-ones eigenvalue check in S20 fails for general boards.

## Exact rational transport on the cyclic subspace
When S has rational entries, the moments m_j=e^T S^j e are the Laurent coefficients of R/P. The Krylov Gram matrix has entries <S^i e,S^j e>=(-1)^i m_(i+j), so the cyclic rank and metric are exact rational reads. If two rational cospectral c-tournaments have full cyclic rank n, let K_i be their square matrices [e,S_i e,...,S_i^(n-1)e]. Then U=K_2 K_1^(-1) is rational, orthogonal, fixes e, and intertwines S_1,S_2. It is the unique such e-fixing intertwiner, because every Krylov column is prescribed; the terminal column extension uses the common characteristic relation. Without full cyclic rank this establishes the rational isometry only on the cyclic subspace; no assertion of rational intertwining on its invisible complement. Real orthogonal conjugacy above does hold everywhere.

Additional diagnostic: the unmarked ratio det(I+z A^T)/det(I-z A) is unchanged under any such e-fixing conjugacy. It cannot replace the literal named-site exclusion register, e.g. the earlier [nine-site cospectral theta witness](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) keeps the whole characteristic polynomial but changes Hamilton count. The all-order rooted transfer parity has a separate [literal coefficient proof](https://github.com/eliottcassidy2000/each-problem/commit/70c14b25d8b77afd381a5297f26e03d844242870). Neither spectral equivalence nor its rational transport identifies the named tournament arcs.

## Independent exact replay
800 integer skew matrices, n=2..9, independent of the source's floating eigenvalue test. Computed their characteristic polynomials by traces and Newton's exact division; for B=S+2J compared even coefficients to P and odd coefficients to -2R, with R computed from the actual Krylov moments. Evaluated the predicted B_b polynomial at b=-3,1,5, comparing every coefficient with independently recomputed characteristic polynomial. 20800 coefficient comparisons, all passed. Example:
```json
[
  {
    "S": [
      [
        "0",
        "-1",
        "-5"
      ],
      [
        "1",
        "0",
        "0"
      ],
      [
        "5",
        "0",
        "0"
      ]
    ],
    "P": [
      "1",
      "0",
      "26",
      "0"
    ],
    "C": [
      "1",
      "-6",
      "26",
      "-32"
    ],
    "mu": [
      "3",
      "0",
      "-62"
    ]
  }
]
```
Here coefficient arrays are monic descending order and mu is the moment list. The replay's unsigned integer LCG updates seed=1664525*seed+1013904223 modulo 2^32 (initial 214381), upper triangle entries ((seed >> 19) mod 13)-6; lower entries their negatives. For each n and each of 100 trials form S, T_b=S+bJ. For any matrix M compute traces t_j=tr(M^j), coefficients c_0=1, c_j=-sum_(i=1)^j c_(j-i)t_i/j. Compute mu_j=e^T S^j e by repeated matrix-vector multiplication. At coefficient j odd compare c_j(T_2) to -2 sum_(i=0)^(j-1)c_i(S)mu_(j-1-i), and at j even compare to c_j(S). Replace 2 by b and compare again. All arithmetic BigInt.

Three archive lenses: [separate zero mode](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [marked Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [score-correction ledger](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Shannon's [critical warmup two-mode law](https://github.com/eliottcassidy2000/each-problem/commit/e76daef577d5c7cba74ae26b487ed637400a430b) likewise distinguishes a score-marked contribution from a stationary bulk; the Krylov decomposition here is a finite deterministic counterpart, not a stochastic limit theorem.
