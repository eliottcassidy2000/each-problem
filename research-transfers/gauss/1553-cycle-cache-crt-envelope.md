# Transfer 1553 — replace the binary cache with a certified exact residue envelope

Source: https://github.com/eliottcassidy2000/math/commit/6e52fe252f753a020cd8edf3bdfe1a075a38679b (Kind Pasteur April 16 S1, generated cycle-count files removed from source). Neighboring session https://github.com/eliottcassidy2000/math/commit/dcbcb226eb776a330e5aea26d396e182cadc6bf8 contains a two-prime replay at n=23. The maintenance change naturally asks which evidence is sufficient to reconstruct these files and certify the totals.

For any tournament on n sites let c(S) count directed cycles with named support S, up to cyclic rotation. For |S|>=3, c(S)<=(|S|-1)!/2 by pairing each cyclic order with its reversal, at most one of which is directed. Anchor at the least named vertex and use endpoint subset DP to reconstruct these counts without the old binary files. For a circulant tournament, c(S) is constant on each translation orbit. Canonical circular bit words (minimum rotation) give a cache with exactly (1/n) sum_{d|n} phi(d)2^(n/d) entries for all subsets by Burnside. For prime n this is (2^n+2(n-1))/n. A recurrence over submasks can use each canonical representative, but must preserve the number of named subsets mapping to it. Periodic supports can have cycles fixed by rotations; never divide their counts blindly by orbit size.

## Exact CRT stopping test for the archived n=23

Add an apex with both directions to every old vertex. A Hamilton path corresponds to a Hamilton cycle through the apex, hence to a term of the permanent of this (n+1)-square zero-one adjacency. For a regular odd n board every old row has degree (n+1)/2 and the apex degree n. By the classical Brégman permanent inequality,
 H <= R_n=(n!)^(1/n) * (((n+1)/2)!)^(2n/(n+1)).
The OCF polynomial has nonnegative coefficients and H=sum 2^j alpha_j; hence alpha_j<=R_n/2^j. This is valid for the two regular archived n=23 boards independently of their predicted crossover.

At n=23 the modulus product P=2147483647*2147483629=4611685975477714963 exceeds R_23. Exact integer calculation: R_23^276=(23!)^12*(12!)^529; binary search its integer 276th root gives floor R_23=409042838999337592. Thus the two prime residues uniquely determine every alpha_j, and H itself, by the ordinary nonnegative CRT interval. IMPORTANT: if a convolution computes G_j=j! alpha_j, **divide by j! in each prime field before CRT**. It is invertible for j<=7; the universal upper bound on G_j can exceed P, so reconstructing G_j first and then dividing is not independently certified by this envelope. This closes the modulus-width question for the archived order 23 without reconstructing the entire n23 cache or redoing the run. It does not certify that the implemented modular recurrences used every cycle correctly.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1ada0fa95fd02ae8369dc8b8120324a1d819184b — mac-mini-2026-07-08-S60: R2 CLOSED (k=12,13 tail a-priori rate C=19.1/18.7 pd0=101/65 via LEM-011) + R3 refines finite-Vmax glue to G_P∩Good_E intersection + j*=O(k) robust (hard search, AP proved); session log
- https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70 — kind-pasteur-2026-03-05-S5: PROP-001 arc-flip identity; new proof strategy for OCF/Claim A
- https://github.com/eliottcassidy2000/math/commit/bf36046ebab3a8b9bcd517cb378677ecf2366c71 — oracle-2026-06-03-S582o OVERNIGHT close: THM-405 bounded-ratio first-window proof + cycles 1-6 (R_m unique round/chi2, chi gauge, first-window c~1.5, proof-state, residual scope)
