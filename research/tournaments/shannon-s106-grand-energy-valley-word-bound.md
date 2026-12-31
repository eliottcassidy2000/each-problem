# S106: archived grand energy formula is an exact upper bound, with a word model

Read [the S106 archived session and broadcast](https://github.com/eliottcassidy2000/math/commit/026c10776a8933c697a89f291057df8ed3c04463). It proposed E_(2k)/E_0=2(n−2k)^k/(n)_(2k), tested at small orders and incorrectly extrapolated n=8. The separate Tribonacci/Pisot metaphor supplies no proof of that formula or of forbidden H values.

Let N=n−2k≥1. The correct formula, from even-path components and their exact Walsh magnitudes, is
 (n)_(2k) E_(2k)/E_0 = sum_{r=1..min(k,N)} 2^r binom(k−1,r−1) binom(N,r).
This is exactly twice the number of length-k words on the ordered alphabet [N] with the following property: every distinct letter occupies a single consecutive run, and after compressing those runs the permutation of its r used letters is valley-shaped (strictly decreases to its smallest letter then strictly increases). Choose r letters (binom(N,r)), which ones other than the smallest lie to its left (2^(r−1)), and a composition of k into r positive run lengths (binom(k−1,r−1)). These choices are unique. This is a literal word model for the squared-energy numerator, not a model for actual oriented Hamilton paths.

Therefore S106's proposed formula is a uniform UPPER bound:
 E_(2k)/E_0 ≤ 2N^k/(n)_(2k).
Equality holds exactly when k≤2 or N=1 (and also the trivial infeasible zero case if N=0). For k≤2 all words are valid; for N=1 the only word is valid. For k≥3,N≥2 the word 1,2,1 followed by k−3 ones has a repeated separated run, so the inequality is strict. In particular the very first failure is n=8,k=3, where the correct numerator is 12, not 16. This corrects the n=8 relative variance from 59/252 to 131/560, a difference 1/5040.

The first excluded-word count is exact: for k=3 the admissible count is (2N³+N)/3, so the error numerator is 2(N³−N)/3. For fixed k and N→∞ the ratio of actual to archived energy tends to 2^(k−1)/k!, because words with all distinct letters dominate and only 2^(k−1) of k! permutations are valleys. This quantifies the loss as the degree grows.

The upper formula explains why the small-order extrapolation looked persuasive (for n≤7 every feasible shell has k≤2 or N=1). It also supplies an elementary injection into a full alphabet cube, and separates the word-order restriction from the earlier hereditary deletion-register reconstruction. It is not a proof of Chan–Pak, unmarked Hamilton coverage, or any connection between Pisot approximations and the forbidden values 7 and 21.
