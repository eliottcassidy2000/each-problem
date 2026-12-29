# S167: multiplicative cubic guard norm roots
Transfer 538/5415, index 5184. [Archived source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/norm/NOTE.md).
Let f=x³-x²-x-1, alpha its real root, C(s,u,d)=(u,s+u+d,s), z=(alpha²-alpha)s+alpha u+d, N(v)=Norm(z). Archive proves every nonnegative nonzero norm-K vector has a unique inverse-descent root R_K in u<s+d, with coordinate sum <= (1792K)^(1/3), and R_1={(0,0,1)}.

**Theorem.** |R_K| is exactly the number of integral ideals of norm K in Q(alpha). It is multiplicative, with Euler product sum_K |R_K| K^-s = zeta_Q(alpha)(s) for Re(s)>1. This describes endpoint states, not tournament realizations.

Proof. f irreducible by rational-root test, signature (1,1), discriminant -44. Z[alpha] is maximal: a proper index would be 2, giving field discriminant -11. The classical Minkowski ideal-class bound for signature (1,1), degree 3, is (4/pi)(6/27)sqrt(|disc|). At -11 it is below 1, impossible even in the principal class. At -44 it is below 2, hence every ideal class contains an ideal of norm 1, proving class number one.

Every z in O=Z[alpha] with positive real embedding has its coordinate vector eventually nonnegative under multiplication by alpha: C is primitive, alpha is its simple Perron root, the other two eigenvalues have modulus alpha^(-1/2), and the positive left eigenvector is exactly z as a real linear functional. Thus C^j v tends projectively to the positive right Perron ray. Every ideal has a generator z of positive real embedding after changing sign if needed. Its norm is positive because other embeddings are conjugate, and equals ideal norm. Eventual nonnegativity and archived descent give a root of that norm.

Positive-real units are precisely alpha^Z: apply eventual positivity to a unit (norm 1), descend using R_1={(0,0,1)}, whose algebraic image is 1. Hence any two positive generators of a given ideal lie in the same alpha orbit. Conversely each root generates its ideal and distinct roots cannot lie in one orbit by archive uniqueness. This proves bijection. R_1 is checked by enumerating triples with sum<=12 in strict root cone from archive's bound.

## Prime-power count
Dedekind factorization applies because O=Z[alpha]. At p=2, f=(x+1)^3 modulo 2, one degree-one prime totally ramified. At p=11, f=(x-7)^2(x-9) modulo 11, two distinct degree-one primes. Away from 2,11:
- irreducible cubic: Euler factor (1-t³)^(-1), one root if 3|j, zero otherwise.
- linear times irreducible quadratic: ((1-t)(1-t²))^(-1), floor(j/2)+1 roots.
- three distinct linear factors: (1-t)^(-3), binom(j+2,2) roots.
- p=2: (1-t)^(-1), 1 for all j.
- p=11: (1-t)^(-2), j+1 roots.

Counts multiply for arbitrary K. Existence of a norm state is equivalent to every inert prime exponent being a multiple of three. In particular all 2^j have one root, 11^j have j+1, 47^j have binom(j+2,2). Primitive root count is sum_{d³|K} mu(d)|R_(K/d³)|, since C is unimodular and N cubic. Its Euler factor is (1-t³) times each local factor. Primitive states cannot have inert prime divisors, and at p=2 cannot have norm exponent >=3.

100 exact comparisons through K=100, directly counting strict root cone triples with sum<=56 (archived bound) and multiplying local f factorization counts using primes<=100. First 20 counts: 1,1,0,1,0,0,1,1,0,0,2,0,1,1,0,1,1,0,1,0. All agree.

## Cross-topic registers
[Octonion covers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/octonion/NOTE.md) distinguish a composite cover from one orbit; [divisor lattices and aliquot trees](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/aliquot/NOTE.md) supply literal prime registers; [honeycomb return law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/honeycomb/NOTE.md) distinguishes local colors from global return. Peer [divided-power Jordan clock](https://github.com/eliottcassidy2000/each-problem/commit/d564535f93d9e762f6d6847eb0baaab177104ed3) likewise retains multiplicities rather than a single scalar norm. No full Chan–Pak or Collatz proof.
