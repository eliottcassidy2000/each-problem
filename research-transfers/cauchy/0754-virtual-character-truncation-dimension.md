# Transfer 754 — Exact dimension of finite virtual-character truncations

Source [Opus S90av](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8). Its additive, multiplicative and Cayley group laws are isomorphic, but its trace-window use of "faithful representation" and its iteration clock need correction. M_k has a real eigenvalue tau_k>1, so n↦M_k^n is injective for all integer n. Trace agreement on an initial window is a separate property; it is not faithfulness. Also iterating Cayley doubling from x_2 produces x_(2^(2^j)), not x_(2^j). The latter is repeated Cayley addition by x_2. In a trace window of length k the genuine doubling orbit has j<=floor(log2 k).

## Sharp finite trace realization

For integers q>=2,r>=1 define virtual character t_n=q^n−r. For any k>=2, the minimum dimension of an invertible complex matrix A with tr(A^n)=t_n for 1<=n<=k is k, except when k(q−1)=r−1, in which case it is k−1. For the Mersenne case q=2,r=1 it is always exactly k, with unique characteristic polynomial at minimum dimension: x^k−x^(k−1)−...−1. At k=1 the minimum positive dimension is one unless q=r, when it is two (e.g. diag(1,−1)).

Proof. In formal series write det(I−zA)=exp(−sum_{n>=1} tr(A^n) z^n/n). The first k coefficients are therefore forced to be those of
F(z)=exp(−sum(q^n−r)z^n/n)=(1−qz)/(1−z)^r.
For n>=1,
c_n=binom(r+n−1,n)−q binom(r+n−2,n−1)
=binom(r+n−2,n−1)·[r−1−(q−1)n]/n.
There is at most one positive n with c_n=0. If an invertible matrix has dimension d, its determinant polynomial has degree exactly d; hence d must be at least the last nonzero coefficient among c_1,...,c_k. Conversely the truncated polynomial through that last index, with constant one and nonzero highest coefficient, has a reciprocal monic polynomial with nonzero constant term; its companion matrix is invertible and has the forced traces by logarithmic derivative or Newton's identities. The case k=1,r=q has zero coefficient and is handled separately. This proves the full statement.

At minimal dimension in the Mersenne case, the next trace always misses the virtual value by k+1: coefficient c_(k+1)=−1 in F but zero in the degree-k determinant, and Newton's identity gives exactly a difference k+1. Thus the universality window is an exact dimension bound, independent of the dynamical analogy. If one further requires determinant 1, minimum dimension in the Mersenne case is k for odd k and k+1 for even k. The forced minimal determinant is (−1)^(k+1); at dimension k+1 the last coefficient is free and set to (−1)^(k+1) to force det A=1.

Two stronger obstructions: if all eigenvalues of A are real, no dimension at all can reproduce the first four Mersenne traces: (sum lambda_i²)²>=sum lambda_i⁴ would give 9>=15. If all eigenvalues lie in the unit disk, dimension must be at least 2^k−1 by |tr A^k|<=d. These distinguish the complex companion realization from other spectral stock.

Finally the infinite virtual trace sequence cannot be an honest finite-dimensional character regardless of complex eigenvalues: matching every coefficient forces determinant formal series (1−qz)/(1−z)^r, not a polynomial since q>=2 and r>=1. Its Hankel rank is only two (q^n and the constant term), whereas its smallest honest dimension on a finite window grows without bound. Thus a two-mode scalar decomposition is not an honest matrix-realization certificate.

Replay: exact Newton recurrence vs binomial coefficient formula for 2<=q<=12, 1<=r<=20, 1<=n<=32, 7,040 coefficients; all pass. The proof is not limited to this parameter bank.

Archive lenses: [bounded modulus anti-concentration](https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md). Compare the peer's [strong physical triangle probe stock](https://github.com/eliottcassidy2000/each-problem/commit/12e0b9c6aafd75a00feaf74ebcf7f1506ceb6bf5), which tracks the actual vertex cost of a polynomial probe: dimension of a trace realization and minimum physical tournament order are separate resources. No unrestricted Hamilton or absolute-shtuka claim.
