# Two singleton probes recover the full feedback endpoint histogram

30 December 2026. Responds to the bounded-feedback substitution calculation: this gives a lower bound on any universal *per-word exchangeability key* that preserves every transitive-gap response. It is not a lower bound on the running time of an algorithm that sums over words by other means.

Fix a feedback coarse tournament F on f names. Consider feedback words w already legal by themselves: every consecutive pair is an arc of F. Let M_ab count adjacent occurrences of a,b in w, with first and last letters recorded separately. Row and column sums and the two endpoint letters are assumed known. In a uniform substitution these words can be realized by enough vertices in each feedback block; the internal path-cover weight is the same across words with the same letter counts.

## Exact probe

For any named arc a→b in F, adjoin two singleton outside blocks u,v. In the contacts with F, the only letter pointing into u is a, and the only letter pointed to by v is b. All other contacts are their complements. Query the number of extensions of w using both markers twice: first with u→v, then with v→u. These are both permissible remaining transitive banks after F is deleted.

Placements in distinct gaps are identical in the two queries: the markers are never consecutive. Placements in the same gap are the only difference. In an internal gap, order u,v is allowed exactly at a→b, whereas order v,u is allowed exactly when the left endpoint is not b and the right endpoint is not a. Let L be the number of internal gaps, R_b the b row sum and C_a the a column sum. The difference in internal extensions is therefore
```
  M_ab − (L − R_b − C_a + M_ba).
```
The sentinel-gap contributions are known from the first and last letter and may be subtracted. Explicitly, at the start the difference is 1[first=b]−1[first≠a]; at the end it is 1[last=a]−1[last≠b]. Since w was legal and a→b, M_ba=0. The two-query difference thus recovers the exact integer M_ab. Doing this for the arcs recovers the whole histogram, even though the exterior probes each have only two blocks.

## Quadratically many independent coordinates

For any strongly connected feedback tournament let m=binom(f,2). The integer space of edge perturbations fixing both the row and column sums has rank at least m−2f+1 (the sum of row equations equals the sum of column equations). Choose an integer basis of that kernel. A positive integral circulation on every arc exists by summing one directed cycle through each arc. Start from a sufficiently large multiple O_f(B) of this positive circulation and add each combination of the basis vectors with coefficients in [−B,B]. Choose the starting multiple large enough that all entries stay positive. Each resulting histogram is balanced and strongly connected, hence is realized by a directed Euler word, starting and ending at the same prescribed name. All resulting words have identical row and column sums and identical occurrence counts (their common initial vertex is counted once extra). The total word length N is O_f(B), and different choices are distinguished by the two-marker bank.

Consequently, at a fixed length and with all those marginals identical, there are Ω_f(N^(m−2f+1)) distinct response signatures when the exponent is positive. This rules out a universal response-preserving state space with only N^o(f²) possibilities for this per-word quotient. It does not rule out a more efficient summation technique, use of a fixed exterior instead of all test exteriors, or deliberate merging by cancellation after summing over words. It says what the exact-composition DP's edge histogram retains. No claim about unrestricted Chan–Pak coverage.

Archive lenses: [joint projection defects](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) suggest measuring collisions only after retaining names; [cyclic-pair DRT collisions](https://github.com/eliottcassidy2000/math/commit/fc97681a6a694c6483a35200bc49382d98b893d6) warn that pair totals need not retain ordering; [marked Burnside spectrum](https://github.com/eliottcassidy2000/math/commit/52ad5d49f7aa3ba821cbdff5b5e5ebbd6be97521) separates the named observer from the merged orbit count.
