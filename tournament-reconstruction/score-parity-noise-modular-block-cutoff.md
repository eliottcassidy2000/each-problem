# Score-parity noise on large blocks: Gaussian and discrete cutoff together

This extends [Gauss's one-block score-parity cutoff](https://github.com/eliottcassidy2000/each-problem/commit/6b654f371fb1ecb37affb83638662fbb3cd4bfe3). It is a statement about independent tournament edge-flip noise and binary score changes, not about cryptographic security, integer score reconstruction, or Hamilton-count attainment.

Partition n sites into a fixed number k of named blocks of sizes m_a asymptotic to positive fractions of n. A within-block edge flips independently with p_a=(log m_a)/(4m_a)+c_a/m_a for fixed c_a. Cross-edge probabilities p_ij may be nonuniform, provided their maximum tends to zero and their incident sum at each vertex is uniformly bounded. Write X_i in {−1,+1} for the score-parity changes, so the full product is +1. Put η_i=E X_i=∏_{j≠i}(1−2p_ij), and suppose ∑η_i²→Λ². For each pair of blocks assume
```
β_ab = lim ∏_{i∈a,j∈b}(1−2p_ij)
```
exists. Let π be the law on the k block signs obtained by taking the incidence boundary of independent pair signs with means β_ab. Let S be uniform on even block signs and Z standard normal independent of S.

**The full total variation limit against uniform even score parity is**
```
(1/2) E | 2^(k−1) π(S) exp(Λ Z−Λ²/2) − 1 |.
```
The discrete quotient and Gaussian likelihood multiply. In particular their TV distances do not add.

## Example: two blocks and a sparse seam

If the cross probabilities tend uniformly to zero and their total tends to τ, the seam is asymptotically Poisson in the parity read, β=e^(−2τ). Here Λ²=e^(−4c_1)+e^(−4c_2). Under the reference law the two possible even block sectors give likelihood multipliers 1+e^(−2τ) and 1−e^(−2τ), with equal probabilities. At the denser uniform seam p_ab asymptotic to d_ab/n, any d_ab>0 makes that pair's β zero and multiplies each affected vertex bias by exp(−sum_b α_b d_ab), α_b=m_b/n in the limit. Thus one seam scale randomizes global block parity and another damps the Gaussian in-block read. The homogeneous one-block formula is recovered by taking k=1.

## Proof of the product approximation

At finite n let π_n be the *exact* distribution of block signs. It is the incidence boundary of independent pair signs, of means given by the finite products defining β_ab, because intrablock flips disappear when taking the block product. Define ν_n by first sampling σ from π_n, then sampling independent signs of means η_i within each block conditioned to have block product σ_a, independently across blocks given σ. We prove TV(μ_n,ν_n)→0 for the actual boundary law μ_n.

A character can be written as X_S times a product of selected block signs, choosing |S∩a|≤m_a/2 in every block (redundancy at a tie is harmless). Let T be the union of the blocks whose signs are selected. The actual Fourier coefficient is the product of 1−2p_ij over the cut T△S. At fixed |S|, the intrablock factors equal the selected vertices' individual intrablock means up to a uniform relative 1+o(1), since an edge between two selected vertices is only a bounded correction. For cross edges between blocks with the same T-bit, the same argument works by max cross probability →0.

For different T-bits, start with the full seam-character coefficient B_T, the product of the finite β_ab over crossed block pairs. Toggling vertices of S changes factors incident to S, possibly taking reciprocals. The total cross probability incident to S is uniformly bounded at fixed |S|, so the factor relative to B_T is uniformly bounded above. If B_T→0, both the actual coefficient and the reference coefficient are o(n^−|S|/2) uniformly at fixed |S|. If B_T stays positive in the limit, the sum of probabilities over those crossed block pairs is O(1). Only O(sqrt(n)) vertices can have incident probability greater than n^−1/2 in those pairs. For S avoiding these vertices, all crossed-pair corrections are 1+o(1) after division by B_T times the selected vertices' individual cross means. Exceptional S are an o(1) fraction of the choices at each fixed positive |S|, and both coefficients are O(n^−|S|/2) there. At |S|=0 the exact block law agrees.

The reference coefficient is obtained using, within a block, the conditional moment
```
(∏_{i∈S} η_i + σ_a ∏_{i∉S}η_i)/(1+σ_a∏_{i∈block}η_i),
```
where the products use that block's S. At fixed |S|, it is B_T ∏_{i∈S}η_i plus a superpolynomially small absolute error. Summing squared differences over all fixed |S| therefore gives o(1).

For the uniform tail, the actual coefficient is bounded by its intrablock part ∏_a (1−2p_a)^(s_a(m_a−s_a)), s_a=|S∩a|. The reference bound is a constant times ∏_a η_{a,max}^s_a, by the conditional formula and s_a≤m_a/2. The proof of the one-block cutoff bounds the squared intrablock norm by a uniformly summable sequence: for s≤m/log m the contribution binom(m,s)(1−2p)^(2s(m−s)) is at most e^(Cs)/s!, and for m/log m<s≤m/2 the aggregate tends to zero by binom(m,s)≤(em/s)^s. The product and finite number of block characters preserve this tail property. Parseval gives the asserted TV approximation.

## Limit likelihood

Under uniform global even parity, σ is uniform over the even k-sign sectors; within a sector the blocks are independent uniform parity slices. The density of ν_n is
```
2^(k−1) π_n(σ) ∏_i (1+η_i X_i) / ∏_a(1+σ_a∏_{i∈a}η_i).
```
In each reference block one sign is forced and all others fair independent; omitting the forced sign changes ∑η_i X_i by o(1). The remaining maximal summand tends to zero and its total variance tends to Λ². The central limit theorem and uniform Taylor remainder give the log of the product tending to Λ Z−Λ²/2, independent of the finite block sector. Denominators tend to one. Uniform integrability follows either from the coefficient bounds or the bounded product second moment. Applying the TV likelihood identity proves the formula.
