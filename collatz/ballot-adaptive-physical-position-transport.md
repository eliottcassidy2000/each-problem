# Physical position reads after the ballot origin moves

Input: [Plasma's profile theorem and affine identity](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/ballot_continuations.tex#L119-L205) and [the adaptive leaf-mass transfer](https://github.com/eliottcassidy2000/each-problem/commit/3455bd8d90f721e5c85503f11caf45ed47906056). This transports a physical observer inside the original budget; it does not renew the budget.

Write x=x0+3^K u, U=u/2^m, J_n=sum of the first n parity bits. Work conditional on a fixed count event A imposing J_m>=gamma*m, gamma>0. At observed time m+p use the pulled-back physical position
```
Z_p = 2^p T^(m+p)(x)/3^(K+J_(m+p)) - x0/(3^K 2^m).
```
The normalization is known from the initial profile and the p ordered continuation bits. Use binary expansions of frac(Z_p) with half-open cells. For 0<=p<=P, uniformly,
```
0 <= Z_p-U <= D = 2^(-gamma*m) + (2^P-1)*3^(-gamma*m).
```
Indeed the affine identity gives Z_p-U=sum_{i<m+p} e_i 2^(i-m) 3^(-J_(i+1)). If the old word has J ones at positions i_r, then i_r<=m-J+r-1. Their contribution is <=2^(-J)(1-(2/3)^J), with equality when they occupy the last J slots. The new terms are bounded by 3^(-J) times the sum of 2^s for s=0,...,p-1.

Let B=floor(bm) be the profile theorem's budget. Consider an adaptive examiner who reads the ordered continuation stream and progressively requests the next position digit, at any already reached observed time, subject to p+j<=B on every branch. It does not inspect T^(m+p)(x) except through the declared digit and parity reads. All position queries have depth j<=L, with L+g<=B. On the circle mark the depth-L dyadic grid; the union of depth-(L+g) cells meeting its D-neighborhood has total length O(2^L D+2^(-g)). Applying the ell=0 source estimate to each cell and summing its *length-weighted* discrepancy gives exceptional conditional mass
```
O(2^L D+2^(-g)) + O_H(m^(-H)/Pr(A)).
```
Indeed for each profile the cell errors sum to at most that profile's discrepancy times total covering length. Outside the union, every depth-at-most-L position digit agrees for U and frac(Z_p) simultaneously for all p<=P. Couple the physical examiner to the examiner reading U, using the same starting word and decision seed; before any first disagreement their times and queries agree. The adaptive leaf-mass result now gives the same TV bound against the conditional original profile and two fair streams. With P,L small enough positive multiples of m and g proportional to m, the two geometric terms are exponentially small. If the total TV bound is epsilon, the actual first-transcript law averaged TV error on the reference conditional second transcript is at most 2 epsilon: by the triangle inequality first replace the reference marginal by the actual one, at cost at most epsilon. A first-stage event of tiny mass need not inherit a small conditional error.

This proves multistage reads of the same position register at moved physical times, and independence of its untouched digits from the already-read ideal transcript within the total budget. It does not supply fresh mixed-pair randomness, a second independent position register, or another block of B continuation bits. The source's required independent-letter ensemble remains the original one. No Collatz convergence claim.

Archive bridges: [cooperative-swap precedence](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973) distinguishes admissible interleavings from changing the underlying move set; [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) distinguishes compatible restriction from new information at each rung; [simultaneous Stepanov budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836) retain named collisions, here with one dyadic grid accounting for all observers rather than separately charging every time.
