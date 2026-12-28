# Transfer 927 — every flat multinacci binary mountain

Source [opus:2026-03-16:S90bb](https://github.com/eliottcassidy2000/math/commit/83abc11ca2776d2b77a125ff28c6454bea624a84), the triple of inverse tribonacci powers sums to one. Let τ=τ_k>1 satisfy Σ_{i=1}^k τ^{-i}=1, k≥2.

**Theorem.** Every finite binary sequence b_1,...,b_N satisfying Σ b_i τ^{-i}=1, after trailing zeros are removed, is exactly
 (1^{k−1}0)^j 1^k, j≥0.
Thus its final nonzero exponent is k(j+1), and the count of terms is k+j(k−1). In particular a flat sum with exactly k distinct positive inverse powers has exponents 1,...,k, uniquely. For k=3 this makes the archived flat triple unique *among all triples of distinct integer powers of τ_3*, not merely consecutive powers.

Proof. Prepend position zero, set to 0. A substring 0 1^k can be replaced by 1 0^k without changing value, since τ^{-i}=Σ_{h=1}^k τ^{-i-h}. Each carry reduces the number of ones by k−1. If the process stops with no leading 1, no k consecutive ones remain: the first such run would have a preceding zero. But the maximal value of a finite k-run-free sequence with no leading 1 is strictly less than 1: split into length-k blocks; each is bounded by 1^{k−1}0, whose infinite repetition sums to (Σ_{i=1}^{k−1}τ^{-i})/(1−τ^{-k})=1. Hence carrying terminates at 1 at index zero with every later bit 0. Reverse the actual carries. The very first reverse move splits this bit into 1^k. In any sequence (1^{k−1}0)^j1^k, adjacent nonzero sites are separated by at most two positions, so for k≥2 only the rightmost nonzero bit has k following zeros. It is therefore the sole legal reverse splitting position. Splitting it produces exactly the next j. This proves classification, existence and uniqueness. 

The relation is a literal finite carry theorem for the multinacci analogue of Zeckendorf/Ferrers diagrams. It does not identify the nonintegral angles with a discrete Coxeter reflection group, nor interpret arithmetic triples as Bott periodicity.