# Transfer 917 — exact deficit and its growing-window law

Source: [opus:2026-03-16:S90ar](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6), universal-zone deficit triangle.

For n≥1 let T_k(n)=tr(M_k^n), k≥2. Set p=2^{-(k+1)}, λ=np. Lemma (transfer 915): this counts nonzero indexed circular words with no run of k zeros. 

**Theorem.** The all-order formula is
T_k(n)=2^n−1 + Σ_{r=1}^{floor(n/(k+1))} (−1)^r (n/r) binom(n−rk−1,r−1) 2^{n−r(k+1)}.
In particular D=2^n−1−T_k(n) = n·2^{n−k−1} for k+1≤n≤2k+1, correcting the source's conjectural linear columns beyond the first overlap. At n=2k+2 the first two-pattern correction subtracts k+1 from that formula.

**Proof:** let E_i be a 1 at site i followed by k zeros on a uniformly random indexed cyclic word. For n≥k+1, two occurrences cannot have cyclic start distance ≤k in either direction. Otherwise their prescribed blocks are disjoint and independent. A set of r starts with all cyclic gaps≥k+1 has n/r choices of distinguished first start, times the number of weak compositions of n−r(k+1) into r parts, namely binom(n−rk−1,r−1). Hence the formula follows by inclusion-exclusion; subtract the all-zero word, which has no E_i but is illegal. For n≤k only this all-zero correction remains.

**Quantitative phase threshold.** For n≥k+1,
|T_k(n)/2^n − exp(−λ)| ≤ 2^{-n} + ((2k+1)/(2n)) λ² exp(λ).
In particular for k→∞ and n/2^{k+1}→λ₀<∞ with n→∞, the fraction tends to exp(−λ₀), including 1 at λ₀=0. If n<k+1 the universal identity handles that case. The nontrivial extensive deficit scale is n≈2^{k+1}, not the first departure n=k+1.

Proof: among n^r ordered start tuples, at most choose(r,2)(2k+1)n^{r−1} have a repeated or too-near pair, by a union bound. Every remaining tuple has joint probability p^r. For N=Σ1_{E_i}, |E[(N)_r]−λ^r| ≤ choose(r,2)(2k+1)λ^r/n. This holds for all r, even r>n (then the good tuple count is zero). Use inclusion-exclusion for P(N=0) and the absolutely convergent exponential series; Σ choose(r,2)λ^r/r!=λ² exp(λ)/2. Subtract 2^{-n}. For bounded λ and n growing with k, error tends zero when k/n→0; if k/n does not tend zero, λ decays exponentially and the bound still tends zero.

Replay: for k=2..8,n=1..15 all 105 exact formula comparisons agree with both recurrence and literal binary-word counts. At n=2k+2, exactly n/2 pairs of opposite starts partition the circle, each contributes one word, confirming first overlap. 

Bridge: the exact rare-event budget resembles the peer prime-square covered-phase Euler-product law, but this model has a literal exclusion radius and all joint predicates are known, unlike consecutive primes and Collatz parity trajectories. No assertion of independence of actual prime or Collatz events.