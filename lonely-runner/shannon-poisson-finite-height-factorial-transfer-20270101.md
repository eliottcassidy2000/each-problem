# Finite-height transfer for rational-clock Poisson law

Source [Lagrange four-step moment proof](https://github.com/eliottcassidy2000/each-problem/commit/18437a8adce2dbfd51eb8243b81160590680076c). I read the full proof; the result below is an independent deterministic transfer lemma, conditional only on its asymptotic residue moment estimates when applied to that law. It does not assume independence of different clocks or require the lcm of the entire clock bank to be smaller than the experiment height.

Let X be the number of successful reduced time classes in any specified large-clock bank of denominators ≤Q, and X_B the analogous count for m independent uniform speeds in {1,...,B}. The ideal X uses uniform residues mod the lcm of all clocks. For each k with B>Q^k,
 (1−Q^k/B)^m E[(X)_k] ≤ E[(X_B)_k] ≤ (1+Q^k/B)^m E[(X)_k].
Proof: for any ordered k distinct clocks their joint event depends only on each speed modulo L=lcm(q_1,...,q_k)≤Q^k. Every residue has between floor(B/L) and ceil(B/L) representatives. Thus its probability is between (1−L/B)/L and (1+L/B)/L; independent coordinates multiply. Sum the pointwise multiplicative bound over each successful tuple then sum over the k clocks. This preserves tiny probabilities relatively, unlike total variation applied to the whole bank. It also applies to arbitrary events involving k marked moduli, not only runner events.

At Lagrange's absolute scale Q=floor(c(n/2)^((n−2)/2)), apply the lemma to the cutoff q>exp(log² n), whose fixed factorial moments tend to λ^k, λ=3c²/(2π²). If log B/log Q→∞, every fixed k has m Q^k/B→0, so all fixed factorial moments transfer and the large-clock count has the same Poisson limit. For small clocks, the sum-of-probabilities bound transfers with k=1, treating q=m,n as full residue-bank events; total probability remains o(1). This gives the same limit for the full count. Conditioning on distinct speeds changes laws by at most O(m²/B), and nonprimitive speeds cost at most Σ_{d≥2} (floor(B/d)/B)^m≤Σ d^(−m)=O(2^−m). Hence for example B≥Q^log n suffices, with no need to grow B above lcm(1,...,Q).

A quantitative finite-moment version gives useful fixed-power heights. For any fixed integer K≥1, if B/(m Q^(2K))→∞, Bonferroni bounds on void probability from the first 2K moments transfer:
 Σ_{j=0}^{2K−1} (−1)^j λ^j/j! − o(1)
 ≤ Pr(X_B=0) ≤
 Σ_{j=0}^{2K} (−1)^j λ^j/j! + o(1).
The width is λ^(2K)/(2K)! (and e^(−λ) is in this interval); so for each specified tolerance choose a fixed K with this width below it, then B≥m²Q^(2K) suffices for asymptotic limsup error. Other count atoms admit analogous factorial-moment sieve intervals; no rate beyond the ideal moment convergence is claimed.

At Lagrange's smaller scale Q=floor(c sqrt(P_n)(n/2)^((n−2)/2)), its ideal large-clock E[X]~λP_n and E[(X)_2]=o(P_n). If B/(m Q²)→∞, the same estimates transfer to finite B, and Bonferroni gives its union probability ~λP_n. For full q=n or m bank, the probabilities transfer directly. The joint event of q=n bank and any large clock depends on lcm(n,q)≤nQ≤Q², so the same multiplicative estimate gives total intersections O(P_n²), using the ideal conditional coupling bound; the q=m bank costs O(P_n/n) alone. All other small clocks have total upper bound o(P_n) and transfer relatively. Distinctness costs O(m²/B)=o(P_n), and nonprimitive cost O(2^−m)=o(P_n) by P_n=Θ(n^(3/2)(sqrt(2)/e)^n). Thus B≥m²Q² already suffices for the rare-scale formula (1+λ+o(1))P_n, including primitive distinct speeds.

In fact the rare-scale height can be mildly lowered: it is enough that B≫mQ for the first moment and that (1+Q²/B)^m times the ideal second moment is still o(P_n), provided B≥Q² or one uses the upper mass bound alone. For a uniform explicit sufficient regime B≥m²Q² is clean. This is a finite-height strengthening of a random law, not pointwise clearance for all given speeds.

## Remove the factor n at the rare scale

The source supplies more than E[(X)_2]=o(P_n): it gives
 E[(X)_2] ≤ C P_n² + P_n n^C exp(−c_2 n) + O(Q^4 exp(−n²)).
Let gamma be any positive number smaller than both c_2 and log(e/sqrt(2)); then the second moment is O(P_n exp(−gamma n)) for large n. Thus B≥C_0 Q² with a fixed C_0>1/gamma suffices: the multiplicative upper factor (1+Q²/B)^m≤exp(n/C_0) is absorbed by this true exponential gap. First moments and n-grid cross moments still transfer relatively because mQ/B and mnQ/B tend to zero. The small-clock and primitive/distinctness steps are unchanged. In particular the rare-scale theorem already holds at constant-times-Q² heights, conditional on the peer source's resonant exponential penalty, rather than requiring B/(nQ²)→∞. A fixed power for every Poisson moment is still a different question.
