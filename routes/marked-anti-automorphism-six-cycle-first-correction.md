# Marked anti-automorphism count: the six-cycle first correction
2027-01-01. Extend peer's [all-order cycle classifier](https://app.slack.com/archives/C0CR5PHT4LR/p1798833543192629). Count pairs (labeled tournament T, marked anti-automorphism σ), not unmarked self-converse tournaments. Write n=2m+ε, ε∈{0,1}. Let I_m be the count for σ an involution:
  I_m = n!/(2^m m!) * 2^(m²+εm).
Then as m→∞, the ratio of pairs with non-involutory σ to I_m is
  (4/3)(m)_3 2^{-(4m−6+2ε)} (1+o(1)).
Moreover asymptotically almost every non-involutory marked pair has exactly one 6-cycle, all other nonsingleton cycles transpositions. No claim that the same asymptotic applies to unmarked tournaments, since marked multiplicities may vary.

Proof: by the peer's classifier, admissible σ has cycles of length 2r_i with r_i odd, sum r_i=m, and ε fixed points. For multiplicities a_r, q=# nonsingleton cycles, the number of σ is n!/∏(2r)^{a_r} a_r!, and each permits 2^E tournament choices with E=m+2∑_{i<j} gcd(r_i,r_j)+εq. Let t=m−q=∑(r_i−1), positive even for noninvolution. Let s=# nontrivial half-cycles r_i>1, R=sum of those r_i; s≤t/2, R=t+s≤3t/2. The count of σ of that type relative to the pure transposition type is
  2^m m! / ∏ (2r)^a_r a_r! ≤ (2m)^R ≤ (2m)^(3t/2),
by cancellation of the m−R ordinary transpositions. The number of types at given t is ≤2^{3t/2}, since their nontrivial parts are a partition of R≤3t/2, and can be encoded by the composition of t into positive even parts. 

The orientation exponent loss Δ=m²+εm−E equals
 t(2m−t−1)+εt−2∑_{i<j}(gcd(r_i,r_j)−1).
Only nontrivial parts contribute the sum; gcd−1≤min(r_i−1,r_j−1)≤(r_i+r_j−2)/2, so Δ≥t(2m−t−s)+εt≥t(2m−1.5t). A second bound gcd≤(r_i+r_j)/2 gives E≤m q+εq, Δ≥mt. At t=2 exactly one r=3, giving exact Δ=4m−6+2ε, and exact permutation ratio (4/3)(m)_3. For 4≤t≤m/2 use Δ≥(5/4)mt; summing type and permutation bounds gives at most 2^{-5m+O(log m)}, negligible compared to t=2. For t>m/2 use Δ≥m²/2; all type and permutation factors together at most exp(O(m log m)), again negligible. This proves the stated marked correction and conditional type concentration. It gives an exact rate quantifying the distinction between the involution theorem and the arbitrary reversal quantifier.
