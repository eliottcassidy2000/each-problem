# A single mixed multiplier with a finite exact observation tape

For any fixed integer k>1 let k=∏_(p∈P) p^b_p, r=|P|. The two-observation map n→(s(n),s(kn)) can collide for mixed k. But the tape s(n),s(kn),...,s(k^(2^r−1)n) is always injective and has an explicit inverse, without a valuation search.

Write n=m∏ p^a_p, gcd(m,k)=1, and q_p=p^b_p. Set C=σ(m)/∏(p−1). Then
σ(k^j n)=C ∏_(p∈P)(p^(a_p+1) q_p^j−1).
Hence s(k^j n)=Σ_(S⊆P) A_S (q_S)^j, q_S=∏_(p∈S)q_p.
For S≠P, A_S=C(−1)^(r−|S|) ∏_(p∈S)p^(a_p+1); for S=P subtract n from that expression.
The 2^r positive integer bases q_S are distinct by unique factorization. Vandermonde inversion on the first 2^r time samples determines all coefficients exactly over Q. When r>=2 the empty coefficient yields C=(−1)^r A_empty>0 and each singleton gives p^(a_p+1)=−A_{p}/A_empty. Finally n=C ∏p^(a_p+1)−A_P. For r=1 the singleton is the full coefficient and mixes n, but the archived two-observation prime-power inverse already resolves that case.

For arbitrary proposed tape one can check C, powers and divisibility, recover candidate n, and re-encode every sample. Thus no profile ambiguity remains. The 2^r observation count is sufficient, not claimed minimal. The same proof shows that no two distinct sources can agree on 2^r consecutive samples beginning at any nonnegative j, by multiplying each coefficient by q_S^j before inversion. One can also use any 2^r distinct nonnegative sample times: generalized Vandermonde on positive distinct bases is invertible (Descartes' rule of signs on a nonzero polynomial with at most 2^r terms).

Inherited source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/ALIQUOT_OBSERVERS.md. Its q=40 collision separates at later tape positions; the new theorem keeps the multiplier fixed rather than introducing new prime-specific observations. No aliquot termination or prime untouchability result.
