# S255: semisimple ternary Collatz register and exact simple-pole accepted-path receiver

Source: [S255 finite/infinite carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session255_modular_collatz_20261111/finite_infinite/PROOF.md), F5 and F5c. Its characteristic determinant records cyclotomic blocks but explicitly leaves Jordan form and accepted-path pole cancellations unresolved. Here we close that question for the **pure ternary register without an added driver**. Positive-integer Collatz remains open.

## 1. Exact all-depth minimal polynomial

Let q=3^a (a>=1), ell_j=2*3^(j-1), and A=P_0+u P_1 be the weighted shortcut matrix with f_0(r)=r/2, f_1(r)=(3r+sigma)/2 modulo q, sigma=±1. Over C, for u>0,
    
    A is diagonalizable,
    minpoly_A(X) = (X-(1+u))(X^ell_a-1).

Consequently the identity (A-(1+u)I)(A^ell_a-I)=0 holds as a polynomial in u, for BOTH signs over every commutative coefficient ring. It may have a repeated root at a special complex weight; no semisimplicity claimed there.

### Proof: repeated lower-level eigendirections are killed, not coupled

In Fourier coordinates split into conductor grades j=0,...,a. The positive grade j has one cycle of ell_j even-branch characters, indexed
chi_k(r)=exp(2pi i 2^(-k) r/3^j), k modulo ell_j.
P_0 chi_k=chi_(k+1). P_1 maps it to the grade j-1 character with index k+1 (for j=1 this means the constant) with phase exp(2pi i sigma*2^(-k-1)/3^j).

An even-branch eigenvector at eigenvalue lambda (lambda^ell_j=1) is V_lambda=sum_k lambda^(-k) chi_k. Suppose j>=2 and lambda^ell_(j-1)=1. Group k in triples separated by ell_(j-1). Their target grade j-1 index is identical, and lambda^(-k) is unchanged within a triple. But 2^(-ell_(j-1))=1+c*3^(j-1) mod3^j with c a unit: the order has just tripled (source F5). Their phases thus run through the three cube roots of unity times one common factor. The sum is zero. Therefore
    
    P_1 V_lambda=0 for every eigenvalue already present in the adjacent even grade.

Such top-grade eigenvectors are genuine eigenvectors of A, with no correction or continuation debt. For the remaining lambda, its order does not divide ell_(j-1); it is absent from every lower even grade. It is also distinct from the base eigenvalue 1+u when u>0. By induction the lower space is invariant and diagonalizable; the linear equation (lambda I-A_lower) w=u P_1 V_lambda has a unique solution. The vector V_lambda+w is a genuine eigenvector lifting that distinct grade direction. At j=1 both roots ±1 are distinct from 1+u, so the same lift works against the constant grade. This yields a full eigenbasis at every depth. The top grade includes every ell_a root, and the base eigenvalue is distinct, proving the minimal polynomial. Polynomial dependence of matrix entries on u extends the annihilating identity from u>0 to all coefficient values.

## 2. Exact finite-path denominator and stationary motion

For any initial/final vectors alpha,beta (fixed scalar selectors, not an external automaton), the accepted-path series alpha(I-zA)^(-1)beta has denominator dividing

    (1-(1+u)z)(1-z^ell_a)

for u>0. In particular **there are no repeated cyclotomic poles** even though the characteristic determinant contains nested copies of those factors. This is an actual all-depth numerator cancellation. It does not force every selector to see every simple pole.

Let P=A/(1+u), a stochastic matrix for u>0. Eigenvalue 1 of P is simple; its rank-one projection Pi=1*pi has all rows equal to the unique stationary distribution pi, and the remaining eigenvalues are (1+u)^(-1) times roots of unity. The exact relation is

    A^(k+ell_a)-A^k = ((1+u)^ell_a-1)(1+u)^k Pi,
    pi_t = (A^ell_a_(r,t)-[r=t])/((1+u)^ell_a-1)

for every r,t,k. Thus the unnormalized transient matrix A^k-(1+u)^k Pi is ell_a-periodic, and the actual normalized transient shrinks geometrically at fixed depth. The stationary distribution formula is rational for rational u and does not assume random parity on an individual integer orbit. The probabilities belong to a randomized external register, not a proof of deterministic Collatz descent.

Uniform-depth coupling bound: under Bernoulli odd-symbol probability p=u/(1+u), two copies driven by the SAME bit tape coalesce after a odd steps, regardless of starting residues, because their difference is 3^s 2^-k times the initial difference. Consequently total variation from stationarity is at most Pr(Bin(k,p)<a) (couple the second initial residue to pi). This is a direct depth-varying bound, whereas eigenbasis bounds could have large depth-dependent constants. In particular the binomial tail, not spectral radius by itself, prices the time to erase every ternary memory digit.

## 3. Exact controls and limits

531,432 exact integer matrix-entry checks of A^(ell+1)-(1+u)A^ell-A+(1+u)I=0 at every a=1..5, both signs, u=-2,0,1,2. Independent computation started from the identity matrix and propagated sparse actual transitions, with no Fourier diagonalization. The proof generalizes to all a and every u as the polynomial identity. The special weight u=-2 may have a repeated pole at -1; mixed moduli with nonternary factors and arbitrary matrix-valued driver D_1 may introduce new degeneracies. No claim for those regimes; characteristic ratios alone are insufficient.

Three archive roots: S255 conductor filtering, the old mod6 reverse-tree precision loss, S252's retained binary reset/clock; peer Boxeph's [nested divisor lift](https://github.com/eliottcassidy2000/each-problem/commit/37a60f7d9e4bb39f8648d701b0640a49f7908610) similarly keeps the lift register rather than collapsing equal masses. The exact vanishing of resonant triples is the missing joint Fourier condition here. A 3-adic closure still carries no certificate of rational denominator divisibility or positive integer descent (S255's 1/5 hostile remains). No global Collatz, Chan–Pak or automorphism tower equivalence is claimed.
