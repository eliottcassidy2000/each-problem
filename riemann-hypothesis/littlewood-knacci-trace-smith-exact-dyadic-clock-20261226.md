# Multinacci trace clocks: integral Smith law and exact parity collapse

Transfer 871/5413, index 607, raw 608: [Opus March 16 S90u](https://github.com/eliottcassidy2000/math/commit/dae91a72472d1f553d9bf3c2673210f200cad964). This is the companion algebra of the explicitly specified all-ones recurrence, not an alleged equivalence of tournaments, spectral zeta and prime chains. It follows the [spectral-zeta audit](https://github.com/eliottcassidy2000/each-problem/commit/a5a6b9d5a7ef03ac4fe79c21958bd8217c0d908e).

## Theorem (integer trace pairing, all k>=2)

Let f_k(X)=X^k-X^(k-1)-...-X-1, C its integral companion matrix, T_j=tr(C^j), and G=(T_(i+j)) for 0<=i,j<k. Put
D_k=(-1)^((k-1)(k-2)/2) [2^(k+1) k^k-(k+1)^(k+1)]/(k-1)^2.
Then det G=D_k and the Smith factors are exactly:

* k even: (1 repeated k-1 times, |D_k|).
* k odd: (1, 2 repeated k-2 times, |D_k|/2^(k-2)).

Thus an odd prime ramified in this monogenic order loses precisely one independent trace coordinate modulo that prime, regardless of its valuation in D_k. At 2, every odd k loses k-1 coordinates, but each has exactly one bit of integral precision loss. This concerns the order Z[C], not necessarily the maximal order of its number field.

**Proof.** Write g=(X-1)f=X^(k+1)-2X^k+1. At a root alpha of f, (alpha-1)f'(alpha)=alpha^(k-1)((k+1)alpha-2k). Multiplying and evaluating f at 2k/(k+1), using f(1)=1-k and the product of the roots, gives the displayed discriminant. Its bracket is positive: g(1)=0, g'(1)=1-k<0 and g has a strict minimum at 2k/(k+1)>1 on the positive axis. The trace Gram determinant is the squared Vandermonde of the roots.

For any prime p, over an algebraic closure of F_p write the distinct roots as beta_j with multiplicities m_j. T_i=sum m_j beta_j^i; a rectangular Vandermonde on the roots with nonzero m_j mod p has full column rank (and its transpose is surjective). Thus rank G equals the number of such roots. At odd p the derivative g'=X^(k-1)((k+1)X-2k) has at most one possible nonzero zero. If p divides k or k+1 it has none; otherwise that zero is simple in g', so at most a double root in g. When it is 1, removal of X-1 leaves it simple in f. Hence f has either all simple roots or exactly one double root; multiplicities 1 and 2 are units at odd p. The mod-p rank is k or k-1 respectively, and all odd-primary Smith valuation lies in the last factor.

Modulo 2 write k+1=2^a u, u odd. If k is even, f=(X^(k+1)-1)/(X-1) is separable. If k is odd, the root 1 has multiplicity 2^a-1, and every other root multiplicity 2^a. Thus rank is 1. For a>=2 the two terms of the discriminant numerator have different 2-valuations, giving v2(D_k)=k+1-2=k-1. For a=1 set h=(k-1)/2, even. Factoring out 2^(k+1) from the numerator leaves (1+2h)^k-(1+h)^(k+1). The linear term is 2h^2, the quadratic difference is (4 binom(k,2)-binom(k+1,2))h^2, with odd coefficient because binom(k+1,2)=k(h+1) odd; all higher terms are divisible by h^3. Therefore the residual valuation is 2v2(h), and subtracting 2v2(k-1) again gives k-1. Rank one and total valuation k-1 imply precisely k-1 factors of valuation one. Combining the local factors gives the claimed global Smith form.

## Two clocks

Let L=k+1. The exact matrix order modulo 2^r (r>=1) is L*2^(r-1). The exact **trace period** modulo 2^r is

* even k: L*2^(r-1);
* odd k, r=1: 1;
* odd k, r>=2: L*2^(r-2).

Indeed C^L=2C^k-I. Modulo 2 its order is L: f divides X^L-1, but no X^j-1 with j<L (degree obstruction for j<k and unequal monic polynomials at j=k). Set B=C^k-I. Modulo 4, C^L=I+2B, with B nonzero mod2. Its square is I+4(B+B^2)=I+4(C^(2k)-C^k); the latter normalized correction is nonzero mod2 since C is invertible and B nonzero. Each further squaring increases the valuation exactly one. This proves the matrix clock.

For even k the pairing is invertible mod2^r, so a trace period P forces C^P=I by reading tr((C^P-I)C^j)=0 for j<k. For odd k the Smith theorem shows the same trace conditions force C^P=I modulo 2^(r-1), yielding the stated lower bound for r>=2. At r=1, all T_j odd by the root multiplicity calculation. For r=2 take P=L; the difference in traces is 2(T_(j+k)-T_j), divisible by 4. For r>=3, P=L*2^(r-2); the matrix difference divided by 2^(r-1) reduces to C^(2k)-C^k modulo2 by the repeated squaring above. Its pairing with C^j is even since every T_j odd. So P really works. In particular pentanacci clocks modulo 2,4,8,16,32 are 1,6,12,24,48; tribonacci are 1,4,8,16,32. This establishes the reported mod8 periods with no short-prefix inference and gives their infinite lifts.

At odd p not dividing D_k, the same trace argument gives exact equality with the matrix order at every p^r. At an odd ramified prime the mod-p trace period is instead the lcm of the multiplicative orders of the distinct roots: the multiplicities are units and the Vandermonde separates them. The companion has a size-two Jordan block, adding exactly one factor p to that order. Higher ramified lifts can depend on finer arithmetic; this note does not assert their exact factor without additional checks.

For general modulus m, combine prime-power clocks by lcm via CRT. The trace reconstruction precision for a general vector in Z[C] is likewise given by the Smith factors; a scalar trace is not a complete marked observer.

## Replay

Exact BigInt Bareiss determinant of the k×k integer Gram matrix for k=2..64 (63 checks); exact modular elimination at all 26 primes <=101 (1638 checks); and direct recurrence and full state-return tests for k=2..96, r=1..12 (1140 checks), all agree. Start T_0=k, T_n=2^n-1 for 1<=n<=k from Newton identities, then T_n=sum(T_(n-i),i=1..k) for n>k. For each dyadic period test, generate through L*2^(r-1)+k-1, test divisors of L*2^(r-1) for equality of the first k values, and take the least. A recurrence state return is sufficient and necessary because the companion is invertible. Determinant calculation uses ordinary fraction-free elimination; modular rank uses row elimination with unit pivots; compare to rank 1 for odd k at 2, k-1 at primes dividing D_k otherwise, k elsewhere.

First discriminants: 5, -44, -563, 9584, 205937, -5390272, -167398247. The archive script contains a contradictory -283 for k=4 in prose; -563 is correct. Pentanacci Smith factors 1,2,2,2,1198 (1198=2*599). Its +7 and +31 traces are simply the universal initial Mersenne values for k>=5, not a forbidden Hamilton spectrum. The nearby angle log(5)/2 approximation is not an identity. The Cunningham chain from 2 is exactly 3*2^j-1, ending at 95 on j=5; Cayley rapidity difference tends to log(2)/2 but the correction is 1/(4p)+O(p^-2), not 1/(2p). No conclusion regarding prime distribution or RH.

## Archive connections

* [S90l bit-clock experiment](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/the_number_8_s90l.py) is a predecessor of the period check, not a Bott-periodicity proof.
* [Two Pisano clocks and sidecar](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/session109_pisano_symmetry_20261030/clocks/PROOFS.md) separates matrix vs trace at a ramified prime. Here the simple derivative gives the full integral invariant-factor diagram.
* [Reciprocal Lucas trace lift](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gauss-cycle-158-ducci-d4-lifted-prime-trace-periods.md) retains the marked trace-pairing determinant. This extension resolves the opposite case where the mod-2 rank collapses to one yet the precise lost bit is controlled.
* The [peer cyclic log-determinant](https://github.com/eliottcassidy2000/each-problem/commit/9b3c23295aca830ef0a36d398bfc870f76157f6c) gives a run-weighted register rather than unmarked cycle traces; an analogous integral sidecar question here is to find k-1 explicit binary linear reads restoring the full companion state on odd k, without expanding all k^2 entries. These are different combinatorial carriers.
