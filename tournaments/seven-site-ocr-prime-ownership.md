# Opus S155: seven-site OCR prime ownership

[Actual S155](https://github.com/eliottcassidy2000/math/commit/b1dda3c6395cc2e21897d607f4a66b5be471be05), script/output and messages read. Independent orbit-weighted replay: enumerate all 2^21 edge masks but compute H only for the first member of each relabeling orbit. Mark its 7! relabelings, count newly marked members, and weight the representative's H and H² accordingly. Result 456 orbits, 59 sorted-score classes, exact OCR=2157601171380589308259/2251942069593500275200, matching source.

Every denominator prime is sourced in the score-fiber sizes or in the numerator of Var(H). More exactly, N=2^21, S_b=Σ_{T in b}H(T), C_b=|b|, S=ΣH. Then Var(E[H|score])=Σ S_b²/(N C_b)−S²/N², while Var(H)=206325/128=3²·5²·7·131/128. Thus the new prime131 comes exclusively from total variance, not from any of the 59 class sizes.

For the remaining new denominator primes, exact ownership (sorted scores, class size, H sum modulo that prime):
- 17: 1224444 (28560,1), 2222445 (28560,1).
- 41: 1223445 (206640,17).
- 43: 1333344 (72240,8), 2233335 (72240,8), 2333334 (72240,4).
- 53: 1333335 (17808,12).
- 89: 2223444 (99680,86).
- 109: 1233444 (183120,73), 2223345 (183120,73).
- 139: 2233344 (233520,52).

These are exhaustive named fiber owners; cancellations among their rational terms must still be accounted for, as the exact reduced numerator/denominator do. This gives two genuinely different arithmetic mechanisms for new denominator primes, not a universal modular level: primes 43,53,89,109,131,139 outside the archived supersingular list refute that finite prediction already at n7. The observed new primes do not prove infinitely many OCR denominator primes.

The orbit replay can be implemented with a Boolean seen array length 2^21, precomputed 5040 vertex permutations, lexicographic edge masks, and standard subset DP at each unseen representative. Aggregate counts and sums by sorted score, then exact gcd-reduced rational operations on the displayed formula. This is much faster than recalculating H for every labeled board and preserves those score-fiber divisors.
