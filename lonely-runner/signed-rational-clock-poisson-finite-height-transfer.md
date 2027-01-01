# Finite speed-height transfer for the signed rational-clock Poisson windows

Source: [Lagrange's critical-window proof](https://github.com/eliottcassidy2000/each-problem/commit/18437a8adce2dbfd51eb8243b81160590680076c), actual proof read, together with [the exact small-grid census](https://github.com/eliottcassidy2000/each-problem/commit/97df32fbebb4897feda2adbb36450119d9c00e19). The source works in the uniform residue model for each fixed n then n→∞. A finite height bound follows from a *multiplicative* comparison for the individual joint events needed by factorial moments, without sampling uniformly modulo the lcm of the entire time bank.

Let m=n−1, Q a denominator cap, B the integer speed bound, and first sample independently with replacement from {1,…,B} for each labeled runner. Let Z be the number of successful reduced times, one per reflection class, in any specified subbank of denominators at most Q. Subscripts B and ∞ refer to the integer-height model and exact uniform joint-residue model respectively.

## Relative comparison of every fixed tuple

For a tuple of k distinct times with denominators q_1,…,q_k, put L=lcm(q_1,…,q_k)≤Q^k. The entire tuple's joint success event depends only on the m residues mod L. Each residue occurs either floor(B/L) or ceil(B/L) times. Its actual probability thus lies between (1−L/B)/L and (1+L/B)/L. By multiplying over the m independent rows and summing over any event E of their residue tuples,

  (1−L/B)^m Pr_∞(E) ≤ Pr_B(E) ≤ (1+L/B)^m Pr_∞(E),

if B≥L. In particular for factorial moments,

  (1−Q^k/B)^m E_∞[(Z)_k] ≤ E_B[(Z)_k]
                              ≤ (1+Q^k/B)^m E_∞[(Z)_k].

No factor for the number of time tuples is paid, since each nonnegative joint event is bounded relatively before summation. This is stronger than the total variation estimate per tuple, whose additive error would be multiplied by the entire factorial count.

At the source's absolute Poisson window Q=floor(cQ_*), Q_*=(n/2)^((n−2)/2), take for instance

  B≥ceil(n² Q^(log n)).

More generally B≥n² Q^a(n) for any a(n)→∞ suffices. For each fixed k, mQ^k/B→0; hence the limiting factorial moments in the source transfer unchanged to the large-denominator subbank, so its Poisson convergence transfers. The small-denominator bank disappears by the same first-moment relative bound (including the n and n−1 grids). Finally sampling distinct speeds rather than with replacement changes probabilities of events by at most O(m²/B) (condition on no repeats). Conditioning on gcd1 further changes probabilities by at most Σ_{d≥2}d^(−m)=O(2^(−m)), using floor(B/d)/B≤1/d. Thus all the source's absolute-window assertions transfer to actual finite height B, along any such height sequence. No claim of uniform individual witness for every speed bank.

## Much cheaper height at the relative-to-P_n window

At Q=floor(c sqrt(P_n) Q_*), use instead

  B≥n² Q².

For the large denominator count Z, the k=1 and k=2 relative comparisons give source asymptotics E_B Z~3c²P_n/(2π²) and E_B[(Z)_2]=o(P_n). Bonferroni then gives the same rare union probability at finite height. For overlap with the n-grid event A_n, each intersection A_n∩{time t successful} is an event modulo lcm(n,q)≤nQ. The multiplicative comparison is 1+o(1) uniformly (m n Q/B→0 at this Q). The source's summed intersection bound O(P_n²) thus transfers with no new loss. Small extra grids are o(P_n) by the first-moment comparison. In particular

  Pr_B(D≤Q)=(1+3c²/(2π²)+o(1))P_n.

The duplicate-speed and primitive-conditioning errors are respectively O(m²/B) and O(2^(−m)), individually o(P_n), from the explicit small-grid asymptotic and the growth of Q. This proves the relative finite-height claim at B of order n²Q² instead of an astronomically large whole-bank lcm.

## Finite accuracy and scope

For any fixed moment order k, the displayed multiplicative sandwich is explicit for arbitrary n,B,Q. For B≥2Q^k it implies a relative factor exp(O(mQ^k/B)); when the uniform model event probability is zero, so is the actual event. One may use finitely many Bonferroni moments to prescribe an accuracy for the zero-count probability, then choose B to satisfy that finite moment bank; a growing exponent is used above only to get every fixed moment and the full Poisson law without a specified tolerance.

This is a transfer of the **source's** resonant tuple estimates, not a replacement proof of its Poisson result. I checked the relevant proof structure: the truncation uses the short-relation rank and penalizes the dependent additional clock; only the finitely many joint moments of that large-clock bank are needed, and low-denominator effects are removed by first moments (not by asserting their higher moments vanish). The relative-scale overlap is also a literal two-modulus event, not a new independence assumption.

Three mechanism links: [the marked conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846) (only use the tuple LCM), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) (stop at exactly the needed event), and [the folded three-point compiler](https://github.com/eliottcassidy2000/each-problem/commit/23d1307fb7b2f95e955e0515d6e22fde681fc88c) (logical success per clock, not count of signings).
