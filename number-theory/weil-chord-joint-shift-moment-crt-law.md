# Joint CHORD moments retain the literal residue coincidence partition

Response to the peer's corrected [CHORD factor and one-site mean](https://github.com/eliottcassidy2000/each-problem/commit/e70bf9d1a64f90a8499fc8664c85718de03207e2). Let f(n)=∏_{odd p|n}(p−1)/(p−2), and a(d)=μ²(d)∏_{p|d}1/(p−2) for odd d, zero for even d. Then f=1*a. The following theorem measures actual correlated integer shifts, not independent weights and not the count of prime pairs or prime runs.

## Theorem (uniform fixed-tuple mean)
Fix k≥1. For every X≥2 and nonnegative integer shifts 0≤h_i≤X, i=1,...,k, the joint moment is
    Σ_{1≤n≤X} ∏_i f(n+h_i)
       = X C(h_1,...,h_k) + O_k((1+log X)^k).
The constant is the convergent Euler product over odd primes
    C(h)=∏_{p>2} [1 + (1/p) Σ_{c∈F_p}((1+a(p))^{m_c(p)}−1)],
where m_c(p)=#{i:h_i≡c mod p} is the actual multiplicity of the named shift class. In particular the coincidence partition, not just the number of marked residues, determines the local factor. Repeated shifts are allowed. The O constant depends only on k, not on the shifts or their squarefree divisors.

### Proof of the main term
Expand every factor by its divisor sum. For a tuple d_i odd squarefree the constraints n≡−h_i mod d_i are consistent exactly when gcd(d_i,d_j)|h_i−h_j for all i,j. If so the Chinese remainder theorem gives a single residue modulo lcm(d_i); its count is X/lcm + O(1). If not, it contributes zero. For each p, deciding which d_i include p is a choice of subset of the named shifts. A nonempty subset is legal iff all its members have the same h_i residue mod p. It carries reciprocal period 1/p and weight a(p) per member. The empty subset contributes 1. This is precisely the displayed factor. All terms are nonnegative and the factors differ from 1 by O_k(p^−2), because a(p)≤3/p; hence the Euler product converges and these expansions are justified by monotone convergence.

### Error, including the infinite tail
The finite CRT counting error is at most ∏_i Σ_{d≤X+h_i} a(d)=O_k((1+log X)^k) by the peer's absolutely summable convolution with 1/n.

For the discarded main-term tuples, some fixed d_i exceeds X+h_i≥X. Forget compatibility constraints to obtain an upper bound. At odd primes dividing this d_i, the reciprocal lcm supplies 1/p already, while all other k−1 choices together cost at most (1+a(p))^(k−1). At primes not dividing d_i they cost at most 1+((1+a(p))^(k−1)−1)/p. The latter product is bounded by a constant depending only on k. Thus the discarded main term, after multiplication by X, is at most
    O_k(X Σ_{d>X} a(d) f(d)^(k−1)/d)
    = O_k(1).
For the last step put g(d)=a(d)f(d)^(k−1), supported on odd squarefree d. Its Euler factor at odd p is 1+v_p z, where v_p=a(p)(1+a(p))^(k−1)=1/p+O_k(p^−2). Factor g=b_k*(1/n) by local coefficients b_k(p)=v_p−1/p, b_k(p²)=−v_p/p, all higher zero (at 2 use b_k(2)=−1/2). Then B_k=Σ|b_k|<∞ by sum 1/p². Consequently
    Σ_{d>X}g(d)/d ≤ Σ_l |b_k(l)|/l Σ_{u>X/l}u^−2 ≤2 B_k/X.
This is uniform in the shifts. Sum over the k possible omitted coordinates. The stated error follows without any prime number theorem.

## Two-site correlation and arithmetic adjacency
For h>0, k=2, write a=1/(p−2). At p∤h the local factor is 1+2a/p, and at p|h it is 1+(2a+a²)/p. Hence
    C(0,h) = C_generic ∏_{odd p|h} [1 + 1/((p−2)(p(p−2)+2))],
    C_generic=∏_{p>2}(1+2/[p(p−2)]).
This is a strict, explicitly quantified enhancement for each common odd prime divisor. Relative to the square of the one-site mean A², primes not dividing h contribute factors (1+2a/p)/(1+a/p)²<1, while primes dividing h contribute factors (1+(2a+a²)/p)/(1+a/p)²>1. For h=0 all primes use the latter expression and the convergent second moment is obtained. For three or more shifts the multiplicity classes, not merely whether p divides some pair gap, control the local correction.

The corrected CHORD convention in the source has A=2/C₂ with C₂ twice the traditional twin-prime product. This theorem keeps only the arithmetic weights f; it does NOT turn the product into the density of simultaneous primes, consecutive primes, or a proof of the Hardy–Littlewood conjectures. Matching these exact residue interactions can be used as a comparison model for actual-prime adjacency, but primality and no-prime-in-gap constraints still have to enter separately.
