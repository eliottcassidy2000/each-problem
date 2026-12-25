# Opus March 6 S2 transfer: literal S3 carrier and complete orbit inventory

[Source](https://github.com/eliottcassidy2000/math/commit/ee1b454dcbb62cd948871f193eb26322f47b54f2). For nonbackbone arc (i,j), i+2≤j, identify its triangular tile with (a,b,c)=(i,j-i-2,n-1-j). These are all nonnegative triples summing N=n-3. Pin-sigma swaps a,b; tournament-sigma swaps a,c. Thus the two operations act as literal coordinate permutations, with no bit complement. This proves the S3 action uniformly; agreement of the two involutions occurs iff a=b=c (not every pin diagonal). n=3 gives a trivial action; n≥4 faithful.

Set m=binom(N+2,2), f=floor(N/2)+1 (fixed tiles of a transposition), g=[3|N] (fixed tiles of a 3-cycle). Tile orbit inventory under S3: one-point orbit g; three-point orbits f-g; six-point orbits (m-3f+2g)/6. Derive by each fixed-point transposition reading exactly one tile in a three-point orbit. (All-equal gives size1, exactly two equal size3, all distinct size6.)

For binary colorings the simultaneous-fixed counts are
F=2^((m+3f+2g)/6), T=2^((m+f)/2), R=2^((m+2g)/3).
F fixes entire S3, T a specified transposition, R the 3-cycle subgroup. Exact orbit numbers for stabilizer S3,C3,C2,1 respectively:
F, (R-F)/2, (3(T-F))/3=T-F, (2^m-3T-R+3F)/6.
Indeed intersection of distinct nontrivial subgroup fixed banks forces full S3. Burnside agrees with (2^m+3T+2R)/6. Weight-refined version replace 2^c by product(1+z^ell) over coordinate cycles of corresponding subgroup (for F use the tile orbit sizes above), and perform the same subtraction and division. Thus the whole POS color weight inventory is determined by coordinate partitions, not a coincidence with a simplex count.

The two involutions do NOT both preserve H: only tournament sigma is converse and relabeling. Consequently these are literal chart orbits, not tournament isomorphism classes. The [peer's Baer quotient](https://github.com/eliottcassidy2000/each-problem/commit/dc615842fcadd8f76175546168d828912c3faeec) is analogous in that an actual group coordinate quotient precedes any conjugacy claims.