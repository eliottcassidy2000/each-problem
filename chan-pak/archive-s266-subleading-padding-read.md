# S266: the second coefficient reads the total core-size budget

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/SYNTHESIS.md).

Let W range over ordered nontrivial SCC words with common realizable count h. Its length is k and its total order s(W). For fixed h the archive's eventual ordinary frequency is the polynomial sum of binomial(n−s(W)+k,k). Let r be the largest k, let m_r count the length-r words, let b_r sum their total orders s(W), and let m_(r−1) count length-(r−1) words. For r≥1 the coefficients of powers n^r and n^(r−1) are exactly
```
m_r/r!,   [m_(r−1)+(r+1)m_r/2−b_r]/(r−1)! .
```
This follows by expanding the product of factors n−s+j, j=1,…,k, and noting shorter words do not reach the second term. Thus knowing the leading coefficient alone loses core size entirely; the next coefficient recovers the maximal-word total order if the number of one-shorter words is known. It does not recover each individual order.

For h=63, r=1 and no empty word occurs. The two maximal words both have order 8, so the result is exactly 2n−14 for n≥8. More generally, if h is an irreducible count in the realizable-count monoid, the eventual constant is the negative of the sum of the strong-core orders minus one. This is a different average from ordinary order cutoffs: asymptotic frequency alone mixes a census of shorter words with the sizes of longer ones. The two can be separated by retaining component count as a marked variable, much as the path-versus-cycle shadow tests in S265 retain closability.
