# Two-extra clock: signed first collision, ordinary positive all-length injection

Following [one-extra mixed-sign analysis](https://github.com/eliottcassidy2000/each-problem/commit/51fa62dfc269648744a0f3bbfea1c803cd586c09), fix r odd steps and exactly r+2 halvings. An exponent schedule has two excess ones (possibly at the same site).

## Signed sharp failure

At r=2 the two signed words (3,1; +,+) and (2,2; −,−) have constants 11 and −7, congruent modulo 9 but not equal. For x≡29 mod32, the positive branch starts at x, while the negative-sign branch starts at x+2. Their endpoints coincide, since

(9x+11)/16=(9(x+2)−7)/16.

Both prescribed exact odd-step exponent counts hold by substitution; for example 29→11→17 and 31→23→17. The incoming paths are genuinely distinct. At r=1 the single exponent 3 and signs ± give distinct residues mod3, so r=2 is the first signed failure. It is a contracting clock, not an ascent counterexample.

## Ordinary positive: exact injection at EVERY r

With signs all +, write p_i=2^{E_i} where E_i∈{0,1,2} is the number of extra halvings strictly preceding odd step i (zero-based). Then p_0=1, and p_i∈{1,2,4}. The affine constant for a schedule is C=Σ_i 3^{r-1-i} 2^i p_i.

Suppose two schedules with constants C and C' are congruent modulo 3^r. If their p_i agree for all i, the schedules agree (the last exponent is determined by the common total r+2). Otherwise choose the greatest index j at which p_j≠p'_j. After stripping the identical later terms, divisibility by 3 forces p_j−p'_j≡0 mod3. The only possible distinct pair is {1,4}. Exchange the schedules if necessary, so p_j=1 and p'_j=4. Monotonicity forces p_i=1 for every i≤j. The difference at j is −3; the carry into i=j−1, after factoring out 2^i, is −2. At each preceding index the new carry numerator is therefore 1−p'_i−2=−1−p'_i. Of p'_i=1,2,4 only p'_i=2 makes this divisible by 3, and then the numerator is −3, propagating the identical normalized carry −2 to the preceding index. Thus p'_i=2 is forced for ALL i<j, contradicting p'_0=1. (j=0 itself is impossible.) Hence all p_i agree and the schedules are identical.

This proves all binom(r+1,2) ordinary positive schedules have different target residue classes modulo 3^r. The exact source valuation class of each schedule is one residue mod 2^{r+3}, among odds (endpoint oddness selects 3^r x+C≡2^{r+2} mod 2^{r+3}); these classes too are disjoint because the actual ordinary valuations are deterministic. Their source density among odds is binom(r+1,2)/2^{r+2} and target density binom(r+1,2)/3^r.

A same-endpoint equality with r odd steps and r+2 total halvings forces equal schedules and equal starting integers. This contrasts with the signed first collision, and with the independently signed one-extra normal form. It is a fixed-clock inverse uniqueness theorem, not a claim that an arbitrary orbit enters or exits these clocks, and not a proof of Collatz convergence.
