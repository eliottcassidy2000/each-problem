# Collatz renewal return fence with non-smooth endpoint cofactors

This extends [Euler's growing dwell-time argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798333386214359) and complements the [fixed-bank S-unit result](https://github.com/eliottcassidy2000/each-problem/commit/1ecc900bcf834085136b975abe5f55a7539e2706). In particular a cofactor as large as a fixed power of the logarithmic start height does **not** change the leading 1/2 coefficient. No constraint is imposed on the intermediate mantissas.

Use the literal odd renewal boundaries n_i+1=2^t_i m_i, m_i odd, with a_i=v₂(3^t_i m_i−1), so 2^(a_i+t_(i+1)) m_(i+1)=3^t_i m_i+2^a_i−1. Write m_0=u A with A supported on a fixed finite odd prime bank P, and m_r=v Z with Z supported on a fixed finite odd prime bank Q; u,v are positive odd integers, not assumed smooth. Put
```
B = 2 + t_0 + log m_0,
U = 1 + log u,
W = 1 + log(max(u,v)/gcd(u,v)).
```
There are effective constants C,κ,c>0 depending only on P,Q such that, for sufficiently large B, both of the following cannot hold on a positive renewal block of length r≥1:
```
U [C (log(2B+2))²]^r ≤ κ B,
W log B ≤ c B.
```
Consequently if log u≤B^(α+o(1)) for fixed 0≤α<1 and W log B=o(B), a return requires r≥((1−α)/2−o(1))log B/log log B. For example, u,v≤exp((log B)^K) for fixed K retain the original 1/2 coefficient. If u=v then W=1 regardless of the size of the shared factor.

## Two valuations, but one varying rational factor each time

Let E_j=Σ_{i<j}(a_i+t_(i+1)), S_j=Σ_{i<j}t_i, and telescope 2^E_j m_j=3^S_j m_0+C_j, where C_0=0 and C_(j+1)=3^t_j C_j+2^E_j(2^a_j−1). For j≥1 the carry is odd. In its expanded sum, 2^(E_i+a_i)≤2^E_j and the sum of the t indices later than i is ≤E_j. Thus C_j≤j·6^E_j and j≤E_j, with no horizon-dependent constants. Also S_j+t_j≤t_0+E_j. Let D_j=3^t_j C_j−2^E_j; it is odd and nonzero, with D_0=−1, and its logarithmic absolute value is O(1+E_j).

The first valuation is v₂(3^(S_j+t_j)m_0+D_j)=E_j+a_j. The product used in [Yu's rational-height bound](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/89/4/110761/p-adic-logarithmic-forms-and-group-varieties-ii) has fixed bases 3 and P and **one** varying base −u/D_j, of exponent one and logarithmic height O(U+E_j). It is essential not to treat u and D_j as separate height factors. Since D_j is odd and the difference is nonzero, Yu gives E_j+a_j ≤ C_P(U+E_j)log(B+E_j+2). For the second valuation, 3^(S_j+t_j)m_0+C_(j+1) has valuation E_(j+1). Use the single varying rational −u/C_(j+1) instead, with height O(U+E_j+a_j), from the carry recurrence; all large exponents are still O(B+E_j). The result is
```
U+E_(j+1) ≤ C_P' (U+E_j)[log(B+E_j+2)]².
```
Under the first smallness condition, bootstrap E_j≤κB for j≤r, taking κ≤1 and C large enough. Both linear forms used in Yu are nonzero because the physical odd renewal numerators are positive.

## Real discrepancy uses only the reduced cofactor ratio

The positive ratio X=2^E_r m_r/(3^S_r m_0) is 1+C_r/(3^S_r m_0). Since S_r≥t_0 and log C_r=O(E_r+1), a sufficiently small fixed κ gives 0<X−1≤exp(−c₁ B) for large B. On the other hand X is a product with fixed rational bases in {2,3}∪P∪Q and one varying rational v/u (exponent one, height W−1). All fixed-base exponents are O(B): use E_r≤κB, S_r≤t_0+E_r and log m_r≤log m_0+S_r log 3+1. The real [Matveev bound](https://www.mathnet.ru/eng/im314) implies X−1≥exp(−C_(P,Q) W log B). A small enough c rules out the second condition together with the first. Taking logarithms of the first gives the dwell coefficient above. This argument says nothing about arbitrary prime supports, unbounded cofactor heights, or Collatz convergence.

Archive parallels: [Berggren fixed-twist depth](https://github.com/eliottcassidy2000/math/commit/6f20e1bfb4aa941b5b7d6476368579e12782712c) prices a marked return by the local register rather than raw degree; [Pollock's rational correction cutoff](https://github.com/eliottcassidy2000/math/commit/4c0811cb61ec1f8e0ce3df6289b79b7322b2202f) keeps the single residual after subtracting the deterministic part; [marked-tower logarithmic second term](https://github.com/eliottcassidy2000/math/commit/52c9fcec78ff75fb21887dd7924982a4c1ece62c) suggests reading a multiplicative one-step tariff on a logarithmic height clock.
