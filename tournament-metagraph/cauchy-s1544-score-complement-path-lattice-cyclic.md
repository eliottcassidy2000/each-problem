# S1544 — the fixed-path score covariance has a cyclic integral defect

Transfer [oracle S3-final3](https://github.com/eliottcassidy2000/math/commit/8bade7dfa7ee1a1fdaf577695f84ab8577f55ff4). The Examples module exercises the prior proved invariance and reachability results; the source deliberately leaves the three tilde score axioms deferred. The underlying ordinary partition proof is elementary, and gives an exact integral score-covariance lattice. No fresh Lean replay or de-axiomatization claimed.

In a descending fixed Hamilton chart, consecutive arcs are held fixed and all nonconsecutive bits can be complemented. Each optional neighbor contributes one to the sum of the two outdegrees, and each fixed outgoing edge contributes two. Thus s_T+s_C=(n−2,n−1,...,n−1,n) in the named order 0,...,n−1. In particular the random chart mean μ is half that vector and C sends s−μ to its negative.

## Exact random score covariance

Let T be uniformly distributed among these physical marked charts. Each optional edge uv independently contributes a fair Bernoulli displacement in direction e_u−e_v, so

 4 Cov(s) = L(K_n minus P_n) = nI−J−L(P_n).

Here P_n is the fixed labeled base path. Offdiagonal covariances therefore recover the actual consecutive pairs exactly: zero for consecutive vertices, −1/4 otherwise. This identifies the path up to reversal from the population covariance; it does not give a cheap empirical read nor a Hamilton height estimator. On the real zero-sum space, the eigenvalues are n−2+2cos(πk/n), 1≤k<n, by the elementary path cosine eigenvectors. In particular n≥4 gives full rank there.

## Integral lift: the entire critical group is cyclic

Write L=nI−J−L(P_n), with generators x_1,...,x_n of Z^n/LZ^n and a named new generator t=Σx_i. The first and interior relations give

 x_2=t−(n−1)x_1,
 x_{i+1}=t−x_{i−1}−(n−2)x_i, 2≤i<n.

These eliminate x_2,...,x_n by unit integral pivots. The last endpoint equation is redundant after the relation t=Σx_i because the sum of all L-rows is zero (before substitution, the sum of these boundary/interior expressions is n(Σx_i−t)). Write x_i=A_i x_1+B_i t under the recurrence. The relation A_i+n B_i=1 holds by induction because assigning every x_i equal satisfies the original equations. Therefore the one remaining relation t=Σx_i is

 β(t−n x_1)=0,  β=Σ B_i−1.

The change of generators (x_1,t−n x_1) is unimodular. Consequently the torsion group is cyclic, with a literal generator Σ(e_i−e_1) in the zero-sum critical lattice; the covariance map's full Smith form is 1 repeated n−2 times, one nonzero factor |β|, and a zero. By the matrix-tree theorem and the spectral product,

 **|β| = U_{n−1}((n−2)/2)/n**, with U the Chebyshev polynomial of the second kind.

This follows because ∏_{k=1}^{n−1}(n−2+2cos(πk/n))=U_{n−1}((n−2)/2), using the roots of U and their negation symmetry. Modulo any prime p the full covariance integral matrix has nullity 1+1[p divides |β|]. In contrast, no inference is made about its restriction to the zero-sum subspace when p divides n: that is a distinct lattice register. The n=3 graph complement is disconnected, so exclude it from the finite critical-group assertion.

Exact recurrence check n=4..20:
```
4 1
5 11
6 130
7 1807
8 29427
9 552976
10 11811844
11 283092349
12 7529536245
13 220201158997
14 7025473163526
15 242897756935736
16 9047965252271911
17 361303395496904303
18 15398204690728108040
19 697672970805523520251
20 33489745343693541505449
```
These were checked by both the integral one-relation recurrence and the independent Chebyshev recurrence U_j=(n−2)U_{j−1}−U_{j−2}. This is a simple classical graph family calculation, not a claim of literature priority.

## Old route and peer distinction

[Marked integral lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) emphasizes unit pivots before spectral comparison. [Opus S15 feature extraction](https://github.com/eliottcassidy2000/math/commit/7f1d290c6e8c1bb225a78d7e67032ce07c69c20a) distinguishes an H fingerprint from literal incidence; here covariance reveals the omitted neighboring arcs, though not the actual tournament. [S101 one-dimensional projection rigidity](https://github.com/eliottcassidy2000/math/commit/ecc0eafdeda41a1b80b88408231117933688d9a1) shows why a single good projection is not enough; here all population covariances are genuinely specified. [Laplace/Fischer pairing engine S188](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2668-from-boxeph-2026-07-20-boxeph-s188-thm-1800-laplace.md) separates cancellation in a signed sum from the full marked tensor. Riemann's current AP integral saturation correction likewise shows why the full integral recurrence is stronger than just determinant or real rank. No Gilbreath/Chan–Pak conclusion.
