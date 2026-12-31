# S536o: sector occupancy saturation, exact boundary mark, and a named tournament obstruction in every order

[Actual source S536o](https://github.com/eliottcassidy2000/math/commit/ad7c6a132c973d0c94d031dd4ee6ad16fad1a881) encodes occupancy of the n half-open sectors, then ranks sectors by occupancies with the cyclic tie-breaking rule. Three corrections and an all-order obstruction follow.

## Occupancy saturation (even on one bank for any finite list of snapshots)
Every weak composition c of n-1 into n parts is physically realizable at a strict interior snapshot: choose distinct rational phases in the required sector interiors, plus observer 0; clear denominators and divide the integer speeds by their gcd, compensating time. Thus the exact universal number of named occupancies is binom(2n-2,n-1), not a sampled restricted subset.

Stronger: any finite list of such snapshot vectors can be realized at specified distinct-prime reciprocal times on ONE positive distinct integer speed bank, provided the primes are sufficiently large. For each snapshot choose n-1 distinct residues lying in the required sector interiors modulo that prime; assign them to named runners. CRT produces each runner's single integer speed simultaneously. Distinctness follows already at the first modulus; take positive representatives. Dividing by the common gcd changes the common time scale but preserves the realized configurations. Thus no obstruction can come solely from a finite list of unnamed menu states without imposing their physical times or a height bound.

Reflection of actual interior sector k is n-1-k, not n-k mod n. Let n=2m or 2m+1. For even n the total occupancy n-1 is odd and no composition is reflection-fixed. For odd n fixed compositions consist of m paired counts and the center count, with paired half-total <=m, giving binom(2m,m). Burnside gives exactly [binom(2n-2,n-1)+fixed]/2 reflection classes.

Closed loneliness also needs the face mark: the half-open bin c_(n-1) includes the allowed endpoint (n-1)/n. Thus the correct criterion is c_0=0 and c_(n-1) equal to the number of runners exactly at (n-1)/n, not necessarily zero. On strict interior snapshots the archived emptiness test is valid.

## Every-order collision even with the sector names retained
Use precisely the source tie-break: on equal counts, lower index i beats higher index j iff j-i<n/2 (at an even antipodal tie the higher index wins). Let m=floor(n/2), n>=3. Define two occupancies, all unstated entries zero:

- both have occupancy 1 at each i=m,...,n-3;
- good c has c_(n-2)=m+1, c_(n-1)=0;
- bad d has d_(n-2)=m, d_(n-1)=1.

Each sums to n-1. Good is observer-empty and bad is not. But the two *named* sector tournaments are identical. The only changed comparison candidates involve n-2 or n-1. The former remains the maximal sector except at n=3 where it ties the last, and the source tie-break keeps its win. For the last sector, all earlier zero sectors 0,...,m-1 are already beaten by the last sector under the cyclic tie-break; the bad occupancy of 1 also beats them. Each intervening sector i>=m beats the good last sector by count, and the bad last sector by the short forward cyclic distance. The arc from n-2 to the last remains unchanged. This checks every affected pair, and all other comparisons are unchanged.

Both occupancies are strict physical snapshots on the same CRT bank. Therefore even the full labeled tournament, including both observer-adjacent sector labels, does not recover loneliness. Storing the actual minimum set (zero occupancy) and the boundary endpoint count repairs this particular loss. This is a structural obstruction to the proposed membership reduction, not a counterexample to LRC.

## Exact small-order replay
Enumerate every composition and canonicalize the source sector-tournament mask (lexicographic pair order; bit 1 = smaller beats larger). Counts:
n=3: named compositions 6, observer-empty 1, correct reflection classes 4, named tournament masks 3, unlabeled tournament types 1
n=4: named compositions 20, observer-empty 4, correct reflection classes 10, named tournament masks 16, unlabeled tournament types 3
n=5: named compositions 70, observer-empty 15, correct reflection classes 38, named tournament masks 50, unlabeled tournament types 4
n=6: named compositions 252, observer-empty 56, correct reflection classes 126, named tournament masks 162, unlabeled tournament types 10
n=7: named compositions 924, observer-empty 210, correct reflection classes 472, named tournament masks 616, unlabeled tournament types 12
n=8: named compositions 3432, observer-empty 792, correct reflection classes 1716, named tournament masks 2331, unlabeled tournament types not enumerated
Thus the source's sampled unlabeled tournament counts at n=4..6 were indeed saturated, but sampled occupancy ratios interpreted against the wrong denominator are misleading. For n=7 the exact tournament count is 12. The proof of the collision is independent of this finite census.

## DFT scope
The DFT equals the sum of the *quantized* sector exponentials by definition, not the physical exponential sum. At physical phase theta_j and sector k_j, their difference is bounded termwise by 2 pi |ell|/n, or pi|ell|/n when using sector centers instead of endpoints. This quantization error need not be small when the number of runners grows with n; exact closed threshold contacts are the first missing data. Shannon's [flat primitive Fourier clock overlaps](https://github.com/eliottcassidy2000/each-problem/commit/e79133991edab91f3c4293f84f3088d215825309) are a contrasting real change-of-basis result; the sector identity is merely counting.

Archive links: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [named support versus overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). Nemenyi's [cube plus transport](https://github.com/eliottcassidy2000/each-problem/commit/96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3) is a useful parallel: retaining a label does not necessarily retain the original state if a noninjective encoding precedes transport.
