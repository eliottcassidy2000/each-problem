# Transfer 958 — the entire distinct-eigenvalue ladder and its marked three-mode sector

Source: [death-star S78 / THM-1858](https://github.com/eliottcassidy2000/math/commit/0658045d4de9241aab797848a1dc5dbc342a9d65). The archived trace obstruction is correct. Its numerical four-decimal test is not an exact eigenvalue multiplicity test. Here we classify the first nontrivial sector, including nonstrong boards, and determine the exact attainable count set at every order. The irreducible three-eigenvalue and simple-spectrum theorems are classical: [de Caen, Gregory, Kirkland, Pullman, Maybee (1992)](https://doi.org/10.1016/0024-3795(92)90178-D), not priority claims.

## Exact theorem
For n>=3 the possible numbers of distinct complex adjacency eigenvalues of an n-vertex tournament are
`{1} union {4,...,n} union ({3} if some prime p|n has p=3 mod 4)`.
For n=1,2 the sole value is 1. More precisely a tournament has exactly three eigenvalues iff it is an ordered join of t doubly regular tournaments all of the SAME order q>=3, with n=tq. The components need not be isomorphic. The common spectrum is
`r=(q-1)/2, z±=(-1±i sqrt(q))/2`.
Its minimal polynomial is `(X-r)^t (X^2+X+(q+1)/4)`; in particular the first nontrivial sector is diagonalizable iff strong.

### Proof
A tournament matrix has tr A=tr A²=0. With only real eigenvalues the latter forces every eigenvalue zero; nilpotence means the tournament is acyclic, hence transitive. Two distinct roots are impossible by reality and the two trace identities (S78). Three distinct roots of a cyclic tournament must comprise a positive real Perron root and a nonreal conjugate pair. There is thus no zero eigenvalue. Put the matrix in ordered SCC form; every diagonal block is itself a tournament, has no zero root, and cannot have fewer than three distinct roots by S78. Each block therefore has precisely the global three roots.

Here is an independent elementary proof of the classical strong classification. Let block size q, Perron root r simple by irreducibility, other roots z,bar z each with multiplicity m=(q-1)/2. If m=1, the block is C3. If m>1, r is the unique simple root; Galois conjugation preserves multiplicity of roots of the integer characteristic polynomial, so r is rational and an algebraic integer, hence integer. The quadratic factor for z,bar z is monic integral: its coefficients are symmetric under Galois and algebraic integers. Since A+A^T=J-I, every eigenvalue has real part >=-1/2 by applying its complex eigenvector to the Hermitian part. The trace gives 2 Re z=-r/m<0, an integer, hence -1. Consequently r=m. If v is the positive Perron vector,
`2r ||v||²=(sum v_i)²-||v||²`.
Equality in Cauchy-Schwarz now forces v constant, so the block is regular. On the zero-sum space A+A^T=-I, and A is normal because AJ=JA=rJ. The quadratic trace equation gives Im(z)²=q/4. Thus on that space AA^T=(q+1)/4 I, while on constants AA^T=r²I. It follows that
`AA^T=(q+1)/4 I+(q-3)/4 J`,
the doubly regular identity. Conversely this identity and regularity give exactly the displayed roots. Since the blocks share r they share q. DRT order satisfies q=3 mod 4 by the off-diagonal integer entry (q-3)/4.

Across SCCs all off-diagonal blocks are J or zero. In the decomposition into the direct sum of zero-sum spaces and constant lines, the first part is semisimple, with only z±; the latter is r I_t+q U_t, with U_t strictly upper triangular all ones. U_t^{t-1} has a nonzero (1,t) entry and U_t^t=0, so its nilpotency index t gives one Jordan block J_t(r). This proves the minimal polynomial and diagonalizability criterion.

If 3 occurs then q|n, q=3 mod4, which implies some prime p=3 mod4 divides n. Conversely the quadratic-residue Paley tournament on F_p is doubly regular for every such prime (the elementary quadratic-character difference sum is -1 for any nonzero shift); take n/p ordered copies. The classical 1992 paper establishes a strong tournament with n distinct eigenvalues for each n>=3. For the complete range, use the explicit nonsingular simple-spectrum construction below of order k-1 and append n-k+1 transitive singleton SCCs for each 4<=k<=n. This gives k distinct roots because the added eigenvalue is zero. The transitive board supplies 1.

## Explicit simple-spectrum construction
Orient all pairs forward in 0,...,h-1 except reverse 0→h-1. Let h>=3 and d=h-2. The characteristic polynomial is
`f_h(X)=X^d(X²+1)-(1+X)^d`.
Indeed the determinant expansion has only cycles containing the return arc; a length j cycle chooses j-2 of the h-2 interior vertices, for j>=3, so p=X^h-sum_{j=3}^h binom(h-2,j-2)X^{h-j}. The constant term is -1; f(-1)≠0.

For f_h, suppose a repeated root x. It is nonzero, not -1 or ±i. Differentiating logarithmically gives
`2x³+(d+2)x²+d=0`.
Every root of f_h has Re x>=-1/2 by the Hermitian-part identity. The real polynomial g(t)=2t³+(d+2)t²+d has exactly one real root: both critical values (at 0 and -(d+2)/3) are strictly positive. Since g(-(d+2)/2)=d>0, its real root lies strictly to the left of -(d+2)/2 and is excluded. Its other two roots are conjugate with strictly positive real part by Vieta's sum. But g(x)=0 also gives
`x²+1=2(x+1)/(2x+d+2)`.
For Re x>0, this ratio has modulus less than one, while |(x+1)/x|^d>1, contradicting f_h(x)=0. Thus there are no repeated roots for ANY h>=3. Together with f_h(0)=-1 this proves the desired explicit range without depending on the particular 1992 nonsingular construction. Exact polynomial gcd checks for h=3,...,100 all pass.

## Modular collision law
For odd prime ell, split each DRT block into constants and zero-sum space if ell does not divide q. The decomposition is literal over the field since q invertible. Its zero-sum quadratic has discriminant -q, nonzero; the two roots remain distinct over an algebraic closure. The scalar Jordan block of order t meets one quadratic eigenvalue precisely when ell divides q+1 (because f(r)=q(q+1)/4). When ell divides q, use D=2A+I on each diagonal block. From the regular DRT identity S²=J-qI, SJ=JS=0 for S=2A+I-J, one gets D²=J and D³=0 modulo ell. On the ordered join the shifted whole matrix has cross blocks 2J, and their products with D and with one another vanish modulo ell since DJ=JD=0 and J²=0. The square is therefore diagonal with t copies of J, of rank t. The cube vanishes. Exactly t Jordan blocks of size 3 occur at this coalesced eigenvalue, no larger ones. This is stricter than just a characteristic-polynomial collision.

## Counting and implications
If D_q is the number of unlabeled DRT classes, L_q their labeled count, the exact three-root stratum of A000568 has size sum_{q|n,q=3 mod4} D_q^{n/q}; labeled size sum n!/(q!)^(n/q) L_q^(n/q). There is no division by t! because SCC order is canonical. Hamilton-path counts multiply over that ordered word. For q=3 every factor is C3: H=3^t; the labeled count is n!/3^t. More generally the number of possibilities may be large despite identical full Jordan form. The exact arithmetic prime-divisor gate depends on existence of a prime 3 mod4, not its exponent; n=9 passes despite being a square. For every Fermat number F_j with j>=1, prime factors are 1 mod4 because the multiplicative order of 2 divides 2^(j+1) and is exactly 2^(j+1); consequently the gate is absent regardless of primality. F_0=3 is the exceptional initial rung. This cannot establish primality.

## Replay and connections
Integer Newton identities plus gcd(p,p') (not floating eigenvalues) on every labeled board of orders 1–6: 33,867 checks, 44 characteristic polynomials. At n=3 exactly two boards have three roots; n=6 exactly 80; at n=4,5 none. Twelve literal Paley ordered-join polynomial checks for q=3,7,11,19 and t=1,2,3 match the formula.
- [Marked vs unmarked Jordan similarity and Ferrers gaps](https://github.com/eliottcassidy2000/math/commit/cc11087a8e8b7911764e71b74617a9195bd706e8): the nontrivial scalar Jordan block is a named transport defect, invisible to a set of eigenvalues.
- [Diametral cut switching and Hadamard designs](https://github.com/eliottcassidy2000/math/commit/a9e1aac9e19d69dafe5a12ef6d4405db68fb3e99): the three-mode gate is a skew-Hadamard divisor gate rather than a universal ordinary Hadamard test.
- [SCC Hamilton-product ledger](https://github.com/eliottcassidy2000/math/commit/85193160c34c32ec392e1ac42559cf4474f856fb): one exact factorization is multiplicative in H, another additive in spectral multiplicities, and Jordan length retains their ordered coupling.
- [Peer determinant-marked local eigenvalue lifts](https://github.com/eliottcassidy2000/each-problem/commit/294e2c78e219ba4a19c9575a1e56e39a32eb3f23): reducing at a ramified prime is a different observer than powering eigenvalues; the modular size-3 blocks identify the extra marked obstruction.
No general H-spectrum completeness, Hadamard existence, or Fermat-prime finiteness follows.
