# Prime-power cyclic guard tables: exact mixed-axis augmentation horizon

**PROVED for the full regular table group algebra (classical-style integral filtration argument).** S44, pass 12, latest index 5041. Source: [sharp multivariable ternary augmentation filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023/ternary-newton/MULTIVARIABLE_FILTRATION.md). Extend its elementary abelian ternary scope to mixed orders and every prime.

Let G=∏_{i=1}^r C_{p^{a_i}}, with a_i≥1, R=Z/p^k, k≥1, and J the augmentation ideal in R[G]. Set m_i=p^{a_i}, m_max=max m_i and e=(p−1)m_max/p. Then

    N = Σ_i(m_i−1)+(k−1)e
    J^(N+1)=0,   J^N = F_p · (p^(k−1) Σ_{g∈G}g).

In particular the exact nilpotency index in the regular representation is N+1, and the last nonzero ideal is cyclic additive order p. The last difference reads only the total table sum modulo p. It does not reconstruct the table.

### Proof via integer weight

Write D_i=T_i−1. The monomials D_1^{j_1}···D_r^{j_r} with 0≤j_i<m_i form an integral basis (triangular against powers of each T_i). The relation

    D_i^{m_i}=−Σ_{j=1}^{m_i−1} binom(m_i,j) D_i^j

allows reduction to that basis. Give a term p^v D^j weight ev+Σj_i. For 1≤j<m_i, v_p binom(p^{a_i},j)=a_i−v_p(j): indeed binom(m_i,j)=(m_i/j)binom(m_i−1,j−1), and the second factor is prime to p by the all-(p−1)-digit Lucas criterion (or the mod-p expansion of (1+X)^{m_i−1}).

Each reduction term has valuation-weight plus j at least m_i. To see this, if a_i−v_p(j)=1 then j≥m_i/p and e≥(p−1)m_i/p. If a_i−v_p(j)≥2 then 2e≥m_i. Equality occurs ONLY when m_i=m_max and j=m_i/p. Multiplication by another monomial and addition preserve the lower weight bound (cancellation can only increase coefficient valuation). Every nonzero reduced term modulo p^k has weight ≤N. Therefore every monomial of degree N+1 vanishes, proving J^(N+1)=0. At degree N the only basis monomial that can remain is p^(k−1)∏ D_i^{m_i−1}, times a unit or zero.

Choose an axis of maximal order m. The explicit monomial with that axis exponent m−1+(k−1)e, other axes exponent m_i−1, has degree N. Follow weight-preserving reductions: at each reduction on that axis there is exactly one weight-preserving summand, j=m/p in the relation, dropping its exponent by e and multiplying the coefficient by p times a p-unit. Exactly k−1 such reductions produce the possible top basis term with a unit coefficient. Any other branch would have weight>N and vanish. Thus the top ideal is nonzero and one-dimensional over F_p. Finally mod p, D_i^{m_i−1}=1+T_i+···+T_i^{m_i−1}; multiplying by p^(k−1) makes this equality exact over R. The top element is translation-invariant and its multiples fill exactly the p-element ideal. QED.

For elementary abelian G this reduces to N=(p−1)(r+k−1), recovering S44 at p=3 and its binary precursor at p=2. For axes 9,3,5 cannot apply one common p; do the distinct prime-primary decomposition first rather than summing incompatible local weights. For G=C9×C3 over Z/27 the index is 8+2+2·6+1=23, and for G=C4×C8 over Z/16 it is 3+7+3·4+1=23.

This extends the old all-ring Newton compiler, exact ternary cyclic wrap, and lost harmonic-coordinate distinction using a new shared uniformizer weight. It is a local finite-ring filtration, not an absolute shtuka construction, global Frobenius descent, or native port authentication. Next compare the exact *whole* filtration to the observable stabilizer quotient rather than assuming the last norm survives in every module.
